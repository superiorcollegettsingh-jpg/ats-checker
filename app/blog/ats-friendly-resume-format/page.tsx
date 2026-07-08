import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "ATS-Friendly Resume Format: What Actually Matters",
  description:
    "The specific formatting choices that keep a resume readable to Applicant Tracking Systems, without making it look worse to humans.",
  alternates: { canonical: "/blog/ats-friendly-resume-format" },
};

const RULES = [
  {
    t: "Single column, top to bottom",
    d: "Multi-column layouts and sidebar skill lists can extract out of reading order, mixing unrelated lines together. Keep everything in one vertical flow.",
  },
  {
    t: "Standard section headers",
    d: "Use \"Experience,\" \"Education,\" and \"Skills\" rather than creative alternatives like \"Where I've Been.\" Parsers pattern-match on the common labels.",
  },
  {
    t: "Text, not images or icons",
    d: "Contact details, skill ratings, or headers rendered as graphics are usually invisible to a parser. If it needs to be read, it needs to be real text.",
  },
  {
    t: "Consistent date formatting",
    d: "Pick one pattern — e.g. \"Jan 2022 – Present\" — and use it for every role. Mixed formats make it harder to reconstruct your timeline.",
  },
  {
    t: "Save as .docx or a text-based PDF",
    d: "Export as a text-based PDF (not a scanned image) or .docx. Both extract cleanly; a flattened image PDF extracts nothing.",
  },
  {
    t: "Bullet points over dense paragraphs",
    d: "Short, bulleted achievement lines are easier for both parsers and recruiters to scan than a wall of prose.",
  },
];

export default function Page() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl px-4 py-14">
        <p className="font-mono text-xs uppercase tracking-widest text-signal-pass">Guide</p>
        <h1 className="mt-2 font-display text-3xl font-semibold leading-tight">
          ATS-friendly resume format: what actually matters
        </h1>
        <p className="mt-6 text-[15px] leading-relaxed text-ink/85">
          Most "ATS-friendly" advice online is vague. Here's the specific, checkable list — the same checks
          our scanner runs against your resume.
        </p>
        <div className="mt-8 space-y-5">
          {RULES.map((r) => (
            <div key={r.t} className="rounded-xl border border-black/10 bg-white p-5">
              <h2 className="font-medium">{r.t}</h2>
              <p className="mt-1.5 text-sm text-slate-soft">{r.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-[15px] leading-relaxed text-ink/85">
          None of this requires a plain, unstyled resume — bold, clear headers and generous spacing are
          fine. It's specifically graphics-as-content, multi-column layouts, and tables that cause problems.{" "}
          <Link href="/#tool" className="font-medium underline underline-offset-2">
            Run your resume through the checker
          </Link>{" "}
          to see which of these it's actually hitting.
        </p>
        <div className="mt-10">
          <AdSlot slotId="4444444444" label="In-article" />
        </div>
      </main>
      <Footer />
    </>
  );
}
