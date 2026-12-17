import React, { useState } from 'react';
import { BarChart3, Code2, ExternalLink, GitBranch, Github, Layers, Terminal } from 'lucide-react';
import { PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { CuteHeartAccent, FourPointStar } from './SparkleMotifs';

type SkillSectionFilter = 'All' | 'Technical Skills' | 'Frameworks & Development Tools';

export const SkillsSection: React.FC = () => {
  const { ref, isVisible } = useReveal();
  const [filter, setFilter] = useState<SkillSectionFilter>('All');
  const [chartFailed, setChartFailed] = useState(false);

  const visibleGroups =
    filter === 'All' ? SKILL_GROUPS : SKILL_GROUPS.filter((group) => group.section === filter);

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[linear-gradient(155deg,#C8ADF0_0%,#D7C6F3_48%,#C9B0F1_100%)] py-16 sm:py-20 lg:py-24 border-t border-[#17161E]/8"
    >
      {/* Cute Twinkling Star & Heart Sparkles */}
      <FourPointStar size={24} twinkle className="absolute left-10 top-12 hidden sm:block" color="#FFF9FC" />
      <FourPointStar size={28} className="absolute right-[10%] top-16 hidden md:block" color="#FFF9FC" delay="0.7s" />
      <CuteHeartAccent size={18} color="#F7E3FC" className="absolute left-[46%] top-12 hidden md:block" delay="1.2s" />
      <FourPointStar size={20} twinkle className="absolute right-[15%] bottom-14 hidden sm:block" color="#FFF9FC" delay="1.4s" />

      <div
        ref={ref}
        className={`mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Technical Skills + Frameworks & Development Tools */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#2D2B3D] mb-2">
              Technical Skills &amp; Tooling
            </p>
            <h2
              className="font-display font-extrabold tracking-tight text-[#17161E] text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Skills, Frameworks &amp; Dev Stack
            </h2>
            <p className="mt-3 text-base text-[#23212E] leading-relaxed max-w-[60ch]">
              Comprehensive coverage across programming languages, machine learning, NLP, computer
              vision, databases, and cloud platforms.
            </p>

            {/* Interactive Section Filter */}
            <div
              className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#FFF9FC]/55 p-1"
              role="group"
              aria-label="Filter skills by section"
            >
              {(['All', 'Technical Skills', 'Frameworks & Development Tools'] as SkillSectionFilter[]).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      filter === tab
                        ? 'bg-[#17161E] text-[#FFF9FE] shadow-xs scale-[1.02]'
                        : 'text-[#17161E] hover:bg-[#FFF9FE]/60'
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>

            {/* Clean Unboxed Typographic Skill Breakdown */}
            <div
              key={filter}
              className="mt-8 animate-card-pop divide-y divide-[#17161E]/10 rounded-2xl bg-[#FFF9FE]/90 px-5 sm:px-6 shadow-[0_14px_34px_rgba(23,22,30,0.08)]"
            >
              {visibleGroups.map((group) => (
                <div
                  key={group.id}
                  className="py-4 transition-colors hover:bg-[#EFE8FA]/60 -mx-2 px-2 rounded-lg"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#17161E] shrink-0">
                      {group.title}
                    </h3>
                    <span className="text-xs font-medium text-[#3B384A]">{group.section}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#23212E] leading-relaxed">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: GitHub & Coding Activity with Empty Embed Slots */}
          <div id="github" className="lg:col-span-5 space-y-5 lg:pt-4 scroll-mt-20">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#2D2B3D] mb-1">
                Engineering Activity
              </p>
              <h3 className="font-display text-2xl font-extrabold text-[#17161E]">
                GitHub &amp; Coding Activity
              </h3>
            </div>

            {/* GitHub Profile + Empty Contribution Graph Embed Slot */}
            <div className="cute-lift rounded-2xl border-[3px] border-[#EFE8FA] bg-[#FFF9FE] p-5 shadow-[0_12px_28px_rgba(23,22,30,0.1)]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#17161E] text-[#FFF9FE]">
                    <Github className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-display text-base font-bold text-[#17161E] truncate">
                      {PROFILE.githubHandle || 'GitHub Profile Slot'}
                    </h4>
                    <p className="text-xs text-[#3B384A]">
                      {PROFILE.githubUrl ? 'GitHub Profile Connected' : 'Embed GitHub username & URL'}
                    </p>
                  </div>
                </div>
                {PROFILE.githubUrl ? (
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#17161E] hover:underline shrink-0"
                  >
                    <span>Profile</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-[#3B384A]">URL Slot</span>
                )}
              </div>

              {/* Contribution Graph Widget + Fallback Link */}
              <div className="mt-4 rounded-xl border border-[#D7C6F3] bg-[#EFE8FA]/55 p-3 sm:p-4 text-center">
                {PROFILE.contributionGraphEmbedUrl && !chartFailed ? (
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group"
                    aria-label="Open GitHub contributions on GitHub"
                  >
                    <img
                      src={PROFILE.contributionGraphEmbedUrl}
                      alt={`${PROFILE.githubHandle} GitHub contribution graph`}
                      referrerPolicy="no-referrer"
                      onError={() => setChartFailed(true)}
                      className="w-full rounded-lg bg-white/80 p-1.5"
                    />
                    <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#3B384A] group-hover:text-[#17161E]">
                      <span>View live activity on github.com/{PROFILE.githubHandle}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </a>
                ) : (
                  <div className="py-4 flex flex-col items-center justify-center text-[#2D2B3D]">
                    <BarChart3 className="h-5 w-5 mb-1.5 opacity-75" aria-hidden="true" />
                    <p className="text-xs font-semibold text-[#17161E]">
                      GitHub Contribution Activity
                    </p>
                    {PROFILE.githubUrl && (
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#17161E] hover:underline"
                      >
                        <span>Open @{PROFILE.githubHandle} on GitHub</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Programming Languages & Repositories Link */}
              <div className="mt-4 pt-3 border-t border-[#17161E]/10 space-y-2 text-xs text-[#23212E]">
                <p>
                  <span className="font-semibold text-[#17161E]">Programming Languages:</span>{' '}
                  <span className="font-mono">Java · Python · C · JavaScript · SQL</span>
                </p>
                <p>
                  <span className="font-semibold text-[#17161E]">Repositories &amp; Code:</span>{' '}
                  {PROFILE.githubUrl ? (
                    <a
                      href={`${PROFILE.githubUrl}?tab=repositories`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#17161E] hover:underline"
                    >
                      github.com/{PROFILE.githubHandle} ↗
                    </a>
                  ) : (
                    'Open-source PRs and community repos.'
                  )}
                </p>
              </div>
            </div>

            {/* Featured Repositories Embed Slots */}
            <div className="cute-lift rounded-2xl border-[3px] border-[#EFE8FA] bg-[#FFF9FE] p-5 shadow-[0_12px_28px_rgba(23,22,30,0.1)]">
              <div className="flex items-center gap-2 text-[#17161E] mb-3">
                <GitBranch className="h-4 w-4" aria-hidden="true" />
                <h4 className="font-display text-base font-bold">Featured Repositories</h4>
              </div>
              <ul className="divide-y divide-[#17161E]/10">
                {PROJECTS.map((repo) => (
                  <li key={repo.id} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#17161E] truncate">
                        {repo.shortTitle}
                      </p>
                      <p className="text-[11px] font-mono text-[#3B384A] truncate">
                        {repo.stack.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                    {repo.githubUrl || PROFILE.githubUrl ? (
                      <a
                        href={repo.githubUrl || `${PROFILE.githubUrl}?tab=repositories`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#17161E] hover:underline shrink-0"
                      >
                        <span>{repo.githubUrl ? 'Repo' : 'GitHub'}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-[#3B384A] shrink-0">
                        Repo Slot
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* DSA Practice Links */}
            <div className="cute-lift rounded-2xl border-[3px] border-[#EFE8FA] bg-[#FFF9FE] p-5 shadow-[0_12px_28px_rgba(23,22,30,0.1)]">
              <div className="flex items-center gap-2 text-[#17161E] mb-3">
                <Terminal className="h-4 w-4" aria-hidden="true" />
                <h4 className="font-display text-base font-bold">DSA Practice Links</h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {PROFILE.leetcodeUrl ? (
                  <a
                    href={PROFILE.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-[#EFE8FA] p-3 hover:bg-[#D7C6F3]/60 transition-colors"
                  >
                    <div className="flex items-center justify-between font-semibold text-[#17161E]">
                      <span>LeetCode</span>
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <p className="mt-1 font-mono font-bold text-[#17161E] tabular-nums">
                      {PROFILE.leetcode}
                    </p>
                  </a>
                ) : (
                  <div className="rounded-xl border border-dashed border-[#C8ADF0] bg-[#EFE8FA]/60 p-3">
                    <div className="flex items-center justify-between font-semibold text-[#17161E]">
                      <span>LeetCode</span>
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <p className="mt-1 font-mono font-bold text-[#17161E] tabular-nums">
                      {PROFILE.leetcode}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#3B384A]">Profile Link Slot</p>
                  </div>
                )}

                {PROFILE.codechefUrl ? (
                  <a
                    href={PROFILE.codechefUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-[#EFE8FA] p-3 hover:bg-[#D7C6F3]/60 transition-colors"
                  >
                    <div className="flex items-center justify-between font-semibold text-[#17161E]">
                      <span>CodeChef</span>
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <p className="mt-1 font-mono font-bold text-[#17161E] tabular-nums">
                      {PROFILE.codechef}
                    </p>
                  </a>
                ) : (
                  <div className="rounded-xl border border-dashed border-[#C8ADF0] bg-[#EFE8FA]/60 p-3">
                    <div className="flex items-center justify-between font-semibold text-[#17161E]">
                      <span>CodeChef</span>
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <p className="mt-1 font-mono font-bold text-[#17161E] tabular-nums">
                      {PROFILE.codechef}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#3B384A]">Profile Link Slot</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
