import { siteConfig } from "@/lib/site";

export type LatestCommit = {
  repo: string;
  message: string;
  url: string;
  date: string;
};

const username = siteConfig.author.sameAs[0].split("/").pop() ?? "";
// Re-check GitHub at most once an hour (the unauthenticated API allows 60 calls/hour).
const REVALIDATE_SECONDS = 3600;

async function github<T>(path: string): Promise<T | null> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-site",
  };
  // Optional: a token raises the rate limit. Public data only, so no scopes are needed.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  try {
    const res = await fetch(`https://api.github.com${path}`, {
      headers,
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

type PushEvent = {
  type: string;
  repo: { name: string };
  created_at: string;
  payload: { head?: string };
};

type Commit = {
  html_url: string;
  commit: { message: string; author: { date: string } };
};

/**
 * The latest public commit Kaushal pushed. GitHub's events feed no longer
 * includes commit messages, so the commit itself is fetched by its SHA.
 * Returns null when GitHub is unreachable or there is no recent push.
 */
export async function getLatestCommit(): Promise<LatestCommit | null> {
  if (!username) return null;
  const events = await github<PushEvent[]>(`/users/${username}/events/public?per_page=30`);
  const push = events?.find((event) => event.type === "PushEvent" && event.payload.head);
  if (!push?.payload.head) return null;

  const commit = await github<Commit>(`/repos/${push.repo.name}/commits/${push.payload.head}`);
  if (!commit) return null;

  return {
    repo: push.repo.name.split("/").pop() ?? push.repo.name,
    message: commit.commit.message.split("\n")[0].trim(),
    url: commit.html_url,
    date: commit.commit.author.date,
  };
}
