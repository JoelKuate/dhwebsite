import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://dhcompany.pro"),
  title: {
    default: "Digital House — Cabinet de transformation numérique",
    template: "%s | Digital House",
  },
  description:
    "IA, digitalisation, cybersécurité, formations : Digital House accompagne les entreprises et organisations dans toute leur transformation numérique.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Digital House",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body className={`${inter.variable} font-sans flex min-h-screen flex-col`}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
