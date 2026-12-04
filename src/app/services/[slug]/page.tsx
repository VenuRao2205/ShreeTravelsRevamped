import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import RateCards from "@/components/ui/RateCards";
import Faq from "@/components/ui/Faq";
import JsonLd from "@/components/ui/JsonLd";
import CTA from "@/components/home/CTA";
import { servicePage, servicePages } from "@/content/landing";
import { breadcrumbLd, faqLd, pageMeta, serviceLd } from "@/lib/seo";
import { services } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = servicePage(slug);
  if (!p) return {};
  return pageMeta({ title: p.metaTitle, description: p.metaDescription, path: `/services/${p.slug}` });
}

export default async function ServicePageRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = servicePage(slug);
  if (!p) notFound();
  const base = services.find((s) => s.slug === p.slug)!;
  const path = `/services/${p.slug}`;

  return (
    <main>
      <JsonLd
        data={[
          serviceLd({ name: p.metaTitle, description: p.metaDescription, path, serviceType: base.title }),
          faqLd(p.faqs),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: base.title, path },
          ]),
        ]}
      />
      <PageHeader lines={p.h1} intro={p.intro} />

      <section className="bg-ink">
        <div className="container-page grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="space-y-6 text-lg text-neutral-300">
            {p.who.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <Link href="/contact" className="btn-primary mt-2">Get a quote</Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {base.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-ink-900 p-5">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-500 text-black">
                  <Check size={15} strokeWidth={3.5} />
                </span>
                <span className="text-neutral-200">{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RateCards cards={p.rates} title="Rates for this service" />
      <Faq items={p.faqs} />

      <section className="bg-ink-900 py-16">
        <div className="container-page">
          <h2 className="mb-6 text-2xl">Other services</h2>
          <ul className="flex flex-wrap gap-3">
            {p.related.map((slug) => {
              const r = servicePage(slug);
              return r ? (
                <li key={slug}>
                  <Link href={`/services/${slug}`} className="btn-ghost">{services.find((s) => s.slug === slug)?.title}</Link>
                </li>
              ) : null;
            })}
            <li><Link href="/pricing" className="btn-ghost">All rates</Link></li>
            <li><Link href="/outstation" className="btn-ghost">Outstation routes</Link></li>
          </ul>
        </div>
      </section>
      <CTA />
    </main>
  );
}
