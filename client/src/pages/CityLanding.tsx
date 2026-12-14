/**
 * CityLanding — local landing page for each city in shared/cities.ts.
 * Route: /city/:citySlug
 *
 * Only markets with `marketStatus: "live"` get a signup CTA. Other cities explain that Just Putzit is
 * not live there yet, show locally relevant date ideas, and collect waitlist interest by email.
 */
import { useParams, useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, MapPin, Shield, Sparkles, Star, Clock, ChevronRight, Calendar } from "lucide-react";
import { track } from "@/lib/analytics";
import { ACTIVITY_IDEAS } from "@shared/activityIdeas";
import { CITIES, cityWaitlistMailto, signupCityForSlug, type CityData } from "@shared/cities";
import { seoTagsFor } from "@shared/seoRoutes";
import { useSEO } from "@/hooks/useSEO";
import NotFound from "@/pages/NotFound";

export default function CityLanding() {
  const { citySlug } = useParams<{ citySlug: string }>();
  const city = CITIES[citySlug ?? ""];
  if (!city) return <NotFound />;
  return <CityLandingContent city={city} />;
}

function CityLandingContent({ city }: { city: CityData }) {
  const [, navigate] = useLocation();
  const live = city.marketStatus === "live";
  const signupCity = signupCityForSlug(city.slug);
  const liveHref = signupCity ? `/signup?city=${signupCity}` : "/signup";
  const primaryHref = live ? liveHref : cityWaitlistMailto(city);
  const primaryLabel = live ? `Meet People in ${city.name}` : `Join the ${city.name} waitlist`;
  const finalLabel = live ? "Join Just Putzit — it’s free" : `Join the ${city.name} waitlist`;

  useSEO(seoTagsFor(`/city/${city.slug}`));

  const startPrimaryAction = (placement: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    track("city_cta_clicked", { placement, city: city.slug, mode: live ? "signup" : "waitlist" });
    if (live) {
      event.preventDefault();
      navigate(liveHref);
    }
  };

  const steps = [
    {
      icon: "👵",
      title: "Meet Sally",
      desc: "Sally, our AI matchmaking guide, learns your personality and what you want from a first meet through a short chat.",
    },
    {
      icon: "💙",
      title: "Get Matched",
      desc: live
        ? `Sally matches you with ${city.name} locals who share your vibe, interests, and relationship goals. Quality over quantity.`
        : `When Just Putzit launches in ${city.name}, Sally will match you with locals who share your vibe, interests, and relationship goals.`,
    },
    {
      icon: "📍",
      title: "Go Out",
      desc: live
        ? `Get activity suggestions tailored to ${city.name}. Pick one together and actually meet in person.`
        : `Once live, you’ll get activity suggestions tailored to ${city.name} and can choose a public plan together.`,
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Hero */}
      <section className="relative gradient-warm min-h-[60vh] flex flex-col">
        <div className="container flex-1 flex flex-col items-center justify-center text-center py-16 gap-6">
          <Badge className="bg-primary/10 text-primary border-0 rounded-full px-4 py-1.5 text-sm font-semibold flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" /> {city.name}, {city.state}
          </Badge>
          {!live && (
            <Badge className="bg-amber-100 text-amber-800 border-0 rounded-full px-4 py-1.5 text-sm font-semibold flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Coming soon — not live in {city.name} yet
            </Badge>
          )}
          <h1 className="font-display text-4xl lg:text-6xl font-bold text-foreground leading-tight max-w-3xl">
            {live ? (
              <>The Dating App Built for <span className="text-primary">{city.name}</span></>
            ) : (
              <>Just Putzit is coming to <span className="text-primary">{city.name}</span></>
            )}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
            {live
              ? city.description
              : `We’re building Just Putzit for ${city.name} locals, but we’re not live here yet. Join the waitlist for launch updates, or see what’s already happening in Milwaukee and Waukesha.`}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <a href={primaryHref} onClick={startPrimaryAction("hero")}>
              <Button size="lg" className="gradient-sally text-white border-0 shadow-lg rounded-full px-8 text-lg gap-2">
                <Sparkles className="w-5 h-5" />
                {primaryLabel}
                <ChevronRight className="w-4 h-4" />
              </Button>
            </a>
            {live ? (
              <Button asChild size="lg" variant="outline" className="rounded-full bg-white/70 px-8 text-lg">
                <Link href="/events">See local events</Link>
              </Button>
            ) : (
              <Button asChild size="lg" variant="outline" className="rounded-full bg-white/70 px-8 text-lg">
                <Link href="/city/milwaukee-wi">See the Milwaukee launch</Link>
              </Button>
            )}
          </div>
          <div className="flex items-center gap-6 mt-2 flex-wrap justify-center text-sm text-muted-foreground">
            {live ? (
              <>
                <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-primary" /> Safety tools</span>
                <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-primary" /> AI-guided matching</span>
                <span className="flex items-center gap-1.5"><Heart className="w-4 h-4 text-primary" /> Free to join</span>
              </>
            ) : (
              <>
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-primary" /> Not live yet</span>
                <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-primary" /> Waitlist open</span>
                <span className="flex items-center gap-1.5"><Heart className="w-4 h-4 text-primary" /> Milwaukee is live now</span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Local activities */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
              {live ? `Things to Do in ${city.name} with Your Match` : `Date ideas for ${city.name}`}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {live
                ? "Just Putzit suggests real local activities based on what both of you love. No more \"what do you want to do?\" texts."
                : `These are the kinds of local plans we want Just Putzit to make easy in ${city.name}. Milwaukee and Waukesha are live today.`}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {city.activities.map((activity, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-2xl border border-border bg-white hover:border-primary/30 hover:shadow-sm transition-all">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium text-foreground">{activity}</span>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-3xl border border-teal-100 bg-teal-50/60 p-6 text-center">
            <h3 className="font-display text-2xl font-bold text-foreground">Planning the actual plan?</h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
              Our Things to Do hub has {ACTIVITY_IDEAS.length} concrete ideas—free walks, bowling nights, trivia, live music, classes, and seasonal outings—filtered by budget, time of day, and who is coming along.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <Button asChild className="rounded-full bg-teal-700 text-white hover:bg-teal-800"><Link href="/things-to-do">Browse things to do</Link></Button>
              <Button asChild variant="outline" className="rounded-full border-teal-200 bg-white"><Link href="/events">See local events</Link></Button>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 gradient-warm">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
              {live ? `How Just Putzit Works in ${city.name}` : `How Just Putzit will work in ${city.name}`}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map(s => (
              <div key={s.title} className="text-center p-8 rounded-3xl bg-white shadow-sm">
                <div className="w-16 h-16 rounded-full gradient-sally mx-auto mb-4 flex items-center justify-center text-2xl shadow-lg">{s.icon}</div>
                <h3 className="font-display font-bold text-xl mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Neighborhoods */}
      {city.neighborhoods.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container text-center">
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              {live ? `Serving All of ${city.name}` : `Areas we’re planning to cover in ${city.name}`}
            </h2>
            <p className="text-muted-foreground mb-8">
              {live ? "Find matches near your neighborhood" : "Not live here yet—join the waitlist and we’ll let you know when that changes"}
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {city.neighborhoods.map(n => (
                <Badge key={n} className="bg-primary/10 text-primary border-0 rounded-full px-4 py-2 text-sm font-medium">
                  <MapPin className="w-3 h-3 mr-1" />{n}
                </Badge>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 gradient-warm">
        <div className="container text-center">
          <div className="max-w-2xl mx-auto">
            <div className="w-20 h-20 rounded-full gradient-sally mx-auto mb-6 flex items-center justify-center text-4xl shadow-xl">👵</div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
              {live ? `Ready to Meet Someone in ${city.name}?` : `Want Just Putzit in ${city.name}?`}
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              {live
                ? "Join free. Start with a short chat with Sally, our AI guide, then see local matches and plan ideas."
                : "Join the waitlist and we’ll email you when Just Putzit launches here. No account needed."}
            </p>
            <a href={primaryHref} onClick={startPrimaryAction("final_band")}>
              <Button size="lg" className="gradient-sally text-white border-0 shadow-xl rounded-full px-10 text-lg gap-2">
                <Sparkles className="w-5 h-5" />
                {finalLabel}
              </Button>
            </a>
            <p className="text-xs text-muted-foreground mt-4">
              {live
                ? "Public plans · Report and block tools · Live in Milwaukee & Waukesha"
                : "Live now in Milwaukee & Waukesha · Waitlist for this city"}
            </p>
          </div>
        </div>
      </section>

      {/* Hidden SEO keywords (screen-reader accessible, not spammy) */}
      <div className="sr-only">
        <h2>Just Putzit in {city.name}, {city.state}</h2>
        {city.keywords.map(k => <span key={k}>{k} </span>)}
      </div>
    </div>
  );
}
