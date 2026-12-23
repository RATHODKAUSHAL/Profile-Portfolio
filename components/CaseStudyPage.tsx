import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { siteOgImage } from "@/lib/og";
import { absoluteUrl } from "@/lib/site";
import { breadcrumbSchema, personId } from "@/lib/seo";

export type CaseStudy = {
  slug: string;
  name: string;
  label: string;
  heading: string;
  intro: string;
  tags: string[];
  image?: { src: string; alt: string };
  liveUrl?: string;
  /** Shown when there is no screenshot: a few words on a monochrome cover. */
  coverText?: string;
  schemaType: "WebApplication" | "SoftwareApplication" | "WebSite";
  operatingSystem?: string;
  summary: string;
  problem: { heading: string; body: string };
  features: { title: string; body: string }[];
  role: string[];
  stack: string[];
  notes: { heading: string; items: string[] };
  related: { href: string; label: string };
};

export default function CaseStudyPage({ study }: { study: CaseStudy }) {
  const path = `/projects/${study.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": study.schemaType,
        "@id": `${absoluteUrl(path)}#project`,
        name: study.name,
        description: study.summary,
        url: study.liveUrl ?? absoluteUrl(path),
        ...(study.schemaType === "WebSite"
          ? {}
          : {
              applicationCategory: "BusinessApplication",
              operatingSystem: study.operatingSystem ?? "Web",
            }),
        ...(study.image ? { image: absoluteUrl(study.image.src) } : {}),
        creator: { "@id": personId },
        keywords: study.stack.join(", "),
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
        { name: study.name, path },
      ]),
    ],
  };

  return (
    <main className="soft-grid-bg">
      <JsonLd data={schema} />
      <section className="pt-24 lg:pt-32">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <div className="section-label bg-neutral-100">{study.label}</div>
            <h1 className="display-font mt-4 text-[clamp(2.2rem,6vw,4.25rem)] leading-[0.95]">
              {study.heading}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg">
              {study.intro}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Project tags">
              {study.tags.map((tag) => (
                <li key={tag} className="soft-tag">
                  {tag}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              {study.liveUrl ? (
                <a className="soft-btn soft-btn-dark" href={study.liveUrl} rel="noopener" target="_blank">
                  Visit {new URL(study.liveUrl).host}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
              <Link href="#overview" className="soft-btn">
                Read the case study
              </Link>
            </div>
          </div>
          <div className="soft-card soft-shadow overflow-hidden bg-neutral-100 p-2 sm:p-3">
            {study.image ? (
              <Image
                src={study.image.src}
                alt={study.image.alt}
                width={1200}
                height={750}
                className="w-full rounded-[15px] object-cover"
                sizes="(max-width: 1024px) 100vw, 540px"
                style={{ filter: "none" }}
                priority
              />
            ) : (
              <div
                className="flex aspect-[1.6] flex-col justify-between rounded-[15px] bg-neutral-950 p-6 text-white sm:p-8"
                aria-hidden="true"
              >
                <span className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-neutral-400">
                  {study.label}
                </span>
                <span className="display-font text-[clamp(2rem,5vw,3.5rem)] leading-none text-white">
                  {study.coverText ?? study.name}
                </span>
                <span className="flex flex-wrap gap-2">
                  {study.stack.slice(0, 4).map((tech) => (
                    <span key={tech} className="rounded-full border border-neutral-700 px-3 py-1 text-xs text-neutral-300">
                      {tech}
                    </span>
                  ))}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="overview" className="py-16 lg:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 sm:px-6">
          <header className="max-w-3xl">
            <div className="section-label">{study.problem.heading}</div>
            <h2 className="display-font mt-3 text-[clamp(1.8rem,5vw,3.25rem)] leading-none">
              What it does
            </h2>
            <p className="mt-4 text-base leading-7 text-neutral-600 sm:text-lg">{study.problem.body}</p>
          </header>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {study.features.map((feature, index) => (
              <article key={feature.title} className="soft-card soft-shadow flex flex-col gap-4 p-5 sm:p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-neutral-100 font-bold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="text-sm leading-6 text-neutral-600">{feature.body}</p>
              </article>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <section className="soft-section bg-neutral-100 p-5 sm:p-6" aria-labelledby="role-title">
              <h2 id="role-title" className="display-font text-2xl">
                What I did
              </h2>
              <ul className="mt-4 grid list-disc gap-2 pl-5 text-sm leading-6 text-neutral-600">
                {study.role.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section className="soft-section bg-neutral-100 p-5 sm:p-6" aria-labelledby="stack-title">
              <h2 id="stack-title" className="display-font text-2xl">
                Tech stack
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {study.stack.map((tech) => (
                  <li key={tech} className="soft-tag bg-white">
                    {tech}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="soft-section bg-white p-5 sm:p-6" aria-labelledby="notes-title">
            <h2 id="notes-title" className="display-font text-2xl">
              {study.notes.heading}
            </h2>
            <ul className="mt-4 grid list-disc gap-2 pl-5 text-sm leading-6 text-neutral-600">
              {study.notes.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>

          <nav className="flex flex-wrap gap-3" aria-label="Related pages">
            <Link className="soft-btn soft-btn-dark" href="/contact">
              Discuss a similar project
            </Link>
            <Link className="soft-btn" href="/projects">
              More projects
            </Link>
            <Link className="soft-btn" href={study.related.href}>
              {study.related.label}
            </Link>
          </nav>
        </div>
      </section>
    </main>
  );
}

/** Page metadata shared by every case study. */
export function caseStudyMetadata(
  study: CaseStudy,
  title: string,
  description: string,
): import("next").Metadata {
  const path = `/projects/${study.slug}`;
  const image = study.image
    ? { url: study.image.src, width: 1200, height: 750, alt: study.image.alt }
    : siteOgImage;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "article", title, description, url: absoluteUrl(path), images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
