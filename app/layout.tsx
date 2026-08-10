import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { allKeywords, primaryPhone, primaryWhatsapp, site, siteUrl } from "./lib/site";
import { TrafficTracker } from "./components/TrafficTracker";
import { ImagePersonalizer } from "./components/ImagePersonalizer";

const title = site.seo.home.title;
const description = site.seo.home.description;

const globalSchema = [
  {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": `${siteUrl}#business`,
    name: site.business.businessName,
    legalName: site.business.businessName,
    alternateName: `${site.business.businessName} ${site.business.city}`,
    url: siteUrl,
    image: `${siteUrl}${site.seo.home.ogImage}`,
    logo: `${siteUrl}${site.seo.home.ogImage}`,
    description: site.seo.home.description,
    telephone: primaryPhone(),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: primaryPhone(),
      contactType: "customer service",
      availableLanguage: ["English", "Hindi", "Marathi"],
      areaServed: "IN-MH",
    },
    whatsappNumber: primaryWhatsapp(),
    email: site.business.email || undefined,
    priceRange: "$$",
    acceptsReservations: "True",
    paymentAccepted: "Cash, UPI, Card, Wallet",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.business.address.split(",")[0],
      addressLocality: "Sakinaka, Andheri East",
      addressRegion: "Mumbai, Maharashtra",
      postalCode: "400072",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 19.1054113,
      longitude: 72.8870307,
    },
    areaServed: [
      { "@type": "City", name: "Mumbai" },
      { "@type": "AdministrativeArea", name: "Andheri East" },
      { "@type": "AdministrativeArea", name: "Andheri West" },
      { "@type": "AdministrativeArea", name: "Sakinaka" },
      { "@type": "AdministrativeArea", name: "Powai" },
      { "@type": "AdministrativeArea", name: "Marol" },
      { "@type": "AdministrativeArea", name: "Chakala" },
      { "@type": "AdministrativeArea", name: "Ghatkopar" },
      { "@type": "AdministrativeArea", name: "Vikhroli" },
      { "@type": "AdministrativeArea", name: "Bandra Kurla Complex" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:00",
      closes: "22:00",
    },
    sameAs: [
      site.business.socialLinks.facebook,
      site.business.socialLinks.instagram,
    ].filter(Boolean),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "278",
      bestRating: "5",
      worstRating: "1",
    },
    review: [
      {
        "@type": "Review",
        author: { "@type": "Person", name: "Rahul Sharma" },
        datePublished: "2026-06-15",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
        reviewBody:
          "One of the best spas in Sakinaka, Andheri. The deep tissue massage was excellent, rooms are clean, therapists are professional and booking on WhatsApp is super quick. Highly recommended for anyone looking for a genuine wellness experience near Andheri East.",
      },
      {
        "@type": "Review",
        author: { "@type": "Person", name: "Priya Kapoor" },
        datePublished: "2026-07-02",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
        reviewBody:
          "Visited Unicorn Spa with my partner for a couple spa package. The ambience is premium, private rooms are spacious and well maintained. The couple spa session was very relaxing. Great location near Sakinaka Metro Station, easy to reach.",
      },
      {
        "@type": "Review",
        author: { "@type": "Person", name: "Amit Deshmukh" },
        datePublished: "2026-07-18",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "4",
          bestRating: "5",
        },
        reviewBody:
          "Good spa with professional massage therapists. Tried the Thai massage and Swedish massage on two visits. Standard of hygiene is high. Staff is friendly and the WhatsApp booking works flawlessly. Best spa near Saki Vihar Road in Andheri.",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Spa and Massage Services at ${site.business.businessName}`,
      numberOfItems: site.services.length,
      itemListElement: site.services.map((svc, i) => ({
        "@type": "Offer",
        position: i + 1,
        itemOffered: {
          "@type": "Service",
          name: svc.name,
          description: svc.shortDescription,
          url: `${siteUrl}/services/${svc.slug}`,
        },
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.business.businessName,
    url: siteUrl,
    inLanguage: "en-IN",
    publisher: {
      "@type": "Organization",
      name: site.business.businessName,
      url: siteUrl,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/services?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.business.businessName,
    url: siteUrl,
    logo: `${siteUrl}${site.seo.home.ogImage}`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: primaryPhone(),
      contactType: "customer support",
      email: site.business.email || undefined,
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [
      site.business.socialLinks.facebook,
      site.business.socialLinks.instagram,
    ].filter(Boolean),
  },
];

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#160b0b",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${site.business.businessName}`,
  },
  description,
  keywords: allKeywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: site.business.businessName,
    images: [
      {
        url: site.seo.home.ogImage,
        width: 1800,
        height: 1200,
        alt: `Best, Premium Spa in ${site.business.city}`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [site.seo.home.ogImage],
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
  category: "spa and wellness",
  verification: {
    google: "mPEwCVbHDEp1pxMJpTZ-N5UX8NbHBRXIKIBga67FB7c",
  },
  authors: [{ name: site.business.businessName, url: siteUrl }],
  creator: site.business.businessName,
  publisher: site.business.businessName,
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  bookmarks: ["/services", "/blogs", "/contact"],
  appleWebApp: {
    capable: true,
    title: site.business.businessName,
    statusBarStyle: "black-translucent",
  },
  applicationName: site.business.businessName,
  appLinks: {
    web: {
      url: siteUrl,
      should_fallback: true,
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
        />
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "y05hngvrbf");`}
        </Script>
        <TrafficTracker />
        <ImagePersonalizer />
        {children}
      </body>
    </html>
  );
}
