"use client";

import { useState } from "react";
import { PROFILE } from "@/data/profile";
import { LinkedinIcon, GithubIcon } from "@/components/ui/SocialIcons";
import { Mail, Send, CheckCircle2, Copy, Sparkles, MapPin, PhoneCall, ArrowRight } from "lucide-react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const errs: typeof errors = {};
    if (!formData.name.trim()) errs.name = "Name is required.";
    if (!formData.email.trim()) {
      errs.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) {
      errs.message = "Message cannot be empty.";
    } else if (formData.message.trim().length < 10) {
      errs.message = "Message must be at least 10 characters long.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setSubmitted(true);
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.7 }
        });
        setFormData({ name: "", email: "", message: "" });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(PROFILE.socials.rawEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-600 dark:text-purple-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>07. GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
            Let&apos;s Build Something Meaningful Together
          </h2>
          <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-2xl mx-auto">
            &quot;Have a project idea or want to collaborate? Let&apos;s build something meaningful together.&quot;
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Contact Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="glass-card p-8 space-y-6">
              <h3 className="text-xl font-bold text-[var(--text-primary)]">
                Contact Information
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Whether you have a question about full-stack web applications, machine learning recommendation algorithms, startup collaborations, or full-time opportunities — my inbox is always open.
              </p>

              {/* Contact Details List */}
              <div className="space-y-4 pt-2">
                {/* Email Item */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)]">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-500">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono text-[var(--text-muted)]">Direct Email</p>
                      <p className="text-xs font-semibold text-[var(--text-primary)]">{PROFILE.socials.rawEmail}</p>
                    </div>
                  </div>
                  <button
                    onClick={copyEmailToClipboard}
                    className="p-2 rounded-lg bg-[var(--badge-bg)] text-[var(--text-secondary)] hover:text-purple-500 transition-colors"
                    title="Copy Email"
                  >
                    {copiedEmail ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Location Item */}
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)]">
                  <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-500">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono text-[var(--text-muted)]">Location</p>
                    <p className="text-xs font-semibold text-[var(--text-primary)]">{PROFILE.socials.location}</p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-[var(--badge-border)]">
                <p className="text-xs font-mono text-[var(--text-muted)] mb-3">Social Channels & Profiles:</p>
                <div className="flex gap-3">
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-xs font-medium text-[var(--text-secondary)] hover:text-purple-500 hover:border-purple-500/40 transition-all"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-xs font-medium text-[var(--text-secondary)] hover:text-purple-500 hover:border-purple-500/40 transition-all"
                  >
                    <LinkedinIcon className="w-4 h-4 text-blue-500" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-8 space-y-6 relative overflow-hidden">
              
              {submitted ? (
                <div className="p-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border-2 border-emerald-500/50 text-emerald-500 flex items-center justify-center mx-auto shadow-xl">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                    Message Received!
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                    Thank you for reaching out, <strong className="text-[var(--text-primary)]">{formData.name}</strong>. I will review your message and reply promptly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-xs font-mono text-[var(--text-primary)] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name Field */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-[var(--text-secondary)]">Your Name <span className="text-rose-500">*</span></label>
                      <input
                        type="text"
                        suppressHydrationWarning
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. John Doe"
                        className={`w-full px-4 py-3 rounded-xl bg-[var(--nav-pill-bg)] border text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none transition-colors ${
                          errors.name ? "border-rose-500" : "border-[var(--badge-border)] focus:border-purple-500"
                        }`}
                      />
                      {errors.name && <p className="text-[11px] text-rose-500 font-mono">{errors.name}</p>}
                    </div>

                    {/* Email Field */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-[var(--text-secondary)]">Your Email <span className="text-rose-500">*</span></label>
                      <input
                        type="email"
                        suppressHydrationWarning
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. john@example.com"
                        className={`w-full px-4 py-3 rounded-xl bg-[var(--nav-pill-bg)] border text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none transition-colors ${
                          errors.email ? "border-rose-500" : "border-[var(--badge-border)] focus:border-purple-500"
                        }`}
                      />
                      {errors.email && <p className="text-[11px] text-rose-500 font-mono">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-[var(--text-secondary)]">Project Detail / Message <span className="text-rose-500">*</span></label>
                    <textarea
                      rows={5}
                      suppressHydrationWarning
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project, idea, or collaboration..."
                      className={`w-full p-4 rounded-xl bg-[var(--nav-pill-bg)] border text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none transition-colors ${
                        errors.message ? "border-rose-500" : "border-[var(--badge-border)] focus:border-purple-500"
                      }`}
                    />
                    {errors.message && <p className="text-[11px] text-rose-500 font-mono">{errors.message}</p>}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium text-sm transition-all duration-300 shadow-xl shadow-purple-600/30 flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-95 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Sending Message...</span>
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
          </motion.div>

        </div>

      </div>
    </section>
  );
}
