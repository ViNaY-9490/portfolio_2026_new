"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { m } from "framer-motion";
import {
  GitBranch,
  Star,
  GitFork,
  Users,
  BookOpen,
  Activity,
  ExternalLink,
  MapPin,
  Mail,
  Briefcase,
  ArrowUpRight,
  Flame,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { LANGUAGE_COLORS } from "@/data/repoOverrides";

interface GithubUserPayload {
  login: string;
  avatar_url: string;
  name: string;
  bio: string | null;
  location: string | null;
  public_repos: number;
  followers: number;
  html_url: string;
  total_stars: number;
}

interface GithubRepoPayload {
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
}

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionsPayload {
  available: boolean;
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  weeks: ContributionDay[][];
  reason?: string;
}

interface DashboardPayload {
  source?: "live" | "snapshot";
  user: GithubUserPayload;
  topLanguages: { name: string; count: number; percent: number }[];
  repos: GithubRepoPayload[];
  contributions: ContributionsPayload;
}

type FilterKey = "Featured" | "All" | "TypeScript" | "HTML" | "JavaScript";

function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function GitHubDashboard({
  initialData,
}: {
  initialData?: DashboardPayload | null;
}) {
  const [data, setData] = useState<DashboardPayload | null>(initialData ?? null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(!initialData);
  const [filter, setFilter] = useState<FilterKey>("Featured");
  const heatmapScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialData) return;
    let active = true;
    fetch("/api/github")
      .then(async (res) => {
        if (!res.ok) throw new Error("unavailable");
        return (await res.json()) as DashboardPayload;
      })
      .then((payload) => {
        if (active) setData(payload);
      })
      .catch(() => {
        if (active) setError("GitHub activity is temporarily unavailable.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [initialData]);

  // Scroll contribution heatmap to latest weeks on mobile
  useEffect(() => {
    const el = heatmapScrollRef.current;
    if (el && data?.contributions.available) {
      el.scrollLeft = el.scrollWidth;
    }
  }, [data]);

  const visibleRepos = useMemo(() => {
    if (!data) return [];
    if (filter === "Featured") {
      return data.repos.filter((r) => r.featured).slice(0, 6);
    }
    if (filter === "All") {
      return data.repos.slice(0, 12);
    }
    return data.repos.filter((r) => r.language === filter).slice(0, 9);
  }, [data, filter]);

  const levelClass = (level: 0 | 1 | 2 | 3 | 4) => {
    switch (level) {
      case 0:
        return "bg-border/40";
      case 1:
        return "bg-accent/25";
      case 2:
        return "bg-accent/50";
      case 3:
        return "bg-accent/75";
      case 4:
        return "bg-accent";
    }
  };

  if (loading) {
    return (
      <section
        id="github"
        className="py-24 relative overflow-hidden bg-background border-y border-border"
      >
        <div className="container mx-auto px-6 md:px-12 max-w-7xl">
          <div className="animate-pulse grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="h-80 bg-surface border border-border rounded-2xl" />
            <div className="lg:col-span-2 space-y-6">
              <div className="h-36 bg-surface border border-border rounded-2xl" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="h-32 bg-surface border border-border rounded-2xl" />
                <div className="h-32 bg-surface border border-border rounded-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="github"
      className="py-24 relative overflow-hidden bg-background border-y border-border"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/5 via-background to-background pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <GitBranch className="w-5 h-5 text-accent" aria-hidden="true" />
              <h2 className="font-mono text-sm tracking-widest text-secondary uppercase">
                OPEN SOURCE &amp; ACTIVITY{" "}
                {data?.source === "snapshot" ? "· VERIFIED SNAPSHOT" : ""}
              </h2>
            </div>
            <div className="h-[1px] w-20 bg-accent mb-5" />
            <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-3 text-primary">
              Engineering <span className="text-secondary">Dashboard</span>
            </h3>
            <p className="font-sans text-secondary text-base md:text-lg leading-relaxed">
              Live data pulled from GitHub — languages, pinned repositories, and activity.
            </p>
          </div>
          <a
            href={data?.user.html_url || portfolioData.profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary border border-border px-5 min-h-[44px] rounded-full hover:border-accent hover:bg-accent/10 transition-all duration-300 w-fit whitespace-nowrap"
          >
            <span>View all {data?.user.public_repos ?? 30} repos</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {error || !data ? (
          <div className="border border-border bg-surface/50 rounded-2xl p-10 text-center">
            <p className="font-mono text-sm text-primary mb-2">Activity unavailable</p>
            <p className="text-sm text-secondary mb-6">{error}</p>
            <a
              href={portfolioData.profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs px-5 min-h-[44px] border border-border hover:border-accent rounded-full text-primary transition-colors"
            >
              <span>Open GitHub Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* Profile Card — zero dead space */}
            <m.aside
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-1 border border-border bg-surface/50 backdrop-blur-sm p-6 sm:p-7 rounded-2xl flex flex-col gap-6 hover:border-accent/40 transition-colors"
            >
              <div className="flex items-center gap-4">
                <Image
                  src={data.user.avatar_url}
                  alt={data.user.name}
                  width={72}
                  height={72}
                  className="w-[72px] h-[72px] rounded-full border border-border shrink-0"
                />
                <div className="min-w-0">
                  <h4 className="font-display font-bold text-lg text-primary truncate">
                    {data.user.name}
                  </h4>
                  <a
                    href={data.user.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-secondary hover:text-accent transition-colors"
                  >
                    @{data.user.login}
                  </a>
                  <div className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-0.5 border border-accent/40 bg-accent/10 text-accent rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Open to opportunities</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 text-sm text-secondary border-y border-border/60 py-5">
                <p className="text-primary/90 leading-relaxed">
                  {data.user.bio ||
                    "B.Tech IT student building full-stack web apps, Python automation, and AI systems."}
                </p>
                <p className="flex items-center gap-2 font-mono text-[11px]">
                  <Briefcase className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                  <span>Full-Stack Engineering · Thoughtworks</span>
                </p>
                <p className="flex items-center gap-2 font-mono text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                  <span>{data.user.location || "Bhimavaram, India"}</span>
                </p>
              </div>

              {/* Computed Top Languages Bar */}
              {data.topLanguages.length > 0 && (
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-secondary uppercase mb-2.5">
                    Top Languages (Original Repos)
                  </p>
                  <div className="h-2 w-full rounded-full overflow-hidden flex bg-border/40 mb-3">
                    {data.topLanguages.map((lang) => (
                      <div
                        key={lang.name}
                        style={{
                          width: `${Math.max(lang.percent, 3)}%`,
                          backgroundColor:
                            LANGUAGE_COLORS[lang.name] || "#888888",
                        }}
                        title={`${lang.name}: ${lang.percent}%`}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[10px] text-secondary">
                    {data.topLanguages.map((lang) => (
                      <span key={lang.name} className="inline-flex items-center gap-1.5">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{
                            backgroundColor:
                              LANGUAGE_COLORS[lang.name] || "#888888",
                          }}
                        />
                        <span>
                          {lang.name} {lang.percent}%
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-border bg-background p-3.5 rounded-xl flex flex-col items-center justify-center">
                  <BookOpen className="w-4 h-4 text-accent mb-1.5" aria-hidden="true" />
                  <span className="font-display font-bold text-xl text-primary tabular-nums">
                    {data.user.public_repos}
                  </span>
                  <span className="font-mono text-[10px] text-secondary uppercase">
                    Repos
                  </span>
                </div>
                <div className="border border-border bg-background p-3.5 rounded-xl flex flex-col items-center justify-center">
                  <Star className="w-4 h-4 text-accent mb-1.5" aria-hidden="true" />
                  <span className="font-display font-bold text-xl text-primary tabular-nums">
                    {data.user.total_stars}
                  </span>
                  <span className="font-mono text-[10px] text-secondary uppercase">
                    Stars
                  </span>
                </div>
                <div className="border border-border bg-background p-3.5 rounded-xl flex flex-col items-center justify-center">
                  <Users className="w-4 h-4 text-accent mb-1.5" aria-hidden="true" />
                  <span className="font-display font-bold text-xl text-primary tabular-nums">
                    {data.user.followers}
                  </span>
                  <span className="font-mono text-[10px] text-secondary uppercase">
                    Followers
                  </span>
                </div>
                <div className="border border-border bg-background p-3.5 rounded-xl flex flex-col items-center justify-center">
                  <Flame className="w-4 h-4 text-accent mb-1.5" aria-hidden="true" />
                  <span className="font-display font-bold text-xl text-primary tabular-nums">
                    {data.contributions.available
                      ? data.contributions.totalContributions
                      : "—"}
                  </span>
                  <span className="font-mono text-[10px] text-secondary uppercase">
                    Contribs
                  </span>
                </div>
              </div>

              {/* Direct links */}
              <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/60 font-mono text-[11px]">
                <a
                  href={data.user.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:text-primary transition-colors min-h-[36px] inline-flex items-center gap-1"
                >
                  <GitBranch className="w-3.5 h-3.5" aria-hidden="true" /> GitHub
                </a>
                <a
                  href={portfolioData.profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:text-primary transition-colors min-h-[36px] inline-flex items-center gap-1"
                >
                  <Briefcase className="w-3.5 h-3.5" aria-hidden="true" /> LinkedIn
                </a>
                <a
                  href={`mailto:${portfolioData.profile.email}`}
                  className="text-secondary hover:text-primary transition-colors min-h-[36px] inline-flex items-center gap-1"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" /> Email
                </a>
              </div>
            </m.aside>

            {/* Right column: Heatmap + Filterable Pinned/Repo Cards */}
            <div className="lg:col-span-2 flex flex-col gap-6 min-w-0">
              {/* Contribution Heatmap */}
              <m.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="border border-border bg-surface/50 backdrop-blur-sm p-6 rounded-2xl overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <h4 className="font-mono text-xs tracking-widest text-primary uppercase flex items-center gap-2">
                    <Activity className="w-4 h-4 text-accent" aria-hidden="true" />
                    <span>Contributions</span>
                  </h4>
                  {data.contributions.available && (
                    <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] text-secondary">
                      <span>
                        Total:{" "}
                        <strong className="text-primary tabular-nums">
                          {data.contributions.totalContributions}
                        </strong>
                      </span>
                      <span>
                        Current streak:{" "}
                        <strong className="text-primary tabular-nums">
                          {data.contributions.currentStreak}d
                        </strong>
                      </span>
                      <span>
                        Longest:{" "}
                        <strong className="text-primary tabular-nums">
                          {data.contributions.longestStreak}d
                        </strong>
                      </span>
                    </div>
                  )}
                </div>

                {data.contributions.available ? (
                  <div
                    ref={heatmapScrollRef}
                    className="overflow-x-auto pb-2 [scrollbar-width:thin]"
                  >
                    <div className="inline-flex gap-1 min-w-max">
                      {data.contributions.weeks.map((week, wi) => (
                        <div key={wi} className="flex flex-col gap-1">
                          {week.map((day) => (
                            <div
                              key={day.date}
                              title={`${day.count} contribution${
                                day.count === 1 ? "" : "s"
                              } on ${day.date}`}
                              className={`w-3 h-3 rounded-[2px] transition-transform hover:scale-125 ${levelClass(
                                day.level
                              )}`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="border border-dashed border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-background/60">
                    <div>
                      <p className="font-mono text-xs text-primary">
                        Activity unavailable (live graph token not configured)
                      </p>
                      <p className="text-xs text-secondary mt-1">
                        {data.contributions.reason}
                      </p>
                    </div>
                    <a
                      href={data.user.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-accent hover:underline whitespace-nowrap shrink-0"
                    >
                      View on GitHub →
                    </a>
                  </div>
                )}
              </m.div>

              {/* Filter Chips */}
              <div className="flex flex-wrap items-center gap-2">
                {(
                  ["Featured", "All", "TypeScript", "HTML", "JavaScript"] as FilterKey[]
                ).map((chip) => {
                  const active = filter === chip;
                  return (
                    <button
                      key={chip}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(chip)}
                      className={`px-3.5 min-h-[38px] rounded-full font-mono text-[11px] border transition-colors ${
                        active
                          ? "bg-primary text-background border-primary font-bold"
                          : "bg-surface/40 text-secondary border-border hover:border-primary/40 hover:text-primary"
                      }`}
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>

              {/* Repo Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {visibleRepos.map((repo) => (
                  <m.article
                    key={repo.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="group border border-border bg-surface/50 backdrop-blur-sm p-5 rounded-2xl hover:border-accent/60 transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2.5">
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-display font-bold text-primary truncate group-hover:text-accent transition-colors"
                        >
                          {repo.name}
                        </a>
                        <div className="flex items-center gap-2 shrink-0">
                          {repo.featured && (
                            <span className="font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 border border-accent/40 text-accent rounded-sm">
                              Pinned
                            </span>
                          )}
                          <GitBranch
                            className="w-3.5 h-3.5 text-secondary group-hover:text-accent"
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      <p className="font-sans text-xs sm:text-sm text-secondary line-clamp-2 mb-4 leading-relaxed">
                        {repo.description || "Public repository on GitHub."}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border/50 font-mono text-[10px] text-secondary">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{
                              backgroundColor:
                                LANGUAGE_COLORS[repo.language] || "#888888",
                            }}
                          />
                          {repo.language}
                        </span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Star className="w-3 h-3" aria-hidden="true" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <GitFork className="w-3 h-3" aria-hidden="true" />
                          {repo.forks_count}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        {repo.homepage && (
                          <a
                            href={repo.homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-accent hover:underline"
                          >
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            <span>Live</span>
                          </a>
                        )}
                        <span className="text-secondary">{formatShortDate(repo.pushed_at)}</span>
                      </div>
                    </div>
                  </m.article>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
