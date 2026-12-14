/**
 * Presentation helpers for event cards.
 *
 * Some upstream calendars store HTML fragments, scraped labels, and placeholder values (a paid show with
 * priceCents = 0, for example). These helpers keep that noise out of the public UI without changing the
 * stored event records.
 */

const CITY_STATES: Record<string, string> = {
  milwaukee: "WI",
  waukesha: "WI",
  brookfield: "WI",
  "west allis": "WI",
  wauwatosa: "WI",
  "new berlin": "WI",
  cudahy: "WI",
  madison: "WI",
  chicago: "IL",
};

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  nbsp: " ",
  quot: "\"",
  apos: "'",
  lt: "<",
  gt: ">",
  mdash: "—",
  ndash: "–",
  hellip: "…",
  rsquo: "’",
  lsquo: "‘",
  ldquo: "“",
  rdquo: "”",
};

/** The city and state shown on a card, e.g. "Chicago, IL". Unknown cities are left as-is. */
export function formatEventCity(city?: string | null): string {
  const trimmed = (city ?? "").trim();
  if (!trimmed) return "";
  if (trimmed.includes(",")) return trimmed;
  const state = CITY_STATES[trimmed.toLowerCase()];
  return state ? `${trimmed}, ${state}` : trimmed;
}

/** Venue plus city for a card's location line. */
export function formatEventLocation(city?: string | null, venueName?: string | null): string {
  const place = formatEventCity(city);
  const venue = (venueName ?? "").trim();
  if (venue && place) return `${venue}, ${place}`;
  return venue || place;
}

/** A readable price label. A paid event with no stored amount is not advertised as "$0". */
export function formatEventPrice(isFree: boolean, priceCents: number): string {
  if (isFree) return "FREE";
  if (priceCents > 0) {
    const dollars = priceCents / 100;
    return Number.isInteger(dollars) ? `$${dollars}` : `$${dollars.toFixed(2)}`;
  }
  return "See venue";
}

export interface EventWhen {
  dateLabel: string;
  timeLabel: string | null;
}

function zonedParts(value: Date, timeZone?: string) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const parts = formatter.formatToParts(value);
  return {
    year: parts.find((part) => part.type === "year")?.value,
    month: parts.find((part) => part.type === "month")?.value,
    day: parts.find((part) => part.type === "day")?.value,
  };
}

/**
 * Date/time labels for an event card.
 *
 * Some scraped sources store the source's local wall-clock time as if it were UTC (and use noon as a
 * "time not listed" placeholder). Showing those through the visitor's local timezone turned a 7 p.m.
 * show into 1 p.m. and a noon placeholder into 6 a.m. For scraped rows we read the wall clock in UTC
 * and omit placeholder/midnight times. Correctly converted sources keep the visitor's local timezone.
 */
export function formatEventWhen(
  eventDate: string | Date,
  endDate?: string | Date | null,
  source?: string | null,
): EventWhen {
  const start = new Date(eventDate);
  if (Number.isNaN(start.getTime())) return { dateLabel: "Date to be announced", timeLabel: null };

  const wallClock = source === "scraped";
  const timeZone = wallClock ? "UTC" : undefined;
  const zoneOptions = timeZone ? { timeZone } : {};

  const startDay = zonedParts(start, timeZone);
  let dateLabel = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    ...zoneOptions,
  }).format(start);

  if (endDate) {
    const end = new Date(endDate);
    if (!Number.isNaN(end.getTime())) {
      const endDay = zonedParts(end, timeZone);
      const differentDay =
        startDay.year !== endDay.year || startDay.month !== endDay.month || startDay.day !== endDay.day;
      if (differentDay) {
        const startShort = new Intl.DateTimeFormat("en-US", {
          month: "short",
          day: "numeric",
          ...zoneOptions,
        }).format(start);
        const endShort = new Intl.DateTimeFormat("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          ...zoneOptions,
        }).format(end);
        dateLabel = `${startShort} – ${endShort}`;
      }
    }
  }

  const hours = start.getHours();
  const minutes = start.getMinutes();
  const utcHours = start.getUTCHours();
  const utcMinutes = start.getUTCMinutes();
  const utcSeconds = start.getUTCSeconds();
  const isMidnightOrNoonPlaceholder = wallClock
    ? utcMinutes === 0 && utcSeconds === 0 && (utcHours === 0 || utcHours === 12)
    : hours === 0 && minutes === 0;

  if (isMidnightOrNoonPlaceholder) return { dateLabel, timeLabel: null };

  const timeLabel = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    ...zoneOptions,
  }).format(start);
  return { dateLabel, timeLabel };
}

function decodeHtmlEntities(value: string): string {
  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (match, name: string) => NAMED_ENTITIES[name.toLowerCase()] ?? match);
}

/**
 * Cleans a description for display on a card. Returns an empty string when the stored text is only a
 * scraped date/time/location block that the card already shows in its structured fields.
 */
export function cleanEventDescription(raw?: string | null): string {
  if (!raw) return "";
  let text = raw
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  text = decodeHtmlEntities(text).replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
  text = text.replace(/\s*Add to calendar.*$/i, "").trim();

  // Scrapers stored the event's Date & Time and Location prelude in the description. The card already
  // renders those fields separately, so showing the prelude is pure noise and repeated dates.
  if (/^(?:\|\s*)?(?:Date\s*&\s*Time|Location)/i.test(text)) return "";

  // A leading pipe from an imported table field is never part of the copy.
  text = text.replace(/^\|\s*/, "").trim();
  return text;
}
