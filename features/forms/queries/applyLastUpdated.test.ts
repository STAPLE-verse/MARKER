import { describe, expect, it } from "vitest";
import { applyLastUpdated } from "./applyLastUpdated";

const day = (n: number) => new Date(2026, 9, n);

describe("applyLastUpdated", () => {
  it("takes the newest of the form, version and publication metadata dates, then sorts", () => {
    const forms = applyLastUpdated([
      { id: 1, updatedAt: day(5), versions: [{ updatedAt: day(5) }] },
      { id: 2, updatedAt: day(1), versions: [{ updatedAt: day(21) }] },
      { id: 3, updatedAt: day(1), versions: [{ updatedAt: day(1), publicationMetadata: { updatedAt: day(10) } }] },
      { id: 4, updatedAt: day(8), versions: [] },
    ]);

    expect(forms.map((f) => [f.id, f.updatedAt])).toEqual([
      [2, day(21)],
      [3, day(10)],
      [4, day(8)],
      [1, day(5)],
    ]);
  });
});
