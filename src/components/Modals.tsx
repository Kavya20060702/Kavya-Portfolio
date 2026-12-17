import React, { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { PROFILE, ProjectItem, RESUME_URL } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17161E]/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-pop relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FFF9FE] p-6 sm:p-8 text-[#17161E] shadow-2xl border border-[#D7C6F3]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#3B384A]">
              {project.category} · {project.metricLabel}:{' '}
              <span className="font-mono text-[#17161E]">{project.metricValue}</span>
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold text-[#17161E]"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFE8FA] text-[#17161E] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
            aria-label="Close project details"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm sm:text-base text-[#23212E] leading-relaxed">
          {project.summary}
        </p>

        {/* Architecture Flow Strip */}
        <div className="mt-6 rounded-xl bg-[#EFE8FA] p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#3B384A] mb-3">
            System Pipeline
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {project.architectureNodes.map((node, index) => (
              <div
                key={node}
                className="rounded-lg bg-[#FFF9FC] p-2.5 text-center shadow-xs"
              >
                <span className="font-mono text-[10px] text-[#3B384A] block">0{index + 1}</span>
                <span className="text-xs font-semibold text-[#17161E]">{node}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <h4 className="font-display text-sm font-bold text-[#17161E]">
            Implementation Highlights
          </h4>
          <ul className="mt-2.5 space-y-2 text-sm text-[#23212E] leading-relaxed">
            {project.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 rounded-full bg-[#17161E] shrink-0"
                  aria-hidden="true"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-4 border-t border-[#17161E]/12 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs text-[#3B384A]">{project.stack.join(' · ')}</p>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#17161E] px-4 py-2 text-xs font-semibold text-[#FFF9FC] hover:bg-[#2A2838] transition-colors"
          >
            <span>GitHub Profile</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17161E]/65 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-pop relative flex flex-col w-full max-w-4xl h-[86vh] rounded-2xl bg-[#FFF9FE] p-4 sm:p-6 text-[#17161E] shadow-2xl border border-[#D7C6F3]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#17161E]/12">
          <div>
            <h3 id="resume-modal-title" className="font-display text-lg font-bold">
              {PROFILE.name} — Master Resume
            </h3>
            <p className="text-xs text-[#3B384A]">
              {PROFILE.degree} · CGPA {PROFILE.cgpa}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={RESUME_URL}
              download="P_KAVYA_SAI_MASTER_RESUME.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-[#17161E] px-4 py-2 text-xs font-semibold text-[#FFF9FE] hover:bg-[#2A2838] transition-colors"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EFE8FA] text-[#17161E] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
              aria-label="Close resume viewer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-4 flex-1 overflow-hidden rounded-xl border border-[#17161E]/12 bg-white">
          <iframe
            src={RESUME_URL}
            title="P. Kavya Sai Resume PDF"
            className="h-full w-full"
          />
        </div>
      </div>
    </div>
  );
};
