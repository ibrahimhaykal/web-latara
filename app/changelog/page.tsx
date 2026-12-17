import type { Metadata } from "next";
import { PageTitle } from "@/components/site-frame";
import { formatReleaseDate, releases, versionLabel } from "@/lib/releases";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Riwayat versi dan perubahan Latara.",
};

export default function ChangelogPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24">
      <PageTitle title="Apa yang baru?">
        Semua fitur baru dan perbaikan di Latara, dari yang paling baru.
      </PageTitle>
      {releases.map((release) => (
        <article
          key={release.version}
          className="reveal grid gap-6 border-t border-line py-10 md:grid-cols-[14rem_1fr]"
        >
          <header>
            <h2 className="font-display text-4xl text-gold">{versionLabel(release)}</h2>
            <p className="mt-1 text-muted">{formatReleaseDate(release.date)}</p>
          </header>
          <div className="space-y-8">
            {Object.entries(release.changes).map(([kind, items]) => (
              <section key={kind}>
                <h3 className="inline-block rounded-full border border-line px-3 py-1 text-sm font-semibold text-gold">
                  {kind}
                </h3>
                <ul className="mt-4 list-disc space-y-3 pl-5 text-lg marker:text-gold">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
