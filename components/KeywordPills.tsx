import type { KeywordMatch } from "@/lib/ats/types";

export default function KeywordPills({
  title,
  terms,
  tone,
}: {
  title: string;
  terms: KeywordMatch[];
  tone: "pass" | "fail";
}) {
  const color = tone === "pass" ? "#34B27B" : "#E15B4F";

  if (terms.length === 0) return null;

  return (
    <div>
      <h3 className="font-mono text-xs uppercase tracking-widest text-white/50">{title}</h3>
      <div className="mt-2 flex flex-wrap gap-2">
        {terms.map((t) => (
          <span
            key={t.term}
            className="rounded-full px-2.5 py-1 font-mono text-xs"
            style={{ color, backgroundColor: `${color}14`, border: `1px solid ${color}40` }}
          >
            {t.term}
          </span>
        ))}
      </div>
    </div>
  );
}
