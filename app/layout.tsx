import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { siteData } from "@/Constants/data";
import MotionProvider from "@/Components/MotionProvider";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AiAssistantsMount from "./components/AiAssistantsMount";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteData.seo.title,
  description: siteData.seo.description,
  keywords: siteData.seo.keywords,
  icons: {
    icon: [
      {
        url: siteData.seo.icons.favicon32,
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: siteData.seo.icons.favicon192,
        sizes: "192x192",
        type: "image/png",
      },
    ],
    shortcut: siteData.seo.icons.favicon32,
    apple: [
      {
        url: siteData.seo.icons.appleTouch,
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    title: siteData.seo.title,
    description: siteData.seo.description,
    type: "website",
    locale: siteData.seo.locale,
    siteName: siteData.company.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteData.seo.title,
    description: siteData.seo.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      className={`${montserrat.variable} ${inter.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-surface text-on-surface font-body antialiased flex flex-col overflow-x-hidden"
      >
        <MotionProvider>
          <Header />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
          <AiAssistantsMount />
        </MotionProvider>
      </body>
    </html>
  );
}
