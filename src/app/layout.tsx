import type { Metadata } from "next";
import { Cinzel, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const plex = IBM_Plex_Mono({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Moradabad Brass Atelier — Hand-finished brass home & decor exports since 1991",
  description:
    "Sand-cast and hand-finished brass vases, lighting, candle stands, planters, sculptures and EPNS ware from the Brass City of India. EPCH-listed, FOB Mundra/Nhava Sheva. OEM & private-label welcomed.",
  authors: [{ name: "Moradabad Brass Atelier" }],
  keywords: [
    "Moradabad brass exporter",
    "brass home decor wholesale",
    "EPCH brass manufacturer",
    "private label brass India",
    "brass vases wholesale",
    "brass candle stands",
    "EPNS silverware",
    "FOB Mundra brassware",
  ],
  openGraph: {
    title: "Moradabad Brass Atelier — since 1991",
    description: "Hand-finished brass home & decor exports from Brass City. EPCH-listed.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${inter.variable} ${plex.variable}`}>
      <body className="antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        <div className="metal-grain" aria-hidden="true" />
      </body>
    </html>
  );
}
