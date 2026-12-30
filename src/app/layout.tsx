import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import "./globals.css";

// Lettertypes staan in de repo, niet via next/font/google: dan hangt een build
// niet af van Google Fonts.
const bebas = localFont({
  src: "./fonts/bebas-neue.woff2",
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "400 700",
  variable: "--font-inter",
  display: "swap",
});

const typewriter = localFont({
  src: "./fonts/special-elite.woff2",
  weight: "400",
  variable: "--font-typewriter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://quarterlifecrisis.nl"),
  title: {
    default: "Quarter Life Crisis | Band uit Spakenburg & Amersfoort",
    template: "%s | Quarter Life Crisis",
  },
  description:
    "Quarter Life Crisis (QLC) is een zeskoppige band uit Spakenburg & Amersfoort. Live optredens, covers en eigen werk. Boek QLC voor je feest, festival of bedrijfsevent.",
  authors: [{ name: "Quarter Life Crisis" }],
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48.png", type: "image/png", sizes: "48x48" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: "Quarter Life Crisis",
    title: "Quarter Life Crisis | Band uit Spakenburg & Amersfoort",
    description:
      "Zeskoppige band uit Spakenburg & Amersfoort. Play loud, grow up later. Boek QLC voor je feest of festival.",
    url: "https://quarterlifecrisis.nl/",
    images: [
      {
        url: "/images/kuil-podium.jpg",
        alt: "Quarter Life Crisis live op het podium",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Quarter Life Crisis | Band uit Spakenburg & Amersfoort",
    description:
      "Zeskoppige band uit Spakenburg & Amersfoort. Play loud, grow up later.",
    images: ["/images/kuil-podium.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="nl"
      className={`${bebas.variable} ${inter.variable} ${typewriter.variable}`}
    >
      <body className="bg-brand-base text-brand-crm min-h-screen flex flex-col justify-between selection:bg-brand-pm selection:text-brand-crm font-sans overflow-x-hidden antialiased">
        <div className="qlc-grain" aria-hidden="true" />
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
