import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import fleetConnektBanner from "../../Assets/fleetconnekt/fleetconnekt-logistics-app-banner.webp";

type FeaturedProject = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  /** Leave out to show a monochrome text cover instead of a screenshot. */
  image?: string | StaticImageData;
  coverText?: string;
  href: string;
};

const featuredProjects: FeaturedProject[] = [
  {
    title: "Trukky Enterprise",
    category: "Logistics SaaS · Web",
    description:
      "Transport management system for road freight: bookings, vendor bids, live truck tracking, cargo insurance and a prepaid wallet.",
    tags: ["Next.js", "Laravel", "PostgreSQL"],
    image: "/Images/trukky-enterprise-login.webp",
    href: "/projects/trukky-enterprise",
  },
  {
    title: "Parcel Measurement",
    category: "AR + on-device ML · Mobile",
    description:
      "Measures cargo length, width and height with the phone camera. No tape, no depth sensor, everything on the phone.",
    tags: ["React Native", "ARCore / ARKit", "ML Kit"],
    coverText: "L × W × H",
    href: "/projects/parcel-measurement",
  },
  {
    title: "FleetConnekt",
    category: "Highway logistics · Mobile",
    description:
      "Verified transporter directory, digital lorry receipts, and route intelligence for Indian highway logistics.",
    tags: ["React Native", "Expo", "Logistics"],
    image: fleetConnektBanner,
    href: "/projects/fleetconnekt",
  },
  {
    title: "Oryen Solutions",
    category: "SEO + GEO · Website",
    description:
      "Software company website built from scratch, with structured data, llms.txt and AI crawler access for search and AI answers.",
    tags: ["Next.js", "SEO", "GEO"],
    image: "/Images/oryen-solutions-website.webp",
    href: "/projects/oryen-solutions",
  },
];

export default function HomeFeaturedProjects() {
  return (
    <section className="py-16 lg:py-24" aria-labelledby="featured-projects-title">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 sm:px-6">
        <AnimatedContent distance={40} duration={0.8} blur={4} className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <Badge>Selected work</Badge>
            <h2
              id="featured-projects-title"
              className="display-font mt-4 text-[clamp(2rem,5.5vw,3.25rem)] leading-[1.05]"
            >
              Products built for <span className="text-gradient">real operations</span>
            </h2>
            <p className="mt-4 text-base leading-7 text-neutral-600">
              Logistics platforms, an AR measuring app and an SEO-first website.
            </p>
          </div>
          <ButtonLink href="/projects" fluid>
            All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </AnimatedContent>

        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <AnimatedContent distance={40} duration={0.8} blur={4} key={project.title} className="h-full" delay={(index % 2) * 0.1}>
              <SpotlightCard
                theme="light"
                spotlightColor="#0a0a0a"
                className="project-card soft-card soft-shadow-sm h-full !rounded-[18px] !p-0"
              >
                <article className="flex h-full flex-col">
                <div className="project-card-media bg-neutral-50">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.title} interface preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      // Inline so project screenshots always stay in colour.
                      style={{ filter: "none" }}
                    />
                  ) : (
                    <div
                      className="absolute inset-0 flex flex-col justify-between bg-neutral-950 p-6 text-white"
                      aria-hidden="true"
                    >
                      <span className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-neutral-400">
                        {project.category}
                      </span>
                      <span className="display-font text-5xl leading-none text-white sm:text-6xl">
                        {project.coverText ?? project.title}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-xs font-medium text-neutral-900">{project.category}</p>
                  <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-neutral-900">
                    <Link className="project-card-link" href={project.href}>
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-neutral-600">
                    {project.description}
                  </p>
                  <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                      {project.tags.map((tag) => (
                        <li key={tag} className="soft-tag">
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <span className="project-card-arrow shrink-0" aria-hidden="true">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
                </article>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
