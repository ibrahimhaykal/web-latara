import { ScrollReveal } from "@/components/scroll-reveal";

/** Dibuat ulang tiap pindah halaman, jadi animasi masuknya ikut diputar lagi. */
export default function PageTemplate({ children }: { children: React.ReactNode }) {
  return (
    <div className="page-enter">
      {children}
      <ScrollReveal />
    </div>
  );
}
