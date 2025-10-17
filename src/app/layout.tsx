import type { Metadata } from "next";
import { Inter, Space_Grotesk, Orbitron } from "next/font/google";
import "./globals.css";
import MinimalistSidebar from "@/components/MinimalistSidebar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Noya AI - Your Personalized Skincare Advisor",
  description: "Experience the future of skincare with AI-powered recommendations, ingredient analysis, and personalized routines tailored just for you.",
  keywords: "AI skincare, personalized skincare, skincare routine, beauty AI, skincare advisor",
  authors: [{ name: "Noya AI Team" }],
  creator: "Noya AI",
  publisher: "Noya AI",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://noya-ai.vercel.app",
    title: "Noya AI - Your Personalized Skincare Advisor",
    description: "Experience the future of skincare with AI-powered recommendations",
    siteName: "Noya AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "Noya AI - Your Personalized Skincare Advisor",
    description: "Experience the future of skincare with AI-powered recommendations",
    creator: "@noyaai",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${orbitron.variable}`}>
      <body className="antialiased">
        <MinimalistSidebar />
        <div className="md:ml-20">
          {children}
        </div>
      </body>
    </html>
  );
}
