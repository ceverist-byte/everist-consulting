import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Script from "next/script";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Christopher Everist: Design Management and Project Delivery",
    template: "%s | Everist Consulting",
  },
  description:
    "Design management, project delivery and VDC consulting for general contractors. Based in San Diego.",
  keywords: [
    "design management",
    "project delivery",
    "VDC consulting",
    "VDC operating model design",
    "construction technology strategy",
    "BIM operating model",
    "VDC organizational design",
    "Last Planner System",
    "AI adoption construction",
    "construction digital transformation",
    "San Diego VDC",
  ],
  authors: [{ name: "Chris Everist" }],
  openGraph: {
    type: "website",
    url: "https://www.everistconsulting.com",
    siteName: "Everist Consulting",
    title: "Christopher Everist: Design Management and Project Delivery",
    description:
      "Design management, project delivery and VDC consulting for general contractors.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Christopher Everist: Design Management and Project Delivery",
    description:
      "Design management, project delivery and VDC consulting for general contractors.",
  },
  metadataBase: new URL("https://www.everistconsulting.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={interTight.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.everistconsulting.com/#organization",
                  name: "Everist Consulting",
                  url: "https://www.everistconsulting.com",
                  description:
                    "Independent consulting practice in San Diego, California, working with general contractors on design management, project delivery and VDC.",
                  foundingDate: "2026",
                  founder: { "@id": "https://www.everistconsulting.com/#person" },
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "San Diego",
                    addressRegion: "CA",
                    addressCountry: "US",
                  },
                  areaServed: "US",
                  knowsAbout: [
                    "Design Management",
                    "Project Delivery",
                    "Virtual Design and Construction",
                    "VDC Operating Model Design",
                    "Construction Technology Strategy",
                    "AI Advisory",
                    "Construction Coordination Governance",
                  ],
                  contactPoint: {
                    "@type": "ContactPoint",
                    email: "chris@everistconsulting.com",
                    contactType: "business",
                  },
                },
                {
                  "@type": "Person",
                  "@id": "https://www.everistconsulting.com/#person",
                  name: "Christopher Everist",
                  alternateName: "Chris Everist",
                  url: "https://www.everistconsulting.com/about",
                  jobTitle: "Founder",
                  worksFor: { "@id": "https://www.everistconsulting.com/#organization" },
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "San Diego",
                    addressRegion: "CA",
                    addressCountry: "US",
                  },
                  knowsAbout: [
                    "Design Management",
                    "Project Delivery",
                    "Virtual Design and Construction",
                    "VDC Operating Model Design",
                    "Construction Technology Strategy",
                    "AI Advisory",
                    "BIM",
                    "Lean Construction",
                    "Construction Coordination Governance",
                  ],
                  sameAs: [
                    "https://www.linkedin.com/in/christopher-everist-b52a9528/",
                  ],
                },
              ],
            }),
          }}
        />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-9DMHNF8VQC"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-9DMHNF8VQC');
          `}
        </Script>
      </body>
    </html>
  );
}
