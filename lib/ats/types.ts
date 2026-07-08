export type CheckStatus = "pass" | "warn" | "fail";

export interface CheckResult {
  id: string;
  label: string;
  status: CheckStatus;
  message: string;
  weight: number; // contribution to the 100-point score
}

export interface KeywordMatch {
  term: string;
  inJob: number; // occurrences in job description
  inResume: number; // occurrences in resume
}

export interface AnalysisResult {
  score: number; // 0-100
  verdict: "strong" | "workable" | "at-risk";
  checks: CheckResult[];
  matchedKeywords: KeywordMatch[];
  missingKeywords: KeywordMatch[];
  wordCount: number;
  generatedAt: string;
}
