import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "How to Pull the Right Resume Keywords From a Job Description",
  description:
    "A step-by-step method for finding which terms in a job posting actually matter for ATS keyword matching — and how to add them honestly.",
  alternates: { canonical: "/blog/resume-keywords-from-job-description" },
};

export default function Page() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl px-4 py-14">
        <p className="font-mono text-xs uppercase tracking-widest text-signal-pass">Guide</p>
        <h1 className="mt-2 font-display text-3xl font-semibold leading-tight">
          How to pull the right resume keywords from a job description
        </h1>
        <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-ink/85">
          <p>
            Job postings mix three kinds of language: hard requirements (tools, certifications, years of
            experience), soft skills (communication, leadership), and filler (company boilerplate, benefits
            copy). Only the first two matter for keyword matching — and hard requirements matter more.
          </p>
          <p>
            Start with anything that looks like a proper noun or a named tool: software, frameworks,
            methodologies, certifications. These are the terms a recruiter is most likely to search for
            directly, and they're also the easiest to honestly confirm you either have or don't.
          </p>
          <p>
            Next, look at repeated phrases. If a posting mentions "cross-functional collaboration" twice, or
            leads with "data-driven decision making," that's a signal about what the hiring manager weighted
            heavily when writing it — worth echoing in your own words if it's true of how you work.
          </p>
          <p>
            The mistake to avoid is stuffing — copying every noun from the posting regardless of whether
            it's true. Beyond the ethical problem, it reads as generic to the human who eventually opens
            your resume, and dense, unnatural repetition is itself a pattern some parsers discount.
          </p>
          <p>
            The fastest way to do this well is to compare your current draft against the specific posting
            you're applying to, rather than trying to build one "master resume" that matches everything.{" "}
            <Link href="/#tool" className="font-medium underline underline-offset-2">
              Paste both into the free checker
            </Link>{" "}
            and it'll surface the exact terms your resume is missing, ranked by how often the posting uses
            them.
          </p>
        </div>
        <div className="mt-10">
          <AdSlot slotId="5555555555" label="In-article" />
        </div>
      </main>
      <Footer />
    </>
  );
}
