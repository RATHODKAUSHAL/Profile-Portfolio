import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import ServiceWorkerCleanup from "./ServiceWorkerCleanup";

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <ServiceWorkerCleanup />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:border focus:border-neutral-200 focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-neutral-900 focus:shadow-lg"
      >
        Skip to content
      </a>
      <Header />
      <div id="main-content" tabIndex={-1} className="min-h-screen scroll-mt-24 outline-none">
        {children}
      </div>
      <Footer />
    </div>
  );
}
