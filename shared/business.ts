// Single source of truth for Zanders' details, used by both sites and the daily pipeline.
import business from "./business.json";

export { business };

export const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"] as const;
export type Day = (typeof DAYS)[number];

export const DAY_SHORT: Record<Day, string> = {
  monday: "Mon",
  tuesday: "Tue",
  wednesday: "Wed",
  thursday: "Thu",
  friday: "Fri",
  saturday: "Sat",
  sunday: "Sun",
};

type Hours = { opens: string; closes: string };
export const hours = business.hours as Record<Day, Hours | null>;

export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** "06:30" -> "6:30am", "14:00" -> "2pm" */
export function fmtTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${h12}${suffix}` : `${h12}:${String(m).padStart(2, "0")}${suffix}`;
}

/** Collapse consecutive days with identical hours: [{ label: "Mon–Fri", text: "6:30am–2:30pm" }, ...] */
export function hoursGroups(): { label: string; text: string }[] {
  const groups: { days: Day[]; text: string }[] = [];
  for (const day of DAYS) {
    const h = hours[day];
    const text = h ? `${fmtTime(h.opens)}–${fmtTime(h.closes)}` : "Closed";
    const last = groups.at(-1);
    if (last && last.text === text) last.days.push(day);
    else groups.push({ days: [day], text });
  }
  return groups.map(({ days, text }) => ({
    label: days.length === 1 ? DAY_SHORT[days[0]] : `${DAY_SHORT[days[0]]}–${DAY_SHORT[days.at(-1)!]}`,
    text,
  }));
}

export function hoursSentence(): string {
  return hoursGroups()
    .map((g) => `${g.label} ${g.text}`)
    .join(", ");
}

export function addressLine(): string {
  const a = business.address;
  return `${a.street}, ${a.suburb} ${a.state} ${a.postcode}`;
}

/** schema.org CafeOrCoffeeShop — the structured data search engines and AI assistants read. */
export function cafeJsonLd() {
  const a = business.address;
  const byHours = new Map<string, Day[]>();
  for (const day of DAYS) {
    const h = hours[day];
    if (!h) continue;
    const key = `${h.opens}-${h.closes}`;
    byHours.set(key, [...(byHours.get(key) ?? []), day]);
  }
  const sameAs = [business.social.instagram, business.social.facebook, business.googleMapsUrl].filter(Boolean);
  const geo = business.geo as { lat: number; lng: number } | null;

  return stripEmpty({
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": `${business.website}/#cafe`,
    name: business.name,
    description: business.description,
    url: business.website,
    telephone: business.phone,
    email: business.email,
    priceRange: business.priceRange,
    servesCuisine: business.servesCuisine,
    hasMap: business.googleMapsUrl,
    sameAs,
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: a.suburb,
      addressRegion: a.state,
      postalCode: a.postcode,
      addressCountry: a.country,
    },
    geo: geo ? { "@type": "GeoCoordinates", latitude: geo.lat, longitude: geo.lng } : null,
    areaServed: ["Keiraville", "Wollongong", "University of Wollongong"],
    openingHoursSpecification: [...byHours].map(([key, days]) => {
      const [opens, closes] = key.split("-");
      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: days.map((d) => `https://schema.org/${d[0].toUpperCase()}${d.slice(1)}`),
        opens,
        closes,
      };
    }),
  });
}

export function faqJsonLd(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

function stripEmpty<T extends Record<string, unknown>>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== "" && v !== null && !(Array.isArray(v) && v.length === 0)),
  ) as T;
}
