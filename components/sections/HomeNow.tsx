import { ArrowUpRight, BookOpen, Clock, GitCommitHorizontal } from "lucide-react";
import { LocalTime, RelativeTime } from "@/components/now/NowClient";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import { Badge } from "@/components/ui/badge";
import { getLatestCommit } from "@/lib/github";
import { siteConfig } from "@/lib/site";

// Edit this whenever you start learning something new.
const currentlyLearning = {
  topic: "Native modules for React Native",
  detail: "Writing Swift and Kotlin code that React Native apps can call, for camera and on-device ML features.",
};

const cardClass = "soft-card soft-shadow-sm flex h-full flex-col p-5 sm:p-6";
const labelClass = "flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500";

export default async function HomeNow() {
  const commit = await getLatestCommit();
  const github = siteConfig.author.sameAs[0];

  return (
    <section className="py-12 lg:py-16" aria-labelledby="now-title">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <AnimatedContent distance={40} duration={0.8} blur={4}>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <Badge>Right now</Badge>
              <h2 id="now-title" className="display-font mt-4 text-[clamp(1.8rem,4.5vw,2.6rem)] leading-[1.05]">
                What I&apos;m up to <span className="text-emerald-700">today</span>
              </h2>
            </div>
            <p className="flex items-center gap-2 text-sm text-neutral-500">
              <span className="home-status-dot" aria-hidden="true" />
              Live from Ahmedabad
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className={cardClass}>
              <p className={labelClass}>
                <Clock className="h-4 w-4" aria-hidden="true" /> My local time
              </p>
              <div className="mt-4">
                <LocalTime />
              </div>
            </article>

            <article className={cardClass}>
              <p className={labelClass}>
                <BookOpen className="h-4 w-4" aria-hidden="true" /> Currently learning
              </p>
              <p className="mt-4 text-lg font-semibold tracking-tight text-neutral-900">{currentlyLearning.topic}</p>
              <p className="mt-2 text-sm leading-6 text-neutral-600">{currentlyLearning.detail}</p>
            </article>

            <article className={cardClass}>
              <p className={labelClass}>
                <GitCommitHorizontal className="h-4 w-4" aria-hidden="true" /> Latest on GitHub
              </p>
              {commit ? (
                <>
                  <p className="mt-4 line-clamp-2 font-mono text-sm leading-6 text-neutral-900">
                    &ldquo;{commit.message}&rdquo;
                  </p>
                  <p className="mt-2 text-sm text-neutral-600">
                    in <span className="font-medium text-neutral-900">{commit.repo}</span> ·{" "}
                    <RelativeTime date={commit.date} />
                  </p>
                  <a
                    href={commit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-emerald-700 hover:underline"
                  >
                    View commit <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </>
              ) : (
                <>
                  <p className="mt-4 text-sm leading-6 text-neutral-600">
                    Most of my work lives in private repositories, but my public projects are on GitHub.
                  </p>
                  <a
                    href={github}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-emerald-700 hover:underline"
                  >
                    See my GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </>
              )}
            </article>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
