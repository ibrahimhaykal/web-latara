import type { Metadata } from "next";
import Link from "next/link";
import { BugReportForm } from "@/components/bug-report-form";
import { PageTitle, primaryButton, secondaryButton } from "@/components/site-frame";
import { formatReleaseDate, latestRelease, mainFeatures, versionLabel } from "@/lib/releases";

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
  const { date, installerUrl, installerSize, sha256 } = latestRelease;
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
              <a
                href={installerUrl}
                data-umami-event="download-installer"
                data-umami-event-version={latestRelease.version}
                className={`${primaryButton} mt-6`}
              >
                Download gratis
              </a>
              <p className="mt-4 text-sm text-muted">
                Smart App Control di laptopmu menyala?{" "}
                <a href="#peringatan-windows" className="text-gold hover:underline">
                  Baca ini dulu
                </a>
              </p>
              <h3 className="mt-8 text-sm font-semibold">SHA-256</h3>
              <p className="mt-1 font-mono text-sm break-all text-muted">{sha256}</p>
            </>
          ) : (
            <p className="mt-6 rounded-lg border border-line bg-card p-4">
              Versi ini masih kami uji. Tombol download-nya muncul di sini setelah siap, ya.
            </p>
          )}
        </div>
        <div>
          <h2 className="text-lg font-semibold">Yang bisa kamu coba</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted marker:text-gold">
            {mainFeatures.map((highlight) => (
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

      <section id="peringatan-windows" className="scroll-mt-16 pt-16">
        <h2 className="font-display text-4xl">Muncul peringatan dari Windows?</h2>
        <div className="mt-4 max-w-[65ch] space-y-4 leading-relaxed text-muted">
          <p>
            Itu karena Latara belum punya tanda tangan digital, jadi Windows belum mengenali
            pembuatnya. Kami nggak menaruh virus di Latara, tapi kamu nggak harus langsung percaya.
            Cek sendiri installernya di{" "}
            <a
              href={`https://www.virustotal.com/gui/file/${sha256}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              VirusTotal
            </a>
            , lalu cocokkan kode SHA-256-nya dengan yang ada di halaman ini.
          </p>
          <h3 className="pt-2 text-lg font-semibold text-ink">Kalau diblokir Smart App Control</h3>
          <p>
            Latara baru bisa dipasang kalau Smart App Control dimatikan. Pilihannya ada di kamu.
            Pengaturannya ada di Windows Security, bagian App &amp; browser control.
          </p>
          <p>
            Sebelum mematikannya, ingat dua hal: perlindungan ini berhenti untuk semua aplikasi,
            bukan cuma Latara. Di beberapa versi Windows, kamu juga perlu reset laptop untuk
            menyalakannya lagi. Kalau ragu, biarkan tetap menyala dan tunggu versi Latara yang sudah
            ditandatangani.
          </p>
        </div>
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
