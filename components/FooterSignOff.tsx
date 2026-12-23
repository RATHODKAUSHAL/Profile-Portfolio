"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ahmedabadHour, greetingFor, useNow } from "@/lib/useAhmedabadTime";
import { siteConfig } from "@/lib/site";

type DrawState = "idle" | "waiting" | "drawn";

// All styling is inline (no stylesheet rules), so the signature always renders
// at the right size and font, and the drawing runs on CSS transitions.
const DASH = 1600;
const PEN = "cubic-bezier(0.65, 0, 0.35, 1)";

function textStyle(state: DrawState): CSSProperties {
  const base: CSSProperties = {
    fontFamily: "var(--font-signature), cursive",
    fontSize: 150,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeDasharray: DASH,
  };
  if (state === "waiting") {
    return { ...base, strokeDashoffset: DASH, fillOpacity: 0, strokeWidth: 1.4 };
  }
  if (state === "drawn") {
    return {
      ...base,
      strokeDashoffset: 0,
      fillOpacity: 1,
      strokeWidth: 0.4,
      transition: `stroke-dashoffset 2.2s ${PEN} 0.1s, fill-opacity 0.7s ease 1.8s, stroke-width 0.7s ease 1.8s`,
    };
  }
  // idle: before hydration or without JavaScript, show it fully written.
  return { ...base, strokeDashoffset: 0, fillOpacity: 1, strokeWidth: 0.4 };
}

function revealStyle(state: DrawState): CSSProperties {
  return {
    transformBox: "fill-box",
    transformOrigin: "0 50%",
    transform: state === "waiting" ? "scaleX(0)" : "scaleX(1.12)",
    transition: state === "drawn" ? "transform 2.2s cubic-bezier(0.55, 0.1, 0.3, 1) 0.1s" : undefined,
  };
}

/**
 * The footer's sign-off: the signature writes itself when it scrolls into
 * view (same pen technique as the loader), and a greeting for the time of
 * day in Ahmedabad gains a thank-you once the visitor reaches the very end.
 */
export default function FooterSignOff() {
  const signatureRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<DrawState>("idle");
  const now = useNow();

  useEffect(() => {
    const element = signatureRef.current;
    if (!element || !("IntersectionObserver" in window)) return;
    // Reduced motion: keep the signature as it is (already written), but still
    // reveal the thank-you once the visitor reaches it.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reducedMotion) {
      // Hide the strokes only once we know we can reveal them again.
      // eslint-disable-next-line react-hooks/set-state-in-effect -- start state depends on browser support
      setState("waiting");
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("drawn");
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const greeting = now ? greetingFor(ahmedabadHour(now)) : null;

  return (
    <>
      <div ref={signatureRef} className="mt-14 select-none" aria-hidden="true">
        <svg
          viewBox="0 0 1000 230"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: "block", width: "min(100%, 900px)", height: "auto", margin: "0 auto", overflow: "visible" }}
        >
          <defs>
            <linearGradient id="footer-ink" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#0a0a0a" />
              <stop offset="60%" stopColor="#404040" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id="footer-pen" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#fff" />
              <stop offset="92%" stopColor="#fff" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id="footer-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="230">
              <rect x="0" y="0" width="1000" height="230" fill="url(#footer-pen)" style={revealStyle(state)} />
            </mask>
          </defs>
          <g mask="url(#footer-reveal)">
            <text
              x="500"
              y="160"
              textAnchor="middle"
              fill="url(#footer-ink)"
              stroke="url(#footer-ink)"
              style={textStyle(state)}
            >
              {siteConfig.author.name}
            </text>
          </g>
        </svg>
      </div>

      <p className="mt-4 min-h-6 text-center text-sm text-neutral-500">
        {greeting ? (
          <>
            {greeting.text} from Ahmedabad {greeting.emoji}
            <span
              className={`transition-opacity duration-700 ${state === "drawn" ? "opacity-100" : "opacity-0"}`}
              aria-hidden={state !== "drawn"}
            >
              {" "}· Thanks for scrolling all the way, most people don&apos;t 👀
            </span>
          </>
        ) : null}
      </p>
    </>
  );
}
