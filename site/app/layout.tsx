import type { Metadata } from "next";
import { Schibsted_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const grotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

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
      <body
        className={`${grotesk.variable} ${mono.variable} font-sans flex min-h-screen flex-col bg-white text-ink antialiased`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
