import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = "https://urtechsolutions.in";
const siteName = "UR Tech Solutions";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  // SEO Title
  title: {
    default: "Custom Software Development Company | UR Tech Solutions",
    template: "%s | UR Tech Solutions",
  },

  // SEO Description
  description:
    "UR Tech Solutions offers custom software development, website development, web applications, ERP systems and business automation services in India.",

  // Relevant Keywords
  keywords: [
    "UR Tech Solutions",
    "Custom Software Development Company",
    "Custom Software Development Services",
    "Software Development Company in India",
    "Software Solutions Company",
    "IT Solutions Company",
    "Website Development Company",
    "Professional Website Development",
    "Custom Website Development",
    "Web Application Development Company",
    "Custom Web Application Development",
    "Custom ERP Software Development",
    "ERP Software Development Company",
    "ERP Solutions for Small Businesses",
    "Business Management Software",
    "Custom Business Software Development",
    "Business Process Automation",
    "Workflow Automation Solutions",
    "Inventory Management Software",
    "Billing Management Software",
    "School Management Software",
    "Hospital Management Software",
    "Pharmacy Management Software",
    "Hostel Management Software",
    "CRM Software Development",
    "Enterprise Software Development",
    "E-commerce Website Development",
    "Mobile Application Development",
    "Digital Transformation Solutions",
    "Software Integration Services",
  ],

  applicationName: siteName,

  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,

  // Search Engine Crawling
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

  // Open Graph - LinkedIn, Facebook, WhatsApp
  openGraph: {
    title: "Custom Software Development Company | UR Tech Solutions",

    description:
      "Transform your business with custom software, professional websites, scalable web applications, ERP systems and business automation solutions.",

    url: siteUrl,
    siteName: siteName,
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "UR Tech Solutions - Custom Software, ERP and Web Development Services",
      },
    ],
  },

  // Twitter / X Metadata
  twitter: {
    card: "summary_large_image",

    title: "Custom Software Development | UR Tech Solutions",

    description:
      "Custom software, websites, web applications, ERP systems and business automation solutions for modern businesses.",

    images: ["/og-image.svg"],
  },

  // Website Icons
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },

  category: "Technology",

  // Add Google Search Console verification later
  // verification: {
  //   google: "YOUR_GOOGLE_VERIFICATION_CODE",
  // },
};

// Organization Structured Data
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",

  "@id": `${siteUrl}/#organization`,

  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/icon.png`,

  description:
    "UR Tech Solutions is a software solutions company providing custom software development, website development, web applications, ERP systems and business automation solutions.",

  knowsAbout: [
    "Custom Software Development",
    "Website Development",
    "Web Application Development",
    "ERP Software Development",
    "Business Process Automation",
    "Enterprise Software Development",
    "E-commerce Development",
    "Mobile Application Development",
  ],
};

// Website Structured Data
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",

  "@id": `${siteUrl}/#website`,

  name: siteName,
  url: siteUrl,
  inLanguage: "en-IN",

  publisher: {
    "@id": `${siteUrl}/#organization`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0B0E23] text-[#F8F5F1]">

        {/* Organization Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

        {/* Website Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

        {children}
      </body>
    </html>
  );
}