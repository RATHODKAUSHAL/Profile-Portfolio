import CaseStudyPage, { caseStudyMetadata, type CaseStudy } from "@/components/CaseStudyPage";

const study: CaseStudy = {
  slug: "oryen-solutions",
  name: "Oryen Solutions website",
  label: "Website · SEO + GEO",
  heading: "Oryen Solutions: an SEO and GEO website built from scratch",
  intro:
    "The website of Oryen Solutions, a software company in Ahmedabad that builds web apps, mobile apps, CRMs, SaaS and AI automation. I designed and built it from scratch in Next.js, so it ranks in search and gets cited correctly by AI assistants.",
  tags: ["SEO", "GEO", "Next.js"],
  image: {
    src: "/Images/oryen-solutions-website.webp",
    alt: "Oryen Solutions home page hero: We build CRM systems that move your business forward",
  },
  liveUrl: "https://oryensolutions.com",
  schemaType: "WebSite",
  summary:
    "Marketing website for Oryen Solutions, a software company in Ahmedabad, built from scratch in Next.js with technical SEO, structured data and generative engine optimisation (GEO).",
  problem: {
    heading: "The brief",
    body:
      "Oryen Solutions sells to startups and growing businesses in India, the US and beyond. The site has to explain a wide range of services clearly, turn visitors into consultation requests, and be found both on Google and in answers from ChatGPT, Claude, Perplexity and Gemini.",
  },
  features: [
    {
      title: "Service pages that rank",
      body: "A dedicated page for each service (web, mobile, CRM, SaaS, AI automation, integrations and more), each with its own title, description and canonical URL, plus a local page for software development in Ahmedabad.",
    },
    {
      title: "Structured data",
      body: "JSON-LD for Organization, ProfessionalService, WebSite, WebPage, Service, BreadcrumbList and FAQPage, so search engines and AI tools understand who the company is and what it offers.",
    },
    {
      title: "Built for AI search (GEO)",
      body: "An llms.txt that lists the services and guides for language models, a robots.txt that explicitly allows GPTBot, ClaudeBot, PerplexityBot and Google-Extended, and FAQ answers written to be quoted.",
    },
    {
      title: "Content that answers questions",
      body: "A blog of pricing and how-to guides, such as the cost of outsourcing software development to India, linked from the service pages they support.",
    },
    {
      title: "Lead generation",
      body: "A project cost calculator, an industry selector, a clear five-step process, engagement models and a WhatsApp button, all leading to a free consultation.",
    },
    {
      title: "Technical foundations",
      body: "A sitemap with last-modified dates for every page, Open Graph tags, optimised images through next/image, and a fast server-rendered Next.js build.",
    },
  ],
  role: [
    "Designed and built the whole site from scratch in Next.js.",
    "Planned the page structure and keywords for each service and location.",
    "Wrote the structured data, sitemap, robots.txt and llms.txt.",
    "Built the interactive parts: cost calculator, industry tabs and animated service cards.",
  ],
  stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "JSON-LD", "llms.txt", "Technical SEO"],
  notes: {
    heading: "SEO and GEO checklist",
    items: [
      "A unique title, meta description and canonical URL on every page.",
      "An XML sitemap with more than 30 pages, referenced from robots.txt.",
      "AI crawlers allowed by name, and an llms.txt summary for language models.",
      "FAQ, breadcrumb and organisation schema on the pages that need them.",
    ],
  },
  related: { href: "/services", label: "My services" },
};

export const metadata = caseStudyMetadata(
  study,
  "Oryen Solutions Website: SEO + GEO Case Study",
  "Oryen Solutions case study: a software company website built from scratch in Next.js with technical SEO, JSON-LD and GEO (llms.txt, AI crawler access).",
);

export default function OryenSolutionsPage() {
  return <CaseStudyPage study={study} />;
}
