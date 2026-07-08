import { STOPWORDS } from "./stopwords";
import type { AnalysisResult, CheckResult, KeywordMatch } from "./types";

/* ------------------------------------------------------------------ */
/*  Tokenizing & keyword extraction                                    */
/* ------------------------------------------------------------------ */

function normalize(text: string): string {
  return text.replace(/\r\n/g, "\n").trim();
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+.#/\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w));
}

/** Build unigrams + bigrams from job description, ranked by frequency,
 *  so multi-word skills like "project management" survive matching. */
function extractSignificantTerms(jobText: string, limit = 30): string[] {
  const words = tokenize(jobText);
  const freq = new Map<string, number>();

  for (const w of words) freq.set(w, (freq.get(w) ?? 0) + 1);
  for (let i = 0; i < words.length - 1; i++) {
    const bigram = `${words[i]} ${words[i + 1]}`;
    freq.set(bigram, (freq.get(bigram) ?? 0) + 1);
  }

  return [...freq.entries()]
    .filter(([term, count]) => count >= 1 && term.length > 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([term]) => term);
}

function countOccurrences(term: string, haystack: string): number {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`\\b${escaped}\\b`, "gi");
  return (haystack.match(re) ?? []).length;
}

export function matchKeywords(
  resumeText: string,
  jobText: string
): { matched: KeywordMatch[]; missing: KeywordMatch[] } {
  const terms = extractSignificantTerms(jobText);
  const resumeLower = resumeText.toLowerCase();
  const jobLower = jobText.toLowerCase();

  const matched: KeywordMatch[] = [];
  const missing: KeywordMatch[] = [];

  for (const term of terms) {
    const inJob = countOccurrences(term, jobLower);
    const inResume = countOccurrences(term, resumeLower);
    const entry = { term, inJob, inResume };
    if (inResume > 0) matched.push(entry);
    else missing.push(entry);
  }

  matched.sort((a, b) => b.inJob - a.inJob);
  missing.sort((a, b) => b.inJob - a.inJob);
  return { matched, missing };
}

/* ------------------------------------------------------------------ */
/*  Structural / formatting checks                                     */
/* ------------------------------------------------------------------ */

const SECTION_PATTERNS: Record<string, RegExp> = {
  summary: /\b(summary|profile|objective)\b/i,
  experience: /\b(experience|employment history|work history)\b/i,
  education: /\b(education|academic)\b/i,
  skills: /\b(skills|technical skills|core competencies)\b/i,
};

const EMAIL_RE = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i;
const PHONE_RE = /(\+?\d[\d\s().-]{8,}\d)/;

function checkContactInfo(resumeText: string): CheckResult {
  const hasEmail = EMAIL_RE.test(resumeText);
  const hasPhone = PHONE_RE.test(resumeText);
  if (hasEmail && hasPhone) {
    return {
      id: "contact",
      label: "Contact information",
      status: "pass",
      message: "Email and phone number were both found in plain text.",
      weight: 8,
    };
  }
  if (hasEmail || hasPhone) {
    return {
      id: "contact",
      label: "Contact information",
      status: "warn",
      message: hasEmail
        ? "Phone number wasn't detected as plain text — ATS parsers can't read it inside a header, image, or icon."
        : "Email wasn't detected as plain text — ATS parsers can't read it inside a header, image, or icon.",
      weight: 4,
    };
  }
  return {
    id: "contact",
    label: "Contact information",
    status: "fail",
    message: "No email or phone number found as plain text. Move contact details out of the header/footer into the body.",
    weight: 0,
  };
}

function checkSections(resumeText: string): CheckResult {
  const found = Object.entries(SECTION_PATTERNS).filter(([, re]) => re.test(resumeText));
  const missing = Object.keys(SECTION_PATTERNS).filter((k) => !found.some(([f]) => f === k));

  if (missing.length === 0) {
    return {
      id: "sections",
      label: "Standard section headers",
      status: "pass",
      message: "Summary, Experience, Education, and Skills sections were all detected.",
      weight: 12,
    };
  }
  if (missing.length <= 1) {
    return {
      id: "sections",
      label: "Standard section headers",
      status: "warn",
      message: `Missing a clear "${missing[0]}" section header — ATS software groups content by these labels.`,
      weight: 7,
    };
  }
  return {
    id: "sections",
    label: "Standard section headers",
    status: "fail",
    message: `Missing section headers: ${missing.join(", ")}. Use exact labels like "Experience" and "Education" rather than creative alternatives.`,
    weight: 2,
  };
}

function checkBullets(resumeText: string): CheckResult {
  const bulletLines = resumeText
    .split("\n")
    .filter((l) => /^\s*([•●▪◦*-]|\d+\.)\s+/.test(l)).length;

  if (bulletLines >= 5) {
    return {
      id: "bullets",
      label: "Bullet-point usage",
      status: "pass",
      message: `${bulletLines} bullet points detected — good for scannability by both ATS and recruiters.`,
      weight: 8,
    };
  }
  if (bulletLines >= 1) {
    return {
      id: "bullets",
      label: "Bullet-point usage",
      status: "warn",
      message: "Few bullet points detected. Break dense paragraphs into bullet achievements starting with action verbs.",
      weight: 4,
    };
  }
  return {
    id: "bullets",
    label: "Bullet-point usage",
    status: "fail",
    message: "No bullet points detected. Long paragraphs are harder for ATS parsers and recruiters to scan.",
    weight: 0,
  };
}

function checkLength(resumeText: string): { check: CheckResult; wordCount: number } {
  const wordCount = tokenize(resumeText).length;
  let status: CheckResult["status"] = "pass";
  let message = `${wordCount} content words — a solid one-to-two page length.`;
  let weight = 8;

  if (wordCount < 150) {
    status = "fail";
    message = `Only ${wordCount} content words found. This reads as too thin — add measurable accomplishments to each role.`;
    weight = 0;
  } else if (wordCount > 1100) {
    status = "warn";
    message = `${wordCount} content words is on the long side. Tighten to the most relevant, recent experience.`;
    weight = 4;
  }

  return { check: { id: "length", label: "Resume length", status, message, weight }, wordCount };
}

function checkDateFormatting(resumeText: string): CheckResult {
  const dateLike = resumeText.match(
    /\b(\d{1,2}\/\d{4}|\d{4}\s*[-–—]\s*(\d{4}|present)|[A-Z][a-z]{2,8}\.?\s+\d{4})\b/gi
  ) ?? [];

  if (dateLike.length >= 2) {
    return {
      id: "dates",
      label: "Employment dates",
      status: "pass",
      message: "Dates were found in a machine-readable format (e.g. \"Jan 2022 – Present\").",
      weight: 6,
    };
  }
  return {
    id: "dates",
    label: "Employment dates",
    status: "warn",
    message: "Couldn't confidently detect employment dates. Use a consistent \"Mon YYYY – Mon YYYY\" format per role.",
    weight: 3,
  };
}

function checkFileArtifacts(resumeText: string): CheckResult {
  // Signals that commonly survive a bad PDF/table export and confuse parsers.
  const suspiciousRuns = (resumeText.match(/\s{4,}/g) ?? []).length;
  const tabArtifacts = (resumeText.match(/\t/g) ?? []).length;
  const noise = suspiciousRuns + tabArtifacts;

  if (noise < 5) {
    return {
      id: "layout",
      label: "Layout compatibility",
      status: "pass",
      message: "No signs of multi-column or table layouts that typically scramble ATS text extraction.",
      weight: 8,
    };
  }
  return {
    id: "layout",
    label: "Layout compatibility",
    status: "warn",
    message: "Irregular spacing detected — often a sign of multi-column layouts or tables. Use a single-column, text-based layout.",
    weight: 4,
  };
}

function checkKeywordCoverage(matched: KeywordMatch[], missing: KeywordMatch[]): CheckResult {
  const total = matched.length + missing.length;
  const ratio = total === 0 ? 0 : matched.length / total;
  const pct = Math.round(ratio * 100);

  if (ratio >= 0.7) {
    return {
      id: "keywords",
      label: "Keyword match to job description",
      status: "pass",
      message: `${pct}% of top job-description terms appear in your resume.`,
      weight: 50,
    };
  }
  if (ratio >= 0.4) {
    return {
      id: "keywords",
      label: "Keyword match to job description",
      status: "warn",
      message: `${pct}% of top job-description terms appear in your resume. Weave in the missing terms below where they're honestly true.`,
      weight: Math.round(50 * ratio),
    };
  }
  return {
    id: "keywords",
    label: "Keyword match to job description",
    status: "fail",
    message: `Only ${pct}% of top job-description terms appear in your resume. This is the single biggest factor in ATS filtering — address it first.`,
    weight: Math.round(50 * ratio),
  };
}

/* ------------------------------------------------------------------ */
/*  Public entry point                                                 */
/* ------------------------------------------------------------------ */

export function analyzeResume(resumeTextRaw: string, jobTextRaw: string): AnalysisResult {
  const resumeText = normalize(resumeTextRaw);
  const jobText = normalize(jobTextRaw);

  const { matched, missing } = matchKeywords(resumeText, jobText);
  const { check: lengthCheck, wordCount } = checkLength(resumeText);

  const checks: CheckResult[] = [
    checkKeywordCoverage(matched, missing),
    checkSections(resumeText),
    checkContactInfo(resumeText),
    checkBullets(resumeText),
    checkDateFormatting(resumeText),
    checkFileArtifacts(resumeText),
    lengthCheck,
  ];

  const score = Math.max(0, Math.min(100, Math.round(checks.reduce((sum, c) => sum + c.weight, 0))));

  const verdict: AnalysisResult["verdict"] =
    score >= 80 ? "strong" : score >= 55 ? "workable" : "at-risk";

  return {
    score,
    verdict,
    checks,
    matchedKeywords: matched.slice(0, 20),
    missingKeywords: missing.slice(0, 20),
    wordCount,
    generatedAt: new Date().toISOString(),
  };
}
