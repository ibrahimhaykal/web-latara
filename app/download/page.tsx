import type { Metadata } from "next";
import Link from "next/link";
import { BugReportForm } from "@/components/bug-report-form";
import { PageTitle, primaryButton, secondaryButton } from "@/components/site-frame";
import { formatReleaseDate, latestRelease, versionLabel } from "@/lib/releases";

export const metadata: Metadata = {
  title: "Download",
  description: "Download installer Latara untuk Windows 11 64-bit.",
};

const requirements = [
  { name: "Windows", value: "Windows 11 64-bit" },
  { name: "Grafis", value: "Mendukung DirectX 12" },
  { name: "Hak akses", value: "Nggak perlu akun administrator" },
  {
    name: "Video",
    value: "Paling aman pakai MP4 (H.264). Format lain tergantung codec yang ada di Windows kamu.",
  },
];

export default function DownloadPage() {
  const { date, installerUrl, installerSize, sha256, highlights } = latestRelease;
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24">
      <PageTitle title="Download Latara">
        Gratis, ukurannya kecil, dan langsung bisa dipakai.
      </PageTitle>

      <section className="grid gap-10 rounded-2xl border border-line bg-panel p-6 sm:p-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold">Latara {versionLabel(latestRelease)}</h2>
          <p className="mt-1 text-muted">
            {formatReleaseDate(date)} · Installer Windows · {installerSize}
          </p>
          {latestRelease.isBeta && (
            <p className="mt-4 max-w-[50ch] text-muted">
              Versi ini masih eksperimental, jadi mungkin ada bug.{" "}
              <a href="#lapor-bug" className="text-gold hover:underline">
                Nemu bug? Kabari kami
              </a>
            </p>
          )}
          {installerUrl ? (
            <>
              <a href={installerUrl} className={`${primaryButton} mt-6`}>
                Download gratis
              </a>
              <h3 className="mt-8 text-sm font-semibold">SHA-256</h3>
              <p className="mt-1 font-mono text-sm break-all text-muted">{sha256}</p>
            </>
          ) : (
            <p className="mt-6 rounded-lg border border-line bg-card p-4">
              Sebentar lagi, ya. Versi pertamanya masih kami siapkan.
            </p>
          )}
        </div>
        <div>
          <h2 className="text-lg font-semibold">Yang bisa kamu coba</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted marker:text-gold">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <Link href="/changelog" className="mt-4 inline-block py-2 text-gold hover:underline">
            Lihat semua perubahan
          </Link>
        </div>
      </section>

      <section className="pt-16">
        <h2 className="font-display text-4xl">Cek dulu laptopmu</h2>
        <dl className="mt-6">
          {requirements.map(({ name, value }) => (
            <div
              key={name}
              className="grid gap-1 border-t border-line py-4 sm:grid-cols-[12rem_1fr]"
            >
              <dt className="text-muted">{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="pt-16">
        <h2 className="font-display text-4xl">Muncul peringatan dari Windows?</h2>
        <p className="mt-4 max-w-[65ch] leading-relaxed text-muted">
          Itu karena Latara belum punya tanda tangan digital, jadi Windows belum mengenali
          pembuatnya. Pastikan kamu download dari halaman ini dan kode SHA-256-nya sama. Kalau Smart
          App Control memblokir installernya, jangan dimatikan demi Latara, ya. Tunggu versi yang
          sudah ditandatangani.
        </p>
      </section>

      <section id="lapor-bug" className="scroll-mt-16 pt-16">
        <h2 className="font-display text-4xl">Nemu bug?</h2>
        <p className="mt-4 max-w-[65ch] leading-relaxed text-muted">
          Ceritain di sini, ya. Laporanmu langsung masuk ke email kami.
        </p>
        <BugReportForm buttonClassName={secondaryButton} />
      </section>
    </div>
  );
}
