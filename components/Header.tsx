import Link from "next/link";
import AuthWidget from "./AuthWidget";

export default function Header() {
  return (
    <header className="border-b border-black/10">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="focus-ring flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink font-mono text-xs text-signal-pass">
            ●
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">ScanPass</span>
        </Link>
        <nav className="flex items-center gap-5 font-mono text-xs uppercase tracking-widest text-slate-soft">
          <Link href="/#tool" className="focus-ring hover:text-ink">
            Scan
          </Link>
          <Link href="/blog/how-ats-resume-screening-works" className="focus-ring hidden hover:text-ink sm:inline">
            Guides
          </Link>
          <div className="hidden sm:block">
            <AuthDark />
          </div>
        </nav>
      </div>
    </header>
  );
}

// Header sits on a light background, so the dark auth widget needs a
// contrasting wrapper rather than reusing its default dark styling inline.
function AuthDark() {
  return (
    <div className="[&_button]:border-black/15 [&_button]:text-ink/70 [&_button:hover]:border-black/30 [&_button:hover]:text-ink">
      <AuthWidget />
    </div>
  );
}
