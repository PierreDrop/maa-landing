"use client";

const partners = [
  "Carrefour PF",
  "Fare Miti",
  "Lobby Café",
  "Royal Kikiriri",
  "Monot PF",
  "Heiva Traiteur",
  "Champion PF",
  "Boulangerie Fare Hina",
  "Hôtel Tahiti Nui",
];

export default function PartnerTicker() {
  const doubled = [...partners, ...partners];

  return (
    <section className="bg-white py-12 border-y border-ink/8">
      <div className="text-center mb-8">
        <p className="text-ink/40 text-xs font-semibold uppercase tracking-widest">
          Ils rejoignent l&apos;aventure
        </p>
      </div>
      <div className="overflow-hidden pause-on-hover cursor-default">
        <div className="flex animate-ticker whitespace-nowrap">
          {doubled.map((name, i) => (
            <span key={i} className="inline-flex items-center gap-3 px-8 text-ink/40 font-semibold text-sm">
              <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
