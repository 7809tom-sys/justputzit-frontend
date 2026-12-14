import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { GraduationCap, Users, MapPin, CheckCircle, Search, Heart } from "lucide-react";
import { toast } from "sonner";
import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { seoTagsFor } from "@shared/seoRoutes";

export default function CampusPage() {
  useSEO(seoTagsFor("/campus"));
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [browseCampusId, setBrowseCampusId] = useState<number | null>(null);

  const { data: campuses, refetch } = trpc.campus.listAll.useQuery(undefined, { enabled: !!user });
  const { data: members } = trpc.campus.browseMembers.useQuery(
    { campusId: browseCampusId! },
    { enabled: browseCampusId !== null }
  );

  const joinMutation = trpc.campus.join.useMutation({
    onSuccess: () => { toast.success("Joined campus dating pool!"); refetch(); },
    onError: (e) => toast.error(e.message),
  });
  const leaveMutation = trpc.campus.leave.useMutation({
    onSuccess: () => { toast.success("Left campus dating pool."); refetch(); },
    onError: (e) => toast.error(e.message),
  });

  const filtered = (campuses ?? []).filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.city.toLowerCase().includes(search.toLowerCase())
  );

  // Sort: Waukesha first, then by member count
  const sorted = [...filtered].sort((a, b) => {
    if (a.city === "Waukesha" && b.city !== "Waukesha") return -1;
    if (b.city === "Waukesha" && a.city !== "Waukesha") return 1;
    return (b.memberCount ?? 0) - (a.memberCount ?? 0);
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <section className="gradient-warm py-16">
          <div className="container max-w-3xl text-center">
            <Badge className="mb-4 rounded-full border border-orange-200 bg-white/80 px-4 py-1.5 text-orange-800">
              Campus dating pool
            </Badge>
            <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">Meet people from your campus.</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Just Putzit is building campus-focused dating pools, starting with Carroll University in Waukesha. Join the waitlist for Carroll, or create a free account to see which campus pools are available to you.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="rounded-full gradient-primary text-white">
                <Link href="/signup?city=waukesha">Join free</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full bg-white/70">
                <Link href="/campus/carroll">Join the Carroll waitlist</Link>
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Report and block tools are available in the app. Meet in public places.
            </p>
          </div>
        </section>

        <section className="container max-w-5xl py-14">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { emoji: "🎓", title: "Campus-focused", text: "A pool for students and recent graduates from the same campus community." },
              { emoji: "☕", title: "Public plans first", text: "Coffee shops, campus events, and other public places—not home addresses." },
              { emoji: "🛡️", title: "Member controls", text: "Private report and block tools are built in, and you choose your connection settings." },
            ].map((item) => (
              <article key={item.title} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
                <div className="text-3xl" aria-hidden="true">{item.emoji}</div>
                <h2 className="mt-3 font-semibold text-foreground">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-orange-100 bg-orange-50/60 p-6 text-center">
            <h2 className="font-display text-2xl font-bold text-foreground">Already have an account?</h2>
            <p className="mt-1 text-sm text-muted-foreground">Sign in to browse campus pools and link your school.</p>
            <Button asChild variant="outline" className="mt-4 rounded-full bg-white">
              <Link href="/login">Sign in</Link>
            </Button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <GraduationCap className="w-8 h-8 text-orange-500" />
            <h1 className="text-3xl font-bold">Campus Dating Pool</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Join your university's dating pool and connect with people from your campus. No email verification required — just tap to join!
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search universities by name or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Campus Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sorted.map((campus) => (
            <Card
              key={campus.id}
              className={`relative overflow-hidden transition-all hover:shadow-md ${campus.isMember ? "ring-2 ring-orange-400" : ""}`}
            >
              {/* Color accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ backgroundColor: campus.colorHex ?? "#f97316" }}
              />
              <CardHeader className="pb-2 pt-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <CardTitle className="text-base leading-tight">{campus.name}</CardTitle>
                    <div className="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span>{campus.city}, {campus.state}</span>
                    </div>
                  </div>
                  {campus.isMember && (
                    <Badge className="bg-orange-500 text-white shrink-0">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Joined
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>
                      <strong className="text-foreground">{campus.memberCount ?? 0}</strong> members
                    </span>
                    {campus.mascot && (
                      <span className="ml-2 text-xs">· {campus.mascot}</span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {campus.isMember && (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setBrowseCampusId(campus.id)}
                          >
                            <Heart className="w-3 h-3 mr-1" />
                            Browse
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>{campus.name} — Dating Pool</DialogTitle>
                          </DialogHeader>
                          {!members || members.length === 0 ? (
                            <div className="text-center py-8 text-muted-foreground">
                              <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
                              <p>No other members yet. Invite your classmates!</p>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              {members.map((m, i) => (
                                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/40">
                                  <Avatar>
                                    <AvatarFallback className="bg-orange-100 text-orange-700">
                                      {(m.displayName ?? "?")[0]?.toUpperCase()}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div className="flex-1 min-w-0">
                                    <p className="font-medium truncate">{m.displayName ?? "Anonymous"}</p>
                                    {m.city && (
                                      <p className="text-xs text-muted-foreground">{m.city}</p>
                                    )}
                                    {m.bio && (
                                      <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{m.bio}</p>
                                    )}
                                  </div>
                                  {m.gender && (
                                    <Badge variant="secondary" className="text-xs shrink-0">{m.gender}</Badge>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                    )}
                    {campus.isMember ? (
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-500 hover:text-red-600 hover:border-red-300"
                        onClick={() => leaveMutation.mutate({ campusId: campus.id })}
                        disabled={leaveMutation.isPending}
                      >
                        Leave
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        className="bg-orange-500 hover:bg-orange-600 text-white"
                        onClick={() => joinMutation.mutate({ campusId: campus.id })}
                        disabled={joinMutation.isPending}
                      >
                        Join Pool
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {sorted.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <GraduationCap className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No universities found matching "{search}"</p>
          </div>
        )}

        {/* Recommend a Friend Banner */}
        <div className="mt-10 rounded-2xl bg-gradient-to-r from-orange-500 to-pink-500 p-6 text-white text-center">
          <h3 className="text-xl font-bold mb-1">Know someone who should be here?</h3>
          <p className="text-orange-100 mb-4">Recommend a friend and help grow your campus community!</p>
          <Button asChild variant="secondary" className="bg-white text-orange-600 hover:bg-orange-50 font-semibold">
            <Link href="/shout-out">Recommend a Friend</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
