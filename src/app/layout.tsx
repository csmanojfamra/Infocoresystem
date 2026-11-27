import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/ui";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { absoluteUrl, site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Credit Co-operative Society Software | Cloud Core Banking SaaS – Infotech Core System",
    template: `%s | ${site.name}`,
  },
  description: site.metaDescription,
  applicationName: site.name,
  keywords: [
    "credit cooperative society software",
    "credit society software",
    "cooperative society software",
    "co-operative core banking software",
    "multi state cooperative society software",
    "pigmy collection app",
    "daily deposit software",
    "gold loan software",
    "RD FD software",
    "cooperative society accounting software",
  ],
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: "Credit Co-operative Society Software – Infotech Core System",
    description: site.metaDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: "Credit Co-operative Society Software – Infotech Core System",
    description: site.metaDescription,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#2550eb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={inter.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": absoluteUrl("/#organization"),
              name: site.name,
              url: site.url,
              logo: absoluteUrl("/icon.svg"),
              email: site.email,
              telephone: [site.phone, site.landline],
              address: {
                "@type": "PostalAddress",
                streetAddress: site.address.street,
                addressLocality: site.address.locality,
                addressRegion: site.address.region,
                postalCode: site.address.postalCode,
                addressCountry: site.address.country,
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: site.phone,
                email: site.email,
                contactType: "sales",
                areaServed: "IN",
                availableLanguage: ["English", "Hindi", "Assamese"],
              },
              areaServed: "IN",
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": absoluteUrl("/#website"),
              name: site.name,
              url: site.url,
              inLanguage: "en-IN",
              publisher: { "@id": absoluteUrl("/#organization") },
            },
          ]}
        />
      </body>
    </html>
  );
}
