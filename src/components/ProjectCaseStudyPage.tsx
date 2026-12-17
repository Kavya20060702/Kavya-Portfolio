import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  ImageIcon,
  Layers,
  Video,
} from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolioData';
import { FourPointStar } from './SparkleMotifs';

interface ProjectCaseStudyPageProps {
  project: ProjectItem;
  onBack: () => void;
  onSwitchProject: (project: ProjectItem) => void;
}

export const ProjectCaseStudyPage: React.FC<ProjectCaseStudyPageProps> = ({
  project,
  onBack,
  onSwitchProject,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [activeMediaTab, setActiveMediaTab] = useState<'screenshot' | 'video'>('screenshot');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setImgFailed(false);
    setActiveMediaTab('screenshot');
  }, [project.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onBack]);

  return (
    <article className="relative min-h-[calc(100vh-3.5rem)] bg-[linear-gradient(155deg,#EFE8FA_0%,#F6F1FD_50%,#EFE8FA_100%)] py-10 sm:py-14">
      <FourPointStar size={24} twinkle color="#C8ADF0" className="absolute right-12 top-12 hidden md:block" />

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 animate-card-pop">
        {/* Top Back Navigation & Repo/Live Slots */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#17161E]/10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg bg-[#FFF9FE] border border-[#D7C6F3] px-4 py-2 text-xs font-semibold text-[#17161E] hover:bg-[#C8ADF0]/30 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {project.githubUrl || PROFILE.githubUrl ? (
              <a
                href={project.githubUrl || `${PROFILE.githubUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#17161E]/20 bg-[#FFF9FE] px-3.5 py-2 text-xs font-semibold text-[#17161E] hover:bg-[#C8ADF0]/25 transition-colors"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{project.githubUrl ? 'GitHub Repository' : 'GitHub Profile'}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#C8ADF0] bg-[#FFF9FE] px-3.5 py-2 text-xs font-medium text-[#3B384A]">
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub Repo URL Slot</span>
              </span>
            )}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#17161E] px-3.5 py-2 text-xs font-semibold text-[#FFF9FE] hover:bg-[#2A2838] transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Deployment</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#C8ADF0] bg-[#FFF9FE] px-3.5 py-2 text-xs font-medium text-[#3B384A]">
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Deployment URL Slot</span>
              </span>
            )}
          </div>
        </div>

        {/* Case Study Header */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#3B384A]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.metricLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono font-semibold text-[#17161E]">{project.metricValue}</span>
          </div>

          <h1
            className="mt-2 font-display font-extrabold tracking-tight text-[#17161E] text-balance"
            style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.85rem)' }}
          >
            {project.title}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#23212E] leading-relaxed max-w-3xl">
            {project.summary}
          </p>
        </header>

        {/* Screenshots & Demo Video Empty Embed Slots */}
        <section className="mt-8 rounded-2xl bg-[#FFF9FE] p-4 sm:p-6 shadow-[0_14px_34px_rgba(116,86,168,0.1)] border border-[#D7C6F3]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="font-display text-sm font-bold text-[#17161E]">
              Screenshots &amp; Demo Video
            </h2>
            <div className="flex items-center gap-1 rounded-lg bg-[#EFE8FA] p-1">
              <button
                type="button"
                onClick={() => setActiveMediaTab('screenshot')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  activeMediaTab === 'screenshot'
                    ? 'bg-[#17161E] text-[#FFF9FE]'
                    : 'text-[#2D2B3D] hover:text-[#17161E]'
                }`}
              >
                Screenshots
              </button>
              <button
                type="button"
                onClick={() => setActiveMediaTab('video')}
                className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  activeMediaTab === 'video'
                    ? 'bg-[#17161E] text-[#FFF9FE]'
                    : 'text-[#2D2B3D] hover:text-[#17161E]'
                }`}
              >
                <Video className="h-3 w-3" aria-hidden="true" />
                <span>Demo Video</span>
              </button>
            </div>
          </div>

          {activeMediaTab === 'screenshot' ? (
            <div
              className={`aspect-video w-full overflow-hidden rounded-xl ${
                project.screenshotUrl && !imgFailed
                  ? 'border border-[#D7C6F3] bg-[#FAF6FF]'
                  : 'border-2 border-dashed border-[#C8ADF0] bg-[#EFE8FA]/55'
              }`}
            >
              {project.screenshotUrl && !imgFailed ? (
                <img
                  src={project.screenshotUrl}
                  alt={`${project.title} screenshot`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-contain bg-[#FAF6FF]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#2D2B3D]">
                  <ImageIcon className="h-8 w-8 mb-2.5 opacity-75" aria-hidden="true" />
                  <p className="font-display text-base font-bold text-[#17161E]">
                    Screenshot Gallery Embed Slot
                  </p>
                  <p className="mt-1 text-xs text-[#3B384A] max-w-md">
                    Paste your screenshot path or image URL in <span className="font-mono">screenshotUrl</span> to embed visuals for {project.shortTitle}.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="aspect-video w-full overflow-hidden rounded-xl border-2 border-dashed border-[#C8ADF0] bg-[#EFE8FA]/55">
              {project.demoVideoUrl ? (
                <iframe
                  src={project.demoVideoUrl}
                  title={`${project.shortTitle} demo video`}
                  className="h-full w-full"
                  allowFullScreen
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#2D2B3D]">
                  <Video className="h-8 w-8 mb-2.5 opacity-75" aria-hidden="true" />
                  <p className="font-display text-base font-bold text-[#17161E]">
                    Demo Video Embed Slot
                  </p>
                  <p className="mt-1 text-xs text-[#3B384A] max-w-md">
                    Paste a YouTube, Loom, or hosted video embed URL in{' '}
                    <span className="font-mono">demoVideoUrl</span> later.
                  </p>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Problem Statement & Solution */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="rounded-2xl bg-[#FFF9FE] p-6 shadow-[0_10px_28px_rgba(116,86,168,0.08)] border border-[#D7C6F3]/80">
            <h2 className="font-display text-lg font-bold text-[#17161E]">Problem Statement</h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#23212E] leading-relaxed">
              {project.problemStatement}
            </p>
          </section>

          <section className="rounded-2xl bg-[#FFF9FE] p-6 shadow-[0_10px_28px_rgba(116,86,168,0.08)] border border-[#D7C6F3]/80">
            <h2 className="font-display text-lg font-bold text-[#17161E]">Solution</h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#23212E] leading-relaxed">
              {project.solution}
            </p>
          </section>
        </div>

        {/* System Architecture & Technologies Used */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 rounded-2xl bg-[#FFF9FE] p-6 shadow-[0_10px_28px_rgba(116,86,168,0.08)] border border-[#D7C6F3]/80">
            <div className="flex items-center gap-2 text-[#17161E]">
              <Layers className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold">System Architecture</h2>
            </div>
            <p className="mt-3 text-sm sm:text-base text-[#23212E] leading-relaxed">
              {project.systemArchitecture}
            </p>
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {project.architectureNodes.map((node, index) => (
                <div key={node} className="rounded-xl bg-[#EFE8FA] p-3 text-center">
                  <span className="font-mono text-[10px] text-[#3B384A] block">0{index + 1}</span>
                  <span className="text-xs font-bold text-[#17161E]">{node}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-5 rounded-2xl bg-[#FFF9FE] p-6 shadow-[0_10px_28px_rgba(116,86,168,0.08)] border border-[#D7C6F3]/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#17161E]">
                <Cpu className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold">Technologies Used</h2>
              </div>
              <p className="mt-3 font-mono text-sm text-[#23212E] leading-relaxed">
                {project.stack.join(' · ')}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#17161E]/10">
              <p className="text-xs font-semibold text-[#3B384A]">Verified Benchmark</p>
              <p className="mt-1 font-mono text-base font-bold text-[#17161E]">
                {project.metricValue}
              </p>
            </div>
          </section>
        </div>

        {/* My Contribution */}
        <section className="mt-6 rounded-2xl bg-[#FFF9FE] p-6 shadow-[0_10px_28px_rgba(116,86,168,0.08)] border border-[#D7C6F3]/80">
          <h2 className="font-display text-lg font-bold text-[#17161E]">My Contribution</h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#23212E] leading-relaxed">
            {project.contribution}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-[#23212E]">
            {project.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#17161E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Switch Between Project Details */}
        <nav
          aria-label="Other project details"
          className="mt-10 pt-6 border-t border-[#17161E]/12 flex flex-wrap items-center justify-between gap-3"
        >
          <span className="text-xs font-semibold text-[#3B384A]">More Projects</span>
          <div className="flex flex-wrap items-center gap-2">
            {PROJECTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSwitchProject(item)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  item.id === project.id
                    ? 'bg-[#17161E] text-[#FFF9FE]'
                    : 'bg-[#FFF9FE] text-[#17161E] border border-[#D7C6F3] hover:bg-[#C8ADF0]/30'
                }`}
              >
                {item.shortTitle}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </article>
  );
};
