import { Link } from "wouter";
import { MapPin } from "lucide-react";
import { CITIES } from "@shared/cities";
import { PUBLIC_NAV_LINKS } from "@/lib/publicChrome";

const CITIES_LIST = Object.values(CITIES);

/** Footer for signed-out visitors on public pages. Auth and onboarding screens do not render it. */
export default function PublicFooter() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Link href="/" className="inline-flex items-center no-underline" aria-label="Just Putzit home">
            <img
              src="/brand/justputzit-logo-transparent_def33678.png"
              alt="Just Putzit"
              className="h-10 w-auto object-contain"
            />
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Don’t text forever. Meet somewhere real—starting with a public place and a plan you both choose.
          </p>
          <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-teal-800">
            <MapPin className="h-3.5 w-3.5" /> Live in Milwaukee &amp; Waukesha
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {PUBLIC_NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted-foreground no-underline hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/campus" className="text-muted-foreground no-underline hover:text-foreground">
                Campus
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">Cities</p>
          <ul className="mt-3 space-y-2 text-sm">
            {CITIES_LIST.map((city) => (
              <li key={city.slug}>
                <Link
                  href={`/city/${city.slug}`}
                  className="inline-flex items-center gap-2 text-muted-foreground no-underline hover:text-foreground"
                >
                  {city.name}, {city.stateAbbr}
                  {city.marketStatus === "coming_soon" && (
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                      coming soon
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">Just Putzit</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/signup" className="text-muted-foreground no-underline hover:text-foreground">
                Join free
              </Link>
            </li>
            <li>
              <Link href="/login" className="text-muted-foreground no-underline hover:text-foreground">
                Sign in
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="text-muted-foreground no-underline hover:text-foreground">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-muted-foreground no-underline hover:text-foreground">
                Terms of Service
              </Link>
            </li>
            <li>
              <a href="mailto:support@justputzit.com" className="text-muted-foreground no-underline hover:text-foreground">
                support@justputzit.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/70">
        <div className="container flex flex-col gap-2 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Just Putzit. All rights reserved.</p>
          <p>Public plans first. Report and block tools are in the app.</p>
        </div>
      </div>
    </footer>
  );
}
