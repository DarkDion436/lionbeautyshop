import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";

import "./globals.css";

import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import AnnouncementBar from "@/src/components/layout/AnnouncementBar";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: {
    default: "Lion of Judah Beauty Shop",
    template: "%s | Lion of Judah Beauty Shop",
  },

  description:
    "Discover premium beauty, skincare, cosmetics, wellness supplements, and self-care products at Lion of Judah Beauty Shop.",

  keywords: [
    "beauty shop",
    "cosmetics",
    "skincare",
    "beauty products",
    "hair care",
    "supplements",
    "makeup",
    "Lion of Judah Beauty Shop",
  ],

  authors: [
    {
      name: "Lion of Judah Beauty Shop",
    },
  ],

  openGraph: {
    title: "Lion of Judah Beauty Shop",
    description:
      "Premium beauty, skincare and wellness products.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`
          ${playfair.variable}
          ${poppins.variable}
          min-h-screen
          bg-white
          font-sans
          text-black
          antialiased
        `}
      >
        <AnnouncementBar />

        <Navbar />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}