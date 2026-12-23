"use client";

import { Moon, Sun } from "lucide-react";
import { ahmedabadClock, ahmedabadHour, useNow } from "@/lib/useAhmedabadTime";

/** Live clock for Ahmedabad, with a reply note that depends on the hour. */
export function LocalTime() {
  const now = useNow();

  if (!now) {
    return (
      <>
        <p className="text-3xl font-semibold tracking-tight text-neutral-300 tabular-nums">--:--</p>
        <p className="mt-2 text-sm leading-6 text-neutral-500">Ahmedabad, India (IST)</p>
      </>
    );
  }

  const hour = ahmedabadHour(now);
  const awake = hour >= 9 && hour < 23;
  const Icon = hour >= 6 && hour < 18 ? Sun : Moon;

  return (
    <>
      <p className="flex items-center gap-2 text-3xl font-semibold tracking-tight text-neutral-900 tabular-nums">
        {ahmedabadClock(now)}
        <Icon className="h-5 w-5 text-emerald-700" aria-hidden="true" />
      </p>
      <p className="mt-2 text-sm leading-6 text-neutral-600">
        {awake
          ? "That's my time in Ahmedabad, India. I usually reply within a day."
          : "It's late here in Ahmedabad, India, so I'll reply in the morning."}
      </p>
    </>
  );
}

const units: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 31_536_000],
  ["month", 2_592_000],
  ["week", 604_800],
  ["day", 86_400],
  ["hour", 3_600],
  ["minute", 60],
];

/** "3 days ago", computed in the browser so it never goes stale in a cached page. */
export function RelativeTime({ date }: { date: string }) {
  const now = useNow();
  const then = new Date(date);
  const fallback = then.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

  let label = fallback;
  if (now) {
    const seconds = Math.round((then.getTime() - now) / 1000);
    const [unit, size] = units.find(([, s]) => Math.abs(seconds) >= s) ?? ["minute", 60];
    label = new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(Math.round(seconds / size), unit);
  }

  return <time dateTime={date}>{label}</time>;
}
