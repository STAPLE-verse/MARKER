import { describe, it, expect } from "vitest";
import { formatDate } from "./formatDate";

describe("formatDate", () => {
  const date = new Date(2026, 2, 4);

  it("follows the locale's day/month order, with the month spelled out", () => {
    expect(formatDate(date, "en-US")).toBe("Mar 4, 2026");
    expect(formatDate(date, "en-GB")).toBe("4 Mar 2026");
    expect(formatDate(date, "en-GB", "long")).toBe("4 March 2026");
  });
});
