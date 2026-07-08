const RECOMMENDATIONS = [
  {
    name: "Resume template pack",
    blurb: "Single-column, ATS-safe templates in Word and Google Docs formats.",
    href: "#", // Replace with your affiliate link (e.g. Etsy, Creative Market)
  },
  {
    name: "Cover letter builder",
    blurb: "Pairs a matching cover letter with the keywords this scan found.",
    href: "#", // Replace with your affiliate link
  },
  {
    name: "LinkedIn profile review",
    blurb: "A second pass on your headline and About section for recruiter search.",
    href: "#", // Replace with your affiliate link
  },
];

export default function AffiliateSection() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="font-display text-2xl font-semibold">Tools that pair well with a passing score</h2>
      <p className="mt-2 max-w-2xl text-sm text-slate-soft">
        A high ATS score gets you past the filter — these help with what happens next.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {RECOMMENDATIONS.map((r) => (
          <a
            key={r.name}
            href={r.href}
            rel="sponsored noopener noreferrer"
            target="_blank"
            className="focus-ring block rounded-xl border border-black/10 bg-white p-5 transition hover:border-black/20 hover:shadow-sm"
          >
            <span className="font-medium">{r.name}</span>
            <p className="mt-1.5 text-sm text-slate-soft">{r.blurb}</p>
            <span className="mt-3 inline-block font-mono text-xs uppercase tracking-widest text-signal-pass">
              View →
            </span>
          </a>
        ))}
      </div>
      <p className="mt-4 text-xs text-slate-soft/70">
        Disclosure: these are affiliate links. If you buy through them we may earn a commission at no extra cost
        to you — it helps keep the ATS scanner free.
      </p>
    </section>
  );
}
