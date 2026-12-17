import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { latestRelease, versionLabel } from "@/lib/releases";
import { siteLinks } from "@/lib/site-links";

export const primaryButton =
  "inline-flex min-h-12 items-center justify-center rounded-lg bg-gold px-6 font-semibold text-ground transition duration-200 hover:-translate-y-0.5 hover:bg-gold-light";
export const secondaryButton =
  "inline-flex min-h-12 items-center justify-center rounded-lg border border-line px-6 font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:border-gold";

/** Bentuknya sama dengan assets/latara.svg di aplikasi. */
function LogoMark() {
  const bars = [
    { x: 140, y: 180, width: 280, color: "#dac38b", shift: "-60px" },
    { x: 40, y: 270, width: 400, color: "#f0eee9", shift: "60px" },
    { x: 100, y: 360, width: 320, color: "#f0eee9", shift: "-40px" },
  ];
  return (
    <svg viewBox="0 0 560 560" width={36} height={36} aria-hidden>
      <rect width={560} height={560} rx={140} fill="#0b0b0d" />
      {bars.map(({ x, y, width, color, shift }) => (
        <rect
          key={y}
          className="logo-bar"
          style={{ "--shift": shift } as React.CSSProperties}
          x={x}
          y={y}
          width={width}
          height={60}
          rx={30}
          fill={color}
        />
      ))}
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ground">
      <nav className="mx-auto flex h-16 max-w-6xl items-center gap-x-6 px-5" aria-label="Utama">
        <Link
          href="/"
          className="logo-link mr-auto flex items-center gap-2.5 font-display text-2xl text-gold"
        >
          <LogoMark />
          Latara
        </Link>
        <SiteNav />
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-10 text-sm text-muted">
        <p className="w-full sm:mr-auto sm:w-auto">
          Latara {versionLabel(latestRelease)} untuk Windows 11
        </p>
        {siteLinks.map((link) => (
          <Link key={link.href} href={link.href} className="py-3 hover:text-ink">
            {link.label}
          </Link>
        ))}
        <Link href="/download#lapor-bug" className="py-3 hover:text-ink">
          Lapor bug
        </Link>
      </div>
    </footer>
  );
}

export function PageTitle({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="pt-16 pb-10 sm:pt-24">
      <h1 className="font-display text-5xl leading-none sm:text-6xl">{title}</h1>
      <p className="mt-5 max-w-[60ch] text-lg text-muted">{children}</p>
    </div>
  );
}
