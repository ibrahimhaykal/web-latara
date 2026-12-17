import nodemailer from "nodemailer";
import { botTrapField, bugReportLimits } from "@/lib/bug-report";
import { latestRelease, versionLabel } from "@/lib/releases";

export const runtime = "nodejs";

const maxRequestLength = 20_000;
const emailPattern = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

function failure(message: string, status: number) {
  return Response.json({ message }, { status });
}

function readText(form: Record<string, unknown>, name: string) {
  const value = form[name];
  return typeof value === "string" ? value.trim() : "";
}

function isFromThisSite(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin)) return false;
  return new URL(origin).host === request.headers.get("host");
}

export async function POST(request: Request) {
  if (!isFromThisSite(request)) return failure("Report rejected.", 403);

  const rawBody = await request.text();
  if (rawBody.length > maxRequestLength) return failure("Your report is too long.", 413);

  let form: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(rawBody);
    if (typeof parsed !== "object" || parsed === null) throw new Error("not an object");
    form = parsed as Record<string, unknown>;
  } catch {
    return failure("We couldn't read your report.", 400);
  }

  // Bot diberi jawaban berhasil supaya tidak mencoba cara lain.
  if (readText(form, botTrapField)) return Response.json({ sent: true });

  const description = readText(form, "description");
  const steps = readText(form, "steps");
  const device = readText(form, "device");
  const replyEmail = readText(form, "replyEmail");

  if (!description) return failure("Tell us what happened first.", 400);
  if (
    description.length > bugReportLimits.description ||
    steps.length > bugReportLimits.steps ||
    device.length > bugReportLimits.device ||
    replyEmail.length > bugReportLimits.replyEmail
  ) {
    return failure("Your report is too long.", 400);
  }
  if (replyEmail && !emailPattern.test(replyEmail)) {
    return failure("Check your email address.", 400);
  }

  const { SMTP_USER, SMTP_PASSWORD, BUG_REPORT_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASSWORD || !BUG_REPORT_TO) {
    console.error("SMTP_USER, SMTP_PASSWORD, or BUG_REPORT_TO is not set.");
    return failure("Your report wasn't sent. Try again later.", 503);
  }

  const gmail = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    // Google menampilkan App Password dengan spasi.
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD.replace(/\s/g, "") },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 8_000,
  });

  try {
    await gmail.sendMail({
      from: { name: "Latara Bug Report", address: SMTP_USER },
      to: BUG_REPORT_TO,
      replyTo: replyEmail || undefined,
      subject: `Latara bug report ${versionLabel(latestRelease)}`,
      text: [
        `What happened:\n${description}`,
        `Steps:\n${steps || "-"}`,
        `PC and graphics card:\n${device || "-"}`,
        `Reporter email:\n${replyEmail || "-"}`,
      ].join("\n\n"),
    });
  } catch (error) {
    console.error("Could not send the bug report:", error instanceof Error ? error.message : error);
    return failure("Your report wasn't sent. Try again later.", 502);
  }
  return Response.json({ sent: true });
}
