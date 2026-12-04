import { services, site } from "@/lib/site";
import { outstationDayCard, rateCard, rateText, ratesUpdated, type RateCard } from "@/lib/rates";

export interface Faq { q: string; a: string }

export interface ServicePage {
  slug: (typeof services)[number]["slug"];
  /** Page title (the site name is added after it) */
  metaTitle: string;
  metaDescription: string;
  h1: [string, string];
  intro: string;
  who: string[];
  rates: (RateCard | null)[];
  faqs: Faq[];
  /** other service slugs to link to */
  related: ServicePage["slug"][];
}

const phone = site.phoneShort;
const call = "Call to confirm the rate for your date.";

export const servicePages: ServicePage[] = [
  {
    slug: "corporate-car-rental",
    metaTitle: "Corporate Car Rental in Nagpur",
    metaDescription:
      "Corporate car rental in Nagpur: hourly, daily and monthly cars with professional chauffeurs, billed to your company. Serving Nagpur's businesses since 1994.",
    h1: ["Corporate car rental", "in Nagpur."],
    intro: "Hourly, daily and monthly cars with professional chauffeurs, billed to your company. We serve IT, BPO, KPO and other corporate offices across Nagpur.",
    who: [
      `Shree Travels has been driving Nagpur's businesses since ${site.since}. Whether you need one car for a visiting director or a regular arrangement for your office, we plan the car, the chauffeur and the timing, and bill your company.`,
      "Pick the package that matches the day: 8 hours / 80 km, 10 hours / 100 km or 12 hours / 120 km. Fuel and the chauffeur are included in package rates. Tolls, parking and state taxes outside the package are extra.",
    ],
    rates: [rateCard("8 hrs", ["dzire", "innova", "crysta"]), rateCard("10 hrs", ["dzire", "innova", "crysta"]), rateCard("12 hrs", ["dzire", "innova", "crysta"])],
    faqs: [
      { q: "What does a corporate car rental package include?", a: "Package rates cover the car, the chauffeur and fuel. Tolls, parking and state taxes outside the package are charged extra." },
      {
        q: "How much does a car cost for 8 hours in Nagpur?",
        a: `A Dzire A/C is ${rateText("8 hrs", "dzire")} for 8 hours / 80 km and an Innova is ${rateText("8 hrs", "innova")} (rates updated ${ratesUpdated}). ${call}`,
      },
      { q: "Can we book cars by the month?", a: "Yes. We offer hourly, daily and monthly options. Send an enquiry with your timings and the number of cars, and we will suggest a plan." },
      { q: "Can our company pay by invoice?", a: "Yes. We bill your company on an invoice, and you can pay it online with PhonePe (UPI, cards or net banking) from our payment page." },
      { q: "Do you provide cars for trips outside Nagpur?", a: "Yes. Outstation trips are charged per km with a minimum of 300 km per day. See our outstation routes from Nagpur for rates." },
    ],
    related: ["airport-transfers", "executive-travel", "employee-transportation"],
  },
  {
    slug: "employee-transportation",
    metaTitle: "Employee Transportation Services in Nagpur",
    metaDescription:
      "Employee transportation in Nagpur: planned routes, fixed schedules and group cars for your team's daily commute. Shree Travels, since 1994.",
    h1: ["Employee transport", "in Nagpur."],
    intro: "Daily commute for your team on planned routes and fixed schedules.",
    who: [
      "When the commute runs late, the whole day starts late. We plan routes around where your people live and when their shifts begin, then keep to the schedule.",
      "Tell us your office location, shift timings and the areas your team travels from. We suggest the routes and cars, and quote a package that fits the number of people.",
    ],
    rates: [],
    faqs: [
      { q: "How is an employee transport route planned?", a: "You share your office address, shift timings and the areas your staff travel from. We propose pickup points and a schedule, and confirm the cars needed." },
      { q: "Can you plan around shift timings?", a: "Yes. Give us your shift timings when you enquire. We plan the schedule around them and confirm what we can cover." },
      { q: "Do you offer packages for regular use?", a: "Yes. Employee transportation is offered as cost-effective packages for regular use, billed to your company." },
      { q: "How do I get a quote?", a: `Send an enquiry or call ${phone} with the number of people, the locations and the timings. You get a clear quote before anything is booked.` },
    ],
    related: ["corporate-car-rental", "event-transportation", "airport-transfers"],
  },
  {
    slug: "airport-transfers",
    metaTitle: "Airport Taxi in Nagpur",
    metaDescription: `Airport taxi in Nagpur for pickup and drop at any hour. Dzire ${rateText("Airport", "dzire")} and Innova ${rateText("Airport", "innova")} per trip. Shree Travels, trusted since ${site.since}.`,
    h1: ["Airport taxi", "in Nagpur."],
    intro: "Pickup and drop for business travellers, at any hour.",
    who: [
      "We run pickups and drops to and from Dr. Babasaheb Ambedkar International Airport and Nagpur railway station. Your chauffeur meets you at the arrival point, helps with luggage and tracks your flight so the pickup matches when you actually land.",
      `The airport or station transfer is a flat rate per trip: Dzire A/C ${rateText("Airport", "dzire")} and Innova ${rateText("Airport", "innova")} (updated ${ratesUpdated}). ${call}`,
    ],
    rates: [rateCard("Airport", ["dzire", "innova"])],
    faqs: [
      { q: "How much is an airport taxi in Nagpur?", a: `A Dzire A/C is ${rateText("Airport", "dzire")} per trip and an Innova is ${rateText("Airport", "innova")} per trip for an airport or station pickup or drop. ${call}` },
      { q: "Do you track flights?", a: "Yes. Flight tracking is part of the service, so your chauffeur is there when you land." },
      { q: "Can I book an early morning or late night transfer?", a: "Yes. Airport transfers are available 24/7. For very early or late pickups, call us in advance so we can confirm your chauffeur." },
      { q: "Do you also do railway station pickups and drops?", a: "Yes. The same per-trip rate applies to airport and railway station transfers." },
    ],
    related: ["corporate-car-rental", "executive-travel", "event-transportation"],
  },
  {
    slug: "executive-travel",
    metaTitle: "Executive Car Rental in Nagpur",
    metaDescription: `Executive car rental in Nagpur with experienced chauffeurs, premium vehicles and flexible scheduling for senior staff and guests. Shree Travels, since ${site.since}.`,
    h1: ["Executive travel", "in Nagpur."],
    intro: "Comfortable cars and experienced drivers for senior staff and guests.",
    who: [
      "For leadership visits and important guests, the car and the chauffeur set the tone. We offer premium vehicle options with experienced chauffeurs, and your itinerary and conversations stay private.",
      `Package rates for an 8 hour / 80 km day: Innova Crysta ${rateText("8 hrs", "crysta")}, Fortuner ${rateText("8 hrs", "fortuner")} and Mercedes ${rateText("8 hrs", "mercedes")}. ${call}`,
    ],
    rates: [rateCard("8 hrs", ["crysta", "fortuner", "mercedes"]), rateCard("12 hrs", ["crysta", "fortuner", "mercedes"]), rateCard("Extra hour", ["crysta", "fortuner", "mercedes"])],
    faqs: [
      { q: "Which cars are available for executive travel?", a: `Our rate card lists the Innova Crysta, the Fortuner and the Mercedes. Call ${phone} to confirm availability for your date.` },
      { q: "Is the schedule flexible?", a: "Yes. Executive travel is arranged with flexible scheduling, so the car follows your plans rather than the other way round." },
      { q: "Are the chauffeurs experienced?", a: "Yes. Executive travel is driven by experienced chauffeurs, and confidentiality is assured." },
    ],
    related: ["airport-transfers", "corporate-car-rental", "event-transportation"],
  },
  {
    slug: "event-transportation",
    metaTitle: "Event and Conference Transport in Nagpur",
    metaDescription: `Event and conference transportation in Nagpur: several cars coordinated around your schedule with a dedicated support team. Shree Travels, since ${site.since}.`,
    h1: ["Event transport", "in Nagpur."],
    intro: "Several cars coordinated around your conference or corporate event.",
    who: [
      "When many guests arrive and leave at the same time, the cars have to follow the programme. We deploy multiple vehicles, coordinate the pickups and keep a dedicated support team reachable through the event.",
      "Tell us the dates, the number of guests, the pickup points and the schedule. We confirm the cars and a rate before anything is booked.",
    ],
    rates: [],
    faqs: [
      { q: "How many cars can you arrange for an event?", a: "We deploy multiple vehicles for an event. Share the number of guests and the timings, and we confirm what we can arrange for your dates." },
      { q: "Who coordinates the cars during the event?", a: "A dedicated support team handles coordination, and you can reach us by phone throughout." },
      { q: "How do I get a quote for an event?", a: `Send an enquiry or call ${phone} with the dates, guest numbers, pickup points and schedule.` },
    ],
    related: ["corporate-car-rental", "airport-transfers", "employee-transportation"],
  },
];

export function servicePage(slug: string): ServicePage | undefined {
  return servicePages.find((s) => s.slug === slug);
}

/** Slugs that have their own page; the 24/7 support item stays on the Services overview. */
export const serviceHasPage = (slug: string) => servicePages.some((s) => s.slug === slug);
export const serviceHref = (slug: string) => (serviceHasPage(slug) ? `/services/${slug}` : `/services#${slug}`);

// ---- Outstation routes ----

export interface Route {
  slug: string;
  to: string;
  /** shown in the title, e.g. "Pench Tiger Reserve" */
  toLong?: string;
  km: number;
  time: string;
  blurb: string;
  tips: string[];
}

/** Distances and times are rounded road figures from public route sources; they vary with the road taken. */
export const routes: Route[] = [
  {
    slug: "nagpur-to-hyderabad",
    to: "Hyderabad",
    km: 500,
    time: "8 to 10 hours",
    blurb: "Hyderabad is about 500 km from Nagpur by road. Most travellers either start early for a same-day arrival or plan an overnight halt.",
    tips: ["Start early: the drive takes most of a day.", "Tell us your return date so we can plan the chauffeur's schedule."],
  },
  {
    slug: "nagpur-to-pune",
    to: "Pune",
    km: 700,
    time: "11 to 12 hours",
    blurb: "Pune is about 700 km from Nagpur, a full day on the road each way. We plan the chauffeur's halts so the drive stays safe and comfortable.",
    tips: ["Plan a full day of driving each way.", "For a return the same week, share both dates when you enquire."],
  },
  {
    slug: "nagpur-to-raipur",
    to: "Raipur",
    km: 290,
    time: "5 to 6 hours",
    blurb: "Raipur is about 290 km from Nagpur, short enough for a day trip to meetings if you start early.",
    tips: ["An early start makes a same-day return practical.", "Tolls, parking and state taxes are extra."],
  },
  {
    slug: "nagpur-to-jabalpur",
    to: "Jabalpur",
    km: 270,
    time: "5 to 6 hours",
    blurb: "Jabalpur is about 270 km from Nagpur. The road passes close to Pench Tiger Reserve, so a stop there is easy to add.",
    tips: ["Add a Pench stop on the way by telling us when you book.", "Tolls, parking and state taxes outside the package are extra."],
  },
  {
    slug: "nagpur-to-pench",
    to: "Pench",
    toLong: "Pench Tiger Reserve",
    km: 90,
    time: "about 2 hours",
    blurb: "The Turia gate of Pench Tiger Reserve is about 85 km from Nagpur via Khawasa. It is an easy day trip by car.",
    tips: ["The park closes during the monsoon, so check dates and book safari permits before you travel.", "A day trip is under the 300 km daily minimum, which is what we bill."],
  },
  {
    slug: "nagpur-to-amravati",
    to: "Amravati",
    km: 155,
    time: "about 3 hours",
    blurb: "Amravati is about 155 km from Nagpur, a comfortable half-day trip within Maharashtra for meetings or family visits.",
    tips: ["A return in one day is easy.", "A round trip is close to the 300 km daily minimum."],
  },
];

export function route(slug: string): Route | undefined {
  return routes.find((r) => r.slug === slug);
}

export const routeTitle = (r: Route) => `Nagpur to ${r.to} Taxi and Car Rental`;

export function routeFaqs(r: Route): Faq[] {
  const name = r.toLong ?? r.to;
  return [
    {
      q: `How much is a taxi from Nagpur to ${name}?`,
      a: `Outstation trips are charged per km: Dzire A/C ${rateText("Outstation", "dzire")}, Innova ${rateText("Outstation", "innova")} and Innova Crysta ${rateText("Outstation", "crysta")} per km, with a minimum of 300 km per day. Tolls, parking and state taxes are extra. The distance is about ${r.km} km. ${call}`,
    },
    { q: `How long does the drive from Nagpur to ${name} take?`, a: `About ${r.time}, depending on traffic, road works and halts.` },
    { q: "Can I book a return or multi-day trip?", a: "Yes. Tell us your dates and stops and we quote for the whole trip." },
    { q: "Are tolls and parking included in the rate?", a: "No. Tolls, parking and state taxes outside the package are extra." },
  ];
}

export function routeRateCards(): (RateCard | null)[] {
  return [rateCard("Outstation", ["dzire", "innova", "crysta"]), outstationDayCard(["dzire", "innova", "crysta"])];
}
