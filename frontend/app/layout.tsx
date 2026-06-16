import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AWWTIST — AI-Powered Art Generator",
  description:
    "Turn any photo into AI art — anime, pixel, 3D, cartoon, cyberpunk, pastel, monochrome. In seconds. Free and open source.",
  keywords: [
    "AI art generator",
    "stable diffusion",
    "anime art",
    "pixel art",
    "image transformation",
    "AI image generator",
  ],
  authors: [{ name: "AE (Edgar Baobaoen Jr.)" }],
  openGraph: {
    title: "AWWTIST — AI-Powered Art Generator",
    description:
      "Turn any photo into AI art — 7 styles, real AI, free to use.",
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="noise-overlay min-h-full flex flex-col relative">
        {children}
      </body>
    </html>
  );
}
