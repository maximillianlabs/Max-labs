import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://maxillianlabs.com"),
  title: {
    default: "Maxillian Labs — Web Design Studio",
    template: "%s | Maxillian Labs",
  },
  description:
    "Maxillian Labs is a Nigeria-based web design studio crafting precision-designed digital experiences for global brands. We build websites that are as relentless in performance as they are arresting in design.",
  keywords: [
    "web design agency Nigeria",
    "web design studio Lagos",
    "UI UX design Nigeria",
    "website development Africa",
    "brand identity Nigeria",
    "digital experiences",
    "Maxillian Labs",
    "web design agency",
  ],
  authors: [{ name: "Maxillian Labs" }],
  creator: "Maxillian Labs",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://maxillianlabs.com",
    siteName: "Maxillian Labs",
    title: "Maxillian Labs — Web Design Studio",
    description:
      "We architect digital legacies. Based in Nigeria, serving global clientele at the intersection of aesthetic precision and raw utility.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Maxillian Labs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maxillian Labs — Web Design Studio",
    description: "We architect digital legacies. Nigeria-based, globally trusted.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Maxillian Labs",
    description: "Web design studio based in Lagos, Nigeria. Precision-designed digital experiences for global brands.",
    url: "https://maxillianlabs.com",
    email: "hello@maxillianlabs.com",
    address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
    areaServed: "Worldwide",
    serviceType: ["Web Design", "Brand Identity", "Web Development", "UI/UX Design", "Motion Design", "SEO"],
  };

  return (
    <html lang="en" className={`${dmSans.variable} ${instrumentSerif.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body className="bg-obsidian text-ivory antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
