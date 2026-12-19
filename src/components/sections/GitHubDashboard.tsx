"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GitBranch, Star, GitFork, Users, BookOpen, Activity } from "lucide-react";

interface GithubUser {
  login: string;
  avatar_url: string;
  name: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GithubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  updated_at: string;
}

export default function GitHubDashboard() {
  const [user, setUser] = useState<GithubUser | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGithubData = async () => {
      try {
        const userRes = await fetch("https://api.github.com/users/ViNaY-9490");
        const reposRes = await fetch("https://api.github.com/users/ViNaY-9490/repos?sort=updated&per_page=6");
        if (!userRes.ok || !reposRes.ok) {
          setUser(null);
          setRepos([]);
          return;
        }
        const userData = await userRes.json();
        const reposData = await reposRes.json();
        setUser(userData);
        setRepos(Array.isArray(reposData) ? reposData : []);
      } catch {
        setUser(null);
        setRepos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchGithubData();
  }, []);

  if (loading) {
    return (
      <section className="py-24 relative overflow-hidden bg-background border-y border-border/50">
        <div className="container mx-auto px-6 md:px-12 max-w-7xl">
          <div className="animate-pulse flex flex-col items-center justify-center h-64 space-y-4">
            <GitBranch className="w-12 h-12 text-border" />
            <div className="h-4 w-32 bg-border rounded"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 relative overflow-hidden bg-background border-y border-border/50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/5 via-background to-background pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <GitBranch className="w-6 h-6 text-accent" />
              <h2 className="font-mono text-sm tracking-widest text-accent uppercase">Open Source</h2>
            </div>
            <h3 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4 text-primary">
              Engineering <span className="text-secondary">Dashboard</span>
            </h3>
            <p className="font-sans text-secondary text-lg leading-relaxed">
              Real-time insights into my GitHub activity, contributions, and latest repositories.
            </p>
          </div>
          <a
            href={user?.html_url || "https://github.com/ViNaY-9490"}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary border border-border px-6 min-h-[44px] rounded-full hover:border-accent hover:bg-accent/10 transition-all duration-300"
          >
            <span>View GitHub</span>
            <Activity className="w-4 h-4 group-hover:text-accent transition-colors" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 border border-border bg-surface/50 backdrop-blur-sm p-8 rounded-2xl flex flex-col h-full hover:border-accent/50 transition-colors shadow-2xl shadow-black/50"
          >
            {user && (
              <>
                <div className="flex items-center gap-6 mb-8">
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-accent to-secondary rounded-full blur opacity-25"></div>
                    <img
                      src={user.avatar_url}
                      alt={user.name || user.login}
                      width={80}
                      height={80}
                      loading="lazy"
                      decoding="async"
                      className="relative w-20 h-20 rounded-full border border-border"
                    />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xl text-primary">{user.name || user.login}</h4>
                    <a href={user.html_url} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-secondary hover:text-accent transition-colors">
                      @{user.login}
                    </a>
                  </div>
                </div>
                
                <p className="font-sans text-secondary text-sm mb-8 flex-grow">
                  {user.bio || "Full-stack developer building digital experiences."}
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-border bg-background p-4 rounded-xl flex flex-col items-center justify-center">
                    <Users className="w-5 h-5 text-accent mb-2" />
                    <span className="font-display font-bold text-2xl text-primary">{user.followers}</span>
                    <span className="font-mono text-[10px] text-secondary uppercase tracking-wider">Followers</span>
                  </div>
                  <div className="border border-border bg-background p-4 rounded-xl flex flex-col items-center justify-center">
                    <BookOpen className="w-5 h-5 text-accent mb-2" />
                    <span className="font-display font-bold text-2xl text-primary">{user.public_repos}</span>
                    <span className="font-mono text-[10px] text-secondary uppercase tracking-wider">Repos</span>
                  </div>
                </div>
              </>
            )}
          </motion.div>

          {/* Repositories and Contributions */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Contributions Graph */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="border border-border bg-surface/50 backdrop-blur-sm p-8 rounded-2xl overflow-hidden hover:border-accent/50 transition-colors shadow-2xl shadow-black/50"
            >
              <h4 className="font-mono text-sm tracking-widest text-primary uppercase mb-6 flex items-center gap-2">
                <Activity className="w-4 h-4 text-accent" />
                Contributions
              </h4>
              <div className="w-full overflow-x-auto pb-4">
                <div className="min-w-[750px]">
                  <img
                    src={`https://ghchart.rshah.org/FFFFFF/ViNaY-9490`}
                    alt="GitHub Contributions Graph for ViNaY-9490"
                    width={750}
                    height={128}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto opacity-80 hover:opacity-100 transition-opacity filter grayscale hover:grayscale-0 contrast-125 mix-blend-screen"
                  />
                </div>
              </div>
            </motion.div>

            {/* Recent Repos */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {repos.map((repo) => (
                <a 
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-border bg-surface/50 backdrop-blur-sm p-6 rounded-2xl hover:border-accent/50 hover:bg-accent/5 transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h5 className="font-display font-bold text-primary truncate pr-4 group-hover:text-accent transition-colors">
                      {repo.name}
                    </h5>
                    <GitBranch className="w-4 h-4 text-secondary group-hover:text-accent shrink-0" />
                  </div>
                  
                  <p className="font-sans text-sm text-secondary line-clamp-2 mb-6 flex-grow">
                    {repo.description || "No description provided."}
                  </p>
                  
                  <div className="flex items-center gap-4 font-mono text-[10px] text-secondary">
                    {repo.language && (
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-accent/80"></span>
                        {repo.language}
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      {repo.stargazers_count}
                    </div>
                    <div className="flex items-center gap-1">
                      <GitFork className="w-3 h-3" />
                      {repo.forks_count}
                    </div>
                  </div>
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
