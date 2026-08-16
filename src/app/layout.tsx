import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
      <body className="min-h-screen flex flex-col bg-[#fff8f5] text-foreground font-serif pt-16 md:pt-24 selection:bg-[#e1d8d4]">
        <header className="fixed top-0 w-full z-50 bg-[#fff8f5]/80 backdrop-blur-md h-16 md:h-24">
          <div className="max-w-7xl mx-auto flex items-center justify-center px-4 md:px-12 py-2 md:py-6 h-full">
            <Link href="/">
              <Image 
                src="/kaalika-logo.svg" 
                alt="Kaalika Logo" 
                width={300} 
                height={100} 
                className="h-10 md:h-12 w-auto object-contain"
                priority
              />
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
