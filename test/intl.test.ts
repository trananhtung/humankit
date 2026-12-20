import { describe, it, expect } from "vitest";
import { relativeTime, compactNumber, ordinal } from "../src/index.js";

describe("relativeTime", () => {
  const now = new Date("2026-06-22T12:00:00Z").getTime();

  it("formats past times in English", () => {
    expect(relativeTime(now - 60_000, { now, locale: "en" })).toBe("1 minute ago");
    expect(relativeTime(now - 3_600_000, { now, locale: "en" })).toBe("1 hour ago");
    expect(relativeTime(now - 2 * 86_400_000, { now, locale: "en" })).toBe("2 days ago");
  });

  it("formats future times", () => {
    expect(relativeTime(now + 3 * 3_600_000, { now, locale: "en" })).toBe("in 3 hours");
  });

  it("uses auto wording by default (yesterday)", () => {
    expect(relativeTime(now - 86_400_000, { now, locale: "en" })).toBe("yesterday");
    expect(
      relativeTime(now - 86_400_000, { now, locale: "en", numeric: "always" }),
    ).toBe("1 day ago");
  });

  it("accepts Date inputs", () => {
    expect(relativeTime(new Date(now - 60_000), { now: new Date(now), locale: "en" })).toBe(
      "1 minute ago",
    );
  });
});

// Regression (#5): the unit was chosen before rounding, giving "60 seconds ago".
describe("relativeTime at unit boundaries", () => {
  const now = Date.UTC(2026, 0, 10, 12, 0, 0);
  const S = 1e3, M = 6e4, H = 36e5, D = 864e5;
  const en = { now, locale: "en" };

  it("steps up to the next unit when rounding reaches it", () => {
    expect(relativeTime(now - 59.6 * S, en)).toBe("1 minute ago");
    expect(relativeTime(now + 59.6 * M, en)).toBe("in 1 hour");
    expect(relativeTime(now - 23.6 * H, en)).toBe("yesterday");
    expect(relativeTime(now - 6.6 * D, en)).toBe("last week");
    expect(relativeTime(now - 364.9 * D, en)).toBe("last year");
    expect(relativeTime(now + 59.6 * S, { ...en, numeric: "always" })).toBe("in 1 minute");
  });

  it("keeps the smaller unit just below the rounding point", () => {
    expect(relativeTime(now - 59.4 * S, en)).toBe("59 seconds ago");
    expect(relativeTime(now - 23.4 * H, en)).toBe("23 hours ago");
    expect(relativeTime(now - 6.4 * D, en)).toBe("6 days ago");
  });

  it("still switches from weeks to months at 4.35 weeks", () => {
    expect(relativeTime(now - 30 * D, en)).toBe("4 weeks ago");
    expect(relativeTime(now - 30.5 * D, en)).toBe("last month");
  });
});

describe("compactNumber", () => {
  it("formats with compact notation", () => {
    expect(compactNumber(1234, { locale: "en" })).toBe("1.2K");
    expect(compactNumber(1_500_000, { locale: "en" })).toBe("1.5M");
    expect(compactNumber(999, { locale: "en" })).toBe("999");
  });
});

describe("ordinal", () => {
  it("adds English ordinal suffixes", () => {
    expect(ordinal(1)).toBe("1st");
    expect(ordinal(2)).toBe("2nd");
    expect(ordinal(3)).toBe("3rd");
    expect(ordinal(4)).toBe("4th");
    expect(ordinal(11)).toBe("11th");
    expect(ordinal(21)).toBe("21st");
    expect(ordinal(102)).toBe("102nd");
  });
});
