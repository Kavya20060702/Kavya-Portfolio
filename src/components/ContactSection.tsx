import React, { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { BotanicalLineFlourish, CuteHeartAccent, FourPointStar } from './SparkleMotifs';

interface ContactSectionProps {
  onCopyText: (value: string, label: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onCopyText }) => {
  const { ref, isVisible } = useReveal();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const handleCopy = (value: string, label: string, key: string) => {
    onCopyText(value, label);
    setCopiedField(key);
    window.setTimeout(() => setCopiedField(null), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError('Please fill in your name, email, and a short message.');
      return;
    }
    setFormError('');
    setSubmitted(true);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(`From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[linear-gradient(155deg,#C9AEF1_0%,#D7C6F3_42%,#C8ADF0_80%,#D6C5F1_100%)] pt-16 pb-10 sm:pt-20 sm:pb-12 lg:pt-24 border-t border-[#17161E]/8"
    >
      {/* Cute Twinkling Sparkles, Heart & Botanical Flourish */}
      <FourPointStar size={32} twinkle className="absolute left-[14%] bottom-24 hidden sm:block" color="#FFF9FC" />
      <FourPointStar size={26} className="absolute left-[38%] top-14 hidden md:block" color="#FFF9FC" delay="0.7s" />
      <CuteHeartAccent size={18} color="#F7E3FC" className="absolute right-[24%] top-16 hidden md:block" delay="0.4s" />
      <FourPointStar size={28} twinkle className="absolute right-[18%] bottom-28 hidden sm:block" color="#FFF9FC" delay="1.3s" />
      <BotanicalLineFlourish
        className="absolute left-6 top-16 w-40 h-40 opacity-50 hidden lg:block"
        color="rgba(255, 249, 252, 0.72)"
      />

      <div
        ref={ref}
        className={`relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Big Cream Headline "Let's work together!" + Direct Message Card */}
          <div className="lg:col-span-6">
            <h2
              className="font-display font-extrabold tracking-tight text-[#FFF9FC] leading-[0.98] drop-shadow-[0_4px_18px_rgba(23,22,30,0.08)] text-balance"
              style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)' }}
            >
              Let&apos;s work together!
            </h2>
            <p className="mt-4 text-base text-[#17161E]/90 leading-relaxed max-w-[52ch]">
              Open to AI/ML, NLP research, and full-stack software engineering internships or
              collaborative builds. Reach out directly or send a quick note below.
            </p>

            {/* Interactive Quick Message Form */}
            <form
              onSubmit={handleSubmit}
              className="mt-7 rounded-2xl bg-[#FFF9FC]/88 p-5 sm:p-6 shadow-[0_14px_32px_rgba(23,22,30,0.08)] border border-[#EAE6FF] space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#17161E] mb-1">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-lg border border-[#17161E]/18 bg-white px-3 py-2 text-sm text-[#17161E] placeholder:text-[#3B384A]/55 focus:outline-2 focus:outline-[#17161E]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#17161E] mb-1">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-lg border border-[#17161E]/18 bg-white px-3 py-2 text-sm text-[#17161E] placeholder:text-[#3B384A]/55 focus:outline-2 focus:outline-[#17161E]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#17161E] mb-1">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="w-full rounded-lg border border-[#17161E]/18 bg-white px-3 py-2 text-sm text-[#17161E] placeholder:text-[#3B384A]/55 focus:outline-2 focus:outline-[#17161E]"
                />
              </div>

              {formError && <p className="text-xs font-semibold text-[#9F1239]">{formError}</p>}
              {submitted && (
                <p className="text-xs font-semibold text-[#14532D]">
                  Opening your default email client addressed to {PROFILE.email}.
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#17161E] px-5 py-2.5 text-sm font-semibold text-[#FFF9FC] transition-transform duration-150 hover:bg-[#2A2838] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </form>
          </div>

          {/* Right Column: Clean Circular Contact Stack */}
          <div className="lg:col-span-6 lg:pl-8 flex flex-col justify-center space-y-4">
            <div className="cute-lift flex items-center justify-between gap-4 rounded-2xl bg-[#FFF9FC]/85 p-4 sm:p-5 shadow-[0_10px_24px_rgba(23,22,30,0.06)]">
              <div className="flex items-center gap-4 min-w-0">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#17161E] text-[#FFF9FC]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#3B384A]">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block text-sm sm:text-base font-bold text-[#17161E] hover:underline truncate"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'Email address', 'email')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#17161E]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#17161E] hover:bg-[#EFE8FA] transition-colors shrink-0 cursor-pointer"
                aria-label="Copy email address"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="cute-lift flex items-center justify-between gap-4 rounded-2xl bg-[#FFF9FC]/85 p-4 sm:p-5 shadow-[0_10px_24px_rgba(23,22,30,0.06)]">
              <div className="flex items-center gap-4 min-w-0">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#17161E] text-[#FFF9FC]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#3B384A]">Phone</p>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="block font-mono text-sm sm:text-base font-bold text-[#17161E] tabular-nums hover:underline truncate"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'Phone number', 'phone')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#17161E]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#17161E] hover:bg-[#EFE8FA] transition-colors shrink-0 cursor-pointer"
                aria-label="Copy phone number"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {PROFILE.linkedinUrl ? (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cute-lift group flex items-center justify-between gap-4 rounded-2xl bg-[#FFF9FC]/85 p-4 sm:p-5 shadow-[0_10px_24px_rgba(23,22,30,0.06)]"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#17161E] text-[#FFF9FC] transition-transform duration-200 group-hover:scale-105">
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#3B384A]">LinkedIn</p>
                    <p className="text-sm sm:text-base font-bold text-[#17161E] truncate">
                      {PROFILE.linkedinHandle}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#17161E] group-hover:underline shrink-0">
                  Connect →
                </span>
              </a>
            ) : (
              <div className="flex items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-[#FFF9FE]/75 bg-[#FFF9FC]/60 p-4 sm:p-5">
                <div className="flex items-center gap-4 min-w-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#17161E] text-[#FFF9FC]">
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#3B384A]">LinkedIn</p>
                    <p className="text-sm sm:text-base font-bold text-[#17161E] truncate">
                      {PROFILE.linkedinHandle}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#3B384A] shrink-0">URL Slot</span>
              </div>
            )}

            {PROFILE.githubUrl ? (
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cute-lift group flex items-center justify-between gap-4 rounded-2xl bg-[#FFF9FC]/85 p-4 sm:p-5 shadow-[0_10px_24px_rgba(23,22,30,0.06)]"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#17161E] text-[#FFF9FC] transition-transform duration-200 group-hover:scale-105">
                    <Github className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#3B384A]">GitHub &amp; Coding</p>
                    <p className="text-sm sm:text-base font-bold text-[#17161E] truncate">
                      LeetCode {PROFILE.leetcode} · CodeChef {PROFILE.codechef}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#17161E] group-hover:underline shrink-0">
                  Explore →
                </span>
              </a>
            ) : (
              <div className="flex items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-[#FFF9FE]/75 bg-[#FFF9FC]/60 p-4 sm:p-5">
                <div className="flex items-center gap-4 min-w-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#17161E] text-[#FFF9FC]">
                    <Github className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#3B384A]">GitHub &amp; Coding</p>
                    <p className="text-sm sm:text-base font-bold text-[#17161E] truncate">
                      LeetCode {PROFILE.leetcode} · CodeChef {PROFILE.codechef}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#3B384A] shrink-0">URL Slot</span>
              </div>
            )}
          </div>
        </div>

        {/* Quiet Footer */}
        <footer className="mt-14 pt-6 border-t border-[#17161E]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#23212E]">
          <p>© 2026 {PROFILE.name} · {PROFILE.location}</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#about" className="hover:underline">
              About
            </a>
            <a href="#skills" className="hover:underline">
              Skills
            </a>
            <a href="#projects" className="hover:underline">
              Projects
            </a>
            <a href="#research" className="hover:underline">
              Research
            </a>
            <a href="#credentials" className="hover:underline">
              Credentials
            </a>
            <a href="#top" className="hover:underline font-semibold">
              Back to top ↑
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
};
