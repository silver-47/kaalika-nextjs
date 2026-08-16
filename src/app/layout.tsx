import type { Metadata } from "next";
import Link from "next/link";
import { EB_Garamond, Work_Sans } from "next/font/google";
import "./globals.css";

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kaalika",
  description:
    "Unique, handcrafted crochet pieces made with love and attention to detail.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${ebGaramond.variable} ${workSans.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#fff8f5] text-foreground font-serif pt-16 selection:bg-[#e1d8d4]">
        <header className="fixed top-0 w-full z-50 bg-[#fff8f5]/80 backdrop-blur-md h-16">
          <div className="max-w-7xl mx-auto grid place-items-center px-4 md:px-12 h-full">
            <Link
              href="/"
              className="text-2xl font-medium tracking-widest text-primary hover:text-secondary transition-colors"
            >
              KAALIKA
            </Link>
          </div>
        </header>
        {children}
        <footer className="max-w-7xl mx-auto border-t border-border mt-auto pt-12 pb-6 px-4 text-center">
          <p className="font-sans text-sm font-semibold tracking-widest text-text-muted uppercase">
            © Debosmita Bedajna | 2026
          </p>
        </footer>
      </body>
    </html>
  );
}
