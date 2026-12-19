import { NextResponse } from "next/server";
import { REPO_OVERRIDES } from "@/data/repoOverrides";

export const revalidate = 3600;

const GITHUB_USERNAME = "ViNaY-9490";

interface RawRepo {
  id: number;
  name: string;
  description: string | null;
  homepage: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics?: string[];
  updated_at: string;
  pushed_at: string;
  fork: boolean;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionSummary {
  available: boolean;
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  weeks: ContributionDay[][];
  reason?: string;
}

function computeStreaks(days: ContributionDay[]): {
  currentStreak: number;
  longestStreak: number;
} {
  let longest = 0;
  let running = 0;
  for (const day of days) {
    if (day.count > 0) {
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) {
      current += 1;
    } else if (i < days.length - 1) {
      break;
    }
  }
  return { currentStreak: current, longestStreak: longest };
}

function mapLevel(count: number, max: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (max <= 4) return Math.min(4, count) as 1 | 2 | 3 | 4;
  const ratio = count / max;
  if (ratio >= 0.75) return 4;
  if (ratio >= 0.5) return 3;
  if (ratio >= 0.25) return 2;
  return 1;
}

async function fetchContributions(token?: string): Promise<ContributionSummary> {
  if (!token) {
    return {
      available: false,
      totalContributions: 0,
      currentStreak: 0,
      longestStreak: 0,
      weeks: [],
      reason: "Add GITHUB_TOKEN in server environment variables to enable the live contribution graph.",
    };
  }

  try {
    const query = `
      query($login: String!) {
        user(login: $login) {
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                }
              }
            }
          }
        }
      }
    `;
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "vinay-portfolio-app",
      },
      body: JSON.stringify({ query, variables: { login: GITHUB_USERNAME } }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return {
        available: false,
        totalContributions: 0,
        currentStreak: 0,
        longestStreak: 0,
        weeks: [],
        reason: "GitHub GraphQL activity is temporarily unavailable.",
      };
    }

    const json = await res.json();
    const calendar =
      json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar?.weeks) {
      return {
        available: false,
        totalContributions: 0,
        currentStreak: 0,
        longestStreak: 0,
        weeks: [],
        reason: "Contribution calendar could not be parsed.",
      };
    }

    const rawDays: { date: string; count: number }[] = [];
    for (const w of calendar.weeks) {
      for (const d of w.contributionDays) {
        rawDays.push({ date: d.date, count: d.contributionCount });
      }
    }
    const maxCount = Math.max(1, ...rawDays.map((d) => d.count));

    const weeks: ContributionDay[][] = calendar.weeks.map(
      (w: { contributionDays: { date: string; contributionCount: number }[] }) =>
        w.contributionDays.map((d) => ({
          date: d.date,
          count: d.contributionCount,
          level: mapLevel(d.contributionCount, maxCount),
        }))
    );

    const flat = weeks.flat();
    const { currentStreak, longestStreak } = computeStreaks(flat);

    return {
      available: true,
      totalContributions: calendar.totalContributions || 0,
      currentStreak,
      longestStreak,
      weeks,
    };
  } catch {
    return {
      available: false,
      totalContributions: 0,
      currentStreak: 0,
      longestStreak: 0,
      weeks: [],
      reason: "Contribution activity could not be fetched.",
    };
  }
}

export async function GET() {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "vinay-portfolio-app",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const [userRes, reposRes, contributions] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`,
        { headers, next: { revalidate: 3600 } }
      ),
      fetchContributions(token),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json(
        { error: "GitHub API unavailable or rate-limited", contributions },
        { status: 503 }
      );
    }

    const user = await userRes.json();
    const rawRepos = (await reposRes.json()) as RawRepo[];
    const ownRepos = rawRepos.filter((r) => !r.fork);

    const langCounts = new Map<string, number>();
    let totalStars = 0;
    for (const r of ownRepos) {
      totalStars += r.stargazers_count || 0;
      if (r.language) {
        langCounts.set(r.language, (langCounts.get(r.language) || 0) + 1);
      }
    }

    const totalLangRepos =
      Array.from(langCounts.values()).reduce((a, b) => a + b, 0) || 1;
    const topLanguages = Array.from(langCounts.entries())
      .map(([name, count]) => ({
        name,
        count,
        percent: Math.round((count / totalLangRepos) * 100),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    const repos = ownRepos
      .map((r) => {
        const override = REPO_OVERRIDES[r.name];
        return {
          id: r.id,
          name: r.name,
          description: r.description || override?.description || "",
          homepage: r.homepage || override?.homepage || "",
          html_url: r.html_url,
          stargazers_count: r.stargazers_count || 0,
          forks_count: r.forks_count || 0,
          language: r.language || "Other",
          topics: r.topics || [],
          pushed_at: r.pushed_at || r.updated_at,
          featured: Boolean(override?.featured),
          order: override?.order ?? 99,
        };
      })
      .sort((a, b) => {
        if (a.order !== b.order) return a.order - b.order;
        return b.pushed_at.localeCompare(a.pushed_at);
      });

    return NextResponse.json(
      {
        user: {
          login: user.login,
          avatar_url: user.avatar_url,
          name: user.name || user.login,
          bio: user.bio,
          location: user.location,
          public_repos: user.public_repos,
          followers: user.followers,
          html_url: user.html_url,
          total_stars: totalStars,
        },
        topLanguages,
        repos,
        contributions,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to query GitHub API" },
      { status: 502 }
    );
  }
}
