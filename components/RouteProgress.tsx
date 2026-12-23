"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Phase = "idle" | "loading" | "done";

// Thin gradient bar at the top while moving between pages (like nprogress).
// Starts on clicks to internal links and completes when the route changes.
export default function RouteProgress() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const lastPath = useRef(pathname);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // same page or #hash
      clearTimeout(hideTimer.current);
      setPhase("loading");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    // Route changed: finish the bar, then hide it.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reacting to navigation
    setPhase("done");
    hideTimer.current = setTimeout(() => setPhase("idle"), 400);
    return () => clearTimeout(hideTimer.current);
  }, [pathname]);

  if (phase === "idle") return null;

  return <div className="route-progress" data-phase={phase} aria-hidden="true" />;
}
