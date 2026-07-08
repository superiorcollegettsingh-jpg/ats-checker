import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { analyzeResume } from "@/lib/ats/scoring";
import { extractResumeText, UnsupportedFileError } from "@/lib/ats/parser";

export const runtime = "nodejs";

const jobDescriptionSchema = z
  .string()
  .trim()
  .min(50, "Paste the full job description (at least 50 characters) for an accurate match.")
  .max(20000, "Job description is too long — trim it to the core responsibilities and requirements.");

const resumeTextSchema = z
  .string()
  .trim()
  .min(50, "Resume text looks too short to analyze — paste your full resume.")
  .max(50000, "Resume text is too long.");

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5MB

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const jobDescriptionRaw = form.get("jobDescription");
    const resumeTextRaw = form.get("resumeText");
    const file = form.get("resumeFile");

    const jobDescriptionParse = jobDescriptionSchema.safeParse(jobDescriptionRaw);
    if (!jobDescriptionParse.success) {
      return NextResponse.json(
        { error: jobDescriptionParse.error.issues[0]?.message ?? "Invalid job description." },
        { status: 400 }
      );
    }
    const jobDescription = jobDescriptionParse.data;

    let resumeText: string;

    if (file instanceof File) {
      if (file.size === 0) {
        return NextResponse.json({ error: "The uploaded resume file is empty." }, { status: 400 });
      }
      if (file.size > MAX_FILE_BYTES) {
        return NextResponse.json({ error: "Resume file must be under 5MB." }, { status: 400 });
      }
      const buffer = Buffer.from(await file.arrayBuffer());
      try {
        resumeText = await extractResumeText({
          buffer,
          mimeType: file.type,
          filename: file.name,
        });
      } catch (err) {
        if (err instanceof UnsupportedFileError) {
          return NextResponse.json({ error: err.message }, { status: 400 });
        }
        return NextResponse.json(
          { error: "Couldn't read that file. It may be corrupted, password-protected, or a scanned image without selectable text." },
          { status: 400 }
        );
      }
    } else {
      const resumeTextParse = resumeTextSchema.safeParse(resumeTextRaw);
      if (!resumeTextParse.success) {
        return NextResponse.json(
          { error: resumeTextParse.error.issues[0]?.message ?? "Invalid resume text." },
          { status: 400 }
        );
      }
      resumeText = resumeTextParse.data;
    }

    if (resumeText.trim().length < 50) {
      return NextResponse.json(
        { error: "Couldn't extract enough text from that resume. If it's a scanned image, paste the text instead." },
        { status: 400 }
      );
    }

    const result = analyzeResume(resumeText, jobDescription);
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    console.error("[/api/analyze]", err);
    return NextResponse.json(
      { error: "Something went wrong analyzing your resume. Please try again." },
      { status: 500 }
    );
  }
}
