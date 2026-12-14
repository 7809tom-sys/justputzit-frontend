import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { CITIES, cityWaitlistMailto, signupCityForSlug } from "@shared/cities";
import { seoTagsFor } from "@shared/seoRoutes";

const root = resolve(__dirname, "..");
const read = (relative: string) => readFileSync(resolve(root, relative), "utf8");

describe("signed-out public experience", () => {
  it("gives visitors one public header/footer and hides app chrome on auth flows", () => {
    const app = read("client/src/App.tsx");
    const publicNav = read("client/src/components/PublicNavbar.tsx");
    expect(app).toContain("PublicNavbar");
    expect(app).toContain("PublicFooter");
    expect(app).toContain("showPublicChrome");
    expect(app).toContain("isAuthFlowRoute(location)");
    const publicChrome = read("client/src/lib/publicChrome.ts");
    for (const link of ["/events", "/things-to-do", "/activity-board", "/community", "/safety"]) {
      expect(publicChrome).toContain(`href: "${link}"`);
    }
    expect(read("client/src/components/MobileBottomNav.tsx")).toContain(
      "loading || !user || isAuthFlowRoute(location)",
    );
    expect(read("client/src/components/FloatingInstallButton.tsx")).toContain(
      "!user || loading || isAuthFlowRoute(location)",
    );
  });

  it("does not expose member-only or internal content on public pages", () => {
    const community = read("client/src/pages/Community.tsx");
    const events = read("client/src/pages/Events.tsx");
    expect(community).not.toContain("Cinch");
    expect(community).not.toContain("LocalVenueBanner");
    expect(community).toContain("trpc.community.getGroups.useQuery(undefined, { enabled: !!user })");
    expect(events).not.toContain("Eventbrite API key");
    expect(events).not.toContain("ask an admin");
    expect(events).toContain("flex max-w-full flex-wrap gap-1");
    expect(read("client/src/components/LocalVenueBanner.tsx")).toContain("if (!hasPaidAds && !user) return null;");
  });

  it("does not show empty signed-in dashboards to signed-out visitors", () => {
    expect(read("client/src/pages/ActivityBoard.tsx")).toContain("if (!user) return <PublicActivityBoard />");
    expect(read("client/src/pages/PublicActivityBoard.tsx")).toContain("Browse {ACTIVITY_IDEAS.length} things to do");
    expect(read("client/src/pages/Campus.tsx")).toContain('href="/signup?city=waukesha"');
    expect(read("client/src/pages/Campus.tsx")).toContain("Meet people from your campus.");
  });

  it("labels Sally as an AI guide and removes absolute verification claims from public copy", () => {
    const sources = [
      "client/src/pages/Home.tsx",
      "client/src/pages/CityLanding.tsx",
      "client/src/pages/SignUp.tsx",
      "client/src/pages/Login.tsx",
      "client/src/pages/EventDetail.tsx",
      "client/src/pages/CampusWaitlist.tsx",
    ];
    for (const file of sources) {
      expect(read(file), file).not.toContain("No fake profiles");
      expect(read(file), file).not.toContain("GPS verified · Real people only");
      expect(read(file), file).not.toContain("GPS location confirmed");
    }
    expect(read("client/src/pages/Home.tsx")).toContain("Sally · AI local guide");
    expect(read("client/src/pages/SignUp.tsx")).toContain("Sally is an AI guide");
    expect(read("client/src/components/PublicFooter.tsx")).toContain("Live in Milwaukee &amp; Waukesha");
  });

  it("offers Google sign-up and drops the duplicate password field", () => {
    const signup = read("client/src/pages/SignUp.tsx");
    expect(signup).toContain("Continue with Google");
    expect(signup).toContain("signInWithOAuth");
    expect(signup).not.toContain("confirmPassword");
    expect(signup).toContain("robots: \"noindex, follow\"");
  });

  it("lets mobile browsers zoom", () => {
    expect(read("client/index.html")).not.toContain("maximum-scale=1");
  });
});

describe("launch markets", () => {
  it("only sends live markets to signup and sends coming-soon cities to a waitlist", () => {
    expect(CITIES["milwaukee-wi"].marketStatus).toBe("live");
    for (const slug of ["jackson-ms", "madison-wi", "chicago-il", "atlanta-ga"]) {
      expect(CITIES[slug].marketStatus).toBe("coming_soon");
    }
    expect(signupCityForSlug("milwaukee-wi")).toBe("milwaukee");
    expect(signupCityForSlug("chicago-il")).toBeNull();

    const chicago = seoTagsFor("/city/chicago-il");
    expect(chicago.canonical).toBe("https://www.justputzit.com/city/chicago-il");
    expect(chicago.title).toContain("Coming");
    expect(seoTagsFor("/city/milwaukee-wi").canonical).toBe("https://www.justputzit.com/city/milwaukee-wi");
    expect(cityWaitlistMailto(CITIES["chicago-il"])).toContain("mailto:support@justputzit.com");
  });
});
