import data from "@/data/pricing.json";

type Rates = Record<string, number | null>;

const fmt = new Intl.NumberFormat("en-IN");

export const ratesUpdated = new Date(data.updated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

/** The outstation minimum is stated in the rate notes ("minimum of 300 km per day"). */
export const OUTSTATION_MIN_KM = 300;

export const inr = (n: number) => `₹${fmt.format(n)}`;

export function vehicleName(id: string): string {
  return data.vehicles.find((v) => v.id === id)?.name ?? id;
}

/** The published rate for a vehicle on the row whose label starts with `rowStart`, or null if none is published. */
export function rateOf(rowStart: string, vehicleId: string): number | null {
  const row = data.rows.find((r) => r.label.startsWith(rowStart));
  return row ? ((row.rates as Rates)[vehicleId] ?? null) : null;
}

/** "₹2,250", or `fallback` when the rate is removed from the JSON file, so a pricing edit never breaks a page. */
export function rateText(rowStart: string, vehicleId: string, fallback = "on request"): string {
  const v = rateOf(rowStart, vehicleId);
  return v == null ? fallback : inr(v);
}

export interface RateCard {
  title: string;
  unit: string;
  items: { name: string; value: string }[];
}

/** One card of rates for the chosen vehicles. Vehicles with no published rate are left out; null when none remain. */
export function rateCard(rowStart: string, vehicleIds: string[]): RateCard | null {
  const row = data.rows.find((r) => r.label.startsWith(rowStart));
  if (!row) return null;
  const items = vehicleIds
    .map((id) => ({ name: vehicleName(id), v: (row.rates as Rates)[id] ?? null }))
    .filter((x): x is { name: string; v: number } => x.v != null)
    .map((x) => ({ name: x.name, value: inr(x.v) }));
  return items.length ? { title: row.label, unit: row.unit, items } : null;
}

/** Minimum charge for one outstation day (300 km at the per-km rate), for the chosen vehicles. */
export function outstationDayCard(vehicleIds: string[]): RateCard | null {
  const items = vehicleIds
    .map((id) => ({ name: vehicleName(id), v: rateOf("Outstation", id) }))
    .filter((x): x is { name: string; v: number } => x.v != null)
    .map((x) => ({ name: x.name, value: inr(x.v * OUTSTATION_MIN_KM) }));
  return items.length ? { title: `Minimum for one day (${OUTSTATION_MIN_KM} km)`, unit: "at the per km rate", items } : null;
}
