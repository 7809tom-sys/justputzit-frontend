import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ChevronDown, MapPin, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { CITIES } from "@shared/cities";
import { PUBLIC_NAV_LINKS } from "@/lib/publicChrome";

const CITIES_LIST = Object.values(CITIES);

/** Navigation for signed-out visitors on public pages. Signed-in members use Navbar/MobileBottomNav. */
export default function PublicNavbar() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? location === "/" : location === href || location.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-orange-100/80 bg-background/95 backdrop-blur-md">
      <div className="container flex h-16 items-center gap-3">
        <Link href="/" className="flex shrink-0 items-center no-underline" aria-label="Just Putzit home">
          <img
            src="/brand/justputzit-logo-transparent_def33678.png"
            alt="Just Putzit"
            className="h-11 w-auto object-contain"
          />
        </Link>

        <nav aria-label="Primary navigation" className="ml-2 hidden min-w-0 items-center gap-0.5 lg:flex">
          {PUBLIC_NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-3 py-2 text-sm font-medium no-underline transition-colors ${
                isActive(item.href)
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className={`flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  location.startsWith("/city/")
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <MapPin className="h-3.5 w-3.5" />
                Cities
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64">
              <DropdownMenuLabel>
                <span className="flex items-center gap-2">
                  <Badge className="bg-teal-700 text-white hover:bg-teal-700">Live now</Badge>
                  Milwaukee &amp; Waukesha
                </span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {CITIES_LIST.map((city) => (
                <DropdownMenuItem key={city.slug} asChild>
                  <Link href={`/city/${city.slug}`} className="flex items-center justify-between gap-3">
                    <span>
                      {city.name}, {city.stateAbbr}
                    </span>
                    {city.marketStatus === "coming_soon" && (
                      <span className="text-[11px] font-medium text-muted-foreground">Coming soon</span>
                    )}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden rounded-full sm:inline-flex">
            <Link href="/login">Sign in</Link>
          </Button>
          <Button asChild size="sm" className="rounded-full gradient-primary text-white">
            <Link href="/signup">Join free</Link>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="rounded-full lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="right" className="w-[min(22rem,90vw)] overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Explore Just Putzit</SheetTitle>
          </SheetHeader>
          <nav aria-label="Mobile navigation" className="mt-4 flex flex-col gap-1">
            {PUBLIC_NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-3 py-2.5 text-sm font-medium no-underline ${
                  isActive(item.href)
                    ? "bg-primary/10 text-primary"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-5 border-t border-border pt-4">
            <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" /> Cities
            </p>
            <div className="flex flex-col gap-1">
              {CITIES_LIST.map((city) => (
                <Link
                  key={city.slug}
                  href={`/city/${city.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm no-underline hover:bg-muted"
                >
                  <span>
                    {city.name}, {city.stateAbbr}
                  </span>
                  {city.marketStatus === "coming_soon" && (
                    <span className="text-[11px] font-medium text-muted-foreground">Coming soon</span>
                  )}
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-5 border-t border-border pt-4">
            <Button asChild variant="outline" className="w-full rounded-full">
              <Link href="/login" onClick={() => setMobileOpen(false)}>Sign in</Link>
            </Button>
            <Button asChild className="mt-2 w-full rounded-full gradient-primary text-white">
              <Link href="/signup" onClick={() => setMobileOpen(false)}>Join free</Link>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
