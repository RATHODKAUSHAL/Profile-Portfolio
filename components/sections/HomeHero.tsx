import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Database, Download, MonitorSmartphone, Server, Smartphone } from "lucide-react";
import BlurText from "@/components/reactbits/BlurText";
import DotGrid from "@/components/reactbits/DotGrid";
import LogoLoop from "@/components/reactbits/LogoLoop";
import Magnet from "@/components/reactbits/Magnet";
import TiltedCard from "@/components/reactbits/TiltedCard";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

// Accent colour used sparingly in the hero (emerald).
const ACCENT = "#047857";

// What I can do: an introduction, not a project list.
const capabilities = [
  { icon: MonitorSmartphone, title: "Web applications", detail: "Next.js, React, TypeScript" },
  { icon: Smartphone, title: "Mobile apps", detail: "React Native, Expo" },
  { icon: Server, title: "APIs & backends", detail: "Node.js, Laravel, REST" },
  { icon: Database, title: "Databases", detail: "PostgreSQL, MySQL, Prisma" },
];

const stack = [
  { name: "Next.js", src: "/skills/nextjs.png" },
  { name: "React", src: "/skills/react.png" },
  { name: "TypeScript", src: "/skills/TypeScript.png" },
  { name: "Node.js", src: "/skills/Node.js.png" },
  { name: "React Native", src: "/skills/react-native.svg" },
  { name: "Expo", src: "/skills/expo.svg" },
  { name: "PostgreSQL", src: "/skills/PostgreSQL.png" },
  { name: "Laravel", src: "/skills/Laravel.png" },
  { name: "Tailwind CSS", src: "/skills/Tailwindcss.png" },
  { name: "Prisma", src: "/skills/prisma.png" },
  { name: "Supabase", src: "/skills/supabase.png" },
  { name: "Express", src: "/skills/Express.png" },
];

export default function HomeHero() {
  const { author } = siteConfig;

  return (
    <section className="relative isolate overflow-hidden pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-36">
      {/* React Bits "DotGrid": faint dots that light up near the cursor. */}
      <div
        className="absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_at_top,#000_30%,transparent_75%)]"
        aria-hidden="true"
      >
        <DotGrid
          dotSize={2}
          gap={28}
          baseColor="#e5e5e5"
          activeColor={ACCENT}
          proximity={120}
          shockRadius={200}
          shockStrength={3}
          opacity={1}
        />
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="flex flex-col items-start lg:col-span-7">
          <p className="flex items-center gap-2 text-sm text-neutral-600">
            <span className="home-status-dot" aria-hidden="true" />
            Software developer · {author.location.city}, India
          </p>

          <h1 className="sr-only">
            Hi, I&apos;m {author.name}, a software developer who builds web and mobile apps
          </h1>
          <div aria-hidden="true" className="display-font mt-6 text-[clamp(1.85rem,7vw,3.2rem)] leading-[1.06] lg:text-[min(4.2vw,3.4rem)]">
            <BlurText text={`Hi, I'm ${author.name}.`} delay={80} animateBy="words" direction="top" className="!m-0" />
            <BlurText
              text="I build web & mobile apps."
              delay={80}
              animateBy="words"
              direction="top"
              color={ACCENT}
              className="!m-0"
            />
          </div>

          <p className="mt-6 max-w-xl text-[1.05rem] leading-8 text-neutral-600 sm:text-lg">
            I&apos;m a full-stack software developer. I turn ideas into fast,
            reliable products: clean interfaces people enjoy using, and the APIs
            and databases that keep them running.
          </p>

          <div className="mt-8 flex w-full flex-wrap items-center gap-3 sm:w-auto">
            <Magnet padding={50} magnetStrength={5} wrapperClassName="w-full sm:w-auto" innerClassName="w-full">
              <Link href="/contact" className={buttonVariants({ variant: "primary", size: "lg", className: "w-full" })}>
                Get in touch <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Magnet>
            <a
              href="/kaushal-rathod-resume.pdf"
              download
              className={buttonVariants({ size: "lg", className: "w-full sm:w-auto" })}
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Download résumé
            </a>
          </div>

          <div className="mt-10 w-full max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">What I can do</p>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {capabilities.map(({ icon: Icon, title, detail }) => (
                <li
                  key={title}
                  className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white/80 px-3.5 py-3 backdrop-blur"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-neutral-900">{title}</span>
                    <span className="block truncate text-xs text-neutral-500">{detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5 lg:max-w-none">
          {/* React Bits "TiltedCard": the portrait tilts gently toward the cursor. */}
          <div className="aspect-4/5 w-full">
            <TiltedCard
              containerHeight="100%"
              containerWidth="100%"
              imageHeight="100%"
              imageWidth="100%"
              rotateAmplitude={6}
              scaleOnHover={1.02}
              glare={0.15}
              glareColor="#ffffff"
              radius={24}
              showTooltip={false}
            >
              <div className="absolute inset-0 overflow-hidden rounded-[24px] bg-neutral-200">
                <Image
                  src="/Images/kaushal-rathod-software-developer.webp"
                  alt="Kaushal Rathod, software developer in Ahmedabad"
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 448px, 40vw"
                  className="object-cover"
                  style={{ filter: "none" }}
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-5 pb-5 pt-16 text-white">
                  <p className="text-lg font-semibold tracking-tight">{author.name}</p>
                  <p className="text-sm text-white/75">Software developer · {author.location.city}, India</p>
                </div>
              </div>
            </TiltedCard>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6 lg:mt-20">
        <div className="flex flex-col gap-5 border-t border-neutral-200 pt-8 sm:flex-row sm:items-center sm:gap-8">
          <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
            Tools I work with
          </p>
          {/* React Bits "LogoLoop". */}
          <div className="min-w-0 flex-1">
            <LogoLoop
              logos={stack.map((item) => ({ src: item.src, alt: item.name, title: item.name }))}
              speed={45}
              logoHeight={28}
              gap={48}
              pauseOnHover
              scaleOnHover
              fadeOut
              fadeOutColor="#fafafa"
              labels="hover"
              ariaLabel="Technologies I work with"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
