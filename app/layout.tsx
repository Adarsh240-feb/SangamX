import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Anton, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { NoiseOverlay } from "@/components/ui/NoiseOverlay";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { PageTransition } from "@/components/layout/PageTransition";

const SITE_URL = "https://sangam-x.vercel.app";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const fontDisplay = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#120c07",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SangamX — Software Engineering Collective & Digital Studio",
    template: "%s | SangamX",
  },
  description:
    "SangamX is a developer collective engineering fast websites, full-stack SaaS platforms, mobile apps, and design systems for ambitious brands in ₹ INR and globally.",
  keywords: [
    "SangamX",
    "Developer Collective India",
    "Next.js Engineering Studio",
    "Full Stack SaaS Development",
    "Web Application Studio",
    "UI UX Design Systems",
    "Mobile App Development India",
  ],
  authors: [{ name: "SangamX Developer Collective" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SangamX — Software Engineering Collective & Digital Studio",
    description:
      "We build websites & applications that transform brands. Engineered by a senior developer collective for startups and ambitious brands.",
    url: SITE_URL,
    siteName: "SangamX",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SangamX — Software Engineering Collective",
    description:
      "We build websites & applications that transform brands. Fast, tactile web apps, mobile apps, and SaaS platforms.",
    creator: "@sangamx",
  },
  robots: {
    index: true,
    follow: true,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "SangamX",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "SangamX",
    url: SITE_URL,
    logo: `${SITE_URL}/sangam.jpg`,
    description:
      "Collective of software developers building custom websites, web applications, mobile apps, and full-stack SaaS platforms.",
    priceRange: "₹₹₹",
    areaServed: ["IN", "Global"],
    knowsAbout: [
      "Next.js App Router",
      "TypeScript Engineering",
      "Mobile Application Development",
      "Full-Stack SaaS Platforms",
      "UI/UX Design Systems",
      "Interactive Web Experiences",
    ],
  };

  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-accent selection:text-background">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <NoiseOverlay />
        <CustomCursor />
        <SmoothScrollProvider>
          <Navbar />
          <main id="main-content" className="relative z-10 min-h-screen">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
