import type { Metadata } from "next";
import { PageTitle } from "@/components/site-frame";

export const metadata: Metadata = {
  title: "Panduan",
  description: "Cara memasang wallpaper, mengatur efek, dan mengatasi masalah di Latara.",
};

const guides = [
  {
    title: "Pasang wallpaper pertamamu",
    steps: [
      "Buka Latara, lalu seret video, GIF, atau fotomu ke sana. Bisa juga lewat tombol Tambah wallpaper.",
      "Klik wallpaper yang kamu suka.",
      "Klik Pasang. Mau di satu layar aja? Pilih Per monitor dulu.",
    ],
  },
  {
    title: "Nyalakan efek dan irama musik",
    steps: [
      "Klik wallpapernya, lalu klik Atur.",
      "Mau hujan atau salju? Pilih di bagian Efek.",
      "Mau ikut irama? Pilih Denyut atau Spektrum di Reaksi musik, lalu atur seberapa heboh di Kekuatan reaksi.",
    ],
  },
  {
    title: "Ganti wallpaper otomatis",
    steps: [
      "Klik Settings di kanan atas.",
      "Pilih mau ganti tiap berapa lama, dari 5 menit sampai 1 jam.",
      "Nyalakan Urutan acak biar ada kejutan, atau Favorit saja biar yang muncul cuma pilihanmu.",
    ],
  },
  {
    title: "Balik ke wallpaper Windows",
    steps: ["Klik Reset ke Windows di panel kiri. Tenang, koleksi dan pengaturanmu tetap aman."],
  },
];

const questions = [
  {
    question: "Gimana cara memperbarui Latara?",
    answer:
      "Kalau ada versi baru, kabarnya muncul di bagian atas galeri. Klik Lihat pembaruan, download installernya, lalu pasang seperti biasa. Koleksi dan pengaturanmu tetap aman.",
  },
  {
    question: "Kalau galerinya ditutup, wallpapernya tetap jalan?",
    answer:
      "Tetap jalan. Kalau mau benar-benar menutup Latara, klik kanan ikonnya di dekat jam, lalu pilih Keluar.",
  },
  {
    question: "Kok wallpapernya berhenti sendiri?",
    answer:
      "Memang sengaja, biar hemat baterai. Latara berhenti saat wallpapernya tertutup aplikasi lain atau layar dikunci, lalu lanjut lagi saat desktop terlihat.",
  },
  {
    question: "Kok videoku nggak bisa dipasang?",
    answer:
      "Kemungkinan Windows kamu belum bisa memutar format itu. Ubah videonya ke MP4 (H.264), lalu coba pasang lagi.",
  },
  {
    question: "Gimana cara menghapus Latara?",
    answer:
      "Matikan Nyalakan bersama Windows di Settings Latara. Lalu buka Settings Windows, pilih Apps, Installed apps. Cari Latara, lalu pilih Uninstall. Koleksi wallpapermu tetap tersimpan di laptop.",
  },
];

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24">
      <PageTitle title="Panduan">
        Baru pertama pakai Latara? Mulai dari sini. Cuma beberapa klik, kok.
      </PageTitle>
      <div className="grid gap-x-12 md:grid-cols-2">
        {guides.map(({ title, steps }) => (
          <section key={title} className="reveal border-t border-line py-8">
            <h2 className="text-xl font-semibold">{title}</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-muted marker:text-gold">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <h2 className="pt-12 pb-6 font-display text-4xl">Yang sering ditanyakan</h2>
      <div className="border-b border-line">
        {questions.map(({ question, answer }) => (
          // `name` yang sama membuat hanya satu jawaban terbuka dalam satu waktu.
          <details key={question} name="faq" className="faq reveal border-t border-line">
            <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-4 text-lg font-semibold transition-colors hover:text-gold">
              {question}
              <svg
                viewBox="0 0 24 24"
                width={22}
                height={22}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                className="faq-arrow shrink-0 text-gold"
                aria-hidden
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="max-w-[65ch] pb-6 leading-relaxed text-muted">{answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
