import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LRMS - Land Record Management System",
  description: "Modern Land Record Management System built with Next.js, TypeScript, and Tailwind CSS. Manage land records, projects, and payments efficiently.",
  keywords: ["LRMS", "Land Record", "Management System", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "React"],
  authors: [{ name: "LRMS Team" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "LRMS - Land Record Management System",
    description: "Efficient land record management with modern web technology",
    url: "https://lrms.example.com",
    siteName: "LRMS",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LRMS - Land Record Management System",
    description: "Efficient land record management with modern web technology",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
