import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  ImageIcon,
  Pause,
  Play,
} from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { BotanicalLineFlourish, CuteHeartAccent, FourPointStar } from './SparkleMotifs';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

type ProjectFilter = 'All' | 'AI & Multimodal' | 'RAG & Full-Stack' | 'Systems & Security';

const ProjectThumbnail: React.FC<{ project: ProjectItem; compact?: boolean }> = ({
  project,
  compact = false,
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [project.screenshotUrl]);

  const hasScreenshot = Boolean(project.screenshotUrl) && !failed;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[#D7C6F3] bg-[#EFE8FA]/70 ${
        compact ? 'aspect-[4/3]' : 'aspect-video'
      }`}
    >
      {hasScreenshot ? (
        <img
          src={project.screenshotUrl}
          alt={`${project.shortTitle} interface screenshot`}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-[#2D2B3D]">
          <ImageIcon className="h-6 w-6 mb-1.5 opacity-75 cute-icon-wiggle" aria-hidden="true" />
          <p className="text-xs font-semibold text-[#17161E]">
            Screenshot / Demo Slot
          </p>
          {!compact && (
            <p className="mt-1 text-[11px] text-[#3B384A]">
              Embed screenshot or demo media for {project.shortTitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const { ref, isVisible } = useReveal();
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const wheelCooldownRef = useRef<number>(0);

  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    setActiveIndex(0);
  }, [filter]);

  // 5-second auto-advancing slideshow (pauses on mouse hover)
  useEffect(() => {
    if (!autoPlay || isHovered || filteredProjects.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideDir('next');
      setActiveIndex((prev) => (prev + 1) % filteredProjects.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [autoPlay, isHovered, filteredProjects.length]);

  const count = filteredProjects.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;

  const handleNext = () => {
    if (count <= 1) return;
    setSlideDir('next');
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const handlePrev = () => {
    if (count <= 1) return;
    setSlideDir('prev');
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  // Allow horizontal trackpad/shift-wheel scrolling across the 3-column stage
  const handleHorizontalWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (count <= 1) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0;
    if (Math.abs(delta) < 18) return;
    const now = Date.now();
    if (now - wheelCooldownRef.current < 450) return;
    wheelCooldownRef.current = now;
    if (delta > 0) handleNext();
    else handlePrev();
  };

  const focalProject = filteredProjects[safeIndex];
  const column2Project = count > 1 ? filteredProjects[(safeIndex + 1) % count] : null;
  const column3Project = count > 2 ? filteredProjects[(safeIndex + 2) % count] : null;

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#EFE8FA] py-16 sm:py-20 lg:py-24 border-t border-[#17161E]/8"
    >
      {/* Cute Twinkling Star, Heart & Botanical Accents */}
      <FourPointStar size={28} twinkle className="absolute left-8 top-12 hidden sm:block" color="#C8ADF0" />
      <FourPointStar size={22} className="absolute right-12 top-20 hidden sm:block" color="#C8ADF0" delay="1s" />
      <CuteHeartAccent size={18} color="#D7C6F3" className="absolute right-16 bottom-12 hidden md:block" delay="0.6s" />
      <BotanicalLineFlourish
        className="absolute left-1/2 -translate-x-1/2 top-16 w-40 h-40 opacity-35 hidden lg:block"
        color="rgba(200, 173, 240, 0.85)"
      />

      <div
        ref={ref}
        className={`relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#3B384A] mb-2">
            05. Featured Projects
          </p>
          <h2
            className="font-display font-extrabold tracking-tight text-[#17161E] text-balance"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            Engineering Projects &amp; Builds
          </h2>
          <p className="mt-3 text-base text-[#23212E] leading-relaxed">
            Auto-scrolling 5-second showcase with layered preview columns—hover any card to enlarge
            and inspect GitHub links, tech stacks, and project details.
          </p>

          {/* Interactive Filter Controls */}
          <div
            className="mt-6 inline-flex flex-wrap items-center justify-center gap-1 rounded-xl bg-[#C8ADF0]/35 p-1"
            role="group"
            aria-label="Filter projects by domain"
          >
            {(
              ['All', 'AI & Multimodal', 'RAG & Full-Stack', 'Systems & Security'] as ProjectFilter[]
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === cat
                    ? 'bg-[#17161E] text-[#FFF9FE] shadow-xs scale-[1.02]'
                    : 'text-[#17161E] hover:bg-[#FFF9FE]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop (lg+): Reference 1 Layered 3-Column Scroll Showcase (5s auto-advance, enlarge on hover) */}
        {focalProject && (
          <div
            className="mt-10 sm:mt-12"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onWheel={handleHorizontalWheel}
          >
            <div className="hidden lg:grid lg:grid-cols-12 items-center gap-0 relative py-4">
              {/* Column 1: Main Foreground Spotlight Card */}
              <article
                key={`${focalProject.id}-${safeIndex}`}
                className={`${
                  slideDir === 'next' ? 'animate-slide-next' : 'animate-slide-prev'
                } ${
                  count === 1 ? 'lg:col-span-8 lg:col-start-3' : 'lg:col-span-7'
                } card-enlarge cert-sheen group relative z-30 rounded-3xl bg-[#FFF9FE] p-6 xl:p-7 shadow-[0_22px_52px_rgba(116,86,168,0.2)] border-2 border-[#D7C6F3] hover:z-40 hover:scale-[1.035] hover:-translate-y-1.5 hover:shadow-[0_30px_64px_rgba(116,86,168,0.3)]`}
              >
                <div className="grid grid-cols-12 gap-5 items-center">
                  <div className="col-span-5">
                    <ProjectThumbnail project={focalProject} />
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {focalProject.githubUrl || PROFILE.githubUrl ? (
                        <a
                          href={focalProject.githubUrl || `${PROFILE.githubUrl}?tab=repositories`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#17161E]/20 bg-[#EFE8FA] px-3 py-1.5 text-xs font-semibold text-[#17161E] hover:bg-[#C8ADF0]/40 transition-colors"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{focalProject.githubUrl ? 'GitHub Repo' : 'GitHub Profile'}</span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#C8ADF0] bg-[#EFE8FA]/60 px-2.5 py-1 text-[11px] font-mono text-[#3B384A]">
                          <Github className="h-3 w-3" aria-hidden="true" />
                          <span>GitHub URL Slot</span>
                        </span>
                      )}

                      {focalProject.liveUrl ? (
                        <a
                          href={focalProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#17161E]/20 bg-[#EFE8FA] px-3 py-1.5 text-xs font-semibold text-[#17161E] hover:bg-[#C8ADF0]/40 transition-colors"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#C8ADF0] bg-[#EFE8FA]/60 px-2.5 py-1 text-[11px] font-mono text-[#3B384A]">
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          <span>Live URL Slot</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="col-span-7">
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#3B384A]">
                      <span>
                        {focalProject.category} ·{' '}
                        <span className="font-mono font-bold text-[#17161E]">
                          {focalProject.metricValue}
                        </span>
                      </span>
                      <span className="font-mono font-bold text-[#17161E] tabular-nums">
                        {String(safeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-extrabold text-[#17161E] leading-snug">
                      {focalProject.title}
                    </h3>

                    <p className="mt-2 text-sm text-[#23212E] leading-relaxed">
                      {focalProject.summary}
                    </p>

                    <ul className="mt-3 space-y-1.5 text-xs text-[#23212E] leading-relaxed">
                      {focalProject.bullets.slice(0, 2).map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-[#17161E] shrink-0 mt-0.5 opacity-75"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 pt-3 border-t border-[#17161E]/10 flex items-center justify-between gap-3">
                      <p className="font-mono text-[11px] text-[#3B384A] truncate">
                        {focalProject.stack.join(' · ')}
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectProject(focalProject)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#17161E] px-3.5 py-1.5 text-xs font-semibold text-[#FFF9FE] hover:bg-[#2A2838] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Project Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>

              {/* Column 2: Cascading Next Column Card (Enlarges on hover) */}
              {column2Project && (
                <article
                  key={`col2-${column2Project.id}-${safeIndex}`}
                  onClick={() => handleNext()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleNext();
                    }
                  }}
                  aria-label={`Focus next project: ${column2Project.shortTitle}`}
                  className="lg:col-span-3 -ml-5 translate-y-4 scale-[0.94] card-enlarge cert-sheen group relative z-20 rounded-3xl bg-[#FBF6FF] p-5 shadow-[0_18px_38px_rgba(116,86,168,0.16)] border border-[#D7C6F3] cursor-pointer hover:z-40 hover:scale-[1.04] hover:translate-y-0 hover:bg-[#FFF9FE] hover:shadow-[0_28px_56px_rgba(116,86,168,0.28)]"
                >
                  <ProjectThumbnail project={column2Project} compact />
                  <p className="mt-3 text-[11px] font-mono font-semibold text-[#3B384A]">
                    Up Next · {column2Project.category}
                  </p>
                  <h4 className="mt-1 font-display text-base font-bold text-[#17161E] leading-snug line-clamp-2">
                    {column2Project.shortTitle}
                  </h4>
                  <p className="mt-1.5 text-xs text-[#23212E] line-clamp-2 leading-relaxed">
                    {column2Project.summary}
                  </p>
                  <p className="mt-3 pt-2.5 border-t border-[#17161E]/10 font-mono text-[10px] text-[#3B384A] truncate">
                    {column2Project.stack.slice(0, 3).join(' · ')}
                  </p>
                </article>
              )}

              {/* Column 3: Cascading Third Column Card (Enlarges on hover) */}
              {column3Project && (
                <article
                  key={`col3-${column3Project.id}-${safeIndex}`}
                  onClick={() => {
                    setSlideDir('next');
                    setActiveIndex((safeIndex + 2) % count);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSlideDir('next');
                      setActiveIndex((safeIndex + 2) % count);
                    }
                  }}
                  aria-label={`Focus project: ${column3Project.shortTitle}`}
                  className="lg:col-span-2 -ml-6 translate-y-8 scale-[0.88] card-enlarge cert-sheen group relative z-10 rounded-3xl bg-[#F5ECFD] p-4 shadow-[0_14px_32px_rgba(116,86,168,0.14)] border border-[#D7C6F3] cursor-pointer hover:z-40 hover:scale-[1.05] hover:translate-y-0 hover:bg-[#FFF9FE] hover:shadow-[0_28px_56px_rgba(116,86,168,0.28)]"
                >
                  <ProjectThumbnail project={column3Project} compact />
                  <p className="mt-3 text-[10px] font-mono font-semibold text-[#3B384A] truncate">
                    {column3Project.metricValue}
                  </p>
                  <h4 className="mt-1 font-display text-sm font-bold text-[#17161E] leading-snug line-clamp-2">
                    {column3Project.shortTitle}
                  </h4>
                  <p className="mt-2 font-mono text-[10px] text-[#3B384A] truncate">
                    {column3Project.stack.slice(0, 2).join(' · ')}
                  </p>
                </article>
              )}
            </div>

            {/* Mobile & Tablet (< lg): Smooth Horizontal Scrollable Track with Enlarge on Hover */}
            <div className="lg:hidden flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4">
              {filteredProjects.map((project, idx) => (
                <article
                  key={project.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`snap-center shrink-0 w-[86%] sm:w-[70%] card-enlarge cert-sheen group flex flex-col justify-between rounded-2xl bg-[#FFF9FE] p-5 shadow-[0_14px_34px_rgba(116,86,168,0.12)] border-2 transition-all ${
                    idx === safeIndex ? 'border-[#17161E]/35' : 'border-[#D7C6F3]/80'
                  } hover:scale-[1.03] hover:z-30`}
                >
                  <div>
                    <ProjectThumbnail project={project} />
                    <div className="mt-4 flex items-center justify-between gap-2 text-xs font-medium text-[#3B384A]">
                      <span>{project.category}</span>
                      <span className="font-mono font-bold text-[#17161E]">
                        {project.metricValue}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-[#17161E] leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#23212E] leading-relaxed">{project.summary}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#17161E]/10 flex flex-wrap items-center justify-between gap-2">
                    {project.githubUrl || PROFILE.githubUrl ? (
                      <a
                        href={project.githubUrl || `${PROFILE.githubUrl}?tab=repositories`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#17161E] hover:underline"
                      >
                        <Github className="h-3 w-3" aria-hidden="true" />
                        <span>{project.githubUrl ? 'GitHub Repo' : 'GitHub Profile'}</span>
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-[#3B384A]">
                        GitHub URL Slot
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#17161E] px-3 py-1.5 text-xs font-semibold text-[#FFF9FE] cursor-pointer"
                    >
                      <span>Project Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* 5-Second Slideshow Progress & Controls */}
            {count > 1 && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF9FE] border border-[#D7C6F3] text-[#17161E] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
                    aria-label="Previous project"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF9FE] border border-[#D7C6F3] text-[#17161E] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
                    aria-label="Next project"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAutoPlay((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFF9FE] border border-[#D7C6F3] px-3 py-2 text-xs font-semibold text-[#17161E] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
                    aria-label={autoPlay ? 'Pause 5-second slideshow' : 'Play 5-second slideshow'}
                  >
                    {autoPlay ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>5s Auto</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Paused</span>
                      </>
                    )}
                  </button>

                  {/* 5s Progress Bar */}
                  <div
                    className="hidden sm:block w-28 h-1.5 rounded-full bg-[#C8ADF0]/45 overflow-hidden ml-1"
                    aria-hidden="true"
                  >
                    {autoPlay && !isHovered && (
                      <div
                        key={`prog-${safeIndex}-${filter}`}
                        className="h-full w-full bg-[#17161E] animate-progress-5s"
                      />
                    )}
                  </div>
                </div>

                {/* Slide Indicator Dots */}
                <div className="flex items-center gap-2" role="tablist" aria-label="Project slides">
                  {filteredProjects.map((proj, idx) => (
                    <button
                      key={proj.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === safeIndex}
                      aria-label={`View ${proj.shortTitle}`}
                      onClick={() => {
                        setSlideDir(idx >= safeIndex ? 'next' : 'prev');
                        setActiveIndex(idx);
                      }}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === safeIndex
                          ? 'w-7 bg-[#17161E]'
                          : 'w-2.5 bg-[#17161E]/25 hover:bg-[#17161E]/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
