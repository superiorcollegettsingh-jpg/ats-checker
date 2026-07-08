import mammoth from "mammoth";

export class UnsupportedFileError extends Error {}

/**
 * Extracts plain text from a resume file buffer.
 * Supports .pdf, .docx, and .txt. Anything else is rejected early
 * so the user gets an actionable error instead of a garbled parse.
 */
export async function extractResumeText(file: {
  buffer: Buffer;
  mimeType: string;
  filename: string;
}): Promise<string> {
  const ext = file.filename.split(".").pop()?.toLowerCase();

  if (ext === "pdf" || file.mimeType === "application/pdf") {
    const pdfParse = (await import("pdf-parse")).default;
    const result = await pdfParse(file.buffer);
    return result.text;
  }

  if (
    ext === "docx" ||
    file.mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    const result = await mammoth.extractRawText({ buffer: file.buffer });
    return result.value;
  }

  if (ext === "txt" || file.mimeType === "text/plain") {
    return file.buffer.toString("utf-8");
  }

  throw new UnsupportedFileError(
    `Unsupported file type ".${ext ?? "unknown"}". Upload a .pdf, .docx, or .txt resume.`
  );
}
