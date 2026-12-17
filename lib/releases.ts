export type ChangeKind = "Fitur baru" | "Peningkatan" | "Perbaikan" | "Catatan";

/** Semua rilis Latara, terbaru di atas. Halaman Download dan Changelog membaca dari sini. */
export type Release = {
  version: string;
  isBeta: boolean;
  /** `null` selama belum dirilis. Format: 2026-12-31. */
  date: string | null;
  /** Alamat installer di GitHub Releases. `null` selama belum diunggah. */
  installerUrl: string | null;
  installerSize: string;
  sha256: string;
  changes: Partial<Record<ChangeKind, string[]>>;
};

/** Fitur utama yang ditampilkan di halaman Download. */
export const mainFeatures = [
  "Pasang video, GIF, atau foto, bisa beda di tiap monitor",
  "Tambah hujan, salju, atau efek yang ikut arah mouse",
  "Wallpaper yang ikut irama musik, kalem atau heboh",
  "Atur volume, kecepatan, kecerahan, zoom, dan posisi tiap wallpaper",
  "Simpan favorit, cari cepat, dan ganti wallpaper otomatis",
  "Otomatis berhenti saat nggak terlihat, biar laptop tetap ringan",
];

export const releases: [Release, ...Release[]] = [
  {
    version: "0.1.2",
    isBeta: true,
    date: "2026-12-17",
    installerUrl:
      "https://github.com/ibrahimhaykal/web-latara/releases/download/v0.1.2/Latara-0.1.2.msi",
    installerSize: "4 MB",
    sha256: "0f68d2203b54e2dda98c602215cef59f2576c1423a1b72b47e1c0c902ed516e6",
    changes: {
      "Fitur baru": ["Latara kasih tahu kalau ada versi baru. Kamu yang pilih mau pasang kapan"],
      Peningkatan: [
        "Installer sekarang pakai MSI, format resmi Windows",
        "Nama penerbit haykal.dev tercantum di aplikasi dan installer",
      ],
      Perbaikan: [
        "Installer lama kami ganti karena ditandai beberapa antivirus. Kami menduga itu salah deteksi",
      ],
      Catatan: [
        "Belum bisa dipasang kalau Smart App Control di laptopmu menyala",
        "Matikan Nyalakan bersama Windows di Settings Latara sebelum menghapus aplikasinya",
      ],
    },
  },
  {
    version: "0.1.0",
    isBeta: true,
    date: "2026-12-17",
    installerUrl: null,
    installerSize: "3 MB",
    sha256: "1a3d5e2d6a0c77898f2149b6494d66528cb82ee0f9a2eb9522f9d57f1b410893",
    changes: {
      "Fitur baru": mainFeatures,
      Catatan: ["Versi ini sudah kami tarik. Tunggu 0.1.2, ya"],
    },
  },
];

export const latestRelease = releases[0];

export function versionLabel({ version, isBeta }: Release) {
  return isBeta ? `${version} Beta` : version;
}

export function formatReleaseDate(date: string | null) {
  if (!date) return "Segera hadir";
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("id-ID", {
    dateStyle: "long",
    timeZone: "UTC",
  });
}
