"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Download, Terminal, Code, Cpu } from "lucide-react";

export default function Hero() {
  const roles = ["Java Developer", "Problem Solver", "IT Student"];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const activeRole = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 30 : 80;

    if (!isDeleting && currentText === activeRole) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText((prev) =>
          isDeleting
            ? prev.substring(0, prev.length - 1)
            : activeRole.substring(0, prev.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-grid-pattern"
    >
      {/* Glow Backdrops */}
      <div className="glow-primary top-1/4 left-1/4 animate-pulse-slow" />
      <div className="glow-secondary bottom-1/4 right-1/4 animate-pulse-slow" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text Content */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-white/5 text-xs font-semibold text-brand-secondary mb-6 animate-pulse-slow">
            <Terminal className="w-3.5 h-3.5" />
            <span>Open to Placements & Internships</span>
          </div>

          <h2 className="text-sm uppercase tracking-widest text-slate-400 font-semibold mb-2">
            Hello, World! I am
          </h2>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 text-white">
            <span className="text-gradient">Abinaya M</span>
          </h1>

          <div className="h-10 sm:h-12 flex items-center mb-6 text-xl sm:text-2xl font-mono text-slate-300">
            <span>I&apos;m a&nbsp;</span>
            <span className="text-brand-secondary font-bold relative">
              {currentText}
              <span className="w-1.5 h-5 ml-1 bg-brand-secondary inline-block animate-pulse"></span>
            </span>
          </div>

          <p className="max-w-xl text-slate-400 dark:text-slate-300 text-base sm:text-lg mb-8 leading-relaxed">
            A passionate Information Technology student specializing in Java development, 
            Data Structures & Algorithms, and modern software engineering. Active developer and 
            placement-ready coder.
          </p>

          {/* Action CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start w-full sm:w-auto">
            <button
              onClick={() => handleScrollTo("about")}
              className="group flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-primary text-white font-semibold transition-all hover:bg-brand-primary/90 hover:scale-[1.02] shadow-lg shadow-brand-primary/25 cursor-pointer w-full sm:w-auto justify-center"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => handleScrollTo("contact")}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl glass-card text-slate-300 font-semibold hover:bg-white/5 hover:scale-[1.02] cursor-pointer w-full sm:w-auto justify-center border border-white/10"
            >
              <span>Contact Me</span>
            </button>
          </div>
        </div>

        {/* Visual Graphic Representation */}
        <div className="lg:col-span-5 flex justify-center items-center w-full">
          <div className="relative w-full max-w-md aspect-square flex justify-center items-center">
            {/* Ambient Background Circles */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/10 to-brand-secondary/10 rounded-full blur-3xl animate-pulse-slow" />

            {/* Glowing Tech Illustration */}
            <svg
              viewBox="0 0 500 500"
              className="w-full h-full max-w-[380px] drop-shadow-[0_20px_50px_rgba(99,102,241,0.25)] animate-float-medium"
            >
              {/* Outer Glow Grid */}
              <circle cx="250" cy="250" r="180" fill="none" stroke="url(#gridGrad)" strokeWidth="1" strokeDasharray="5, 5" />
              <circle cx="250" cy="250" r="130" fill="none" stroke="url(#gridGrad2)" strokeWidth="1" />

              {/* Central Premium Glassmorphic Diamond */}
              <defs>
                <linearGradient id="gridGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id="gridGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e1b4b" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95" />
                </linearGradient>
                <linearGradient id="javaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
              </defs>

              {/* Floating Hexagons or Blocks */}
              <g transform="translate(130, 110)" className="animate-bounce" style={{ animationDuration: "5s" }}>
                <polygon points="40,5 75,25 75,65 40,85 5,65 5,25" fill="rgba(99, 102, 241, 0.2)" stroke="#6366f1" strokeWidth="1.5" />
                <text x="40" y="50" fill="#a5b4fc" fontSize="16" fontFamily="monospace" textAnchor="middle" fontWeight="bold">{"{ }"}</text>
              </g>

              <g transform="translate(290, 310)" className="animate-bounce" style={{ animationDuration: "6s" }}>
                <polygon points="40,5 75,25 75,65 40,85 5,65 5,25" fill="rgba(6, 182, 212, 0.2)" stroke="#06b6d4" strokeWidth="1.5" />
                <text x="40" y="50" fill="#a5f3fc" fontSize="20" fontFamily="monospace" textAnchor="middle" fontWeight="bold">&lt;/&gt;</text>
              </g>

              {/* Central Code Card */}
              <rect x="110" y="160" width="280" height="180" rx="20" fill="url(#cardGrad)" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
              
              {/* Header Bar on Card */}
              <circle cx="140" cy="185" r="5" fill="#ef4444" />
              <circle cx="155" cy="185" r="5" fill="#eab308" />
              <circle cx="170" cy="185" r="5" fill="#22c55e" />
              <text x="360" y="190" fill="rgba(255,255,255,0.3)" fontSize="10" fontFamily="monospace" textAnchor="end">JavaCompiled.java</text>

              {/* Coding Lines */}
              <text x="140" y="225" fill="#8b5cf6" fontSize="12" fontFamily="monospace" fontWeight="bold">public class Portfolio &#123;</text>
              <text x="160" y="250" fill="#6366f1" fontSize="12" fontFamily="monospace">&nbsp;&nbsp;String name = <tspan fill="#06b6d4">&quot;Abinaya M&quot;</tspan>;</text>
              <text x="160" y="275" fill="#6366f1" fontSize="12" fontFamily="monospace">&nbsp;&nbsp;String role = <tspan fill="#06b6d4">&quot;IT Student&quot;</tspan>;</text>
              <text x="160" y="300" fill="#eab308" fontSize="12" fontFamily="monospace">&nbsp;&nbsp;void solveDSA() &#123; ... &#125;</text>
              <text x="140" y="325" fill="#8b5cf6" fontSize="12" fontFamily="monospace" fontWeight="bold">&#125;</text>

              {/* Floating Glowing Sphere */}
              <circle cx="370" cy="140" r="15" fill="url(#javaGrad)" className="animate-pulse" />
              <circle cx="370" cy="140" r="25" fill="none" stroke="#ef4444" strokeWidth="1" strokeOpacity="0.5" className="animate-ping" style={{ animationDuration: "3s" }} />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
