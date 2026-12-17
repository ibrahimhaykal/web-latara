# Latara website

Built with Next.js and Tailwind CSS. Every page is static.

Latara comes from *latar*, the Indonesian word for background.

```sh
npm install
npm run dev
```

If `npm run build` fails on Windows with a `useContext` error, reopen the terminal from `C:\...`
(uppercase). Next.js has trouble when the folder is opened as `c:\...`.

## Releasing a new version

1. Upload the installer to GitHub Releases. Don't store it in this project.
2. Add the version at the top of the list in `lib/releases.ts`: date, `installerUrl`, size, SHA-256,
   and changes.
3. Deploy again. The Download and Changelog pages update, and installed copies of Latara tell their
   users through `/latest-version.txt`.

## Vercel

- Connect this repo as is. Vercel detects Next.js by itself.
- Umami analytics is in `app/layout.tsx`. If the domain changes, update `data-domains` too.

## Bug report form

The form on the Download page sends email through Gmail SMTP. Set these variables in Vercel
(Settings → Environment Variables), or in `.env.local` to try it on your PC. Never store the values in
the repo.

- `SMTP_USER`: the sending Gmail address
- `SMTP_PASSWORD`: a Gmail App Password, not the account password
- `BUG_REPORT_TO`: the address that receives reports
