import { describe, expect, it } from "vitest";
import {
  cleanEventDescription,
  formatEventCity,
  formatEventLocation,
  formatEventPrice,
  formatEventWhen,
} from "@shared/eventPresentation";

describe("event card presentation", () => {
  it("does not show '$0' for a paid event whose amount is unknown", () => {
    expect(formatEventPrice(true, 0)).toBe("FREE");
    expect(formatEventPrice(false, 0)).toBe("See venue");
    expect(formatEventPrice(false, 1500)).toBe("$15");
    expect(formatEventPrice(false, 1250)).toBe("$12.50");
  });

  it("adds the right state for Chicago and leaves unknown cities alone", () => {
    expect(formatEventCity("Chicago")).toBe("Chicago, IL");
    expect(formatEventCity("Milwaukee")).toBe("Milwaukee, WI");
    expect(formatEventCity("Somewhere")).toBe("Somewhere");
    expect(formatEventLocation("Chicago", "Art Institute of Chicago")).toBe("Art Institute of Chicago, Chicago, IL");
  });

  it("strips scraped date/time preludes and HTML noise from descriptions", () => {
    expect(cleanEventDescription("| Date & TimeDecember 2–16, 2026LocationKenilworth Join us")).toBe("");
    expect(cleanEventDescription("<p>Join performers for an <em>improvised</em> set.&nbsp;</p>")).toBe(
      "Join performers for an improvised set.",
    );
    expect(cleanEventDescription("A community walk. Add to calendar Google Calendar iCalendar")).toBe(
      "A community walk.",
    );
    expect(cleanEventDescription(null)).toBe("");
  });

  it("shows scraped wall-clock times in UTC and hides noon/midnight placeholders", () => {
    expect(formatEventWhen("2026-12-14T19:00:00.000Z", "2026-12-14T20:30:00.000Z", "scraped")).toEqual({
      dateLabel: "Mon, Dec 14, 2026",
      timeLabel: "7:00 PM",
    });
    expect(formatEventWhen("2026-12-17T12:00:00.000Z", null, "scraped")).toEqual({
      dateLabel: "Thu, Dec 17, 2026",
      timeLabel: null,
    });
    expect(formatEventWhen("2026-12-02T00:00:00.000Z", "2026-12-16T23:59:59.000Z", "scraped")).toEqual({
      dateLabel: "Dec 2 – Dec 16, 2026",
      timeLabel: null,
    });
  });
});
