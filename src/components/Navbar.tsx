"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");

  // Handle Scroll Progress & Active Section Tracking
  useEffect(() => {
    const handleScroll = () => {
      // 1. Scroll Progress
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      // 2. Active Section Observer
      const sections = ["home", "about", "skills", "projects", "coding-profiles", "education", "contact"];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Active if top is within upper third of the screen
          return rect.top <= 160 && rect.bottom >= 160;
        }
        return false;
      });
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Theme is fixed to dark by design — no toggle available.

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "coding-profiles", label: "Coding" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];

  const handleNavClick = (id: string) => {
    setIsOpen(false);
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
    <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      {/* Scroll Progress Bar */}
      <div 
        className="h-[3px] bg-gradient-to-r from-brand-primary via-brand-accent to-brand-secondary transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-4">
        <div className="glass rounded-2xl px-6 py-3 flex items-center justify-between border border-white/10 shadow-lg">
          {/* Logo / Brand Name */}
          <div className="flex items-center">
            <button 
              onClick={() => handleNavClick("home")}
              className="text-xl font-bold tracking-wider cursor-pointer flex items-center gap-1.5 focus:outline-none"
            >
              <span className="text-brand-primary">&lt;</span>
              <span className="font-semibold text-gradient">Abinaya.M</span>
              <span className="text-brand-secondary">/&gt;</span>
            </button>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm font-medium transition-all duration-300 hover:text-brand-primary focus:outline-none cursor-pointer ${
                  activeSection === item.id 
                    ? "text-brand-primary border-b-2 border-brand-primary pb-0.5" 
                    : "text-slate-400 dark:text-slate-300"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Theme Switcher and Resume / Contact Callouts */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => handleNavClick("contact")}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-xl bg-gradient-to-r from-brand-primary to-brand-accent text-white hover:opacity-95 transition-all duration-300 cursor-pointer shadow-md shadow-brand-primary/20"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl glass text-slate-300 hover:text-brand-primary focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden fixed top-[76px] left-4 right-4 z-40 transition-all duration-300 ${
          isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="glass rounded-2xl p-6 border border-white/10 shadow-2xl flex flex-col gap-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-left text-base font-semibold py-2 px-3 rounded-xl transition-colors cursor-pointer ${
                activeSection === item.id
                  ? "bg-brand-primary/10 text-brand-primary"
                  : "text-slate-300 hover:bg-white/5"
              }`}
            >
              {item.label}
            </button>
          ))}
          <hr className="border-white/10 my-1" />
          <button
            onClick={() => handleNavClick("contact")}
            className="w-full py-3 text-center text-sm font-semibold uppercase tracking-widest rounded-xl bg-gradient-to-r from-brand-primary to-brand-accent text-white cursor-pointer"
          >
            Hire Me
          </button>
        </div>
      </div>
    </nav>
  );
}
