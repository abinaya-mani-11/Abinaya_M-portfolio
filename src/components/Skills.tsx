"use client";

import { useState } from "react";
import { Code2, Globe, Cpu, Wrench, Terminal, ShieldAlert } from "lucide-react";

export default function Skills() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const skillCategories = [
    {
      id: "programming",
      title: "Programming Languages",
      icon: <Code2 className="w-5 h-5 text-brand-primary" />,
      skills: [
        { name: "Java", description: "Core syntax, Collection Framework, Multi-threading" },
        { name: "C", description: "Procedural programming, pointers, memory management" },
        { name: "C++", description: "OOP, STL, templates, performance-oriented code" },
      ],
    },
    {
      id: "web",
      title: "Web Technologies",
      icon: <Globe className="w-5 h-5 text-brand-secondary" />,
        skills: [
        { name: "HTML", description: "Semantic markup, SEO optimization, accessibility" },
        { name: "CSS", description: "Responsive layouts, Flexbox/Grid, animations" },
        { name: "JavaScript", description: "DOM manipulation, ES6+, asynchronous programming" },
      ],
    },
    {
      id: "core",
      title: "Core CS",
      icon: <Cpu className="w-5 h-5 text-brand-accent" />,
      skills: [
        { name: "Data Structures & Algorithms", description: "Arrays, Lists, Trees, Graphs, Sorting, Searching" },
        { name: "Object-Oriented Programming", description: "Inheritance, Polymorphism, Abstraction, Encapsulation" },
        { name: "Problem Solving", description: "Analytical logic, complexity optimization" },
      ],
    },
    {
      id: "tools",
      title: "Tools & Ecosystem",
      icon: <Wrench className="w-5 h-5 text-emerald-400" />,
      skills: [
        { name: "Git", description: "Version control, branching, merging" },
        { name: "GitHub", description: "Collaboration, pull requests, project hosting" },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 relative bg-brand-dark/30">
      <div className="glow-primary bottom-10 left-10 animate-pulse-slow" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm uppercase tracking-widest text-brand-primary font-bold mb-2">
            My Capabilities
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
            Technical <span className="text-gradient">Skill Set</span>
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.id}
              className={`glass-card rounded-2xl p-8 transition-all duration-300 relative overflow-hidden ${
                hoveredCategory === category.id
                  ? "border-brand-primary/30 shadow-lg shadow-brand-primary/10"
                  : ""
              }`}
              onMouseEnter={() => setHoveredCategory(category.id)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl glass border border-white/10">
                  {category.icon}
                </div>
                <h4 className="text-lg font-bold text-white tracking-wide">
                  {category.title}
                </h4>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-colors group cursor-default"
                  >
                    <div className="flex justify-between items-center">
                      <span className={`${skill.name.includes('Data Structures') ? 'text-sm text-slate-200' : 'font-semibold text-sm text-slate-200'} group-hover:text-brand-secondary transition-colors`}>
                        {skill.name}
                      </span>
                      <Terminal className="w-3.5 h-3.5 text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-xs text-slate-400 dark:text-slate-300 mt-1">
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Card Corner Ambient Highlight */}
              <div
                className={`absolute -top-12 -right-12 w-24 h-24 rounded-full filter blur-2xl transition-opacity duration-300 ${
                  hoveredCategory === category.id ? "opacity-40" : "opacity-10"
                }`}
                style={{
                  background: `radial-gradient(circle, #6366f1 0%, transparent 70%)`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
