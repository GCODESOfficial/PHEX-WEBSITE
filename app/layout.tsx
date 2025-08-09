import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Phex | Cross-Market DeFi Trading Protocol",
  description:
    "Trade crypto, stocks, forex, and memecoins across chains in one click. Fast, private, and non-custodial. Welcome to the future of DeFi with Phex.",

  // Open Graph for social preview (Facebook, LinkedIn, etc.)
  openGraph: {
    title: "Phex | Cross-Market DeFi Trading Protocol",
    description:
      "Trade crypto, stocks, forex, and memecoins across chains in one click. Fast, private, and non-custodial. Welcome to the future of DeFi with Phex.",
    url: "https://phex.trade", 
    siteName: "Phex",
    images: [
      {
        url: "/images/Metadata.png", // 1200x630 recommended
        width: 1200,
        height: 630,
        alt: "Phex Open Graph Image",
      },
    ],
    type: "website",
  },

  // Twitter preview
  twitter: {
    card: "summary_large_image",
    title: "Phex | Cross-Market DeFi Trading Protocol",
    description:
      "Trade crypto, stocks, forex, and memecoins across chains in one click.",
    images: ["/images/Metadata.png"],
    creator: "@cdslabs", // Optional: set your Twitter handle
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
