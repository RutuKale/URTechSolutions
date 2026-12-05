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

export const metadata: Metadata = {
  title: "UR Tech Solutions | Custom Software & ERP Solutions",
  description:
    "UR Tech Solutions engineers custom ERP platforms, high-converting websites, business automation systems, and scalable mobile/web applications tailored to real-world business challenges.",
  keywords: [
    "Custom Software Development",
    "ERP Solutions",
    "Business Automation",
    "Web Application Development",
    "Mobile App Development",
    "UR Tech Solutions",
  ],
  openGraph: {
    title: "UR Tech Solutions | Turning Real-World Problems Into Scalable Software",
    description:
      "Custom ERP systems, websites, business platforms, and mobile/web applications built for measurable operational impact.",
    type: "website",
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
        {children}
      </body>
    </html>
  );
}
