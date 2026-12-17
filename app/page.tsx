import Image from "next/image";
import Link from "next/link";
import { primaryButton, secondaryButton } from "@/components/site-frame";
import { SectionTitle } from "@/components/section-title";
import { WallpaperDemo } from "@/components/wallpaper-demo";
import { latestRelease, versionLabel } from "@/lib/releases";

const features = [
  {
    title: "Jadikan video favoritmu wallpaper",
    description: "GIF dan foto juga bisa. Tinggal seret filenya ke Latara, klik Pasang, selesai.",
  },
  {
    title: "Ikut irama lagumu",
    description: "Putar lagu, wallpapermu ikut berdenyut. Mau kalem atau heboh, kamu yang atur.",
  },
  {
    title: "Tambah hujan atau salju",
    description: "Foto biasa pun jadi terasa hidup. Gambarnya juga bisa ikut arah mouse kamu.",
  },
  {
    title: "Beda monitor, beda wallpaper",
    description:
      "Punya dua layar? Samakan semuanya, atau pilih wallpaper sendiri untuk tiap layar.",
  },
  {
    title: "Atur sampai pas",
    description:
      "Terlalu terang? Terlalu cepat? Geser sedikit, beres. Latara ingat pengaturan tiap wallpaper.",
  },
  {
    title: "Ganti suasana otomatis",
    description:
      "Biar nggak bosan, wallpaper bisa berganti sendiri, dari tiap 5 menit sampai tiap 1 jam.",
  },
];

const measurements = [
  { value: "100–140 MB", label: "RAM yang dipakai saat video 1080p jalan di dua monitor" },
  { value: "< 1%", label: "CPU yang dipakai saat video itu jalan" },
  { value: "< 10 MB", label: "RAM yang dipakai setelah wallpaper tertutup lebih dari satu menit" },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-5">
      <section className="hero pt-16 pb-10 sm:pt-24">
        <h1 className="font-display text-[clamp(3rem,9vw,5.5rem)] leading-[0.98] text-balance">
          Desktop lebih <em className="text-gold">hidup</em>, tanpa bikin berat.
        </h1>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted">
          Pasang video, GIF, atau foto favoritmu jadi wallpaper hidup. Tambah hujan, salju, atau
          biarkan ikut irama lagu yang kamu putar.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/download" className={primaryButton}>
            Download Latara
          </Link>
          <Link href="#fitur" className={secondaryButton}>
            Jelajahi fitur
          </Link>
        </div>
        <p className="mt-5 text-sm text-muted">
          Untuk Windows 11 64-bit · Versi {versionLabel(latestRelease)}
        </p>
      </section>

      <WallpaperDemo />

      <section id="fitur" className="pt-24 sm:pt-32">
        <SectionTitle>Desktop kamu, cara kamu</SectionTitle>
        <dl className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, description }) => (
            <div
              key={title}
              className="reveal border-t border-line py-6 transition-colors duration-300 hover:border-gold"
            >
              <dt className="text-lg font-semibold">{title}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="pt-20 sm:pt-28">
        <SectionTitle>Pilih, klik, terpasang</SectionTitle>
        <p className="reveal mt-4 max-w-[60ch] text-lg text-muted">
          Semua wallpapermu ada di satu tempat. Lihat dulu pratinjaunya, klik Pasang kalau sudah
          cocok, lalu tutup galerinya. Wallpapermu tetap jalan.
        </p>
        <Image
          src="/img/galeri-0.1.0.png"
          alt="Galeri Latara: daftar monitor dan pratinjau di kiri, koleksi wallpaper di kanan"
          width={1550}
          height={950}
          sizes="(min-width: 1152px) 1112px, 100vw"
          className="tilt-up mt-8 h-auto w-full rounded-xl border border-line"
        />
      </section>

      <section className="pt-24 sm:pt-32">
        <SectionTitle>Wallpaper hidup, tanpa bikin komputer terasa berat</SectionTitle>
        <dl className="mt-10 grid gap-8 sm:grid-cols-3">
          {measurements.map(({ value, label }) => (
            <div key={label} className="reveal flex flex-col-reverse justify-end">
              <dt className="mt-2 max-w-[28ch] text-muted">{label}</dt>
              <dd className="font-display text-6xl text-gold">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-sm text-muted">
          Kamu lagi buka aplikasi lain? Latara otomatis berhenti dulu, lalu lanjut saat desktop
          terlihat lagi. Angka di atas kami ukur di satu laptop Windows 11 dengan galeri tertutup,
          jadi hasil di laptopmu bisa berbeda.
        </p>
      </section>

      <section className="reveal my-24 rounded-2xl border border-line bg-panel p-8 sm:my-32 sm:p-14">
        <SectionTitle>Yang di laptopmu, tetap di laptopmu</SectionTitle>
        <p className="reveal mt-4 max-w-[62ch] text-lg leading-relaxed text-muted">
          Nggak perlu bikin akun. Internet cuma dipakai buat cek versi baru, paling sering sekali
          sehari, dan bisa kamu matikan di Settings. Supaya bisa ikut irama, Latara membaca suara
          yang keluar dari speaker, bukan dari mikrofon. Suaranya nggak disimpan dan nggak dikirim
          ke mana pun.
        </p>
        <Link href="/download" className={`${primaryButton} mt-8`}>
          Download Latara
        </Link>
      </section>
    </div>
  );
}
