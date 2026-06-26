import type { Metadata } from "next";
import { Bebas_Neue, Barlow_Condensed, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { LangProvider } from "@/lib/i18n";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas-neue",
  subsets: ["latin"],
});

const barlowCondensed = Barlow_Condensed({
  weight: ["400", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Padel Jogja | Lapangan Padel Premium di Yogyakarta",
  description:
    "The Padel Jogja. 4 lapangan padel premium di Yogyakarta. Fasilitas internasional, coaching profesional, komunitas aktif. Booking sekarang.",
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: "The Padel Jogja",
    description: "4 lapangan padel premium di Yogyakarta",
    images: [{ url: "/images/hero-action-pink.jpg" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${bebasNeue.variable} ${barlowCondensed.variable} ${spaceGrotesk.variable}`}
    >
      <body>
        <LangProvider>
          <Nav />
          {children}
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
