"use client";

import Link from "next/link";
import { useRef } from "react";
import { BRAND, LEG_LENGTH, MARK_PATHS } from "@/lib/brand";

/** The brand mark on its own (SVG). */
export function LogoMark({
  className = "",
  legRef,
  sheenRef,
}: {
  className?: string;
  legRef?: React.Ref<SVGPathElement>;
  sheenRef?: React.Ref<SVGRectElement>;
}) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="brand-tile">
          <rect width="48" height="48" rx={BRAND.radius} />
        </clipPath>
        <linearGradient id="brand-sheen" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="brand-tile-fill" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#262626" />
          <stop offset="1" stopColor={BRAND.tile} />
        </linearGradient>
      </defs>
      <g clipPath="url(#brand-tile)">
        <rect width="48" height="48" fill="url(#brand-tile-fill)" />
        {/* Light sweep, moved across the tile on hover. */}
        <rect
          ref={sheenRef}
          x="-30"
          y="-10"
          width="22"
          height="68"
          fill="url(#brand-sheen)"
          transform="rotate(20 24 24)"
          style={{ opacity: 0 }}
        />
      </g>
      <g fill="none" strokeWidth={BRAND.strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        {/* The leg is drawn first so the white arm covers where it starts. */}
        <path
          ref={legRef}
          d={MARK_PATHS.leg}
          stroke={BRAND.accent}
          style={{ strokeDasharray: LEG_LENGTH, strokeDashoffset: 0 }}
        />
        <path d={MARK_PATHS.stem} stroke={BRAND.ink} />
        <path d={MARK_PATHS.arm} stroke={BRAND.ink} />
      </g>
    </svg>
  );
}

/**
 * Navbar logo: the mark plus the name. On hover or keyboard focus the tile
 * tilts, a light sweeps across it, the emerald leg is redrawn like a pen
 * stroke and the full stop after the name hops. Animations use the Web
 * Animations API, so they need no stylesheet rules.
 */
export default function BrandLogo() {
  const markRef = useRef<HTMLSpanElement>(null);
  const legRef = useRef<SVGPathElement>(null);
  const sheenRef = useRef<SVGRectElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  const play = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (markRef.current?.getAnimations().length) return;
    const ease = "cubic-bezier(0.34, 1.56, 0.64, 1)";

    markRef.current?.animate(
      [{ transform: "rotate(0deg) scale(1)" }, { transform: "rotate(-8deg) scale(1.06)" }, { transform: "rotate(0deg) scale(1)" }],
      { duration: 650, easing: ease },
    );
    legRef.current?.animate(
      [{ strokeDashoffset: LEG_LENGTH }, { strokeDashoffset: 0 }],
      { duration: 520, delay: 80, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "backwards" },
    );
    sheenRef.current?.animate(
      [
        { transform: "rotate(20deg) translateX(0px)", opacity: 1 },
        { transform: "rotate(20deg) translateX(78px)", opacity: 1 },
      ],
      { duration: 700, easing: "ease-out" },
    );
    dotRef.current?.animate(
      [{ transform: "translateY(0)" }, { transform: "translateY(-4px)" }, { transform: "translateY(0)" }],
      { duration: 450, delay: 250, easing: ease },
    );
  };

  return (
    <Link
      href="/"
      aria-label="Kaushal Rathod, home"
      onPointerEnter={(event) => event.pointerType !== "touch" && play()}
      onFocus={play}
      className="group flex h-11 shrink-0 items-center gap-2.5 rounded-full border border-neutral-200/80 bg-white/80 py-1.5 pl-1.5 pr-4 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.25)] backdrop-blur-md outline-none transition-shadow hover:shadow-[0_10px_28px_-10px_rgba(0,0,0,0.3)] focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 lg:pr-1.5 xl:pr-4"
    >
      <span ref={markRef} className="block h-8 w-8" style={{ transformOrigin: "50% 60%" }}>
        <LogoMark className="h-full w-full" legRef={legRef} sheenRef={sheenRef} />
      </span>
      <span className="flex flex-col leading-none lg:hidden xl:flex">
        <span className="text-[0.95rem] font-semibold tracking-tight text-neutral-950">
          Kaushal Rathod
          <span ref={dotRef} className="inline-block" style={{ color: BRAND.accent }}>
            .
          </span>
        </span>
        <span className="mt-1 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-neutral-500">
          Software Developer
        </span>
      </span>
    </Link>
  );
}
