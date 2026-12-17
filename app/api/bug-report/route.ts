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
  if (!isFromThisSite(request)) return failure("Laporan ditolak.", 403);

  const rawBody = await request.text();
  if (rawBody.length > maxRequestLength) return failure("Laporannya kepanjangan.", 413);

  let form: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(rawBody);
    if (typeof parsed !== "object" || parsed === null) throw new Error("bukan objek");
    form = parsed as Record<string, unknown>;
  } catch {
    return failure("Laporannya nggak terbaca.", 400);
  }

  // Bot diberi jawaban berhasil supaya tidak mencoba cara lain.
  if (readText(form, botTrapField)) return Response.json({ sent: true });

  const description = readText(form, "description");
  const steps = readText(form, "steps");
  const device = readText(form, "device");
  const replyEmail = readText(form, "replyEmail");

  if (!description) return failure("Ceritain dulu apa yang terjadi, ya.", 400);
  if (
    description.length > bugReportLimits.description ||
    steps.length > bugReportLimits.steps ||
    device.length > bugReportLimits.device ||
    replyEmail.length > bugReportLimits.replyEmail
  ) {
    return failure("Laporannya kepanjangan.", 400);
  }
  if (replyEmail && !emailPattern.test(replyEmail)) {
    return failure("Cek lagi alamat emailmu, ya.", 400);
  }

  const { SMTP_USER, SMTP_PASSWORD, BUG_REPORT_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASSWORD || !BUG_REPORT_TO) {
    console.error("SMTP_USER, SMTP_PASSWORD, atau BUG_REPORT_TO belum diisi.");
    return failure("Laporanmu belum terkirim. Coba lagi nanti, ya.", 503);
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
      from: { name: "Laporan Bug Latara", address: SMTP_USER },
      to: BUG_REPORT_TO,
      replyTo: replyEmail || undefined,
      subject: `Laporan bug Latara ${versionLabel(latestRelease)}`,
      text: [
        `Apa yang terjadi:\n${description}`,
        `Langkah sampai bug-nya muncul:\n${steps || "-"}`,
        `Laptop dan kartu grafis:\n${device || "-"}`,
        `Email pelapor:\n${replyEmail || "-"}`,
      ].join("\n\n"),
    });
  } catch (error) {
    console.error("Laporan bug gagal dikirim:", error instanceof Error ? error.message : error);
    return failure("Laporanmu belum terkirim. Coba lagi nanti, ya.", 502);
  }
  return Response.json({ sent: true });
}
