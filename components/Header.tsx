"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import PillNav from "@/components/reactbits/PillNav";
import StarBorder from "@/components/reactbits/StarBorder";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

// Navigation: brand logo, React Bits "PillNav" (light theme) and a "StarBorder" call to action.
export default function Header() {
  const pathname = usePathname();
  const activeHref =
    navItems
      .filter((item) => (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)))
      .map((item) => item.href)
      .pop() ?? "/";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3">
        <div className="pointer-events-auto shrink-0">
          <BrandLogo />
        </div>
        <div className="pointer-events-auto flex min-w-0 flex-1 justify-end lg:justify-center">
          <PillNav
            items={navItems}
            activeHref={activeHref}
            linkComponent={Link}
            theme="light"
            surface="glass"
            hoverEffect="fill"
            indicator="pill"
            size="md"
            ariaLabel="Primary navigation"
            // Collapsed (mobile), the menu button sits on the right, away from the logo.
            className="data-[collapsed]:!justify-end"
          />
        </div>

        <div className="pointer-events-auto hidden shrink-0 lg:block">
        <StarBorder
          as={Link}
          href="/contact"
          theme="light"
          color="#0a0a0a"
          backgroundColor="#0a0a0a"
          textColor="#ffffff"
          duration={5}
          className="!px-5 !py-2.5"
        >
          <span className="inline-flex items-center gap-1.5 text-sm font-medium">
            Let&apos;s talk <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </StarBorder>
        </div>
      </div>
    </header>
  );
}
