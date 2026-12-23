"use client";

import { useSyncExternalStore } from "react";

export const TIME_ZONE = "Asia/Kolkata";

// One shared ticker for every component that shows Ahmedabad time.
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;
let now = 0;

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!timer) {
    now = Date.now();
    timer = setInterval(() => {
      now = Date.now();
      listeners.forEach((notify) => notify());
    }, 15_000);
  }
  return () => {
    listeners.delete(listener);
    if (!listeners.size && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

const getSnapshot = () => now || (now = Date.now());
// On the server (and during hydration) there is no "now": callers render a placeholder.
const getServerSnapshot = () => 0;

/** Milliseconds since epoch, updated every 15 s; 0 until the page has hydrated. */
export function useNow() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** The hour (0–23) in Ahmedabad for a timestamp. */
export function ahmedabadHour(timestamp: number) {
  return Number(
    new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: TIME_ZONE }).format(timestamp),
  );
}

/** "7:42 PM" in Ahmedabad for a timestamp. */
export function ahmedabadClock(timestamp: number) {
  return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: TIME_ZONE }).format(timestamp);
}

export function greetingFor(hour: number) {
  if (hour >= 5 && hour < 12) return { text: "Good morning", emoji: "☀️" };
  if (hour >= 12 && hour < 17) return { text: "Good afternoon", emoji: "🌤️" };
  if (hour >= 17 && hour < 21) return { text: "Good evening", emoji: "🌆" };
  return { text: "Good night", emoji: "🌙" };
}
