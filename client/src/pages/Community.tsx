import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Users, Plus, Search, BookOpen, Mountain, ChefHat, Music, Palette, Dumbbell, Globe, Gamepad2, MapPin, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { seoTagsFor } from "@shared/seoRoutes";

const GROUP_CATEGORIES = [
  { id: "all", label: "All Groups", icon: <Users className="w-4 h-4" /> },
  { id: "book_club", label: "Book Club", icon: <BookOpen className="w-4 h-4" /> },
  { id: "hiking", label: "Hiking", icon: <Mountain className="w-4 h-4" /> },
  { id: "cooking", label: "Cooking", icon: <ChefHat className="w-4 h-4" /> },
  { id: "music", label: "Music", icon: <Music className="w-4 h-4" /> },
  { id: "arts", label: "Arts", icon: <Palette className="w-4 h-4" /> },
  { id: "fitness", label: "Fitness", icon: <Dumbbell className="w-4 h-4" /> },
  { id: "travel", label: "Travel", icon: <Globe className="w-4 h-4" /> },
  { id: "gaming", label: "Gaming", icon: <Gamepad2 className="w-4 h-4" /> },
  { id: "go_karts", label: "Go-Karts", icon: <span className="text-sm">🏎️</span> },
  { id: "beach", label: "Beaches", icon: <span className="text-sm">🏖️</span> },
  { id: "basketball", label: "Basketball", icon: <span className="text-sm">🏀</span> },
  { id: "tennis", label: "Tennis", icon: <span className="text-sm">🎾</span> },
  { id: "sports", label: "Sports", icon: <span className="text-sm">⚽</span> },
  { id: "social", label: "Social", icon: <span className="text-sm">🤝</span> },
  { id: "other", label: "Other", icon: <span className="text-sm">🌟</span> },
];

const CATEGORY_EMOJIS: Record<string, string> = {
  book_club: "📚", hiking: "🥾", cooking: "👨‍🍳", sports: "⚽",
  arts: "🎨", music: "🎵", gaming: "🎮", travel: "✈️",
  fitness: "💪", social: "🤝", other: "🌟",
};

const PUBLIC_TOPICS = [
  { emoji: "📚", title: "Book clubs", text: "Pick a book, meet at a café or library, and actually talk about it." },
  { emoji: "🥾", title: "Hiking crews", text: "Find a trail buddy for a public park or local nature preserve." },
  { emoji: "🍳", title: "Cooking circles", text: "Try a new recipe together at a community kitchen or class." },
  { emoji: "🎨", title: "Arts & music", text: "Gallery nights, open mics, and shows with people who share your taste." },
  { emoji: "🏀", title: "Rec sports", text: "Pickup basketball, tennis, disc golf, and low-pressure weekend games." },
  { emoji: "🎮", title: "Games & trivia", text: "Board-game nights, trivia teams, and casual tournaments." },
];

export default function Community() {
  useSEO(seoTagsFor("/community"));
  const { user, loading } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [newGroup, setNewGroup] = useState({ name: "", description: "", category: "social", city: "" });

  // Groups are member data. Never call the protected endpoint for signed-out visitors.
  const { data: groups, refetch } = trpc.community.getGroups.useQuery(undefined, { enabled: !!user });

  const joinMutation = trpc.community.joinGroup.useMutation({
    onSuccess: () => {
      toast.success("You've joined the group! Sally will introduce you to the other members. 🎉");
      refetch();
    },
  });

  const createMutation = trpc.community.createGroup.useMutation({
    onSuccess: () => {
      toast.success("Group created! Sally will help find members for you. ✨");
      setCreateOpen(false);
      setNewGroup({ name: "", description: "", category: "social", city: "" });
      refetch();
    },
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full gradient-sally mx-auto mb-4 flex items-center justify-center animate-pulse">
            <span className="text-2xl">👥</span>
          </div>
          <p className="text-muted-foreground">Loading Community Groups...</p>
        </div>
      </div>
    );
  }

  // Signed-out visitors get a useful public explanation, not an empty member feed or internal tooling.
  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <section className="gradient-warm py-16">
          <div className="container max-w-3xl text-center">
            <Badge className="mb-4 rounded-full border border-orange-200 bg-white/80 px-4 py-1.5 text-orange-800">
              Community groups
            </Badge>
            <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">Find your people. Then show up together.</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Community groups turn a shared interest into a real local meetup—book clubs, hiking crews, cooking circles, rec sports, and more. Meet in public places and go at your own pace.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="rounded-full gradient-primary text-white">
                <Link href="/signup">Join free to find a group</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full bg-white/70">
                <Link href="/events">Browse local events instead</Link>
              </Button>
            </div>
            <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5" /> Group meetups happen in public places. Report and block tools are in the app.
            </p>
          </div>
        </section>

        <section className="container max-w-5xl py-14">
          <div className="mb-8 text-center">
            <h2 className="font-display text-3xl font-bold text-foreground">What people gather around</h2>
            <p className="mt-2 text-muted-foreground">Start with an interest, not an awkward cold open.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PUBLIC_TOPICS.map((topic) => (
              <article key={topic.title} className="rounded-2xl border border-border bg-white p-5 shadow-sm">
                <div className="text-3xl" aria-hidden="true">{topic.emoji}</div>
                <h3 className="mt-3 font-semibold text-foreground">{topic.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{topic.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-border bg-muted/30 py-14">
          <div className="container max-w-5xl">
            <h2 className="text-center font-display text-3xl font-bold text-foreground">How groups work</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                { title: "Join or start a group", text: "Pick a category you care about, or start a group and invite locals who share it." },
                { title: "Make a public plan", text: "Choose a café, library, park, or official event. Meet in a public place and tell someone where you are going." },
                { title: "Stay in control", text: "Use report and block if something feels off. They are private moderation tools, not emergency services." },
              ].map((step) => (
                <article key={step.title} className="rounded-2xl bg-white p-5 shadow-sm">
                  <h3 className="font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </article>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Button asChild className="rounded-full gradient-primary text-white">
                <Link href="/signup">Join Just Putzit free</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredGroups = (groups ?? []).filter(g =>
    (selectedCategory === "all" || g.category === selectedCategory) &&
    (normalizedQuery === "" ||
      g.name.toLowerCase().includes(normalizedQuery) ||
      (g.description ?? "").toLowerCase().includes(normalizedQuery))
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-secondary/10 via-accent/10 to-primary/10 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 font-display mb-2">Community Groups</h1>
              <p className="text-gray-600">
                Find your people. Join a group, show up, and stop putzing around alone.
              </p>
            </div>
            <Dialog open={createOpen} onOpenChange={setCreateOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90 text-white rounded-full flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Start a Group
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-display">Start a New Community Group</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-2">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Group Name</label>
                    <Input
                      placeholder="e.g. Saturday Morning Hikers"
                      value={newGroup.name}
                      onChange={e => setNewGroup(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Description</label>
                    <Textarea
                      placeholder="What is this group about? What will you do together?"
                      value={newGroup.description}
                      onChange={e => setNewGroup(prev => ({ ...prev, description: e.target.value }))}
                      rows={3}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Category</label>
                    <select
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                      value={newGroup.category}
                      onChange={e => setNewGroup(prev => ({ ...prev, category: e.target.value }))}
                    >
                      {["book_club","hiking","cooking","sports","arts","music","gaming","travel","fitness","social","other"].map(cat => (
                        <option key={cat} value={cat}>{cat.replace("_", " ").replace(/\b\w/g, l => l.toUpperCase())}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">City</label>
                    <Input
                      placeholder="e.g. Milwaukee, WI"
                      value={newGroup.city}
                      onChange={e => setNewGroup(prev => ({ ...prev, city: e.target.value }))}
                    />
                  </div>
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-white rounded-full"
                    onClick={() => createMutation.mutate({
                      name: newGroup.name,
                      description: newGroup.description,
                      category: newGroup.category as "book_club" | "hiking" | "cooking" | "sports" | "arts" | "music" | "gaming" | "travel" | "fitness" | "social" | "other",
                      city: newGroup.city,
                    })}
                    disabled={!newGroup.name || createMutation.isPending}
                  >
                    {createMutation.isPending ? "Creating..." : "Create Group 🎉"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Search groups..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="pl-10 h-12 rounded-xl border-gray-200"
          />
        </div>

        {/* Category Filter — two-row wrap on mobile, single scrollable row on desktop */}
        <div className="flex flex-wrap gap-2 pb-1 mb-8 sm:flex-nowrap sm:overflow-x-auto sm:pb-3" style={{ scrollbarWidth: "none" }}>
          {GROUP_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? "bg-secondary text-white shadow-md"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-secondary/40"
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Groups Grid */}
        {filteredGroups.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
            <div className="text-6xl mb-4">👥</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {groups && groups.length > 0 ? "No groups match those filters yet" : "No groups here yet—be the first"}
            </h3>
            <p className="text-gray-500 mb-6 max-w-sm mx-auto">
              {groups && groups.length > 0
                ? "Try another category or search, or start a group for something you want to do."
                : "Start a group for something you already enjoy and Sally will help find locals who share it."}
            </p>
            <Button
              className="bg-primary hover:bg-primary/90 text-white rounded-full"
              onClick={() => setCreateOpen(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Start a Group
            </Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredGroups.map(group => (
              <Card key={group.id} className="border border-gray-100 hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-3xl">{CATEGORY_EMOJIS[group.category] ?? "🌟"}</div>
                    <Badge variant="secondary" className="text-xs">
                      {group.category.replace("_", " ").replace(/\b\w/g, l => l.toUpperCase())}
                    </Badge>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{group.name}</h3>
                  {group.description && (
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{group.description}</p>
                  )}
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Users className="w-4 h-4" />
                      <span>Community Group</span>
                    </div>
                    {group.city && (
                      <span className="text-xs text-gray-400 flex items-center gap-1"><MapPin className="h-3 w-3" />{group.city}</span>
                    )}
                  </div>
                  <Button
                    className="w-full mt-4 bg-secondary hover:bg-secondary/90 text-white rounded-full"
                    size="sm"
                    onClick={() => joinMutation.mutate({ groupId: group.id })}
                    disabled={joinMutation.isPending}
                  >
                    Join Group →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
