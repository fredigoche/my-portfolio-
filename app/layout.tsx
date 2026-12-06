import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-dm-sans",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Friday Fred Igoche | AI Engineer",
  description:
    "Friday Fred Igoche is an AI Engineer and Software Developer building intelligent software solutions that solve real-world problems.",
  applicationName: "Friday Fred Igoche Portfolio",
  keywords: [
    "Friday Fred Igoche",
    "AI Engineer",
    "Software Developer",
    "Python",
    "Go",
    "Backend Engineering",
  ],
  openGraph: {
    title: "Friday Fred Igoche | AI Engineer",
    description:
      "Building intelligent software solutions that solve real-world problems.",
    type: "website",
    siteName: "Friday Fred Igoche",
  },
  twitter: {
    card: "summary",
    title: "Friday Fred Igoche | AI Engineer",
    description:
      "Building intelligent software solutions that solve real-world problems.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070d18" },
    { media: "(prefers-color-scheme: light)", color: "#fbfaf5" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body className={`${dmSans.variable} ${manrope.variable}`}>{children}</body>
    </html>
  );
}
