import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "How ATS Resume Screening Actually Works",
  description:
    "A plain-English explanation of how Applicant Tracking Systems parse, rank, and filter resumes before a human ever sees them.",
  alternates: { canonical: "/blog/how-ats-resume-screening-works" },
};

export default function Page() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl px-4 py-14">
        <p className="font-mono text-xs uppercase tracking-widest text-signal-pass">Guide</p>
        <h1 className="mt-2 font-display text-3xl font-semibold leading-tight">
          How ATS resume screening actually works
        </h1>
        <div className="prose-block mt-8 space-y-5 text-[15px] leading-relaxed text-ink/85">
          <p>
            An Applicant Tracking System is software companies use to collect, store, and search resumes.
            Most mid-size and large employers use one — not to reject you outright, but to make a pile of
            hundreds of applications searchable and sortable for the recruiter who eventually reads them.
          </p>
          <p>
            When you submit a resume, the ATS extracts the raw text from your file and stores it as a
            record, usually alongside fields it tries to auto-detect: name, contact info, employer names,
            job titles, and dates. This extraction step is where most avoidable damage happens — a resume
            built with text boxes, tables, or multi-column layouts often extracts as scrambled or
            out-of-order text, even though it looks perfectly normal to a person.
          </p>
          <p>
            From there, a recruiter typically searches or filters that pool by keyword — the skills, tools,
            titles, or certifications named in the job requisition. A resume that never surfaces in those
            searches effectively never gets read, regardless of how qualified the person behind it actually
            is. That's the mechanism a keyword-match score is trying to approximate.
          </p>
          <p>
            Some systems go further and auto-rank or auto-reject candidates against a scorecard, but this is
            less universal than it's often made out to be — plenty of ATS platforms are just the search
            layer described above, with a human making every real decision. Either way, the practical
            takeaway is the same: your resume needs to (1) parse into clean, readable text, and (2) contain
            the specific language the job posting uses.
          </p>
          <p>
            The most reliable way to check both of those in one pass is to run your resume and the actual
            job posting through a scanner side by side.{" "}
            <Link href="/#tool" className="font-medium underline underline-offset-2">
              Try the free ATS checker
            </Link>{" "}
            to see exactly where yours stands.
          </p>
        </div>
        <div className="mt-10">
          <AdSlot slotId="3333333333" label="In-article" />
        </div>
      </main>
      <Footer />
    </>
  );
}
