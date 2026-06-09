"use client";

import { Mail, ArrowUp } from "lucide-react";
import { Github, Linkedin } from "@/components/SocialIcons";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-darker border-t border-white/5 py-12 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Brand/Logo details */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <div className="text-lg font-bold tracking-wider flex items-center gap-1">
            <span className="text-brand-primary">&lt;</span>
            <span className="font-semibold text-gradient">Abinaya M</span>
            <span className="text-brand-secondary">/&gt;</span>
          </div>
          <span className="text-xs text-slate-500">Information Technology Student | Java Developer</span>
        </div>

        {/* Copy text */}
        <p className="text-xs text-slate-500 text-center md:text-left order-3 md:order-2">
          &copy; {currentYear} Abinaya M. All rights reserved. Designed for modern recruiting.
        </p>

        {/* Social Link List & Back-to-Top Button */}
        <div className="flex items-center gap-4 order-2 md:order-3">
          <a
            href="https://github.com/abinaya-mani-11"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-brand-primary text-slate-400 hover:text-white transition-colors"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/abinaya-m"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-brand-secondary text-slate-400 hover:text-sky-500 transition-colors"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:abinayaa.dev@gmail.com"
            className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-brand-accent text-slate-400 hover:text-rose-400 transition-colors"
            aria-label="Email Address"
          >
            <Mail className="w-4 h-4" />
          </a>

          <div className="w-[1px] h-6 bg-white/10 mx-1" />

          {/* Floating back to top trigger */}
          <button
            onClick={handleScrollToTop}
            className="p-2 rounded-lg bg-brand-primary/10 hover:bg-brand-primary border border-brand-primary/20 text-brand-primary hover:text-white transition-all cursor-pointer"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
