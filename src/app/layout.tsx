import type { Metadata } from "next";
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
      className={`${ebGaramond.variable} ${workSans.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#fff8f5] text-foreground font-serif text-base antialiased pt-16 selection:bg-[#e1d8d4]">
        <header className="fixed top-0 w-full z-50 bg-[#fff8f5]/80 backdrop-blur-md flex items-center px-4 h-16 transition-transform justify-center">
          <div className="max-w-7xl mx-auto w-full flex items-center justify-center px-4 md:px-12 h-full">
            <div
              className="font-serif text-2xl font-medium leading-snug tracking-widest text-primary"
              style={{ opacity: 1 }}
            >
              KAALIKA
            </div>
          </div>
        </header>
        <div className="grow flex flex-col w-full">{children}</div>
        <footer className="py-12 px-4 text-center mt-auto">
          <div className="max-w-7xl mx-auto border-t border-border/50 pt-12 pb-6">
            <p className="font-sans text-sm font-semibold tracking-widest text-text-muted uppercase">
              © Debosmita Bedajna | 2026
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
