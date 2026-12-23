import { BRAND, MARK_PATHS } from "@/lib/brand";

/**
 * The brand mark as a static image for app/icon.tsx and app/apple-icon.tsx.
 * `rounded: false` gives a full-bleed square, because iOS rounds icons itself.
 */
export function brandIcon(size: number, { rounded = true } = {}) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="tile" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#262626" />
          <stop offset="1" stopColor={BRAND.tile} />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx={rounded ? BRAND.radius : 0} fill="url(#tile)" />
      <g fill="none" strokeWidth={BRAND.strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d={MARK_PATHS.leg} stroke={BRAND.accent} />
        <path d={MARK_PATHS.stem} stroke={BRAND.ink} />
        <path d={MARK_PATHS.arm} stroke={BRAND.ink} />
      </g>
    </svg>
  );
}
