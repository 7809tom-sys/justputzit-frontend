import { useMemo } from "react";
import { Link } from "wouter";
import { ArrowRight, Calendar, Compass, MapPin, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/useSEO";
import { seoTagsFor } from "@shared/seoRoutes";
import { useUserCity } from "@/hooks/useUserCity";
import { ACTIVITY_IDEA_CATEGORIES, ACTIVITY_IDEAS, pickSeasonalIdeas } from "@shared/activityIdeas";

/**
 * What signed-out visitors see at /activity-board.
 *
 * The member board depends on signed-in queries (nearby venue records, pickup sessions, Sally's
 * personalized picks). Showing that shell to visitors produced "0 activities" placeholders and a
 * batch of 401s, so the public page instead links straight to the two useful public resources:
 * Things to Do ideas and the Local Events calendar.
 */
export default function PublicActivityBoard() {
  useSEO(seoTagsFor("/activity-board"));
  const { city } = useUserCity();
  const seasonalIdeas = useMemo(() => pickSeasonalIdeas(new Date(), 4), []);

  return (
    <div className="min-h-screen bg-background">
      <section className="gradient-warm py-16">
        <div className="container max-w-3xl text-center">
          <Badge className="mb-4 rounded-full border border-orange-200 bg-white/80 px-4 py-1.5 text-orange-800">
            <MapPin className="mr-1.5 h-3.5 w-3.5" /> Around {city}
          </Badge>
          <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">What’s happening near you</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Start with something to do—bowling, a trail walk, trivia, live music, or a community event—then invite someone you met on Just Putzit. Real plans beat endless texting.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="rounded-full gradient-primary text-white">
              <Link href="/things-to-do">
                <Compass className="mr-2 h-4 w-4" /> Browse {ACTIVITY_IDEAS.length} things to do
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full bg-white/70">
              <Link href="/events">
                <Calendar className="mr-2 h-4 w-4" /> See local events
              </Link>
            </Button>
          </div>
          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Shield className="h-3.5 w-3.5" /> Public places first</span>
            <span>Report and block tools are in the app</span>
          </p>
        </div>
      </section>

      <section className="container max-w-5xl py-14">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Ideas for this season</p>
            <h2 className="mt-1 font-display text-3xl font-bold text-foreground">Pick a plan first. Then find someone to go with.</h2>
          </div>
          <Link href="/things-to-do" className="inline-flex items-center gap-1 text-sm font-semibold text-primary no-underline">
            See all ideas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {seasonalIdeas.map((idea) => (
            <Link key={idea.id} href="/things-to-do" className="no-underline">
              <article className="h-full rounded-2xl border border-border bg-white p-5 shadow-sm transition-all hover:border-primary/30 hover:shadow-md">
                <div className="text-3xl" aria-hidden="true">{idea.emoji}</div>
                <h3 className="mt-3 font-semibold leading-tight text-foreground">{idea.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{idea.summary}</p>
              </article>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted/30 py-14">
        <div className="container max-w-5xl">
          <div className="mb-8 text-center">
            <h2 className="font-display text-3xl font-bold text-foreground">Browse by mood</h2>
            <p className="mt-2 text-muted-foreground">Every idea is paired with nearby public venues when you open the Things to Do hub.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ACTIVITY_IDEA_CATEGORIES.map((category) => (
              <Link key={category.id} href="/things-to-do" className="no-underline">
                <div className="flex items-center gap-3 rounded-xl border border-border bg-white p-4 transition-colors hover:border-primary/30">
                  <span className="text-2xl" aria-hidden="true">{category.emoji}</span>
                  <span className="font-medium text-foreground">{category.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container max-w-4xl py-14">
        <div className="rounded-3xl border border-orange-100 bg-gradient-to-br from-orange-50 via-white to-teal-50 p-7 text-center sm:p-10">
          <h2 className="font-display text-3xl font-bold text-foreground">Want company for the plan?</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Just Putzit helps you meet someone for a real date, agree on a public place, and actually show up. Sally, our AI guide, helps with the introduction—not the swiping.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="rounded-full gradient-primary text-white">
              <Link href="/signup">Join free</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full bg-white/70">
              <Link href="/safety">How safety works</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
