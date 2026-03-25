
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Neon Starter | Next.js 16 & Tailwind v4",
    template: "%s | Neon Starter",
  },
  description: "Template de démarrage moderne avec Next.js 16, Tailwind CSS v4, Shadcn UI et un thème basé sur OKLCH.",
  keywords: ["Next.js", "React", "Tailwind CSS", "Shadcn UI", "Template", "Frontend", "OKLCH"],
  authors: [{ name: "Neon" }],
  creator: "Neon",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://next-tailwind-shadcn-starter.vercel.app",
    title: "Neon Starter | Next.js 16 & Tailwind v4",
    description: "Template de démarrage moderne avec Next.js 16, Tailwind CSS v4 et Shadcn UI.",
    siteName: "Neon Starter",
  },
  twitter: {
    card: "summary_large_image",
    title: "Neon Starter | Next.js 16 & Tailwind v4",
    description: "Template de démarrage moderne avec Next.js 16, Tailwind CSS v4 et Shadcn UI.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-background antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
