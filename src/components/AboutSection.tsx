import React, { useState } from 'react';
import { ArrowUpRight, Briefcase, BrainCircuit, Code2, Cpu, GraduationCap, Layers } from 'lucide-react';
import { EXPERIENCES, EXPERTISE_AREAS, PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { BotanicalLineFlourish, CuteHeartAccent, FourPointStar } from './SparkleMotifs';

interface AboutSectionProps {
  onOpenResume: () => void;
}

const EXPERTISE_ICONS = [Layers, BrainCircuit, Cpu, Code2];

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenResume }) => {
  const { ref, isVisible } = useReveal();
  const [selectedExp, setSelectedExp] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#EFE8FA] py-16 sm:py-20 lg:py-24 border-t border-[#17161E]/8"
    >
      {/* Cute Twinkling Star, Heart & Botanical Accents */}
      <FourPointStar size={24} twinkle className="absolute left-8 top-10 hidden sm:block" color="#C8ADF0" />
      <FourPointStar size={20} className="absolute right-10 bottom-12 hidden sm:block" color="#C8ADF0" delay="1.1s" />
      <CuteHeartAccent size={18} color="#D7C6F3" className="absolute left-12 bottom-16 hidden lg:block" delay="0.5s" />
      <BotanicalLineFlourish
        className="absolute right-16 top-8 w-28 h-28 opacity-65 hidden lg:block"
        color="rgba(200, 173, 240, 0.78)"
      />

      <div
        ref={ref}
        className={`mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: 02. About Me + Education + Experience & Internships */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#3B384A] mb-2">
                02. About Me
              </p>
              <h2
                className="font-display font-bold tracking-tight text-[#17161E] text-balance"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
              >
                Hi, I&apos;m P. Kavya Sai — building practical AI, NLP, and full-stack software.
              </h2>
              <p className="mt-4 text-base text-[#23212E] leading-[1.7] max-w-[65ch]">
                {PROFILE.summary}
              </p>
            </div>

            {/* Education Card */}
            <div className="cute-lift rounded-2xl bg-[#FFF9FE]/92 p-5 sm:p-6 shadow-[0_10px_28px_rgba(116,86,168,0.09)] border border-[#D7C6F3]/60">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 text-[#17161E]">
                  <GraduationCap className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold">{PROFILE.university}</h3>
                </div>
                <span className="font-mono text-xs font-medium text-[#2D2B3D] tabular-nums">
                  {PROFILE.graduation}
                </span>
              </div>
              <p className="mt-2 text-sm text-[#23212E]">
                {PROFILE.degree} · {PROFILE.location}
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#17161E] tabular-nums">
                CGPA: {PROFILE.cgpa}
              </p>
            </div>

            {/* Experience & Internships */}
            <div id="experience" className="scroll-mt-20">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2 text-[#17161E]">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold">Experience &amp; Internships</h3>
                </div>
                <div className="flex items-center gap-1 rounded-xl bg-[#C8ADF0]/35 p-1">
                  {EXPERIENCES.map((exp, idx) => (
                    <button
                      key={exp.organization}
                      type="button"
                      onClick={() => setSelectedExp(idx)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedExp === idx
                          ? 'bg-[#17161E] text-[#FFF9FE] shadow-xs scale-[1.02]'
                          : 'text-[#2D2B3D] hover:text-[#17161E]'
                      }`}
                    >
                      {idx === 0 ? 'ICM' : 'IBM SkillsBuild'}
                    </button>
                  ))}
                </div>
              </div>

              <div
                key={selectedExp}
                className="animate-card-pop rounded-2xl bg-[#FFF9FE]/92 p-5 sm:p-6 shadow-[0_10px_28px_rgba(116,86,168,0.09)] border border-[#D7C6F3]/60"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-base sm:text-lg font-bold text-[#17161E]">
                    {EXPERIENCES[selectedExp].role}
                  </h4>
                  <span className="font-mono text-xs text-[#2D2B3D] tabular-nums">
                    {EXPERIENCES[selectedExp].period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-[#3B384A]">
                  {EXPERIENCES[selectedExp].organization} · {EXPERIENCES[selectedExp].location}
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#23212E] leading-relaxed">
                  {EXPERIENCES[selectedExp].highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#17161E] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Curved "Introduction / About me!" Lavender Frame */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center lg:pt-4">
            <div className="relative w-full max-w-[360px] flex flex-col items-center">
              <svg
                viewBox="0 0 320 90"
                className="w-64 sm:w-72 -mb-6 select-none pointer-events-none"
                aria-hidden="true"
              >
                <defs>
                  <path id="introArc" d="M 32,76 A 128,68 0 0,1 288,76" />
                </defs>
                <text
                  fill="#17161E"
                  fontSize="17"
                  fontWeight="700"
                  letterSpacing="1.5"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <textPath href="#introArc" startOffset="22%" textAnchor="middle">
                    Introduction
                  </textPath>
                </text>
                <text
                  fill="#17161E"
                  fontSize="17"
                  fontWeight="700"
                  letterSpacing="1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <textPath href="#introArc" startOffset="77%" textAnchor="middle">
                    About me!
                  </textPath>
                </text>
              </svg>

              {/* Cute Soft Lavender Profile Card */}
              <div className="animate-bob-gentle relative w-full rounded-[2.75rem] bg-[linear-gradient(145deg,#C9AEF1_0%,#D7C6F3_60%,#C8ADF0_100%)] p-7 sm:p-8 shadow-[0_20px_44px_rgba(116,86,168,0.2)] text-center border-4 border-[#FFF9FE]">
                <FourPointStar size={22} twinkle className="absolute -left-2.5 top-10" color="#FFF9FE" />
                <FourPointStar size={18} className="absolute -right-2 bottom-12" color="#FFF9FE" delay="0.8s" />
                <CuteHeartAccent size={18} color="#F7E3FC" className="absolute right-6 top-6" delay="0.3s" />

                <div className="mx-auto h-24 w-24 overflow-hidden rounded-full bg-[#FFF9FE] text-[#17161E] shadow-sm ring-4 ring-[#EFE8FA] border-2 border-dashed border-[#17161E]/25">
                  {PROFILE.avatarImage && !imgFailed ? (
                    <img
                      src={PROFILE.avatarImage}
                      alt="P. Kavya Sai portrait"
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center px-2 text-center">
                      <span className="font-display text-lg font-extrabold text-[#17161E]">KS</span>
                      <span className="text-[9px] font-medium text-[#3B384A]">Photo Slot</span>
                    </div>
                  )}
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[#17161E]">
                  {PROFILE.name}
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#2A2838]">
                  NLP &amp; Multimodal AI Engineer
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#17161E]/12 pt-5 text-left">
                  <div>
                    <p className="text-xs text-[#2D2B3D]">Academic CGPA</p>
                    <p className="font-mono text-base font-bold text-[#17161E] tabular-nums">
                      9.76 / 10
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#2D2B3D]">LeetCode · CodeChef</p>
                    <p className="font-mono text-sm font-bold text-[#17161E] tabular-nums">
                      1860 · 1526
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#17161E] px-4 py-2.5 text-xs font-semibold text-[#FFF9FE] transition-transform duration-150 hover:bg-[#2A2838] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <span>View Full Resume</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Areas of Expertise: 4 Dedicated Cards */}
        <div id="expertise" className="mt-14 pt-10 border-t border-[#17161E]/10 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#3B384A]">
                Areas of Expertise
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#17161E]">
                What I Build
              </h3>
            </div>
            <p className="text-sm text-[#2D2B3D]">
              Four core engineering disciplines powering production prototypes and research.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EXPERTISE_AREAS.map((area, index) => {
              const Icon = EXPERTISE_ICONS[index] || Code2;
              return (
                <div
                  key={area.id}
                  className="cute-lift cert-sheen group flex flex-col justify-between rounded-2xl bg-[#FFF9FE] p-5 sm:p-6 shadow-[0_12px_28px_rgba(116,86,168,0.09)] border border-[#D7C6F3]/80"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFE8FA] text-[#17161E]">
                        <Icon className="h-5 w-5 cute-icon-wiggle" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-[#3B384A] tabular-nums">
                        0{index + 1}
                      </span>
                    </div>
                    <h4 className="mt-4 font-display text-base sm:text-lg font-bold text-[#17161E] leading-snug">
                      {area.title}
                    </h4>
                    <p className="mt-2 text-sm text-[#23212E] leading-relaxed">{area.summary}</p>
                  </div>

                  <p className="mt-4 pt-3 border-t border-[#17161E]/10 text-xs font-mono text-[#3B384A] leading-relaxed">
                    {area.capabilities.join(' · ')}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
