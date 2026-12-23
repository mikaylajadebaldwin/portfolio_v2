import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import localFont from "next/font/local";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Loader } from "./components/Loader";
import { PageTransitions } from "./components/PageTransitions";
import "./globals.css";

// The website font. Change it here to use a different Google Font.
const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
});

// The a:gain brand font, only used for the a:gain brand guide examples
const aptos = localFont({
  src: [
    { path: "./fonts/Aptos.ttf", weight: "400" },
    { path: "./fonts/Aptos-SemiBold.ttf", weight: "600" },
    { path: "./fonts/Aptos-Bold.ttf", weight: "700" },
  ],
  variable: "--font-aptos",
});

export const metadata: Metadata = {
  title: "Mikayla's Portfolio",
  // Shown in Google results and when the site is shared (LinkedIn, messages etc.)
  description:
    "Mikayla Baldwin is a graphic designer from New Zealand, based in Copenhagen, working across brand identity, editorial design, typography and web.",
  openGraph: {
    title: "Mikayla Baldwin, Graphic Designer",
    description: "Portfolio of Mikayla Baldwin, a graphic designer based in Copenhagen.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${aptos.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
        <Loader />
        <PageTransitions />
      </body>
    </html>
  );
}
