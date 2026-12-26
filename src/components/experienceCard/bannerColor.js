// The banner overlay ($experienceCardBlurredDivLG) is weakest at the bottom,
// where it is 20% black. Contrast is measured there, as the worst case.
const OVERLAY_ALPHA = 0.2;
const MIN_CONTRAST = 4.5; // WCAG 2.1 AA

export function contrastWithWhite(rgb) {
  const [r, g, b] = rgb.map((value) => {
    const c = (value * (1 - OVERLAY_ALPHA)) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05);
}

/**
 * The banner takes its colour from the company logo, which can be too pale for
 * the white company name. Darkens such a colour just enough, keeping its hue;
 * colours that are already readable come back unchanged.
 */
export function darkenForWhiteText(rgb) {
  let color = rgb;
  for (let scale = 0.98; contrastWithWhite(color) < MIN_CONTRAST; scale -= 0.02) {
    color = rgb.map((value) => Math.round(value * scale));
  }
  return color;
}
