/**
 * Shared rules for the signed-out public site chrome.
 *
 * Public navigation is rendered by PublicNavbar/PublicFooter (via App.tsx) for signed-out visitors.
 * Auth and onboarding flows are intentionally standalone so the form is the only thing on screen.
 */
export const AUTH_FLOW_ROUTES = [
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
  "/onboarding",
  "/verify-account",
  "/interview",
] as const;

export function isAuthFlowRoute(location: string): boolean {
  return AUTH_FLOW_ROUTES.some((route) => location === route || location.startsWith(`${route}/`));
}

export const PUBLIC_NAV_LINKS = [
  { href: "/events", label: "Events" },
  { href: "/things-to-do", label: "Things to Do" },
  { href: "/activity-board", label: "Activity Board" },
  { href: "/community", label: "Community" },
  { href: "/safety", label: "Safety" },
] as const;
