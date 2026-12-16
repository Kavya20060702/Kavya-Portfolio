import React, { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
  onNavigateSection?: () => void;
}

const NAV_ITEMS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'skills', label: 'Skills' },
  { id: 'github', label: 'GitHub' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onOpenResume,
  onNavigateSection,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
    if (onNavigateSection) onNavigateSection();
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#C9AEF1]/94 backdrop-blur-md border-b border-[#17161E]/10'
          : 'bg-[#C9AEF1]/84 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      {/* Compositor-only scroll progress indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#17161E]/60 transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <div className="mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          onClick={handleNavClick}
          className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[#17161E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17161E] rounded-sm"
        >
          KAVYA SAI.
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-2.5 xl:gap-3.5 text-[12px] xl:text-[13px] font-medium text-[#2A2838]"
          aria-label="Primary"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={handleNavClick}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#17161E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17161E] rounded-sm ${
                  isActive ? 'text-[#17161E] font-semibold' : ''
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#17161E] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Resume Action + Responsive Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-lg bg-[#17161E] px-4 py-2 text-xs font-semibold text-[#FFF9FE] transition-transform duration-150 hover:bg-[#2A2838] hover:scale-[1.03] active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17161E]"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg text-[#17161E] hover:bg-[#17161E]/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#17161E]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Tablet / Mobile Clean Grid Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#17161E]/10 bg-[#EFE8FA] px-4 py-3 shadow-sm animate-card-pop"
        >
          <div className="mx-auto max-w-[1320px] grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavClick}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs sm:text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#17161E] text-[#FFF9FE]'
                      : 'text-[#17161E] hover:bg-[#C8ADF0]/35'
                  }`}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-xs opacity-65">
                    →
                  </span>
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
