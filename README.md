# Web Latara

Next.js dan Tailwind CSS. Semua halaman statis.

```sh
npm install
npm run dev
```

Kalau `npm run build` gagal dengan pesan `useContext` di Windows, buka ulang
terminalnya lewat `C:\...` (huruf besar). Next.js bermasalah kalau foldernya
dibuka lewat `c:\...`.

## Merilis versi baru

1. Unggah installer ke GitHub Releases. Jangan simpan di proyek web ini.
2. Di `lib/releases.ts`, tambahkan versinya di urutan teratas: tanggal,
   `installerUrl`, ukuran, SHA-256, dan daftar perubahannya.
3. Deploy ulang. Halaman Download dan Changelog ikut berubah.

## Vercel

- Hubungkan repo ini apa adanya. Vercel mengenali Next.js sendiri.
- Analytics Umami (opsional): isi `NEXT_PUBLIC_UMAMI_SCRIPT_URL` dan
  `NEXT_PUBLIC_UMAMI_WEBSITE_ID`.
