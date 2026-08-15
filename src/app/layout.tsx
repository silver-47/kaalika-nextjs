import type { Metadata } from "next";
import { EB_Garamond, Work_Sans } from "next/font/google";
import "./globals.css";

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Artisanal Hook & Thread",
  description: "Crafted Crochet",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${ebGaramond.variable} ${workSans.variable} h-full antialiased`}
    >
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen flex flex-col bg-surface text-on-surface font-body-md antialiased pt-16 selection:bg-surface-dim">
    <header className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-surface/80 backdrop-blur-md flex items-center px-margin-mobile h-16 transition-transform justify-center">
      <div className="max-w-[1280px] mx-auto w-full flex items-center justify-between px-margin-mobile md:px-margin-desktop h-full">
        <div className="w-10"></div>
        <div className="font-headline-md text-headline-md tracking-widest text-center text-primary" style={{ opacity: 1 }}>CRAFTED</div>
        <div className="w-10"></div>
      </div>
    </header>
    <div className="flex-grow flex flex-col w-full">
      {children}
    </div>
    <footer className="py-12 px-margin-mobile text-center mt-auto">
      <div className="max-w-[1280px] mx-auto border-t border-surface-variant/30 pt-12 pb-6">
        <p className="font-label-md text-label-md text-on-surface-variant tracking-widest uppercase">© 2024 Artisanal Hook & Thread</p>
      </div>
    </footer>
  </body>
    </html>
  );
}
