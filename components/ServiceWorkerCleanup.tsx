"use client";

import { useEffect } from "react";

// Removes service workers left over from an earlier version of the site.
export default function ServiceWorkerCleanup() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => registrations.forEach((registration) => void registration.unregister()))
      .catch(() => {});
  }, []);
  return null;
}
