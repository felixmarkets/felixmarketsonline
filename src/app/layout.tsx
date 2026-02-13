import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: {
    default: "Felix Markets Online | Canlı Piyasa İşlem Platformu",
    template: "%s | Felix Markets Online",
  },
  description:
    "Felix Markets Online ile canlı piyasalarda anında işlem yapın. Gerçek zamanlı kotasyonlar, hızlı emir ve güvenli altyapı.",
  keywords: [
    "felix markets online",
    "canlı piyasa",
    "online trading",
    "gerçek zamanlı işlem",
    "forex online",
    "anlık kotasyon",
    "hızlı emir",
    "piyasa platformu",
    "dijital yatırım",
    "canlı grafik",
  ],
  authors: [{ name: "Felix Markets" }],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://felixmarkets.online",
    siteName: "Felix Markets Online",
    title: "Felix Markets Online | Canlı Piyasa İşlem Platformu",
    description:
      "Canlı piyasalarda anında işlem. Gerçek zamanlı kotasyonlar, hızlı emir ve güvenli altyapı.",
    images: [
      {
        url: "https://felixmarkets.online/icon-512x512.png",
        width: 512,
        height: 512,
        alt: "Felix Markets Online Logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Felix Markets Online | Canlı Piyasa İşlem Platformu",
    description:
      "Canlı piyasalarda anında işlem. Gerçek zamanlı kotasyonlar, hızlı emir ve güvenli altyapı.",
    images: ["https://felixmarkets.online/icon-512x512.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://felixmarkets.online",
  },
  icons: {
    icon: [
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${poppins.className} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
