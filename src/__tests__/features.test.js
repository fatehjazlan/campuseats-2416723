import { describe, it, expect } from "vitest";
import { toggleFavourite } from "../features.js";

describe("toggleFavourite", () => {
  it("adds an item to favourites", () => {
    expect(toggleFavourite([], "item1")).toEqual(["item1"]);
  });

  it("removes an item from favourites", () => {
    expect(toggleFavourite(["item1"], "item1")).toEqual([]);
  });

  it("returns to the original state when toggled twice", () => {
    const original = ["item1"];
    const once = toggleFavourite(original, "item2");
    const twice = toggleFavourite(once, "item2");

    expect(twice).toEqual(original);
  });
});
