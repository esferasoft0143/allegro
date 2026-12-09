import type { Metadata } from "next";
import { INDEXABLE, site } from "@/lib/site";

type PageSeo = {
  title: string; // full <title>, kept under ~60 characters
  description: string; // kept under ~160 characters
  path: string; // e.g. "/about-us/"
  image?: string;
  noindex?: boolean;
};

export function pageMetadata({ title, description, path, image = "/og-image.jpg", noindex }: PageSeo): Metadata {
  const index = INDEXABLE && !noindex;
  return {
    metadataBase: new URL(site.url),
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      url: path,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
    icons: { icon: "/icon.png", apple: "/apple-icon.png" },
  };
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/allegro-logo-512.png`,
  foundingDate: site.founded,
  email: site.email,
  telephone: site.phone,
  description: site.description,
  areaServed: "IN",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
};

export const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#office`,
  name: site.name,
  url: site.url,
  image: `${site.url}/og-image.jpg`,
  logo: `${site.url}/images/allegro-logo-512.png`,
  email: site.email,
  telephone: site.phone,
  parentOrganization: { "@id": `${site.url}/#organization` },
  address: organizationLd.address,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "18:00",
    },
  ],
};

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
