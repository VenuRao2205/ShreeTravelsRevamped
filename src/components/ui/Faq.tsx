import { Plus } from "lucide-react";

export default function Faq({ items, title = "Common questions" }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="bg-ink py-16 sm:py-24">
      <div className="container-page">
        <h2 className="mb-8 text-[clamp(2rem,4.4vw,3.5rem)]">{title}</h2>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {items.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-bold text-white [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus size={22} className="shrink-0 text-brand-500 transition-transform group-open:rotate-45" aria-hidden />
              </summary>
              <p className="mt-3 max-w-3xl text-lg text-neutral-300">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
