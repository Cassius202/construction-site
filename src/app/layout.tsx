import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "../config/site_config";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { SitePreloader } from "../components/site-preloader";

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SitePreloader />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
