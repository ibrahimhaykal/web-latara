"use client";

import { useEffect } from "react";

/** Jeda antar elemen yang masuk layar bersamaan, misalnya kotak dalam satu baris grid. */
const STAGGER_MILLISECONDS = 140;

/**
 * Memutar animasi semua elemen `.reveal` saat masuk layar.
 * Elemen baru disembunyikan di sini, jadi isinya tetap terlihat kalau JavaScript gagal dimuat.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements = [...document.querySelectorAll<HTMLElement>(".reveal")];
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          const element = target as HTMLElement;
          if (isIntersecting) {
            if (element.dataset.reveal !== "hidden") continue;
            element.style.setProperty("--reveal-delay", `${order * STAGGER_MILLISECONDS}ms`);
            element.dataset.reveal = "shown";
            order += 1;
          } else if (boundingClientRect.top > innerHeight) {
            // Sudah digulir balik ke atas, jadi animasinya bisa diputar lagi.
            element.style.setProperty("--reveal-delay", "0ms");
            element.dataset.reveal = "hidden";
          }
        }
      },
      { threshold: [0, 0.2] },
    );
    for (const element of elements) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return null;
}
