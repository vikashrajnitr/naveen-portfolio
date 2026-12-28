import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Fraunces, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/profile";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"] });

const title = `${profile.name} | Battery Materials Researcher`;
const description =
  "Naveen Kumar, Global Korea Scholarship (GKS-R&D) PhD Research Scholar at Jeju National University (NMSL). Research on hard carbon anodes, sodium-ion, lithium-ion and solid-state batteries. M.Sc., IIT Bhilai.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  keywords: [
    "Naveen Kumar", "Battery Materials", "Sodium-Ion Batteries", "Hard Carbon", "Solid-State Batteries",
    "Lithium-Ion Batteries", "Electrochemistry", "Jeju National University", "IIT Bhilai", "GKS-R&D", "Global Korea Scholarship",
  ],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  openGraph: { type: "profile", url: profile.siteUrl, title, description, siteName: profile.name },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#062824" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Suspense fallback={null}>
          <Reveal />
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}
