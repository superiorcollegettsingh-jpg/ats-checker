"use client";

import { useCallback, useRef, useState } from "react";
import ScoreDial from "./ScoreDial";
import CheckRow from "./CheckRow";
import KeywordPills from "./KeywordPills";
import type { AnalysisResult } from "@/lib/ats/types";

type ResumeMode = "upload" | "paste";

const ACCEPTED_EXT = [".pdf", ".docx", ".txt"];

export default function AnalyzerForm() {
  const [mode, setMode] = useState<ResumeMode>("upload");
  const [file, setFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleFile = useCallback((f: File | undefined) => {
    if (!f) return;
    const ext = "." + f.name.split(".").pop()?.toLowerCase();
    if (!ACCEPTED_EXT.includes(ext)) {
      setError(`Unsupported file type ${ext}. Upload a .pdf, .docx, or .txt file.`);
      return;
    }
    setError(null);
    setFile(f);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (mode === "upload" && !file) {
      setError("Upload a resume file, or switch to \"Paste text\".");
      return;
    }
    if (mode === "paste" && resumeText.trim().length < 50) {
      setError("Paste your full resume text (at least 50 characters).");
      return;
    }
    if (jobDescription.trim().length < 50) {
      setError("Paste the full job description you're applying to.");
      return;
    }

    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.set("jobDescription", jobDescription);
    if (mode === "upload" && file) formData.set("resumeFile", file);
    if (mode === "paste") formData.set("resumeText", resumeText);

    try {
      const res = await fetch("/api/analyze", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      setResult(data as AnalysisResult);
      // Best-effort save to history — silently no-ops if not signed in.
      fetch("/api/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          score: data.score,
          verdict: data.verdict,
          matchedCount: data.matchedKeywords.length,
          missingCount: data.missingKeywords.length,
          breakdown: data.checks,
        }),
      }).catch(() => {});
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch {
      setError("Network error. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Input panel */}
      <form onSubmit={handleSubmit} className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <div className="flex items-center justify-between">
            <label className="font-mono text-xs uppercase tracking-widest text-slate-soft">
              1. Your resume
            </label>
            <div className="flex gap-1 rounded-full bg-black/5 p-0.5 text-xs">
              {(["upload", "paste"] as ResumeMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`focus-ring rounded-full px-3 py-1 font-medium transition ${
                    mode === m ? "bg-ink text-white" : "text-slate-soft hover:text-ink"
                  }`}
                >
                  {m === "upload" ? "Upload file" : "Paste text"}
                </button>
              ))}
            </div>
          </div>

          {mode === "upload" ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                handleFile(e.dataTransfer.files?.[0]);
              }}
              className={`mt-3 flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-10 text-center transition ${
                dragOver ? "border-signal-pass bg-signal-pass/5" : "border-black/15"
              }`}
            >
              <input
                id="resume-file"
                type="file"
                accept=".pdf,.docx,.txt"
                className="sr-only"
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
              {file ? (
                <div className="space-y-2">
                  <p className="font-mono text-sm text-ink">{file.name}</p>
                  <button
                    type="button"
                    onClick={() => setFile(null)}
                    className="focus-ring text-xs text-slate-soft underline underline-offset-2 hover:text-ink"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <>
                  <p className="text-sm text-slate-soft">
                    Drag & drop your resume, or{" "}
                    <label htmlFor="resume-file" className="focus-ring cursor-pointer font-medium text-ink underline underline-offset-2">
                      browse files
                    </label>
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-soft/70">PDF, DOCX, or TXT — up to 5MB</p>
                </>
              )}
            </div>
          ) : (
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your full resume text here…"
              rows={10}
              className="focus-ring mt-3 w-full rounded-xl border border-black/15 p-3 text-sm text-ink placeholder:text-slate-soft/60"
            />
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="job-desc" className="font-mono text-xs uppercase tracking-widest text-slate-soft">
            2. Job description
          </label>
          <textarea
            id="job-desc"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the full job posting you're applying to…"
            rows={8}
            className="focus-ring mt-3 w-full rounded-xl border border-black/15 p-3 text-sm text-ink placeholder:text-slate-soft/60"
          />
        </div>

        {error && (
          <p className="mb-4 rounded-lg bg-signal-fail/10 px-3 py-2 text-sm text-signal-fail">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="focus-ring w-full rounded-xl bg-ink py-3 font-mono text-sm uppercase tracking-widest text-white transition hover:bg-ink/90 disabled:opacity-60"
        >
          {loading ? "Scanning…" : "Run ATS scan"}
        </button>
        <p className="mt-3 text-center text-xs text-slate-soft/70">
          Your resume text isn't stored. Only the score summary is saved if you sign in.
        </p>
      </form>

      {/* Results panel */}
      <div
        ref={resultsRef}
        className="relative overflow-hidden rounded-2xl border border-ink-line bg-ink-panel bg-scanlines p-6 text-white"
      >
        {loading && (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-signal-pass/20 to-transparent animate-sweep" />
        )}
        {!result && !loading && (
          <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-white/40">Standing by</p>
            <p className="mt-2 max-w-xs text-sm text-white/50">
              Run a scan to see your ATS score, matched keywords, and exactly what to fix.
            </p>
          </div>
        )}
        {loading && (
          <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
            <p className="font-mono text-sm uppercase tracking-widest text-signal-pass">Scanning resume…</p>
            <p className="mt-2 text-xs text-white/40">Extracting text, matching keywords, checking structure.</p>
          </div>
        )}
        {result && !loading && (
          <div className="space-y-6">
            <ScoreDial score={result.score} verdict={result.verdict} />
            <div>
              <h3 className="mb-1 font-mono text-xs uppercase tracking-widest text-white/50">Diagnostic readout</h3>
              <ul>
                {result.checks.map((c, i) => (
                  <CheckRow key={c.id} check={c} index={i} />
                ))}
              </ul>
            </div>
            <div className="space-y-4 border-t border-white/10 pt-4">
              <KeywordPills title="Matched keywords" terms={result.matchedKeywords} tone="pass" />
              <KeywordPills title="Missing keywords" terms={result.missingKeywords} tone="fail" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
