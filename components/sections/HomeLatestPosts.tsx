import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { getBlogPosts } from "@/lib/blog";

export default function HomeLatestPosts() {
  const posts = [...getBlogPosts()]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <section className="py-16 lg:py-24" aria-labelledby="latest-posts-title">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 sm:px-6">
        <AnimatedContent distance={40} duration={0.8} blur={4} className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <Badge>From the blog</Badge>
            <h2
              id="latest-posts-title"
              className="display-font mt-4 text-[clamp(2rem,5.5vw,3.25rem)] leading-[1.05]"
            >
              Latest articles
            </h2>
            <p className="mt-4 text-base leading-7 text-neutral-600">
              Practical notes on Next.js, React Native, Expo and full-stack
              architecture from real projects.
            </p>
          </div>
          <ButtonLink href="/blog" fluid>
            All articles <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </AnimatedContent>

        <ul className="grid gap-5 md:grid-cols-3">
          {posts.map((post, index) => (
            <li key={post.slug} className="h-full">
              <AnimatedContent distance={40} duration={0.8} blur={4} className="h-full" delay={index * 0.08}>
                <SpotlightCard
                  theme="light"
                  spotlightColor="#0a0a0a"
                  className="project-card soft-card soft-shadow-sm h-full !rounded-[18px] !p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="soft-tag">{post.category}</span>
                    <span className="text-xs text-neutral-500">{post.readTime}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight text-neutral-900">
                    <Link className="project-card-link" href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-neutral-600">{post.description}</p>
                  <div className="mt-auto flex items-center justify-between pt-6">
                    <time className="text-xs font-medium text-neutral-500" dateTime={post.date}>
                      {post.dateLabel}
                    </time>
                    <span className="project-card-arrow" aria-hidden="true">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </SpotlightCard>
              </AnimatedContent>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
