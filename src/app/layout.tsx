import type { Metadata, Viewport } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MONTEK APARTMENT | Орчин үеийн орон сууц",
  description:
    "Montek Apartment — Улаанбаатар хотын Сүхбаатар дүүргийн 11-р хороонд байрлах 16 давхар, 48 айлын орон сууцны төсөл.",
  keywords: [
    "Montek Apartment",
    "Монтек Апартмент",
    "Улаанбаатар орон сууц",
    "Сүхбаатар дүүрэг орон сууц",
    "Элистэйн гудамж",
    "Ulaanbaatar residential apartment",
  ],
  openGraph: {
    title: "MONTEK APARTMENT | Орчин үеийн орон сууц",
    description:
      "Montek Apartment — Улаанбаатар хотын Сүхбаатар дүүргийн 11-р хороонд байрлах 16 давхар, 48 айлын орон сууцны төсөл.",
    type: "website",
    locale: "mn_MN",
    alternateLocale: ["en_US"],
    siteName: "MONTEK APARTMENT",
  },
  twitter: {
    card: "summary_large_image",
    title: "MONTEK APARTMENT | Орчин үеийн орон сууц",
    description:
      "Montek Apartment — Улаанбаатар хотын Сүхбаатар дүүргийн 11-р хороонд байрлах 16 давхар, 48 айлын орон сууцны төсөл.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#191A18",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-ivory text-charcoal font-body antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
