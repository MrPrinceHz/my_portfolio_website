"use client";

import React, { useState } from "react";
import { featuredProjects } from "@/data/portfolioData";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { HighlightsSection } from "@/components/HighlightsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { CaseStudyModal } from "@/components/CaseStudyModal";

export function PortfolioApp() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const activeProject =
    featuredProjects.find((p) => p.id === activeProjectId) ?? null;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection onSelectProject={setActiveProjectId} />
        <AboutSection />
        <ExpertiseSection />
        <ProjectsSection onSelectProject={setActiveProjectId} />
        <HighlightsSection onSelectProject={setActiveProjectId} />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProjectId(null)}
        onSelectProject={setActiveProjectId}
      />
    </div>
  );
}
