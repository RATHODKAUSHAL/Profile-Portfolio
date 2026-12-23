import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import BackToTop from "@/components/BackToTop";
import FooterSignOff from "@/components/FooterSignOff";
import { siteConfig } from "@/lib/site";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
  { name: "Experience", href: "/experience" },
  { name: "Resume", href: "/resume" },
  { name: "Contact", href: "/contact" },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/RATHODKAUSHAL", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/kaushal-rathod-dev/", label: "LinkedIn" },
  { icon: Mail, href: `mailto:${siteConfig.author.email}`, label: "Email" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-neutral-200/80 bg-white">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(50%_100%_at_50%_100%,rgba(0,0,0,0.032),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-6xl px-4 pb-8 pt-16 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-sm space-y-4">
            <p className="text-lg font-semibold tracking-tight text-neutral-900">
              Let&apos;s build something people enjoy using.
            </p>
            <p className="text-sm leading-6 text-neutral-500">
              Kaushal Rathod is a software developer based in Ahmedabad, India,
              who builds full-stack web applications and React Native mobile
              apps with Next.js, React and Node.js.
            </p>
            <Link href="/contact" className="soft-btn soft-btn-accent min-h-10 py-2">
              Start a project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400">
              Pages
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-neutral-600 transition-colors hover:text-neutral-900"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400">
              Contact
            </h2>
            <div className="mt-4 space-y-2.5 text-sm text-neutral-600">
              <a
                href={`mailto:${siteConfig.author.email}`}
                className="block break-all transition-colors hover:text-neutral-900"
              >
                {siteConfig.author.email}
              </a>
              <p className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-neutral-400" aria-hidden="true" />
                Ahmedabad, India · Remote worldwide
              </p>
              <p className="flex items-center gap-2">
                <span className="home-status-dot" aria-hidden="true" />
                Open to freelance projects
              </p>
            </div>
            <ul className="mt-5 flex gap-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith("http")
                      ? { target: "_blank", rel: "me noopener noreferrer" }
                      : {})}
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-[color,border-color,transform] hover:-translate-y-0.5 hover:border-neutral-200 hover:text-neutral-900"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <FooterSignOff />

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-neutral-200/80 pt-6 text-sm text-neutral-500 sm:flex-row">
          <p>&copy; {currentYear} Kaushal Rathod. Built with Next.js.</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
