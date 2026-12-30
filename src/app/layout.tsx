import type { Metadata } from "next";
import { Amiri, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { assetPath } from "@/lib/asset";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Noor Qalam — Al-Qur'an LPMQ, Kiblat AR & Ibadah Offline",
  description:
    "Pendamping ibadah Muslim yang tenang, presisi, dan bebas iklan. Mushaf Al-Qur'an Kemenag RI 6.236 ayat offline lengkap dengan Asbabun Nuzul, Kiblat Satelit, Rute Ka'bah & Mode AR, Mode Gelap Kiswah, 12 panduan Sholat Sunnah, Panduan Sholat Bergambar, 316 doa dalam 10 kategori, Ramadhan Hub, 9 kitab hadits Kutubut Tis'ah, widget layar utama realistis, dan asisten NISA AI.",
  icons: {
    icon: assetPath("/assets/favicon-c.png"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${cormorant.variable} ${amiri.variable}`}
    >
      <body className="min-h-screen bg-[#F7F4EC] text-[#151B18] antialiased overflow-x-clip">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
