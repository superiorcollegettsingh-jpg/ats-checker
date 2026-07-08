import { redirect } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/");

  const { data: scans } = await supabase
    .from("scans")
    .select("id, job_title, score, verdict, matched_count, missing_count, created_at")
    .order("created_at", { ascending: false })
    .limit(50);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="font-display text-3xl font-semibold">Your scan history</h1>
        <p className="mt-2 text-sm text-slate-soft">Signed in as {user.email}.</p>

        {!scans || scans.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-black/15 p-10 text-center">
            <p className="text-sm text-slate-soft">No scans yet. Run one from the homepage — it'll show up here.</p>
          </div>
        ) : (
          <ul className="mt-8 divide-y divide-black/10 rounded-xl border border-black/10 bg-white">
            {scans.map((s) => (
              <li key={s.id} className="flex items-center justify-between px-5 py-4">
                <div>
                  <p className="font-medium">{s.job_title ?? "Untitled scan"}</p>
                  <p className="mt-0.5 text-xs text-slate-soft">
                    {new Date(s.created_at).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}{" "}
                    · {s.matched_count} matched · {s.missing_count} missing
                  </p>
                </div>
                <span className="font-mono text-lg tabular-nums">{s.score}</span>
              </li>
            ))}
          </ul>
        )}
      </main>
      <Footer />
    </>
  );
}
