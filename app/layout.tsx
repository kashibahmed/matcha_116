import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, Noto_Serif_JP, Caveat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const numbersFont = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-numbers",
  display: "swap",
});

const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-kanji",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MATCHA 116 · Ceremonial Matcha House NYC",
  description:
    "A calm, Japanese-inspired matcha house on MacDougal Street in Greenwich Village, NYC. First-harvest Uji ceremonial matcha whisked by hand.",
  keywords: [
    "Matcha 116",
    "Ceremonial Matcha",
    "Matcha Cafe New York",
    "Greenwich Village Matcha",
    "MacDougal Street Matcha",
    "Uji Matcha",
  ],
  authors: [{ name: "Matcha 116" }],
  openGraph: {
    title: "MATCHA 116 · Ceremonial Matcha & Slow Espresso",
    description: "Slow mornings. Soft landings. Ceremonial matcha whisked by hand.",
    url: "https://matcha116.com",
    siteName: "MATCHA 116",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0E1512",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${numbersFont.variable} ${dmSans.variable} ${notoSerifJP.variable} ${caveat.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/hero/desktop/f_001.webp"
          media="(min-width: 768px)"
          type="image/webp"
          // @ts-expect-error fetchpriority standard in modern browsers
          fetchpriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/hero/mobile/f_001.webp"
          media="(max-width: 767px)"
          type="image/webp"
          // @ts-expect-error fetchpriority standard in modern browsers
          fetchpriority="high"
        />
      </head>
      <body className="bg-ink text-cream selection:bg-deepMatcha selection:text-cream antialiased">
        {children}
      </body>
    </html>
  );
}
