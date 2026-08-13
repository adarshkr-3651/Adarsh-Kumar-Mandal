"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { PROFILE } from "@/data/profile";
import { Search, FileText, Menu, X, Sparkles, Code2 } from "lucide-react";

interface NavbarProps {
  onOpenCommandMenu: () => void;
  onOpenResume: () => void;
}

export function Navbar({ onOpenCommandMenu, onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "AI & Research", href: "#ai-research" },
    { label: "Journey", href: "#journey" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? "glass-nav py-3 shadow-xl" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          className="flex items-center gap-3 group"
        >
          <div className="relative w-9 h-9 rounded-full bg-gradient-to-tr from-purple-600 via-blue-600 to-cyan-400 p-[2px] shadow-lg shadow-purple-600/30 group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full relative overflow-hidden rounded-full">
              <Image src="/profile circle.jpg" alt="AM" fill className="object-cover" />
            </div>
          </div>
          <div>
            <span className="font-bold text-sm sm:text-base text-[var(--text-primary)] tracking-tight group-hover:text-purple-500 transition-colors">
              Adarsh Mandal
            </span>
            <div className="flex items-center gap-1.5 text-[10px] text-emerald-500 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Full Stack & AI</span>
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 px-4 py-1.5 rounded-full bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] backdrop-blur-md shadow-sm">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-full text-xs font-medium text-[var(--text-secondary)] hover:text-purple-500 transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          {/* Cmd+K Search trigger */}
          <button
            onClick={onOpenCommandMenu}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-[var(--text-secondary)] hover:border-purple-500/40 text-xs font-mono transition-all shadow-sm cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-purple-500" />
            <span>Search</span>
            <span className="px-1.5 py-0.5 rounded bg-[var(--badge-bg)] text-[10px] text-[var(--text-muted)] border border-[var(--badge-border)]">
              ⌘K
            </span>
          </button>

          {/* Download / View Resume */}
          <button
            onClick={onOpenResume}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium text-xs transition-all shadow-md shadow-purple-600/30 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV</span>
          </button>

          {/* Single Universal Theme Mode Toggle */}
          <ThemeToggle />

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sm:hidden p-2 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-[var(--text-primary)] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden mt-3 px-4 pb-6 pt-2 bg-[var(--nav-bg)] border-b border-[var(--nav-border)] backdrop-blur-xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:text-purple-500 transition-colors"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-3 border-t border-[var(--nav-border)] flex gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCommandMenu();
                }}
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-xs font-mono text-[var(--text-secondary)]"
              >
                <Search className="w-3.5 h-3.5 text-purple-500" />
                <span>Cmd+K</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-purple-600 text-xs font-medium text-white"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume CV</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
