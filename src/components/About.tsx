"use client";

import { Code2, BookOpen, Trophy, GraduationCap } from "lucide-react";

export default function About() {
  const stats = [
    {
      id: "projects",
      icon: <Code2 className="w-6 h-6 text-brand-secondary" />,
      value: "2",
      label: "Projects Built",
      description: "CampusConnect and Blockchain-based Banking System.",
    },
    {
      id: "skills",
      icon: <BookOpen className="w-6 h-6 text-brand-primary" />,
      value: "10+",
      label: "Skills Learned",
      description: "Java, DSA, Object-Oriented Programming, and developer tools.",
    },
    {
      id: "journey",
      icon: <Trophy className="w-6 h-6 text-brand-accent" />,
      value: "100+",
      label: "DSA Problems",
      description: "Consistent problem solver on platforms like LeetCode and GitHub.",
    },
  ];

  return (
    <section id="about" className="py-20 relative bg-brand-dark/50">
      <div className="glow-secondary top-1/3 right-10 animate-pulse-slow" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm uppercase tracking-widest text-brand-secondary font-bold mb-2">
            Get To Know Me
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
            About My <span className="text-gradient">Professional Journey</span>
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Bio */}
          <div className="lg:col-span-6 space-y-6">
            <h4 className="text-xl sm:text-2xl text-white flex items-center gap-2">
              <GraduationCap className="text-brand-primary" />
              Information Technology Student
            </h4>
            <p className="text-slate-400 dark:text-slate-300 leading-relaxed">
              I am a passionate Information Technology student in my 4th year of undergraduate studies,
              focusing on Java development, Data Structures and Algorithms (DSA), and problem-solving. 
              I enjoy translating logical concepts into high-performance software and clean, readable code.
            </p>
            <p className="text-slate-400 dark:text-slate-300 leading-relaxed">
              Currently, my primary focus is strengthening my engineering fundamentals and building practical applications
              like blockchain-based banking systems or campus connectivity platforms. I am actively preparing for software engineering
              placements at product-based companies and looking forward to solving real-world challenges at scale.
            </p>
            <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
              <div>
                <span className="block text-slate-500 text-xs font-semibold uppercase">Current Status</span>
                <span className="text-white text-sm">4th Year B.Tech IT Student</span>
              </div>
              <div>
                <span className="block text-slate-500 text-xs font-semibold uppercase">Core Focus</span>
                <span className="text-white text-sm">Java & DSA Problem Solving</span>
              </div>
            </div>
          </div>

          {/* Right Statistics Cards Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="glass-card rounded-2xl p-6 flex items-start gap-4 hover:-translate-y-1 transition-all"
              >
                <div className="p-3 rounded-xl glass border border-white/10 shrink-0">
                  {stat.icon}
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-white">{stat.value}</span>
                    <span className="text-sm font-semibold text-gradient">{stat.label}</span>
                  </div>
                  <p className="text-xs text-slate-400 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
