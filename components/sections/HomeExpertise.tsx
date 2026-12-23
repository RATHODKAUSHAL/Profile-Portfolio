import { Gauge, Layers, Plus, Smartphone } from "lucide-react";
import Link from "next/link";
import CountUp from "@/components/reactbits/CountUp";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    title: "Full-stack web applications",
    icon: Layers,
    accent: "from-neutral-100 to-neutral-100 text-neutral-900",
    description:
      "Product interfaces, server-rendered Next.js pages, Node.js APIs, authentication flows, and relational data models built as one maintainable system.",
  },
  {
    title: "Mobile application development",
    icon: Smartphone,
    accent: "from-neutral-100 to-neutral-100 text-neutral-900",
    description:
      "Cross-platform React Native and Expo applications with Android delivery, device permissions, push notifications, and API integrations.",
  },
  {
    title: "Performance and discoverability",
    icon: Gauge,
    accent: "from-neutral-100 to-neutral-100 text-neutral-700",
    description:
      "Accessible interfaces, Core Web Vitals-conscious implementation, semantic content, metadata, and structured data for search-ready launches.",
  },
];

// Every number here can be checked against the Experience and Skills pages.
const numbers = [
  { to: 3, suffix: "+", label: "Years of production work" },
  { to: 20, suffix: "", label: "Tools in my everyday stack" },
  { to: 2, suffix: "", label: "Platforms shipped: web & Android" },
];

export const homeFaqs = [
  {
    question: "Who is Kaushal Rathod?",
    answer:
      "Kaushal Rathod is a software developer based in Ahmedabad, Gujarat, India. He has built production software since 2023 and currently works as a Full Stack Developer at Trukky, building logistics web and mobile products with Next.js, React, TypeScript, Node.js, React Native, Expo and PostgreSQL.",
  },
  {
    question: "What does Kaushal Rathod do?",
    answer:
      "Kaushal builds full-stack web applications, cross-platform mobile apps and internal tools for operations teams. His work includes FleetConnekt, a highway logistics app with a verified transporter directory and digital lorry receipts; 48jobs.com, a logistics hiring platform; and Zestify, an e-commerce storefront with an admin suite.",
  },
  {
    question: "Where is Kaushal Rathod based?",
    answer:
      "Kaushal Rathod is based in Ahmedabad, Gujarat, India, and works in Indian Standard Time (UTC+5:30). He works remotely with clients and teams worldwide, so you don't need to be in Ahmedabad to hire him for a web or mobile project.",
  },
  {
    question: "How can I hire Kaushal Rathod?",
    answer:
      "Send a short brief with your goals, budget and timeline through the contact page at kaushalrathod.com/contact, or email iamkaushalrathod@gmail.com. Kaushal reviews every enquiry and follows up by email with questions, a proposed scope and the next steps for your web or mobile project.",
  },
  {
    question: "What tools and skills does Kaushal Rathod use?",
    answer:
      "His core stack is Next.js, React and TypeScript on the frontend; Node.js, Express, Laravel and REST APIs on the backend; PostgreSQL, MySQL, Prisma and Supabase for data; and React Native with Expo for mobile apps. He also handles performance tuning, accessibility and technical SEO.",
  },
  {
    question: "How much experience does Kaushal Rathod have?",
    answer:
      "Kaushal has more than three years of professional experience. He started as a Junior Developer Intern at Maze Technolabs in June 2023, became a Frontend Developer there in March 2024, and has been a Full Stack Developer at Trukky since February 2025, working across React interfaces, Node.js APIs and PostgreSQL data.",
  },
];

export default function HomeExpertise() {
  return (
    <section className="py-16 lg:py-24" aria-labelledby="expertise-title">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 sm:px-6">
        <AnimatedContent distance={40} duration={0.8} blur={4} className="max-w-3xl">
          <Badge>Services &amp; expertise</Badge>
          <h2
            id="expertise-title"
            className="display-font mt-4 text-[clamp(2rem,5.5vw,3.25rem)] leading-[1.05]"
          >
            From product idea to <span className="text-gradient">production-ready</span> software.
          </h2>
          <p className="mt-4 text-base leading-7 text-neutral-600 sm:text-lg">
            I help teams turn operational problems into fast, accessible web
            and mobile products, with clear architecture and dependable delivery.
            See the full list of{" "}
            <Link className="font-semibold text-neutral-900 underline decoration-neutral-200 underline-offset-4 hover:decoration-neutral-700" href="/services">
              software development services
            </Link>
            .
          </p>
        </AnimatedContent>

        <div className="grid gap-5 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <AnimatedContent distance={40} duration={0.8} blur={4} key={service.title} className="h-full" delay={index * 0.08}>
                <SpotlightCard
                  theme="light"
                  spotlightColor="#0a0a0a"
                  className="soft-card soft-shadow-sm flex h-full flex-col !rounded-[18px] !p-6 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${service.accent}`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-neutral-300">0{index + 1}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-neutral-900">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-neutral-600">{service.description}</p>
                </SpotlightCard>
              </AnimatedContent>
            );
          })}
        </div>

        <AnimatedContent distance={40} duration={0.8} blur={4}>
          <dl className="grid overflow-hidden rounded-3xl border border-neutral-200/80 bg-white/70 shadow-[0_1px_2px_rgba(0,0,0,0.04)] backdrop-blur sm:grid-cols-3">
            {numbers.map((item, index) => (
              <div
                key={item.label}
                className={`flex flex-col-reverse gap-1 px-6 py-6 sm:px-8 ${index > 0 ? "border-t border-neutral-200/80 sm:border-l sm:border-t-0" : ""}`}
              >
                <dt className="text-sm text-neutral-500">{item.label}</dt>
                <dd className="text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
                  <CountUp to={item.to} suffix={item.suffix} duration={2} className="tabular-nums" />
                </dd>
              </div>
            ))}
          </dl>
        </AnimatedContent>

        <AnimatedContent distance={40} duration={0.8} blur={4}>
          <section
            className="soft-section grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_2fr] lg:gap-12"
            aria-labelledby="home-faq-title"
          >
            <div>
              <Badge>FAQ</Badge>
              <h2 id="home-faq-title" className="display-font mt-4 text-2xl leading-tight sm:text-3xl">
                Frequently asked questions
              </h2>
              <p className="mt-3 text-sm leading-6 text-neutral-600">
                Quick answers about who I am and how I work. Read the{" "}
                <Link className="font-semibold text-neutral-900 underline decoration-neutral-200 underline-offset-4" href="/about">
                  full story
                </Link>{" "}
                or{" "}
                <Link className="font-semibold text-neutral-900 underline decoration-neutral-200 underline-offset-4" href="/contact">
                  ask me directly
                </Link>
                .
              </p>
            </div>
            <div className="divide-y divide-neutral-200/80">
              {homeFaqs.map((faq, index) => (
                <details key={faq.question} className="home-faq group" open={index === 0}>
                  <summary className="flex items-center justify-between gap-4 py-4">
                    <h3 className="font-medium text-neutral-900">{faq.question}</h3>
                    <span className="home-faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500">
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="pb-5 pr-12 text-sm leading-6 text-neutral-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </AnimatedContent>
      </div>
    </section>
  );
}
