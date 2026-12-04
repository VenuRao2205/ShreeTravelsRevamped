import type { RateCard } from "@/lib/rates";
import { ratesUpdated } from "@/lib/rates";

export default function RateCards({ cards, title = "Rates" }: { cards: (RateCard | null)[]; title?: string }) {
  const shown = cards.filter((c): c is RateCard => c !== null);
  if (!shown.length) return null;
  return (
    <section className="bg-ink-900 py-16 sm:py-24">
      <div className="container-page">
        <h2 className="mb-8 text-[clamp(2rem,4.4vw,3.5rem)]">{title}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((c) => (
            <div key={c.title} className="rounded-3xl border border-white/10 bg-ink p-6">
              <p className="font-display text-xl font-bold text-white">{c.title}</p>
              <p className="text-sm text-neutral-500">{c.unit}</p>
              <dl className="mt-4 space-y-2">
                {c.items.map((i) => (
                  <div key={i.name} className="flex items-baseline justify-between gap-4 border-t border-white/10 pt-2">
                    <dt className="text-neutral-300">{i.name}</dt>
                    <dd className="font-display text-lg font-bold tabular-nums text-white">{i.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-neutral-400">
          Fuel and chauffeur are included in package rates. Tolls, parking and state taxes outside the package are extra. Call to confirm the rate for your date. Rates last updated {ratesUpdated}.
        </p>
      </div>
    </section>
  );
}
