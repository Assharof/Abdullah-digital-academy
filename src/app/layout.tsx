import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-display-src",
  display: "swap",
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body-src",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abdullah Digital Academy — Learn Affiliate Marketing & Earn Online",
  description:
    "A proven, beginner-friendly affiliate marketing & digital income system. In affiliate with Jerryminds Online Academy. Start earning online today — no degree, no experience required.",
  keywords: [
    "affiliate marketing Nigeria",
    "earn online",
    "Jerryminds Online Academy",
    "Abdullah Digital Academy",
    "digital skills",
    "make money online",
  ],
  openGraph: {
    title: "Abdullah Digital Academy — Learn Affiliate Marketing & Earn Online",
    description:
      "A proven, step-by-step system to earn online with affiliate marketing — even if you're starting from zero.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
