import { releases } from "@/lib/releases";

export const dynamic = "force-static";

/** Dibaca aplikasi Latara untuk pemberitahuan versi baru. Alamat dan formatnya jangan diubah. */
export function GET() {
  const publishedRelease = releases.find(({ installerUrl }) => installerUrl);
  return new Response(`${publishedRelease?.version ?? "0.0.0"}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
