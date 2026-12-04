import type { Metadata } from "next";
import { site } from "@/lib/site";

const SHARE_IMAGE = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "Shree Travels, corporate car rental in Nagpur" };

/** The business entity every page's structured data points back to. */
export const businessId = `${site.url}/#business`;

/** Title, description, canonical and social tags for one page. `path` starts with "/". */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const full = `${title} | Shree Travels Nagpur`;
  return {
    title,
    description,
    alternates: { canonical: path },
    // A page that sets its own openGraph loses the default share image, so it is named here.
    openGraph: { type: "website", siteName: "Shree Travels", locale: "en_IN", title: full, description, url: `${site.url}${path}`, images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title: full, description, images: [SHARE_IMAGE.url] },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

export function serviceLd({ name, description, path, serviceType }: { name: string; description: string; path: string; serviceType: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    url: `${site.url}${path}`,
    provider: { "@id": businessId },
    areaServed: { "@type": "City", name: "Nagpur" },
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
