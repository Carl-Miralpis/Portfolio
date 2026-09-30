import type { Metadata } from "next";
import { Anton, DM_Sans } from "next/font/google";
import { profile } from "@/data/profile";
import Motion from "@/components/Motion";
import FloatingSymbols from "@/components/FloatingSymbols";
import Dock from "@/components/Dock";
import "./globals.css";

const display = Anton({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const title = `${profile.name} | ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title, description: profile.summary,
  openGraph: { title, description: profile.summary, url: "/", type: "website" },
  twitter: { card: "summary_large_image", title, description: profile.summary },
};
const themeScript = `try{var t=localStorage.getItem('theme');if(t!=='light')document.documentElement.classList.add('dark')}catch(e){document.documentElement.classList.add('dark')}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-onaccent">Skip to content</a>
        <Motion><FloatingSymbols />{children}<Dock /></Motion>
      </body>
    </html>
  );
}
