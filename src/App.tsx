/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { ResumeModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { ProjectCaseStudyPage } from './components/ProjectCaseStudyPage';
import { ProjectsSection } from './components/ProjectsSection';
import {
  CredentialsAndAchievementsSection,
  ResearchSection,
} from './components/ResearchCredentialsSection';
import { SkillsSection } from './components/SkillsSection';
import { PROJECTS, ProjectItem } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('about');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sync URL hash for dedicated project case study views (#project/<id>)
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#project/')) {
        const id = hash.replace('#project/', '');
        const match = PROJECTS.find((p) => p.id === id) || null;
        setSelectedProject(match);
      } else {
        setSelectedProject(null);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    if (selectedProject) return;
    const sectionIds = [
      'top',
      'about',
      'experience',
      'expertise',
      'skills',
      'github',
      'projects',
      'research',
      'certifications',
      'achievements',
      'contact',
    ];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [selectedProject]);

  const handleOpenProject = (project: ProjectItem) => {
    setSelectedProject(project);
    window.history.pushState(null, '', `#project/${project.id}`);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
    window.history.pushState(null, '', '#projects');
    window.setTimeout(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  const handleCopyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setToastMessage(`${label} copied to clipboard`);
    } catch {
      setToastMessage(`${label}: ${value}`);
    }
    window.setTimeout(() => {
      setToastMessage((prev) => (prev?.includes(label) ? null : prev));
    }, 2400);
  };

  return (
    <div className="min-h-screen bg-[#C8ADF0] text-[#17161E]">
      <Navbar
        activeSection={selectedProject ? 'projects' : activeSection}
        onOpenResume={() => setResumeOpen(true)}
        onNavigateSection={() => setSelectedProject(null)}
      />

      {selectedProject ? (
        <main>
          <ProjectCaseStudyPage
            project={selectedProject}
            onBack={handleCloseProject}
            onSwitchProject={handleOpenProject}
          />
        </main>
      ) : (
        <main>
          <HeroSection onCopyText={handleCopyText} />
          <MarqueeRibbon />
          <AboutSection onOpenResume={() => setResumeOpen(true)} />
          <SkillsSection />
          <ProjectsSection onSelectProject={handleOpenProject} />
          <ResearchSection />
          <CredentialsAndAchievementsSection />
          <ContactSection onCopyText={handleCopyText} />
        </main>
      )}

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {showBackToTop && !selectedProject && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="animate-card-pop cute-lift fixed bottom-5 left-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#17161E] text-[#FFF9FE] shadow-[0_10px_24px_rgba(23,22,30,0.22)] ring-2 ring-[#FFF9FE]/80 hover:bg-[#2A2838] cursor-pointer"
        >
          <ArrowUp className="h-4 w-4 animate-cue-bounce" aria-hidden="true" />
        </button>
      )}

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-xl bg-[#17161E] px-4 py-2.5 text-xs font-semibold text-[#FFF9FE] shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
