import type { Metadata } from "next";
import Link from "next/link";
import { BugReportForm } from "@/components/bug-report-form";
import { PageTitle, primaryButton, secondaryButton } from "@/components/site-frame";
import { formatReleaseDate, latestRelease, mainFeatures, versionLabel } from "@/lib/releases";

export const metadata: Metadata = {
  title: "Download",
  description: "Download the Latara installer for Windows 11 64-bit.",
};

const requirements = [
  { name: "Windows", value: "Windows 11 64-bit" },
  { name: "Graphics", value: "DirectX 12 support" },
  { name: "Permissions", value: "No administrator account needed" },
  {
    name: "Video",
    value: "MP4 (H.264) works best. Other formats depend on the codecs in your Windows.",
  },
];

export default function DownloadPage() {
  const { date, installerUrl, installerSize, sha256 } = latestRelease;
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24">
      <PageTitle title="Download Latara">
        Free, small, and ready to use right away.
      </PageTitle>

      <section className="grid gap-10 rounded-2xl border border-line bg-panel p-6 sm:p-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold">Latara {versionLabel(latestRelease)}</h2>
          <p className="mt-1 text-muted">
            {formatReleaseDate(date)} · Windows installer · {installerSize}
          </p>
          {latestRelease.isBeta && (
            <p className="mt-4 max-w-[50ch] text-muted">
              This version is still experimental, so you may run into bugs.{" "}
              <a href="#report-bug" className="text-gold hover:underline">
                Found one? Tell us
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
                Download for free
              </a>
              <p className="mt-4 text-sm text-muted">
                Is Smart App Control on?{" "}
                <a href="#windows-warning" className="text-gold hover:underline">
                  Read this first
                </a>
              </p>
              <h3 className="mt-8 text-sm font-semibold">SHA-256</h3>
              <p className="mt-1 font-mono text-sm break-all text-muted">{sha256}</p>
            </>
          ) : (
            <p className="mt-6 rounded-lg border border-line bg-card p-4">
              We&apos;re still testing this version. The download button will appear here when it&apos;s ready.
            </p>
          )}
        </div>
        <div>
          <h2 className="text-lg font-semibold">What you can try</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted marker:text-gold">
            {mainFeatures.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <Link href="/changelog" className="mt-4 inline-block py-2 text-gold hover:underline">
            See all changes
          </Link>
        </div>
      </section>

      <section className="pt-16">
        <h2 className="font-display text-4xl">Check your PC first</h2>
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

      <section id="windows-warning" className="scroll-mt-16 pt-16">
        <h2 className="font-display text-4xl">Seeing a Windows warning?</h2>
        <div className="mt-4 max-w-[65ch] space-y-4 leading-relaxed text-muted">
          <p>
            Latara doesn&apos;t have a digital signature yet, so Windows can&apos;t verify who made it.
            There&apos;s no virus in Latara, but you don&apos;t have to take our word for it. Check the
            installer yourself on{" "}
            <a
              href={`https://www.virustotal.com/gui/file/${sha256}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              VirusTotal
            </a>
            , then compare its SHA-256 code with the one on this page.
          </p>
          <h3 className="pt-2 text-lg font-semibold text-ink">If Smart App Control blocks it</h3>
          <p>
            Latara can only be installed with Smart App Control turned off. That choice is yours. You can
            find it in Windows Security, under App &amp; browser control.
          </p>
          <p>
            Before you turn it off, keep two things in mind. The protection stops for every app, not just
            Latara. On some versions of Windows, you also need to reset your PC to turn it back on. If
            you&apos;re unsure, leave it on and wait for a signed version of Latara.
          </p>
        </div>
      </section>

      <section id="report-bug" className="scroll-mt-16 pt-16">
        <h2 className="font-display text-4xl">Found a bug?</h2>
        <p className="mt-4 max-w-[65ch] leading-relaxed text-muted">
          Tell us about it here. Your report goes straight to our inbox.
        </p>
        <BugReportForm buttonClassName={secondaryButton} />
      </section>
    </div>
  );
}
