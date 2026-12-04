import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import RateCards from "@/components/ui/RateCards";
import Faq from "@/components/ui/Faq";
import JsonLd from "@/components/ui/JsonLd";
import CTA from "@/components/home/CTA";
import { route, routeFaqs, routeRateCards, routes, routeTitle } from "@/content/landing";
import { breadcrumbLd, faqLd, pageMeta, serviceLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return routes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = route(slug);
  if (!r) return {};
  const name = r.toLong ?? r.to;
  return pageMeta({
    title: routeTitle(r),
    description: `Taxi and car rental from Nagpur to ${name}, about ${r.km} km and ${r.time}. Per km rates with a professional chauffeur. Shree Travels, Nagpur.`,
    path: `/outstation/${r.slug}`,
  });
}

export default async function RoutePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = route(slug);
  if (!r) notFound();
  const name = r.toLong ?? r.to;
  const path = `/outstation/${r.slug}`;
  const faqs = routeFaqs(r);

  return (
    <main>
      <JsonLd
        data={[
          serviceLd({
            name: routeTitle(r),
            description: `Outstation taxi and car rental from Nagpur to ${name} with a professional chauffeur.`,
            path,
            serviceType: "Outstation car rental",
          }),
          faqLd(faqs),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Outstation", path: "/outstation" },
            { name: `Nagpur to ${name}`, path },
          ]),
        ]}
      />
      <PageHeader lines={[`Nagpur to ${name}`, "taxi service."]} intro={`About ${r.km} km, ${r.time} by road, with a professional chauffeur.`} />

      <section className="bg-ink">
        <div className="container-page grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="space-y-6 text-lg text-neutral-300">
            <p>{r.blurb}</p>
            <p>
              Outstation trips are charged per km with a minimum of 300 km per day. Tolls, parking and state taxes outside the package are extra. We confirm the car and the rate before anything is booked.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/contact" className="btn-primary">Get a quote</Link>
              <Link href="/outstation" className="btn-ghost">All outstation routes</Link>
            </div>
          </div>
          <ul className="grid gap-3">
            {r.tips.map((t) => (
              <li key={t} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-ink-900 p-5">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-500 text-black">
                  <Check size={15} strokeWidth={3.5} />
                </span>
                <span className="text-neutral-200">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RateCards cards={routeRateCards()} title="Outstation rates" />
      <Faq items={faqs} />
      <CTA />
    </main>
  );
}
