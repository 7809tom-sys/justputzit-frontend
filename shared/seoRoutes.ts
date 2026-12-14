/**
 * Public, indexable pages. This list drives three things so they cannot drift apart:
 *   - the build-time prerender (one static HTML file per route with its own head and visible content),
 *   - sitemap.xml and robots.txt (generated into the build output),
 *   - the per-page useSEO() call in the app, so the tags stay the same after React takes over.
 * Private routes (profile, chat, admin, ...) are intentionally not here and keep the plain SPA shell.
 */
import { CITIES, cityWaitlistMailto, signupCityForSlug } from "./cities";
import { siteUrl } from "./site";

export interface SeoLink {
  href: string;
  label: string;
}

export interface SeoRoute {
  /** URL path, no trailing slash ("/" for the homepage). */
  path: string;
  title: string;
  description: string;
  /** Visible content for the static HTML (replaced by the app once JavaScript runs). */
  heading: string;
  intro: string;
  highlights: string[];
  changefreq: "daily" | "weekly" | "monthly";
  priority: string;
  /** Primary call to action in the static HTML. Defaults to the free signup link. */
  cta?: SeoLink;
  jsonLd?: Record<string, unknown>;
}

const HOME: SeoRoute = {
  path: "/",
  title: "Just Putzit — Meet Somewhere Real.",
  description:
    "Just Putzit is the local dating app for Milwaukee and Waukesha: meet someone with Sally, our AI guide, then make a real public plan at a local spot or official event.",
  heading: "Don’t text forever. Meet somewhere real.",
  intro:
    "Just Putzit is the alternative to swipe-only apps and conversations that go nowhere. Sally, our AI matchmaking guide, helps you meet someone for a real date—then turns the plan into a public place or official event. Live in Milwaukee and Waukesha.",
  highlights: [
    "Live now in Milwaukee and Waukesha, with waitlists open for other cities.",
    "Sally is an AI guide—never a fake member profile.",
    "Match with intent, then show up somewhere real.",
    "A place is part of the match: plans start at public local spots and official events.",
    "Safety tools are visible: private report and block tools for every member.",
  ],
  changefreq: "weekly",
  priority: "1.0",
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Just Putzit",
    operatingSystem: "Web",
    applicationCategory: "SocialNetworkingApplication",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description:
      "Meet someone with Sally, an AI matchmaking guide, then make a real plan at a public local place or official event.",
    url: siteUrl("/"),
  },
};

const STATIC_ROUTES: SeoRoute[] = [
  HOME,
  {
    path: "/safety",
    title: "Safety & Trust — Just Putzit",
    description:
      "How Just Putzit keeps real-world meetups safe: public-event invitations, member-controlled opt-ins, and private report and block tools.",
    heading: "Real-world connections, on your terms",
    intro:
      "Just Putzit helps members discover public local activities, control connection preferences, and use private report and block tools when something does not feel right.",
    highlights: [
      "You choose your connection settings: friendship and dating introductions are private opt-ins.",
      "Block closes the connection in both directions, and the other member is not told.",
      "Reports are private and go to the moderation queue without identifying the reporter.",
      "Plans start in public places; invitations never share contact details or a home address.",
      "Meet in a public venue, tell someone you trust where you are going, and trust your instincts.",
    ],
    changefreq: "monthly",
    priority: "0.6",
  },
  {
    path: "/campus",
    title: "Campus Dating Pool — Just Putzit",
    description:
      "Join your university’s dating pool on Just Putzit and meet students from your campus for real dates and activities. Carroll University waitlist open now.",
    heading: "Campus Dating Pool",
    intro:
      "A campus-focused dating pool, starting with Carroll University in Waukesha. Join the waitlist, or sign in to see the campus pools available to you.",
    highlights: [
      "Campus pools for universities near you, Waukesha first.",
      "Join or leave your campus pool at any time.",
      "Report and block tools are available in the app.",
    ],
    changefreq: "weekly",
    priority: "0.7",
  },
  {
    path: "/campus/carroll",
    title: "Just Putzit at Carroll University",
    description:
      "Just Putzit is coming to Carroll University. Real dates, real people, no swiping: Sally sets it up and you just show up. Join the waitlist.",
    heading: "Just Putzit is coming to Carroll.",
    intro: "Real dates. Real people. No swiping. Sally sets it up — you just show up.",
    highlights: [
      "Sally sets it up: tell her what you like and she plans the date.",
      "Verified students only.",
      "Games and icebreakers to make the first meeting easy.",
    ],
    changefreq: "weekly",
    priority: "0.7",
  },
  {
    path: "/activity-board",
    title: "What’s Happening Near You — Just Putzit",
    description:
      "Local activities, date ideas, and things to do this weekend. Find something to do near you and someone to go with on Just Putzit.",
    heading: "What’s Happening Near You",
    intro: "Stop putzing around alone — find something amazing to do this weekend.",
    highlights: [
      "Local activities and date ideas, sorted by what is near you.",
      "Save events for later and share them with a friend.",
      "Independent local spots and official events.",
    ],
    changefreq: "daily",
    priority: "0.8",
  },
  {
    path: "/community",
    title: "Community Groups — Just Putzit",
    description:
      "Find your people. Join a local community group for books, outdoors, food, music, art, fitness, and more, then show up together.",
    heading: "Community Groups",
    intro: "Find your people. Join a group, show up, and stop putzing around alone.",
    highlights: [
      "Groups for book clubs, hiking, cooking, music, arts, fitness, travel, gaming, and more.",
      "Start your own group and invite locals who share your interests.",
      "Group meetups happen in public local places.",
    ],
    changefreq: "weekly",
    priority: "0.7",
  },
  {
    path: "/events",
    title: "Local Events Near You — Just Putzit",
    description:
      "Browse upcoming Milwaukee and Waukesha community events, including free and low-cost ideas for a first meetup. Filter by category, city, and price.",
    heading: "Local events near you",
    intro: "Milwaukee and Waukesha community events, with free and low-cost options marked.",
    highlights: [
      "Community calendars, library programs, and local listings in one place.",
      "Filter by category, city, and price.",
      "Pick something public and easy to leave if it is not a fit.",
    ],
    changefreq: "daily",
    priority: "0.8",
  },
  {
    path: "/things-to-do",
    title: "Things to Do Near You — Just Putzit",
    description:
      "Concrete date ideas and outings around Milwaukee and Waukesha. Filter by mood, budget, time of day, and who is coming along, then find a nearby venue.",
    heading: "Things to do near you",
    intro:
      "Concrete date ideas and outings around Milwaukee and Waukesha, with filters for mood, budget, time of day, and who is coming.",
    highlights: [
      "58+ concrete plans—free walks, bowling, trivia, live music, classes, and seasonal outings.",
      "Filters for budget, time of day, and group type.",
      "Pair an idea with a nearby public venue.",
    ],
    changefreq: "weekly",
    priority: "0.8",
  },
  {
    path: "/entertainment",
    title: "Live Music, Comedy & Entertainment Near You — Just Putzit",
    description:
      "Find live music, comedy, theatre, film, festivals, and community performances around Milwaukee and Waukesha. Every listing links to its official source.",
    heading: "What’s on near you",
    intro:
      "Live music, comedy, theatre, film, festivals, and community performances from current local event feeds.",
    highlights: [
      "Every listing links to its official source for final times, tickets, and accessibility details.",
      "Filter by live bands, comedy, karaoke, theatre, film, festivals, and family shows.",
      "A public show or performance makes an easy first plan.",
    ],
    changefreq: "weekly",
    priority: "0.7",
  },
  {
    path: "/privacy",
    title: "Privacy Policy — Just Putzit",
    description:
      "How Just Putzit handles profile, location, and activity information, and the choices members have.",
    heading: "Privacy Policy",
    intro: "How Just Putzit collects, uses, and protects personal information.",
    highlights: [
      "What we collect and why.",
      "Your choices about profile, location, and connection settings.",
      "Contact support@justputzit.com with privacy questions.",
    ],
    changefreq: "monthly",
    priority: "0.3",
  },
  {
    path: "/terms",
    title: "Terms of Service — Just Putzit",
    description:
      "The rules for using Just Putzit, including meeting in public places, reporting concerns, and account removal.",
    heading: "Terms of Service",
    intro: "The rules for using Just Putzit and meeting other members.",
    highlights: [
      "Members must be 18 years of age or older.",
      "Meet in a public place and tell someone you trust where you are going.",
      "Report and block tools support moderation review; they are not an emergency service.",
    ],
    changefreq: "monthly",
    priority: "0.3",
  },
];

const CITY_ROUTES: SeoRoute[] = Object.values(CITIES).map((city) => {
  const live = city.marketStatus === "live";
  const signupCity = signupCityForSlug(city.slug);
  const title = live
    ? `Dating App ${city.name} ${city.stateAbbr} — Just Putzit`
    : `Just Putzit Is Coming to ${city.name} ${city.stateAbbr} — Join the Waitlist`;
  const description = live
    ? city.description
    : `Just Putzit is not live in ${city.name} yet. See planned date ideas for ${city.name}, join the waitlist for launch updates, and try the Milwaukee launch.`;
  const intro = live
    ? city.description
    : `Just Putzit is not live in ${city.name} yet. Join the waitlist for launch updates, or see what is already happening in Milwaukee and Waukesha.`;

  return {
    path: `/city/${city.slug}`,
    title,
    description,
    heading: live ? `The Dating App Built for ${city.name}` : `Just Putzit is coming to ${city.name}`,
    intro,
    highlights: [
      ...city.activities.map((activity) => `Date idea: ${activity}`),
      ...(live
        ? city.neighborhoods.length
          ? [`Popular areas: ${city.neighborhoods.join(", ")}`]
          : []
        : ["Live now in Milwaukee and Waukesha — join the waitlist for this city."]),
    ],
    changefreq: "monthly",
    priority: live ? "0.9" : "0.5",
    cta: live && signupCity
      ? { href: `/signup?city=${signupCity}`, label: `Join Just Putzit in ${city.name}` }
      : { href: cityWaitlistMailto(city), label: `Join the ${city.name} waitlist` },
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: live ? `Just Putzit in ${city.name}` : `Just Putzit is coming to ${city.name}`,
      description,
      url: siteUrl(`/city/${city.slug}`),
      about: {
        "@type": "City",
        name: city.name,
        containedInPlace: { "@type": "State", name: city.state },
      },
      isPartOf: { "@type": "WebSite", name: "Just Putzit", url: siteUrl("/") },
    },
  };
});

/** Every prerendered, sitemap-listed route, in sitemap order. */
export const SEO_ROUTES: SeoRoute[] = [...STATIC_ROUTES, ...CITY_ROUTES];

export function getSeoRoute(path: string): SeoRoute {
  const route = SEO_ROUTES.find((r) => r.path === path);
  if (!route) throw new Error(`No SEO route for ${path}`);
  return route;
}

/** useSEO() options for a public route, so the live page keeps the tags its prerendered HTML shipped with. */
export function seoTagsFor(path: string) {
  const route = getSeoRoute(path);
  return { title: route.title, description: route.description, canonical: siteUrl(route.path), jsonLd: route.jsonLd };
}

/** Links rendered in the static HTML of every public page so crawlers can reach the others. */
export const SEO_NAV_LINKS: SeoLink[] = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/things-to-do", label: "Things to Do" },
  { href: "/entertainment", label: "Entertainment" },
  { href: "/activity-board", label: "Activity Board" },
  { href: "/community", label: "Community" },
  { href: "/campus", label: "Campus" },
  { href: "/safety", label: "Safety" },
  ...Object.values(CITIES).map((city) => ({
    href: `/city/${city.slug}`,
    label: `${city.name}, ${city.stateAbbr}${city.marketStatus === "coming_soon" ? " (coming soon)" : ""}`,
  })),
];

/** Paths robots.txt keeps out of the index (private or signed-in areas). */
export const ROBOTS_DISALLOW = [
  "/api/",
  "/onboarding",
  "/interview",
  "/profile",
  "/matches",
  "/chat/",
  "/games/",
  "/admin",
  "/verify-account",
  "/concierge",
  "/marketplace",
  "/bookings",
  "/vendor",
  "/couples",
];

export const ROBOTS_ALLOW = [
  "/",
  "/city/",
  "/events",
  "/things-to-do",
  "/entertainment",
  "/activity-board",
  "/community",
  "/safety",
  "/campus",
  "/privacy",
  "/terms",
];
