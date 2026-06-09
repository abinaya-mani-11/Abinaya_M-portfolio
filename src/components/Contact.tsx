"use client";

import { useState } from "react";
import { Mail, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Github, Linkedin } from "@/components/SocialIcons";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid.";
    }

    if (!formData.subject.trim()) newErrors.subject = "Subject is required.";
    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
    } else if (formData.message.length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");

    // Simulate sending form content to API
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  const contactDetails = [
    {
      id: "email",
      icon: <Mail className="w-5 h-5 text-brand-secondary" />,
      label: "Email",
      value: "abinayaa.dev@gmail.com", // Mock contact
      href: "mailto:abinayaa.dev@gmail.com",
    },
    {
      id: "linkedin",
      icon: <Linkedin className="w-5 h-5 text-sky-500" />,
      label: "LinkedIn",
      value: "linkedin.com/in/abinaya-m",
      href: "https://linkedin.com/in/abinaya-m",
    },
    {
      id: "github",
      icon: <Github className="w-5 h-5 text-white" />,
      label: "GitHub",
      value: "github.com/abinaya-mani-11",
      href: "https://github.com/abinaya-mani-11",
    },
  ];

  return (
    <section id="contact" className="py-20 relative bg-brand-dark/30">
      <div className="glow-primary bottom-10 left-10 animate-pulse-slow" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm uppercase tracking-widest text-brand-secondary font-bold mb-2">
            Get In Touch
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
            Contact <span className="text-gradient">Information</span>
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          {/* Left direct contact details */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-center">
            <h4 className="text-2xl font-bold text-white mb-4">Let&apos;s build something great!</h4>
            <p className="text-slate-400 dark:text-slate-300 text-sm leading-relaxed mb-6">
              I am actively preparing for placements and internships. If you are a recruiter, or if you have a software project you&apos;d like to collaborate on, feel free to reach out. I will respond as soon as possible.
            </p>

            <div className="space-y-4">
              {contactDetails.map((detail) => (
                <a
                  key={detail.id}
                  href={detail.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card p-4 rounded-xl flex items-center gap-4 hover:border-brand-primary/30 transition-all border border-white/5"
                >
                  <div className="p-3 rounded-lg glass border border-white/10 shrink-0">
                    {detail.icon}
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-widest text-slate-500">
                      {detail.label}
                    </span>
                    <span className="text-sm font-semibold text-white truncate max-w-[200px] sm:max-w-xs block">
                      {detail.value}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 relative">
              {status === "success" ? (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <CheckCircle className="w-16 h-16 text-emerald-400 mb-4 animate-bounce" />
                  <h5 className="text-xl font-bold text-white mb-2">Message Sent Successfully!</h5>
                  <p className="text-xs text-slate-400 max-w-sm mb-6">
                    Thank you for reaching out, Abinaya M will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-white transition-all cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full p-3 text-sm rounded-xl glass-input border ${
                          errors.name ? "border-rose-500/50" : ""
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && (
                        <span className="text-[10px] text-rose-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.name}
                        </span>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Your Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full p-3 text-sm rounded-xl glass-input border ${
                          errors.email ? "border-rose-500/50" : ""
                        }`}
                        placeholder="john@example.com"
                      />
                      {errors.email && (
                        <span className="text-[10px] text-rose-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full p-3 text-sm rounded-xl glass-input border ${
                        errors.subject ? "border-rose-500/50" : ""
                      }`}
                      placeholder="Collaboration Opportunity"
                    />
                    {errors.subject && (
                      <span className="text-[10px] text-rose-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.subject}
                      </span>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full p-3 text-sm rounded-xl glass-input border resize-none ${
                        errors.message ? "border-rose-500/50" : ""
                      }`}
                      placeholder="Hi Abinaya, I would love to interview you for a developer role..."
                    />
                    {errors.message && (
                      <span className="text-[10px] text-rose-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.message}
                      </span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-brand-primary text-white font-bold text-sm tracking-wider uppercase transition-all hover:bg-brand-primary/90 hover:scale-[1.01] shadow-lg shadow-brand-primary/20 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
