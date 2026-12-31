import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SpaceBackground from "@/components/SpaceBackground";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Amine Channa | Full-Stack Developer";
const description =
  "Full-Stack Developer specializing in React, Next.js, Node.js, PHP, and modern web technologies.";

export const metadata: Metadata = {
  metadataBase: new URL("https://aminechanna.com"),
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: "Amine Channa",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
  lang="en"
  data-scroll-behavior="smooth"
  className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
>
  <body className="min-h-full flex flex-col">
    <SpaceBackground />
    {children}

    {process.env.NEXT_PUBLIC_GA_ID && (
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
    )}
  </body>
</html>
  );
}
