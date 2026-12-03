import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/siteConfig";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://universalinfotech.com"),
  title: {
    default: `${siteConfig.company.name} | Global IT & Business Process Outsourcing`,
    template: `%s | ${siteConfig.company.name}`,
  },
  description: siteConfig.company.description,
  keywords: [
    "Universal Infotech",
    "IT services",
    "BPO outsourcing",
    "Medical Billing",
    "Digital Marketing",
    "Web Development",
    "Data Entry",
    "Telecalling",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: siteConfig.company.name,
    title: `${siteConfig.company.name} | Global IT & Business Solutions`,
    description: siteConfig.company.description,
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 400,
        alt: `${siteConfig.company.name} Logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.company.name} | Global IT & Business Solutions`,
    description: siteConfig.company.description,
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-ink antialiased selection:bg-sky/20 selection:text-navy">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-royal focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
