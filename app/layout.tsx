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
  title: { default: "Latara: live wallpapers for Windows", template: "%s | Latara" },
  description:
    "More life. Less overhead. Turn your favorite videos, GIFs, and photos into live wallpapers for Windows 11. Free.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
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
          data-domains="latara.vercel.app,latara-landing-web.vercel.app"
        />
      </body>
    </html>
  );
}
