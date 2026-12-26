import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Libre_Caslon_Condensed } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PhoneBar } from "@/components/PhoneBar";
import { facials, massages } from "@/lib/content";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });
const display = Libre_Caslon_Condensed({
  variable: "--font-caslon",
  subsets: ["latin"],
  style: ["normal", "italic"],
  adjustFontFallback: false, // Next has no size data for this font
});

const description =
  "Massage from $100 and facials from $50 on Macleod Trail SW, across from CF Chinook Centre. Open every day, 9 am to 9 pm. Book online.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.DEMO_URL ?? site.url),
  // Keeps the demo out of Google.
  robots: process.env.DEMO_URL ? { index: false, follow: false } : undefined,
  title: {
    default: `${site.name} | Massage and facials in Calgary`,
    template: `%s | ${site.name}`,
  },
  description,
  openGraph: { type: "website", siteName: site.name, locale: "en_CA", images: "/og.jpg" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#24161d" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: site.name,
  url: site.url,
  image: `${site.url}/og.jpg`,
  telephone: site.phone.tel,
  email: site.email,
  priceRange: "$50 to $250",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: "CA",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: site.hours.opens,
    closes: site.hours.closes,
  },
  sameAs: site.socials.map((s) => s.url),
  makesOffer: [...massages, ...facials].map((t) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: t.name },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${sans.variable} ${display.variable}`}>
      <head>
        {/* React cannot render an HTML comment directly, so a noscript tag carries the studio credit. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: "<!-- Designed and developed by BK Web Studios · bkwebstudios.com -->",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <PhoneBar />
      </body>
    </html>
  );
}
