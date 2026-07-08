import type { CheckResult } from "@/lib/ats/types";

const STATUS_GLYPH: Record<CheckResult["status"], { glyph: string; color: string }> = {
  pass: { glyph: "✓", color: "#34B27B" },
  warn: { glyph: "!", color: "#E3A83B" },
  fail: { glyph: "✕", color: "#E15B4F" },
};

export default function CheckRow({ check, index }: { check: CheckResult; index: number }) {
  const { glyph, color } = STATUS_GLYPH[check.status];
  return (
    <li
      className="animate-rise border-b border-white/5 py-3 opacity-0 last:border-none"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div className="flex items-start gap-3">
        <span
          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-xs"
          style={{ color, backgroundColor: `${color}1a`, border: `1px solid ${color}55` }}
          aria-hidden
        >
          {glyph}
        </span>
        <div className="min-w-0">
          <p className="font-mono text-sm text-white/90">{check.label}</p>
          <p className="mt-0.5 text-sm leading-snug text-white/50">{check.message}</p>
        </div>
      </div>
    </li>
  );
}
