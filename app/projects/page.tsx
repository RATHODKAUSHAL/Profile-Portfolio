import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { siteOgImage } from "@/lib/og";
import { absoluteUrl } from "@/lib/site";
import { breadcrumbSchema, personId } from "@/lib/seo";
import fleetConnektBanner from "../../Assets/fleetconnekt/fleetconnekt-logistics-app-banner.webp";

const pageTitle = "Kaushal Rathod Projects: Web & Mobile App Case Studies";
const pageDescription =
  "Kaushal Rathod's projects: Trukky Enterprise, Parcel Measurement, FleetConnekt, Oryen Solutions, 48jobs.com and Zestify. See the stack and result of each.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    title: pageTitle,
    description: pageDescription,
    url: absoluteUrl("/projects"),
    images: [siteOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [siteOgImage.url],
  },
};

type Project = {
  /** Anchor on this page: /projects#<id>. */
  id: string;
  title: string;
  // Leave image out until a real screenshot exists: the card shows a text cover instead.
  image?: string | StaticImageData;
  imageAlt?: string;
  description: string;
  technologies: string[];
  outcome: string;
  platform: "web" | "mobile";
  /** Mobile only: where the app runs. */
  os?: string;
  caseStudy?: string;
  liveUrl?: string;
};

const projects: Project[] = [
  {
    id: "trukky-enterprise",
    title: "Trukky Enterprise TMS",
    image: "/Images/trukky-enterprise-login.webp",
    imageAlt: "Trukky Enterprise login screen",
    description:
      "A transport management system for Indian road freight: bookings, vendor bidding, live truck tracking, vendor KYC, cargo insurance and a prepaid company wallet.",
    technologies: ["Next.js", "Laravel", "PostgreSQL", "TypeScript"],
    outcome:
      "Companies run bookings, vendor quotes and tracking in one workspace instead of calls and spreadsheets.",
    platform: "web",
    caseStudy: "/projects/trukky-enterprise",
    liveUrl: "https://enterprise.trukky.com",
  },
  {
    id: "parcel-measurement",
    title: "Parcel Measurement App",
    description:
      "An Android and iOS app that measures cargo length, width and height from the phone camera, with no tape, reference object or depth sensor.",
    technologies: ["React Native", "Expo", "ARCore / ARKit", "ML Kit"],
    outcome:
      "One tap gives L × W × H with an accuracy range, all calculated on the phone. Currently in development.",
    platform: "mobile",
    os: "Android, iOS",
    caseStudy: "/projects/parcel-measurement",
  },
  {
    id: "oryen-solutions",
    title: "Oryen Solutions Website",
    image: "/Images/oryen-solutions-website.webp",
    imageAlt: "Oryen Solutions home page",
    description:
      "A software company website built from scratch with technical SEO, structured data and GEO for AI search.",
    technologies: ["Next.js", "SEO", "GEO", "JSON-LD"],
    outcome:
      "Service pages, guides, llms.txt and AI crawler access so the company is found on Google and in AI answers.",
    platform: "web",
    caseStudy: "/projects/oryen-solutions",
    liveUrl: "https://oryensolutions.com",
  },
  {
    id: "48jobs",
    title: "48jobs.com Logistics Job Portal",
    image: "/Images/48jobs-logistics-job-portal.webp",
    imageAlt: "48jobs.com home page listing logistics jobs",
    description:
      "A logistics hiring platform with candidate onboarding, role-based access, and verification workflows.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "REST APIs"],
    outcome:
      "Improved hiring flow automation with better candidate discovery and admin control.",
    platform: "web",
    liveUrl: "https://48jobs.com",
  },
  {
    id: "zestify",
    title: "Zestify E-commerce Experience",
    description:
      "A storefront and admin suite with product catalog workflows, content controls, and checkout UX improvements.",
    technologies: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
    outcome:
      "Delivered faster storefront performance and maintainable admin tooling.",
    platform: "web",
  },
  {
    id: "fleetconnekt",
    title: "FleetConnekt Logistics Platform",
    image: fleetConnektBanner,
    imageAlt: "FleetConnekt mobile app screens for transporters",
    description:
      "A mobile-first Indian highway logistics platform with a verified transporter directory and digital lorry receipt workflows.",
    technologies: ["React Native", "Expo", "Android"],
    outcome:
      "Combined transporter discovery, route information, and freight documentation in one operational experience.",
    platform: "mobile",
    caseStudy: "/projects/fleetconnekt",
  },
];

const imageUrl = (image: string | StaticImageData) =>
  absoluteUrl(typeof image === "string" ? image : image.src);

const faqs = [
  {
    question: "What technologies does Kaushal Rathod use for full stack projects?",
    answer:
      "I mainly work with Next.js, React and TypeScript for web interfaces, Node.js and Laravel for APIs, PostgreSQL and MySQL for data, and React Native with Expo for mobile apps. The stack is chosen per project: Trukky Enterprise runs on Next.js and Laravel, 48jobs.com on Next.js, Node.js and PostgreSQL, and Parcel Measurement is a React Native app with ARCore, ARKit and on-device ML.",
  },
  {
    question: "What type of projects are included in this portfolio?",
    answer:
      "Mostly logistics and operations software: Trukky Enterprise, a transport management system; Parcel Measurement, a camera-based cargo measuring app; FleetConnekt, a highway logistics app; and 48jobs.com, a logistics hiring platform. It also includes Zestify, an e-commerce storefront, and the Oryen Solutions website, built for SEO and GEO.",
  },
];

export default function ProjectsPage() {
  const projectsSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${absoluteUrl("/projects")}#page`,
        name: "Full-stack and mobile app projects by Kaushal Rathod",
        description: pageDescription,
        url: absoluteUrl("/projects"),
        about: { "@id": personId },
        hasPart: projects.map((project) => ({
          "@type": project.platform === "mobile" ? "SoftwareApplication" : "WebApplication",
          "@id": `${absoluteUrl("/projects")}#${project.id}`,
          name: project.title,
          description: project.description,
          applicationCategory: "BusinessApplication",
          operatingSystem: project.platform === "mobile" ? (project.os ?? "Android") : "Web",
          creator: { "@id": personId },
          ...(project.image ? { image: imageUrl(project.image) } : {}),
          url:
            project.liveUrl ??
            absoluteUrl(project.caseStudy ?? `/projects#${project.id}`),
          keywords: project.technologies.join(", "),
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${absoluteUrl("/projects")}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
      ]),
    ],
  };

  return (
    <main className="soft-grid-bg">
      <JsonLd data={projectsSchema} />
      <section className="pt-24 lg:pt-32">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 sm:px-6">
          <header>
            <div className="section-label bg-neutral-100">Projects</div>
            <h1 className="display-font text-[clamp(2rem,8vw,4.25rem)] leading-[0.95]">
              Kaushal Rathod&apos;s projects
            </h1>
            <p className="mt-4 max-w-3xl text-base text-neutral-600 sm:text-lg">
              Web platforms, mobile apps and websites I&apos;ve built for
              logistics, hiring, e-commerce and SEO. Each card shows what the product does,
              the stack and the result.
            </p>
          </header>

          <section aria-label="Project list" className="grid grid-cols-12 gap-6">
            {projects.map((project) => (
              <article
                key={project.title}
                id={project.id}
                className="soft-card soft-shadow col-span-12 flex flex-col gap-4 p-5 sm:p-6 md:col-span-6 lg:col-span-4"
              >
                <div className="relative h-44 overflow-hidden rounded-[22px] border border-neutral-200 bg-neutral-100">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.imageAlt ?? ""}
                      className="object-cover"
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      style={{ filter: "none" }}
                    />
                  ) : (
                    <div className="flex h-full flex-col justify-between p-5" aria-hidden="true">
                      <span className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-neutral-600">
                        {project.platform === "mobile" ? "Mobile app" : "Web app"}
                      </span>
                      <span className="display-font text-3xl leading-none">
                        {project.title.split(" ")[0]}
                      </span>
                    </div>
                  )}
                </div>
                <h2 className="text-lg font-bold">{project.title}</h2>
                <p className="text-sm text-neutral-600">{project.description}</p>
                <p className="text-sm font-semibold">Outcome: {project.outcome}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="soft-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-3">
                  {project.caseStudy ? (
                    <Link className="soft-btn soft-btn-dark soft-btn-fluid sm:w-fit" href={project.caseStudy}>
                      View case study
                    </Link>
                  ) : null}
                  {project.liveUrl ? (
                    <a
                      className="soft-btn soft-btn-dark soft-btn-fluid sm:w-fit"
                      href={project.liveUrl}
                      rel="noopener"
                      target="_blank"
                    >
                      Visit {new URL(project.liveUrl).host}
                    </a>
                  ) : null}
                  <Link className="soft-btn soft-btn-fluid sm:w-fit" href="/contact">
                    Discuss a similar project
                  </Link>
                </div>
              </article>
            ))}
          </section>

          <section className="soft-section bg-white p-5 sm:p-6" aria-labelledby="projects-faq">
            <h2 id="projects-faq" className="display-font text-2xl sm:text-3xl">
              Frequently asked questions
            </h2>
            <div className="mt-4 grid gap-4">
              {faqs.map((faq) => (
                <article key={faq.question} className="soft-card soft-shadow-sm p-4">
                  <h3 className="text-base font-bold">{faq.question}</h3>
                  <p className="mt-2 text-sm text-neutral-600">{faq.answer}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
