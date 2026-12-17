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
3. Deploy ulang. Halaman Download dan Changelog ikut berubah, dan aplikasi Latara yang sudah
   terpasang memberi tahu penggunanya lewat `/latest-version.txt`.

## Vercel

- Hubungkan repo ini apa adanya. Vercel mengenali Next.js sendiri.
- Analytics Umami ada di `app/layout.tsx`. Kalau domainnya berubah, ganti juga `data-domains`.

## Form lapor bug

Form di halaman Download mengirim email lewat SMTP Gmail. Isi variabel ini di Vercel (Settings →
Environment Variables), atau di `.env.local` untuk mencoba di laptop. Jangan simpan nilainya di repo.

- `SMTP_USER`: alamat Gmail pengirim
- `SMTP_PASSWORD`: App Password Gmail, bukan password akun
- `BUG_REPORT_TO`: alamat penerima laporan
