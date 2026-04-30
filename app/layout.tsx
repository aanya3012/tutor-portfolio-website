import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { tutorData } from "@/data/tutorData";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(tutorData.site.url),
  title: {
    default: `${tutorData.site.name} | ${tutorData.site.title}`,
    template: `%s | ${tutorData.site.name}`
  },
  description: tutorData.site.description,
  keywords: tutorData.site.keywords,
  openGraph: {
    title: `${tutorData.site.name} | ${tutorData.site.title}`,
    description: tutorData.site.description,
    url: tutorData.site.url,
    siteName: tutorData.site.name,
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
