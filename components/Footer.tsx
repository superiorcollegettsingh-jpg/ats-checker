import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <span className="font-display text-base font-semibold">ScanPass</span>
            <p className="mt-2 max-w-xs text-sm text-slate-soft">
              A free, no-signup ATS resume checker. Paste a resume and a job posting, get a score and a fix list.
            </p>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-slate-soft">Guides</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/blog/how-ats-resume-screening-works" className="focus-ring hover:underline">
                  How ATS resume screening works
                </Link>
              </li>
              <li>
                <Link href="/blog/ats-friendly-resume-format" className="focus-ring hover:underline">
                  ATS-friendly resume format
                </Link>
              </li>
              <li>
                <Link href="/blog/resume-keywords-from-job-description" className="focus-ring hover:underline">
                  Pulling keywords from a job description
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-slate-soft">About</h3>
            <p className="mt-3 text-sm text-slate-soft">
              Some links on this site are affiliate links; we may earn a commission at no extra cost to you. We
              only link tools we'd actually recommend.
            </p>
          </div>
        </div>
        <p className="mt-8 border-t border-black/5 pt-6 text-xs text-slate-soft/70">
          © {new Date().getFullYear()} ScanPass. Not affiliated with any Applicant Tracking System vendor.
        </p>
      </div>
    </footer>
  );
}
