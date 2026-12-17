import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import Script from "next/script";
import { SiteFooter, SiteHeader } from "@/components/site-frame";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: { default: "Latara: wallpaper bergerak untuk Windows", template: "%s | Latara" },
  description:
    "Bikin desktop Windows 11 kamu bergerak. Pasang video, GIF, atau foto, dan biarkan ikut irama musik. Gratis dan ringan.",
};

// Analytics hanya aktif kalau kedua variabel ini diisi di Vercel.
const umamiScriptUrl = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL;
const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${instrument.variable}`}
    >
      <body className="font-sans antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        {umamiScriptUrl && umamiWebsiteId && (
          <Script src={umamiScriptUrl} data-website-id={umamiWebsiteId} />
        )}
      </body>
    </html>
  );
}
