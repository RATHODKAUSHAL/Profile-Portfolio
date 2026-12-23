import { ArrowRight, Mail } from "lucide-react";
import BusinessCard from "@/components/BusinessCard";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import { ButtonLink, buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export default function HomeCTA() {
  return (
    <section className="pb-24 pt-8 lg:pb-32 lg:pt-12">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <AnimatedContent distance={40} duration={0.8} blur={4}>
          <div className="relative isolate grid items-center gap-10 overflow-hidden rounded-[32px] border border-white bg-white/60 px-6 py-12 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.225)] sm:px-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
            <div className="text-center lg:text-left">
              <span className="section-label mx-auto bg-white/80 lg:mx-0">Let&apos;s collaborate</span>
              <h2 className="display-font mt-5 max-w-3xl text-[clamp(2rem,5.5vw,3.5rem)] leading-[1.05]">
                Have a product in mind? <span className="text-gradient">Let&apos;s build it.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-neutral-600 lg:mx-0">
                Share a quick brief and timeline. I&apos;ll follow up with a
                clear plan, scope, and next steps.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <ButtonLink href="/contact" variant="primary" size="lg" fluid>
                  Start a project <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <a
                  className={buttonVariants({ size: "lg", fluid: true })}
                  href={`mailto:${siteConfig.author.email}`}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" /> Email me
                </a>
              </div>
            </div>
            <BusinessCard className="mx-auto" />
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
