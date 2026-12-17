import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

import { Navbar } from "@/components/Navbar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { profile } from "@/data/profile";
import "./globals.css";

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = profile.site.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: profile.site.title,
    template: "%s | Dr. Nitin K. Khedkar",
  },
  description: profile.site.description,
  keywords: profile.site.keywords,
  authors: [{ name: profile.person.name }],
  creator: profile.person.name,
  publisher: profile.person.name,
  applicationName: "Dr. Nitin K. Khedkar — Portfolio",
  category: "education",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    locale: profile.site.locale,
    url: "/",
    siteName: "Dr. Nitin K. Khedkar",
    title: profile.site.title,
    description: profile.site.description,
    firstName: "Nitin",
    lastName: "Khedkar",
  },
  twitter: {
    card: "summary_large_image",
    title: profile.site.title,
    description: profile.site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f3" },
    { media: "(prefers-color-scheme: dark)", color: "#070d1c" },
  ],
};

// Applies the saved colour theme before first paint. Light is the default.
const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"){document.documentElement.classList.add("dark");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-royal focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
