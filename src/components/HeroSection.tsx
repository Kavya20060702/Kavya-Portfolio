import React, { useState } from 'react';
import { ArrowRight, Camera, ChevronDown, Code2, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { CuteHeartAccent, FourPointStar, HeroSignatureOverlay } from './SparkleMotifs';

interface HeroSectionProps {
  onCopyText: (value: string, label: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onCopyText }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const hasAvatar = Boolean(PROFILE.avatarImage) && !imgFailed;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[linear-gradient(145deg,#C9AEF1_0%,#D7C6F3_38%,#C8ADF0_72%,#D6C5F1_100%)] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      {/* Cute Twinkling & Floating Lavender Stars & Hearts */}
      <FourPointStar size={36} twinkle className="absolute right-[15%] top-12 hidden sm:block" delay="0s" />
      <FourPointStar size={24} className="absolute right-[19%] top-28 hidden sm:block" delay="1.2s" />
      <FourPointStar size={26} twinkle className="absolute left-[13%] top-36 hidden md:block" delay="0.6s" />
      <CuteHeartAccent size={18} color="#F7E3FC" className="absolute left-[22%] top-20 hidden sm:block" delay="0.9s" />
      <FourPointStar size={30} className="absolute left-[25%] bottom-32 hidden md:block" delay="1.8s" />
      <FourPointStar size={22} twinkle className="absolute right-[24%] bottom-24 hidden sm:block" delay="0.4s" />
      <CuteHeartAccent size={16} color="#FFF9FC" className="absolute right-[10%] bottom-36 hidden lg:block" delay="1.5s" />

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Top Cover Metadata Row */}
        <div className="flex items-start justify-between gap-4 text-sm sm:text-base text-[#17161E] animate-card-pop">
          <div className="leading-snug font-medium">
            <p className="font-semibold">AI / ML &amp; Full-Stack</p>
            <p className="text-[#2D2B3D]">{PROFILE.kicker}</p>
          </div>
          <a
            href="#about"
            className="group inline-flex items-center gap-2 font-medium text-[#17161E] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0 py-1"
          >
            <span className="font-mono text-xs sm:text-sm tabular-nums">{PROFILE.dateLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Centerpiece Oversized "portfolio" + Signature Overlay */}
        <div className="relative mt-10 sm:mt-14 lg:mt-16 mb-8 flex items-center justify-center">
          <div className="relative inline-flex items-center justify-center w-full">
            <h1
              className="font-display font-extrabold lowercase text-[#FFF9FC] tracking-[-0.045em] leading-[0.86] text-center select-none drop-shadow-[0_8px_32px_rgba(23,22,30,0.08)] animate-hero-word"
              style={{ fontSize: 'clamp(4rem, 15.5vw, 12.5rem)' }}
            >
              portfolio
            </h1>

            {/* Overlapping Handwritten Signature */}
            <div className="absolute inset-0 flex items-center justify-center">
              <HeroSignatureOverlay />
            </div>
          </div>
        </div>

        {/* Profile Photo / Illustration Empty Embed Slot + Role Line */}
        <div
          className="mx-auto max-w-3xl flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 text-center sm:text-left mb-10 sm:mb-12 animate-card-pop"
          style={{ animationDelay: '180ms' }}
        >
          <div className="animate-bob-gentle relative shrink-0">
            <div
              className={`h-28 w-28 sm:h-32 sm:w-32 overflow-hidden rounded-full shadow-[0_14px_32px_rgba(23,22,30,0.12)] ${
                hasAvatar
                  ? 'border-2 border-[#FFF9FE]/90 bg-[#FFF9FE]'
                  : 'border-2 border-dashed border-[#17161E]/35 bg-[#FFF9FE]/70'
              }`}
            >
              {hasAvatar ? (
                <img
                  src={PROFILE.avatarImage}
                  alt="Portrait of P. Kavya Sai"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-2 text-center text-[#2D2B3D]">
                  <Camera className="h-5 w-5 mb-1 opacity-75" aria-hidden="true" />
                  <span className="text-[10px] font-semibold leading-tight">
                    Photo / Illustration Slot
                  </span>
                </div>
              )}
            </div>
            <FourPointStar
              size={18}
              twinkle
              color="#FFF9FE"
              className="absolute -top-1 -right-1"
            />
          </div>

          <div className="min-w-0">
            <p className="font-display text-sm sm:text-base font-bold text-[#17161E] tracking-tight">
              {PROFILE.roleLine}
            </p>
            <p className="mt-2 text-sm sm:text-base text-[#17161E]/90 leading-relaxed max-w-xl">
              B.Tech Computer Science (NLP Specialization) at {PROFILE.university} · CGPA{' '}
              <span className="font-mono font-semibold tabular-nums">{PROFILE.cgpa}</span> ·
              Building RAG systems, multimodal vision-language models, and full-stack software.
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <a
                href="#projects"
                className="cute-lift inline-flex items-center gap-2 rounded-xl bg-[#17161E] px-5 py-2.5 text-sm font-semibold text-[#FFF9FE] hover:bg-[#2A2838] whitespace-nowrap shrink-0"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="cute-lift inline-flex items-center gap-2 rounded-xl border border-[#17161E]/20 bg-[#FFF9FE]/75 px-5 py-2.5 text-sm font-semibold text-[#17161E] hover:bg-[#FFF9FE] whitespace-nowrap shrink-0"
              >
                <span>Contact Me</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom 4-Item Quick Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-[#17161E]/12">
          <a
            href={PROFILE.linkedinUrl || '#contact'}
            target={PROFILE.linkedinUrl ? '_blank' : undefined}
            rel={PROFILE.linkedinUrl ? 'noopener noreferrer' : undefined}
            className="cute-lift group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-[#FFF9FE]/45"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#17161E] text-[#FFF9FE] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3">
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-[#2D2B3D]">LinkedIn</p>
              <p className="text-sm font-semibold text-[#17161E] truncate">
                {PROFILE.linkedinUrl ? PROFILE.linkedinHandle : 'Link Slot'}
              </p>
            </div>
          </a>

          <button
            type="button"
            onClick={() => onCopyText(PROFILE.email, 'Email address')}
            className="cute-lift group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors hover:bg-[#FFF9FE]/45 cursor-pointer"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#17161E] text-[#FFF9FE] transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-[#2D2B3D]">Email (click to copy)</p>
              <p className="text-sm font-semibold text-[#17161E] truncate">{PROFILE.email}</p>
            </div>
          </button>

          <a
            href={PROFILE.githubUrl || '#github'}
            target={PROFILE.githubUrl ? '_blank' : undefined}
            rel={PROFILE.githubUrl ? 'noopener noreferrer' : undefined}
            className="cute-lift group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-[#FFF9FE]/45"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#17161E] text-[#FFF9FE] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3">
              <Github className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-[#2D2B3D]">GitHub Profile</p>
              <p className="text-sm font-semibold text-[#17161E] truncate">
                {PROFILE.githubHandle ? `@${PROFILE.githubHandle}` : 'GitHub Embed Slot'}
              </p>
            </div>
          </a>

          <a
            href="#github"
            className="cute-lift group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-[#FFF9FE]/45"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#17161E] text-[#FFF9FE] transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
              <Code2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-[#2D2B3D]">Coding Profiles</p>
              <p className="text-sm font-semibold text-[#17161E] font-mono tabular-nums truncate">
                LC {PROFILE.leetcode}
              </p>
            </div>
          </a>
        </div>
        {/* Gentle Animated Scroll Cue */}
        <div className="mt-8 flex justify-center">
          <a
            href="#about"
            className="cute-lift inline-flex items-center gap-1.5 rounded-xl bg-[#FFF9FE]/65 px-4 py-2 text-xs font-semibold text-[#17161E] hover:bg-[#FFF9FE] transition-colors"
          >
            <span>Scroll to explore</span>
            <ChevronDown className="h-3.5 w-3.5 animate-cue-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
