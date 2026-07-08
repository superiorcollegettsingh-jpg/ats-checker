import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const saveSchema = z.object({
  jobTitle: z.string().trim().max(200).optional().nullable(),
  score: z.number().int().min(0).max(100),
  verdict: z.enum(["strong", "workable", "at-risk"]),
  matchedCount: z.number().int().min(0),
  missingCount: z.number().int().min(0),
  breakdown: z.unknown(),
});

export async function GET() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Sign in to view scan history." }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("scans")
    .select("id, job_title, score, verdict, matched_count, missing_count, created_at")
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    console.error("[/api/history GET]", error);
    return NextResponse.json({ error: "Couldn't load scan history." }, { status: 500 });
  }

  return NextResponse.json({ scans: data }, { status: 200 });
}

export async function POST(req: NextRequest) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    // Not an error: anonymous users can still use the tool, just without history.
    return NextResponse.json({ saved: false, reason: "not_authenticated" }, { status: 200 });
  }

  const body = await req.json().catch(() => null);
  const parsed = saveSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid scan payload." }, { status: 400 });
  }

  const { error } = await supabase.from("scans").insert({
    user_id: user.id,
    job_title: parsed.data.jobTitle ?? null,
    score: parsed.data.score,
    verdict: parsed.data.verdict,
    matched_count: parsed.data.matchedCount,
    missing_count: parsed.data.missingCount,
    breakdown: parsed.data.breakdown,
  });

  if (error) {
    console.error("[/api/history POST]", error);
    return NextResponse.json({ error: "Couldn't save scan to history." }, { status: 500 });
  }

  return NextResponse.json({ saved: true }, { status: 201 });
}
