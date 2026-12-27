import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "react-vertical-timeline-component/style.min.css";
import { Providers } from "./providers";
import { SiteChrome } from "./site-chrome";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.zaidi.pro"),
  title:
    "Zaid Rafiq | Senior React Native Developer | Full Stack Mobile Application Developer | AI-First Engineer",
  description:
    "Senior React Native Developer | Full Stack Mobile Application Developer | AI-First Engineer | TypeScript • Node.js • NestJS | iOS & Android. Nearly five years of experience building production iOS, Android, and Next.js platforms.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
      {
        url: "/favicon/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        url: "/favicon/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/favicon/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: "/favicon/apple-touch-icon.png",
    shortcut: "/favicon/favicon-96x96.png",
  },
  manifest: "/favicon/site.webmanifest",
  keywords: [
    "Zaid Rafiq",
    "Senior React Native Developer",
    "Full Stack Mobile Application Developer",
    "AI-First Engineer",
    "React Native Developer",
    "Mobile Application Developer",
    "TypeScript",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "Next.js",
    "iOS",
    "Android",
    "Multi-app Architecture",
  ],
  authors: [
    {
      name: "Zaid Rafiq",
      url: "https://www.linkedin.com/in/zaid-rafiq-a6132128a/",
    },
  ],
  creator: "Zaid Rafiq",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.zaidi.pro/",
    title:
      "Zaid Rafiq | Senior React Native Developer | Full Stack Mobile Application Developer | AI-First Engineer",
    description:
      "Senior React Native Developer | Full Stack Mobile Application Developer | AI-First Engineer | TypeScript • Node.js • NestJS | iOS & Android.",
    siteName: "Zaid Rafiq Portfolio",
    images: [
      {
        url: "/headshot.jpg",
        width: 1200,
        height: 630,
        alt: "Zaid Rafiq – Senior React Native Developer & Full Stack Mobile Application Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Zaid Rafiq | Senior React Native Developer | Full Stack Mobile Application Developer | AI-First Engineer",
    description:
      "Senior React Native Developer | Full Stack Mobile Application Developer | AI-First Engineer | TypeScript • Node.js • NestJS | iOS & Android.",
    images: ["/headshot.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <SiteChrome>{children}</SiteChrome>
        </Providers>
      </body>
    </html>
  );
}
