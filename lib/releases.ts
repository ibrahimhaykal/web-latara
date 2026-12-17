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
  highlights: string[];
};

export const releases: [Release, ...Release[]] = [
  {
    version: "0.1.0",
    isBeta: true,
    date: "2026-12-17",
    // Ditutup sampai pemeriksaan deteksi antivirus selesai. Tautan 0.1.0:
    // https://github.com/ibrahimhaykal/web-latara/releases/download/v.0.1.0/Latara-Setup-0.1.0.exe
    installerUrl: null,
    installerSize: "3 MB",
    sha256: "1a3d5e2d6a0c77898f2149b6494d66528cb82ee0f9a2eb9522f9d57f1b410893",
    highlights: [
      "Pasang video, GIF, atau foto, bisa beda di tiap monitor",
      "Tambah hujan, salju, atau efek yang ikut arah mouse",
      "Wallpaper yang ikut irama musik, kalem atau heboh",
      "Atur volume, kecepatan, kecerahan, zoom, dan posisi tiap wallpaper",
      "Simpan favorit, cari cepat, dan ganti wallpaper otomatis",
      "Otomatis berhenti saat nggak terlihat, biar laptop tetap ringan",
    ],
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
