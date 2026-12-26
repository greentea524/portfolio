import { expect, it } from "vitest";
import { contrastWithWhite, darkenForWhiteText } from "./bannerColor";

it("darkens pale logo colours until white text is readable", () => {
  const pale = [
    [138, 205, 228], // Dorado Software
    [255, 255, 255],
    [255, 255, 0],
  ];
  for (const color of pale) {
    expect(contrastWithWhite(color)).toBeLessThan(4.5);
    expect(contrastWithWhite(darkenForWhiteText(color))).toBeGreaterThanOrEqual(
      4.5,
    );
  }
});

it("leaves colours that are already readable alone", () => {
  expect(darkenForWhiteText([20, 60, 110])).toEqual([20, 60, 110]);
  expect(darkenForWhiteText([0, 0, 0])).toEqual([0, 0, 0]);
});
