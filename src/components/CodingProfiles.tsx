"use client";

import { Award, Activity, Code2, ExternalLink } from "lucide-react";
import { Linkedin } from "@/components/SocialIcons";

export default function CodingProfiles() {
  const profiles = [
    {
      id: "leetcode",
      title: "LeetCode",
      icon: <Code2 className="w-6 h-6 text-amber-500" />,
      url: "https://leetcode.com/u/abinaya_m/",
      rank: "",
      primaryMetric: { value: "70+", label: "Problems Solved" },
      secondaryMetrics: [],
      description: "Consistent problem solver with focused practice across core topics such as Arrays, Strings, Trees, and Dynamic Programming.",
      extra: null,
    },
    // GitHub card removed per request
    {
      id: "linkedin",
      title: "LinkedIn",
      icon: <Linkedin className="w-6 h-6 text-sky-500" />,
      url: "https://linkedin.com/in/abinaya-m",
      rank: "",
      primaryMetric: { value: "50+", label: "Connections" },
      secondaryMetrics: [],
      description: "Connecting with tech professionals and sharing project updates.",
      extra: (
        <div className="w-full mt-4 p-3 rounded-lg bg-sky-500/10 border border-sky-500/20 text-xs text-sky-400 flex items-center justify-between">
          <span>Open to opportunities</span>
          <Award className="w-4 h-4 animate-bounce" />
        </div>
      ),
    },
  ];

  return (
    <section id="coding-profiles" className="py-20 relative bg-brand-dark/30">
      <div className="glow-primary top-10 right-10 animate-pulse-slow" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm uppercase tracking-widest text-brand-secondary font-bold mb-2">
            Coding Profiles
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
            Performance & <span className="text-gradient">Activity</span>
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {profiles.map((profile) => (
            <div
              key={profile.id}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between border border-white/5 group relative"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl glass border border-white/10">
                      {profile.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white tracking-wide">
                        {profile.title}
                      </h4>
                      <span className="text-[10px] font-mono font-bold tracking-wider text-brand-secondary uppercase bg-brand-secondary/10 px-2 py-0.5 rounded-full">
                        {profile.rank}
                      </span>
                    </div>
                  </div>
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-brand-primary text-slate-400 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                {/* Primary Metric */}
                <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/5 flex flex-col items-center justify-center text-center">
                  <span className="text-4xl font-extrabold text-white tracking-tight">
                    {profile.primaryMetric.value}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">
                    {profile.primaryMetric.label}
                  </span>
                </div>

                <p className="text-sm text-slate-400 dark:text-slate-300 mb-6 leading-relaxed">
                  {profile.description}
                </p>
              </div>

              <div>
                {/* Secondary Metrics */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  {profile.secondaryMetrics.map((met: any, idx: number) => (
                    <div key={idx} className="p-2 rounded-lg bg-white/5 border border-white/5 flex flex-col items-center">
                      <span className="text-xs font-semibold text-slate-400 truncate w-full">{met.label}</span>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className={`w-1.5 h-1.5 rounded-full ${met.color}`} />
                        <span className="text-sm font-bold text-white">{met.value}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Extra Stats */}
                {profile.extra}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
