import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, MapPin, Phone, Sparkles } from "lucide-react";
import { QuickCtaStrip, SiteFooter, SiteHeader, StickyCta } from "@/app/components/SiteChrome";
import { WhatsAppIcon } from "@/app/components/WhatsAppIcon";
import { directionHref, phoneHref, primaryPhone, primaryWhatsapp, site, siteUrl, whatsappHref } from "@/app/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return site.services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = site.services.find((item) => item.slug === slug);
  if (!service) return {};

  const nearbyKws = site.nearbyAreas.slice(0, 5).flatMap((area) => [
    `${service.name.toLowerCase()} near ${area.name}`,
    `${service.slug.replaceAll("-", " ")} ${area.name.toLowerCase()}`,
  ]);

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: [...service.keywords, ...nearbyKws],
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `${siteUrl}/services/${service.slug}`,
      type: "article",
      images: [service.image]
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.seoDescription,
      images: [service.image],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = site.services.find((item) => item.slug === slug) || site.services[0];
  const related = site.services.filter((item) => item.slug !== service.slug).slice(0, 6);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${siteUrl}/services/${service.slug}#service`,
      name: service.name,
      alternateName: `${service.name} in ${site.business.city}`,
      description: `${service.longDescription} Served at ${site.business.businessName} in ${site.business.address} near Sakinaka Metro Station, Andheri East.`,
      provider: {
        "@id": `${siteUrl}#business`,
      },
      areaServed: [
        site.business.city,
        ...site.nearbyAreas.map((a) => a.name),
      ],
      serviceType: "Spa and Massage Therapy",
      audience: {
        "@type": "Audience",
        audienceType: "Adults seeking wellness, relaxation and therapeutic massage services",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${service.name} at ${site.business.businessName}`,
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.name,
              url: `${siteUrl}/services/${service.slug}`,
            },
          },
        ],
      },
      mainEntityOfPage: `${siteUrl}/services/${service.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((faq, idx) => ({
        "@type": "Question",
        position: idx + 1,
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
        { "@type": "ListItem", position: 3, name: service.name, item: `${siteUrl}/services/${service.slug}` }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      url: `${siteUrl}/services/${service.slug}`,
      name: service.seoTitle,
      description: service.seoDescription,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${siteUrl}#website` },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
          { "@type": "ListItem", position: 3, name: service.name, item: `${siteUrl}/services/${service.slug}` }
        ],
      },
      mainEntity: { "@id": `${siteUrl}/services/${service.slug}#service` },
    },
  ];

  const nearbyList = site.nearbyAreas.slice(0, 8);
  const serviceNames = site.services.slice(0, 6);

  return (
    <main className="page-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />
      <section className="hero">
        <div className="hero-copy">
          <Link className="eyebrow" href="/services"><ArrowLeft size={18} /> All Services</Link>
          <h1>{service.name} in {site.business.city}</h1>
          <p>{service.longDescription}</p>
          <p style={{ marginTop: 14, lineHeight: 1.7, color: "#d9d2d2" }}>
            {site.business.businessName} offers premium {service.name.toLowerCase()} sessions across
            nearby locations including {nearbyList.map((a) => a.name).join(", ")}. Book your {service.slug.replaceAll("-", " ")} appointment
            for Sakinaka, Andheri East today via WhatsApp or phone call, and enjoy a hygienic, professional wellness spa experience.
            Popular add-on services include {serviceNames.filter((s) => s.slug !== service.slug).slice(0, 3).map((s) => s.name.toLowerCase()).join(", ")}.
          </p>
          <div className="badges">
            {service.keywords.map((keyword) => <span className="badge" key={keyword}><Sparkles size={16} /> {keyword}</span>)}
          </div>
          <div className="cta-row">
            <a className="btn" href={phoneHref(primaryPhone())}><Phone size={20} /> Call For Booking</a>
            <a className="btn secondary" href={whatsappHref(primaryWhatsapp(), `Hello, I want to book ${service.name}.`)}><WhatsAppIcon size={20} /> WhatsApp Now</a>
            <a className="btn ghost" href={directionHref()} target="_blank"><MapPin size={20} /> Get Direction</a>
          </div>
        </div>
        <div className="hero-media">
          <Image src={service.image} alt={service.alt} fill priority sizes="(max-width: 980px) 100vw, 45vw" />
        </div>
      </section>
      <QuickCtaStrip />

      <section className="section alt">
        <div className="section-head"><div><p className="eyebrow"><CheckCircle2 size={18} /> Benefits</p><h2>Why Choose {service.name}</h2></div></div>
        <div className="benefit-grid">{service.benefits.map((item) => <div className="benefit" key={item}>{item}</div>)}</div>
      </section>

      <section className="section">
        <div className="section-head"><div><p className="eyebrow"><Sparkles size={18} /> Process</p><h2>Professional Spa Process</h2></div></div>
        <div className="benefit-grid">{service.process.map((item) => <div className="benefit" key={item}>{item}</div>)}</div>
      </section>

      <section className="section alt">
        <div className="section-head"><div><p className="eyebrow"><CheckCircle2 size={18} /> Best For</p><h2>Who Should Choose This Service</h2></div></div>
        <div className="benefit-grid">{service.whoShouldChoose.map((item) => <div className="benefit" key={item}>{item}</div>)}</div>
      </section>

      <section className="section">
        <div className="section-head"><div><p className="eyebrow"><CheckCircle2 size={18} /> FAQ</p><h2>{service.name} Questions</h2></div></div>
        <div className="faq-grid">{service.faqs.map((item) => <article className="faq-item" key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></article>)}</div>
      </section>

      <section className="section alt">
        <div className="section-head"><div><p className="eyebrow"><Sparkles size={18} /> Related Services</p><h2>More Massage Services in {site.business.city}</h2></div></div>
        <div className="service-grid">
          {related.map((item) => (
            <article className="service-card" key={item.slug}>
              <div className="service-image"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 980px) 50vw, 33vw" /></div>
              <div className="service-body"><h3>{item.name}</h3><p>{item.shortDescription}</p><Link className="btn ghost" href={`/services/${item.slug}`}>View Details</Link></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow"><MapPin size={18} /> Serving Nearby Areas</p>
            <h2>{service.name} Near These {site.business.city} Locations</h2>
          </div>
        </div>
        <div className="benefit-grid">
          {site.nearbyAreas.map((area) => (
            <Link
              className="benefit"
              href={`/services?area=${area.slug}`}
              key={area.slug}
              style={{ textDecoration: "none" }}
            >
              <strong style={{ display: "block", marginBottom: 6 }}>{area.name}</strong>
              <span style={{ fontSize: 14, opacity: 0.85, lineHeight: 1.6 }}>
                {service.name} in {area.name} • {service.name.toLowerCase()} near {area.name} • Spa near {area.name} for professional massage therapy.
              </span>
            </Link>
          ))}
        </div>
        <div style={{ marginTop: 28 }} className="seo-text">
          Looking for {service.name.toLowerCase()} in Sakinaka, Andheri East near Sakinaka Metro Station or Saki Vihar Road? {site.business.businessName} serves the entire Andheri East belt including Sakinaka, Marol Naka, Asalpha, Powai, Chakala, JB Nagar, Seepz, MIDC Andheri and Airport Road Metro with hygienic {service.name.toLowerCase()} sessions. We are located inside Pranik Chambers on Saki Vihar Road and accept same-day {service.slug.replaceAll("-", " ")} appointments via WhatsApp booking.
        </div>
      </section>

      <SiteFooter />
      <StickyCta />
    </main>
  );
}
