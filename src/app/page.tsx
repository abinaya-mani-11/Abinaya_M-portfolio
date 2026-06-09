"use client";

import { useState, useEffect } from "react";
import Loader from "@/components/Loader";
import ParticleBackground from "@/components/ParticleBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import CodingProfiles from "@/components/CodingProfiles";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  // Reveal Animations on Scroll using Intersection Observer
  useEffect(() => {
    if (loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-8");
          }
        });
      },
      { threshold: 0.1 }
    );

    const animatedElements = document.querySelectorAll(".reveal-on-scroll");
    animatedElements.forEach((el) => observer.observe(el));

    return () => {
      animatedElements.forEach((el) => observer.unobserve(el));
    };
  }, [loading]);

  if (loading) {
    return <Loader onComplete={() => setLoading(false)} />;
  }

  return (
    <>
      {/* Background Interactive Particles */}
      <ParticleBackground />

      {/* Navigation Bar */}
      <Navbar />

      {/* Portfolio Sections Flow */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Hero Section */}
        <div className="reveal-on-scroll transition-all duration-1000 ease-out opacity-0 translate-y-8">
          <Hero />
        </div>

        {/* About Section */}
        <div className="reveal-on-scroll transition-all duration-1000 ease-out opacity-0 translate-y-8">
          <About />
        </div>

        {/* Skills Section */}
        <div className="reveal-on-scroll transition-all duration-1000 ease-out opacity-0 translate-y-8">
          <Skills />
        </div>

        {/* Projects Section */}
        <div className="reveal-on-scroll transition-all duration-1000 ease-out opacity-0 translate-y-8">
          <Projects />
        </div>

        {/* Coding Profiles Section */}
        <div className="reveal-on-scroll transition-all duration-1000 ease-out opacity-0 translate-y-8">
          <CodingProfiles />
        </div>

        {/* Education Timeline */}
        <div className="reveal-on-scroll transition-all duration-1000 ease-out opacity-0 translate-y-8">
          <Education />
        </div>

        {/* Contact Form */}
        <div className="reveal-on-scroll transition-all duration-1000 ease-out opacity-0 translate-y-8">
          <Contact />
        </div>

      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
