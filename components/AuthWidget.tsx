"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function AuthWidget() {
  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [open, setOpen] = useState(false);

  if (!configured) return null;

  async function sendMagicLink(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    setStatus(error ? "error" : "sent");
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="focus-ring rounded-full border border-white/15 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-white/80 transition hover:border-white/30 hover:text-white"
      >
        Save history
      </button>
      {open && (
        <div className="absolute right-0 top-full z-20 mt-2 w-72 rounded-xl border border-white/10 bg-ink-panel p-4 shadow-xl">
          {status === "sent" ? (
            <p className="text-sm text-white/70">
              Check <span className="text-white">{email}</span> for a sign-in link.
            </p>
          ) : (
            <form onSubmit={sendMagicLink} className="space-y-2">
              <label htmlFor="email" className="block font-mono text-xs uppercase tracking-widest text-white/50">
                Sign in to save scan history
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="focus-ring w-full rounded-md border border-white/15 bg-transparent px-3 py-2 text-sm text-white placeholder:text-white/30"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="focus-ring w-full rounded-md bg-signal-pass px-3 py-2 text-sm font-medium text-ink transition disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Email me a link"}
              </button>
              {status === "error" && (
                <p className="text-xs text-signal-fail">Couldn't send the link. Try again.</p>
              )}
            </form>
          )}
        </div>
      )}
    </div>
  );
}
