import { releases } from "@/lib/releases";

export const dynamic = "force-static";

/**
 * Dibaca aplikasi Latara (0.3.3 ke atas) untuk memperbarui dirinya sendiri.
 * Tiga baris: versi, alamat installer di GitHub Releases, SHA-256. Formatnya jangan diubah.
 */
export function GET() {
  const publishedRelease = releases.find(({ installerUrl }) => installerUrl);
  const body = publishedRelease
    ? `${publishedRelease.version}\n${publishedRelease.installerUrl}\n${publishedRelease.sha256}\n`
    : "";
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
