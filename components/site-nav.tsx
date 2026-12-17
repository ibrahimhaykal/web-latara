"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteLinks } from "@/lib/site-links";

/** `true` selama bagian itu melewati tengah layar di halamannya. */
function useIsSectionActive(pathname: string, page: string, sectionId: string) {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const section = pathname === page ? document.getElementById(sectionId) : null;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setIsActive(entry.isIntersecting), {
      rootMargin: "-45% 0px -45% 0px",
    });
    observer.observe(section);
    return () => {
      observer.disconnect();
      setIsActive(false);
    };
  }, [pathname, page, sectionId]);

  return isActive;
}

export function SiteNav() {
  const pathname = usePathname();
  const isFeatureSectionActive = useIsSectionActive(pathname, "/", "features");
  const isBugReportActive = useIsSectionActive(pathname, "/download", "report-bug");
  const isDownloadPage = pathname === "/download";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const closeOnOutsidePress = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!menuRef.current?.contains(target) && !menuButtonRef.current?.contains(target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePress);
    };
  }, [isMenuOpen]);

  const currentValue = (href: string) => {
    if (href === "/#features") return isFeatureSectionActive ? "location" : undefined;
    if (href === "/download#report-bug") return isBugReportActive ? "location" : undefined;
    return pathname === href ? "page" : undefined;
  };

  return (
    <>
      {siteLinks.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={currentValue(href)}
          className="nav-link hidden py-3 text-sm text-muted transition-colors hover:text-ink aria-[current]:text-gold sm:block"
        >
          {label}
        </Link>
      ))}
      <Link
        href="/download"
        aria-current={isDownloadPage ? "page" : undefined}
        className="inline-flex min-h-11 items-center rounded-lg border border-gold bg-gold px-4 text-sm font-semibold text-ground transition-colors hover:bg-gold-light aria-[current]:bg-transparent aria-[current]:text-gold"
      >
        Download
      </Link>
      <button
        ref={menuButtonRef}
        type="button"
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="menu-button -mr-2 -ml-3 grid size-11 cursor-pointer place-items-center rounded-lg sm:hidden"
      >
        <svg
          viewBox="0 0 24 24"
          width={26}
          height={26}
          strokeWidth={2.5}
          strokeLinecap="round"
          aria-hidden
        >
          <path d="M8 6h12" className="stroke-gold" />
          <path d="M4 12h16" className="stroke-ink" />
          <path d="M6 18h14" className="stroke-ink" />
        </svg>
      </button>
      <div
        ref={menuRef}
        id="mobile-menu"
        data-open={isMenuOpen}
        className="mobile-menu absolute inset-x-0 top-full border-b border-line bg-ground px-5 pb-4 sm:hidden"
      >
        {siteLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={currentValue(href)}
            onClick={() => setIsMenuOpen(false)}
            className="flex min-h-14 items-center border-b border-line text-lg last:border-0 aria-[current]:text-gold"
          >
            {label}
          </Link>
        ))}
      </div>
    </>
  );
}
