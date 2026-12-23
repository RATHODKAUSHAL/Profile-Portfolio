"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";

const GA_ID = "G-779KQ6LCER";
const STORAGE_KEY = "analytics-consent";
const CHANGE_EVENT = "analytics-consent-change";

type Consent = "granted" | "denied" | null;

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function readConsent(): Consent {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function saveConsent(value: Exclude<Consent, null>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Storage blocked: the choice still applies for this page view.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// Google Analytics loads only after the visitor accepts (GDPR/ePrivacy).
// Until they choose, no analytics script or cookie is set.
export default function AnalyticsConsent() {
  // "unknown" on the server, so the banner never flashes for returning visitors.
  const consent = useSyncExternalStore<Consent | "unknown">(
    subscribe,
    readConsent,
    () => "unknown",
  );

  if (consent === "granted") {
    return (
      <>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
      </>
    );
  }

  if (consent !== null) return null;

  return (
    <section
      aria-label="Cookie consent"
      className="soft-card soft-shadow fixed inset-x-4 bottom-4 z-[55] mx-auto flex max-w-xl flex-col gap-3 bg-white p-4 sm:flex-row sm:items-center sm:p-5 no-print"
    >
      <p className="text-sm leading-6 text-neutral-600">
        I use Google Analytics to see which pages are useful. It sets cookies
        only if you allow it.
      </p>
      <div className="flex shrink-0 gap-2">
        <button type="button" className="soft-btn" onClick={() => saveConsent("denied")}>
          Decline
        </button>
        <button
          type="button"
          className="soft-btn soft-btn-accent"
          onClick={() => saveConsent("granted")}
        >
          Accept
        </button>
      </div>
    </section>
  );
}
