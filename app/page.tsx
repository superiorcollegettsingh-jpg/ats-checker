import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnalyzerForm from "@/components/AnalyzerForm";
import AdSlot from "@/components/AdSlot";
import AffiliateSection from "@/components/AffiliateSection";

export const metadata: Metadata = {
  title: "Free ATS Resume Checker — Score Your Resume Against Any Job Description",
  description:
    "Paste your resume and a job description to get an instant ATS compatibility score, missing keywords, and specific fixes — free, no signup required.",
};

const FAQS = [
  {
    q: "What is an ATS resume checker?",
    a: "An ATS (Applicant Tracking System) resume checker compares your resume's text and structure against a job description the way ATS software does — matching keywords and checking that the file parses cleanly — so you can fix problems before a recruiter ever sees it.",
  },
  {
    q: "Is this ATS resume checker actually free?",
    a: "Yes. Scanning a resume against a job description doesn't require an account. Signing in is optional and only used to save your scan history.",
  },
  {
    q: "Why did I get a low ATS score even though I'm qualified?",
    a: "ATS software filters on text it can extract and keywords it can match — not on your actual qualifications. Low scores usually come from missing keywords the job posting uses, multi-column layouts that scramble text extraction, or contact details placed inside a header the parser skips.",
  },
  {
    q: "Should I copy every keyword from the job description into my resume?",
    a: "No — only add keywords that honestly describe your experience. The goal is surfacing skills you already have in the same language the posting uses, not fabricating experience.",
  },
  {
    q: "Does this tool store my resume?",
    a: "No. Your resume text is processed in memory to generate your score and is not saved. If you sign in, only the score summary and check results are stored to your history — not the resume or job description text.",
  },
];

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <main>
        {/* Hero */}
        <section className="mx-auto max-w-5xl px-4 pb-10 pt-14 text-center sm:pt-20">
          <p className="font-mono text-xs uppercase tracking-widest text-signal-pass">
            Free · No signup · Results in seconds
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Find out why your resume isn't passing the ATS — before you hit submit.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-soft">
            Paste your resume and the job description. Get a score, the exact keywords you're missing, and
            formatting fixes an Applicant Tracking System would flag.
          </p>
        </section>

        {/* The tool */}
        <section id="tool" className="mx-auto max-w-5xl scroll-mt-8 px-4 pb-16">
          <AnalyzerForm />
        </section>

        <div className="mx-auto max-w-5xl px-4">
          <AdSlot slotId="1111111111" label="Top banner" />
        </div>

        {/* How it works */}
        <section className="mx-auto max-w-5xl px-4 py-16">
          <h2 className="font-display text-2xl font-semibold">How the ATS score is calculated</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {[
              {
                t: "Keyword match",
                d: "We extract the significant terms and phrases from the job description and check how many appear in your resume — the single biggest factor most real ATS software weighs.",
              },
              {
                t: "Section structure",
                d: "Standard headers like Experience, Education, and Skills let parsers correctly bucket your content instead of dumping it as unstructured text.",
              },
              {
                t: "Contact & formatting",
                d: "Email, phone, dates, and layout are checked for the patterns that commonly break during ATS text extraction — like tables, columns, and headers.",
              },
              {
                t: "Readability signals",
                d: "Bullet-point usage and resume length are checked against what both parsers and human reviewers scan for quickly.",
              },
            ].map((item) => (
              <div key={item.t} className="rounded-xl border border-black/10 bg-white p-5">
                <h3 className="font-medium">{item.t}</h3>
                <p className="mt-1.5 text-sm text-slate-soft">{item.d}</p>
              </div>
            ))}
          </div>
        </section>

        <AffiliateSection />

        <div className="mx-auto max-w-5xl px-4">
          <AdSlot slotId="2222222222" label="Mid page" />
        </div>

        {/* FAQ — also the source for the JSON-LD above */}
        <section className="mx-auto max-w-3xl px-4 py-16">
          <h2 className="font-display text-2xl font-semibold">Frequently asked questions</h2>
          <dl className="mt-6 space-y-6">
            {FAQS.map((f) => (
              <div key={f.q}>
                <dt className="font-medium">{f.q}</dt>
                <dd className="mt-1.5 text-sm text-slate-soft">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Footer />
    </>
  );
}
