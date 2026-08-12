"use client";

import { useState, useEffect } from "react";
import { ParticleBackground } from "@/components/ui/ParticleBackground";
import { CommandMenu } from "@/components/ui/CommandMenu";
import { ResumeModal } from "@/components/ui/ResumeModal";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AIResearchSection } from "@/components/sections/AIResearchSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { BlogSection } from "@/components/sections/BlogSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  const [commandMenuOpen, setCommandMenuOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    const handleOpenCommand = () => setCommandMenuOpen(true);
    window.addEventListener("open-command-menu", handleOpenCommand);
    return () => window.removeEventListener("open-command-menu", handleOpenCommand);
  }, []);

  return (
    <div className="relative min-h-screen theme-container overflow-x-hidden transition-colors duration-300 selection:bg-purple-500/30 selection:text-purple-200">
      {/* Background Animated Particle Canvas & Light Gradients */}
      <ParticleBackground />

      {/* Glass Header Navigation */}
      <Navbar
        onOpenCommandMenu={() => setCommandMenuOpen(true)}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      {/* Main Single Page Sections */}
      <main className="relative z-10">
        <HeroSection onOpenResume={() => setResumeModalOpen(true)} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <AIResearchSection />
        <JourneySection />
        <BlogSection />
        <ContactSection />
      </main>

      {/* Developer Footer */}
      <Footer />

      {/* Command Menu (Cmd+K Palette Modal) */}
      <CommandMenu
        isOpen={commandMenuOpen}
        onClose={() => setCommandMenuOpen(false)}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      {/* Printable Resume Viewer Modal */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}
