import { REPO_OVERRIDES } from "@/data/repoOverrides";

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

export interface ContributionSummary {
  available: boolean;
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  weeks: ContributionDay[][];
  reason?: string;
}

export interface GitHubDashboardPayload {
  source: "live" | "snapshot";
  user: {
    login: string;
    avatar_url: string;
    name: string;
    bio: string | null;
    location: string | null;
    public_repos: number;
    followers: number;
    html_url: string;
    total_stars: number;
  };
  topLanguages: { name: string; count: number; percent: number }[];
  repos: {
    id: number;
    name: string;
    description: string;
    homepage: string;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    language: string;
    topics: string[];
    pushed_at: string;
    featured: boolean;
    order: number;
  }[];
  contributions: ContributionSummary;
}

function buildVerifiedFallback(
  contributions: ContributionSummary
): GitHubDashboardPayload {
  const snapshotRepos = [
    { id: 1001, name: "SKILL_SYNC", language: "TypeScript", stargazers_count: 1, forks_count: 0, pushed_at: "2026-09-06T04:57:38Z" },
    { id: 1002, name: "Build_Club", language: "TypeScript", stargazers_count: 0, forks_count: 0, pushed_at: "2026-12-17T16:42:44Z" },
    { id: 1003, name: "Lixorv", language: "HTML", stargazers_count: 0, forks_count: 0, pushed_at: "2026-12-18T18:43:51Z" },
    { id: 1004, name: "LivePulse", language: "JavaScript", stargazers_count: 0, forks_count: 0, pushed_at: "2026-05-19T04:01:03Z" },
    { id: 1005, name: "Portfolio", language: "TypeScript", stargazers_count: 0, forks_count: 0, pushed_at: "2026-08-23T08:28:00Z" },
    { id: 1006, name: "college-website", language: "TypeScript", stargazers_count: 1, forks_count: 0, pushed_at: "2026-09-25T14:15:28Z" },
    { id: 1007, name: "Task_Manager_Backend", language: "JavaScript", stargazers_count: 0, forks_count: 3, pushed_at: "2026-05-04T05:57:06Z" },
    { id: 1008, name: "multifactor_authentication", language: "JavaScript", stargazers_count: 0, forks_count: 0, pushed_at: "2026-05-04T05:31:49Z" },
    { id: 1009, name: "Portfolio_generator", language: "JavaScript", stargazers_count: 0, forks_count: 1, pushed_at: "2026-03-10T16:26:02Z" },
    { id: 1010, name: "Portfolio_generator_backend", language: "JavaScript", stargazers_count: 0, forks_count: 1, pushed_at: "2026-03-10T16:25:00Z" },
    { id: 1011, name: "ML_Projects", language: "Jupyter Notebook", stargazers_count: 0, forks_count: 0, pushed_at: "2026-07-22T12:38:36Z" },
    { id: 1012, name: "AI_agents", language: "Python", stargazers_count: 0, forks_count: 0, pushed_at: "2025-12-30T05:45:01Z" },
    { id: 1013, name: "Todo_List_Project", language: "HTML", stargazers_count: 0, forks_count: 0, pushed_at: "2026-02-21T11:31:15Z" },
    { id: 1014, name: "Dom_Assignments", language: "HTML", stargazers_count: 0, forks_count: 0, pushed_at: "2026-08-18T10:02:10Z" },
    { id: 1015, name: "Javascript_Practice", language: "JavaScript", stargazers_count: 0, forks_count: 0, pushed_at: "2026-03-18T05:17:27Z" },
    { id: 1016, name: "thought-works-repository", language: "JavaScript", stargazers_count: 0, forks_count: 0, pushed_at: "2026-02-17T05:10:30Z" },
    { id: 1017, name: "localstorageassignment_thoughtworks", language: "HTML", stargazers_count: 0, forks_count: 0, pushed_at: "2026-02-17T11:14:23Z" },
    { id: 1018, name: "vinay-thoughtworks-intern", language: "HTML", stargazers_count: 0, forks_count: 0, pushed_at: "2026-02-16T11:35:55Z" },
    { id: 1019, name: "vinay-9490.github.io", language: "HTML", stargazers_count: 0, forks_count: 0, pushed_at: "2026-02-17T07:27:04Z" },
    { id: 1020, name: "portfolio-storage", language: "HTML", stargazers_count: 0, forks_count: 0, pushed_at: "2026-03-11T07:08:22Z" },
  ];

  const repos = snapshotRepos
    .map((r) => {
      const override = REPO_OVERRIDES[r.name];
      return {
        ...r,
        description: override?.description || "",
        homepage: override?.homepage || "",
        html_url: `https://github.com/${GITHUB_USERNAME}/${r.name}`,
        topics: [] as string[],
        featured: Boolean(override?.featured),
        order: override?.order ?? 99,
      };
    })
    .sort((a, b) => {
      if (a.order !== b.order) return a.order - b.order;
      return b.pushed_at.localeCompare(a.pushed_at);
    });

  return {
    source: "snapshot",
    user: {
      login: GITHUB_USERNAME,
      avatar_url: `https://avatars.githubusercontent.com/${GITHUB_USERNAME}`,
      name: "Naidu Vinay Kumar Reddy",
      bio: null,
      location: "Bhimavaram, India",
      public_repos: 30,
      followers: 1,
      html_url: `https://github.com/${GITHUB_USERNAME}`,
      total_stars: 2,
    },
    topLanguages: [
      { name: "JavaScript", count: 7, percent: 35 },
      { name: "HTML", count: 7, percent: 35 },
      { name: "TypeScript", count: 4, percent: 20 },
      { name: "Python", count: 1, percent: 5 },
      { name: "Jupyter Notebook", count: 1, percent: 5 },
    ],
    repos,
    contributions,
  };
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
      reason:
        "Add GITHUB_TOKEN in server environment variables to enable the live contribution graph.",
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

export async function getGitHubDashboardData(): Promise<GitHubDashboardPayload> {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "vinay-portfolio-app",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const contributions = await fetchContributions(token);

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`,
        { headers, next: { revalidate: 3600 } }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return buildVerifiedFallback(contributions);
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

    return {
      source: "live",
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
    };
  } catch {
    return buildVerifiedFallback(contributions);
  }
}
