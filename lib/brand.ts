// The brand mark: a geometric K on a black tile with an emerald leg (the site's
// accent colour). Shared by the navbar logo, favicon and Apple icon so they
// always match. Coordinates are in a 48 x 48 viewBox.

export const BRAND = {
  tile: "#0a0a0a",
  ink: "#ffffff",
  accent: "#10b981",
  radius: 13,
  strokeWidth: 4.6,
} as const;

export const MARK_PATHS = {
  stem: "M16 13 L16 35",
  arm: "M16 25.5 L31.5 13",
  leg: "M21.6 21 L33 35",
} as const;

// Length of the leg stroke, used for the "pen redraw" hover animation.
export const LEG_LENGTH = Math.hypot(33 - 21.6, 35 - 21);
