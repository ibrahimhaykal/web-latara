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
          <ul className="list-disc space-y-3 pl-5 text-lg marker:text-gold">
            {release.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
