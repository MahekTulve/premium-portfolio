import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans,  Montez } from "next/font/google";
import "./globals.css";
import localFont from 'next/font/local';

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const sans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});
const libreBaskerville = Montez({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal'],
  variable: '--Montez',
});

const AmsterdamOne = localFont({
  src: '../../public/fonts/AmsterdamOne-eZ12l.ttf',
  variable: '--font-AmsterdamOne',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Premium Portfolio | Luxury Web Developer",
  description:
    "A premium luxury portfolio with cinematic scroll animations built with Next.js, GSAP, and Framer Motion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${libreBaskerville.variable}  ${AmsterdamOne.variable}  scroll-smooth`}
    >
      <body className="bg-ink font-sans text-cream antialiased selection:bg-gold/30 selection:text-cream">
        {children}
      </body>
    </html>
  );
}
