import { Analytics } from "@vercel/analytics/next";
import localFont from "next/font/local";
import "../src/index.css";
import "../src/component/HeroSection.css";
import "../src/component/WorkSection.css";
import "../src/component/ExperienceSection.css";
import "../src/component/AboutSection.css";
import "../src/component/Architecture.css";
import "../src/component/ContactSection.css";

const outfit = localFont({
  src: [
    { path: "../public/fonts/outfit/Outfit-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/outfit/Outfit-Medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/outfit/Outfit-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/outfit/Outfit-Bold.woff2", weight: "700", style: "normal" },
    { path: "../public/fonts/outfit/Outfit-ExtraBold.woff2", weight: "800", style: "normal" },
    { path: "../public/fonts/outfit/Outfit-Black.woff2", weight: "900", style: "normal" },
  ],
  display: "swap",
  preload: true,
  variable: "--font-outfit",
});

const geistSans = localFont({
  src: [
    { path: "../public/fonts/geist/Geist-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/geist/Geist-Medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/geist/Geist-Bold.woff2", weight: "700", style: "normal" },
    { path: "../public/fonts/geist/Geist-ExtraBold.woff2", weight: "800", style: "normal" },
    { path: "../public/fonts/geist/Geist-Black.woff2", weight: "900", style: "normal" },
  ],
  display: "swap",
  preload: true,
  variable: "--font-geist-sans",
});

const siteUrl = "https://prahlad-portfolio-beta.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Prahlad Bathre | Full Stack Developer", template: "%s | Prahlad Bathre" },
  description: "Prahlad Bathre is a full-stack developer building and maintaining production web applications with Next.js, React, TypeScript, Node.js, MongoDB, secure APIs, real-time features, Docker, and CI/CD.",
  applicationName: "Prahlad Bathre Portfolio",
  authors: [{ name: "Prahlad Bathre", url: siteUrl }],
  creator: "Prahlad Bathre",
  publisher: "Prahlad Bathre",
  keywords: ["Prahlad Bathre","Full Stack Developer","Full Stack Developer India","React Developer","Next.js Developer","TypeScript Developer","Node.js","MongoDB","PostgreSQL","REST APIs","Redis","Docker","CI/CD","Web Developer Portfolio"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: siteUrl, siteName: "Prahlad Bathre Portfolio", title: "Prahlad Bathre | Full Stack Developer", description: "Production-minded full-stack development across interfaces, secure APIs, data, real-time features, and deployment.", locale: "en_IN", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Prahlad Bathre — Full Stack Developer" }] },
  twitter: { card: "summary_large_image", title: "Prahlad Bathre | Full Stack Developer", description: "Building and maintaining production web applications with modern full-stack technologies.", images: ["/opengraph-image"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  category: "technology",
};

export const viewport = { themeColor: "#08070b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${geistSans.variable}`}>
      <body>{children}<Analytics /></body>
    </html>
  );
}