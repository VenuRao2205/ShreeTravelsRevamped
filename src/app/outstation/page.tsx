import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import RateCards from "@/components/ui/RateCards";
import JsonLd from "@/components/ui/JsonLd";
import CTA from "@/components/home/CTA";
import { routeRateCards, routes } from "@/content/landing";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Outstation Taxi from Nagpur",
  description: "Outstation car rental from Nagpur to Hyderabad, Pune, Raipur, Jabalpur, Pench and Amravati. Per km rates with a 300 km daily minimum and professional chauffeurs.",
  path: "/outstation",
});

export default function OutstationPage() {
  return (
    <main>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Outstation", path: "/outstation" }])} />
      <PageHeader
        lines={["Outstation trips", "from Nagpur."]}
        intro="Hyderabad, Pune, Raipur, Jabalpur and more, with a professional chauffeur. Outstation rates are per km with a minimum of 300 km per day."
      />
      <section className="bg-ink py-16 sm:py-24">
        <div className="container-page">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {routes.map((r) => (
              <li key={r.slug}>
                <Link href={`/outstation/${r.slug}`} className="group block h-full rounded-3xl border border-white/10 bg-ink-900 p-6 transition-colors hover:border-brand-500">
                  <span className="flex items-start justify-between gap-4">
                    <span className="font-display text-2xl font-extrabold text-white">Nagpur to {r.toLong ?? r.to}</span>
                    <ArrowUpRight className="shrink-0 text-brand-500 transition-transform group-hover:rotate-45" aria-hidden />
                  </span>
                  <span className="mt-3 block text-neutral-400">About {r.km} km, {r.time}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-neutral-400">
            Going somewhere else? Call us or send an enquiry with your route and dates. We quote for any destination, not only the ones listed here.
          </p>
        </div>
      </section>
      <RateCards cards={routeRateCards()} title="Outstation rates" />
      <CTA />
    </main>
  );
}
