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
  title: { default: "Latara: wallpaper hidup untuk Windows", template: "%s | Latara" },
  description:
    "Bikin desktop Windows 11 kamu lebih hidup, tanpa bikin berat. Pasang video, GIF, atau foto favoritmu. Gratis.",
};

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
        {/* Umami hanya mencatat kunjungan di domain ini, bukan saat dicoba di laptop. */}
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="16582a59-5037-4ca5-b28c-ce8f0f7ad652"
          data-domains="latara-landing-web.vercel.app"
        />
      </body>
    </html>
  );
}
