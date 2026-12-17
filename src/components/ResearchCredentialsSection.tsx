import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  FileUp,
  FlaskConical,
  Pause,
  Play,
  Repeat,
  ShieldCheck,
  Sparkles,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATION_CATEGORIES,
  CertificationCredential,
  RESEARCH_ITEMS,
  ResearchItem,
} from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { Card, CardSwap, CardSwapHandle } from './CardSwap';
import { buildResearchCardTextureUrl, CircularGallery } from './CircularGallery';
import { CuteHeartAccent, FourPointStar } from './SparkleMotifs';

const ResearchPaperModal: React.FC<{
  item: ResearchItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}> = ({ item, onClose, onPrev, onNext }) => {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17161E]/65 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="research-paper-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-pop relative flex flex-col w-full max-w-4xl max-h-[88vh] rounded-2xl bg-[#FFF9FE] p-5 sm:p-7 text-[#17161E] shadow-2xl border border-[#D7C6F3]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#17161E]/10">
          <div>
            <p className="inline-flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#3B384A]">
              <FlaskConical className="h-3.5 w-3.5 text-[#17161E]" aria-hidden="true" />
              <span>{item.track}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#17161E]">{item.keyMetric}</span>
            </p>
            <h3
              id="research-paper-modal-title"
              className="mt-1 font-display text-lg sm:text-2xl font-extrabold leading-snug"
            >
              {item.title}
            </h3>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EFE8FA] text-[#17161E] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
              aria-label="Previous research item"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EFE8FA] text-[#17161E] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
              aria-label="Next research item"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EFE8FA] text-[#17161E] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
              aria-label="Close research details"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-5 flex-1 overflow-y-auto pr-1 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#23212E] leading-relaxed">
            <div className="rounded-xl bg-[#EFE8FA]/65 p-4 border border-[#D7C6F3]/80">
              <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#3B384A]">
                Research Problem Statement
              </h4>
              <p className="mt-1.5">{item.problemStatement}</p>
            </div>

            <div className="rounded-xl bg-[#EFE8FA]/65 p-4 border border-[#D7C6F3]/80">
              <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#3B384A]">
                Datasets Used
              </h4>
              <p className="mt-1.5">{item.datasetUsed}</p>
            </div>
          </div>

          <div className="rounded-xl bg-[#EFE8FA]/65 p-4 border border-[#D7C6F3]/80 text-sm text-[#23212E] leading-relaxed">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#3B384A]">
              Models &amp; Methodologies
            </h4>
            <p className="mt-1.5">{item.methodologySummary}</p>
            <p className="mt-2 font-mono text-xs text-[#3B384A]">
              {item.modelsAndMethods.join(' · ')}
            </p>
          </div>

          <div className="rounded-xl bg-[#EFE8FA]/65 p-4 border border-[#D7C6F3]/80">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#3B384A]">
              Experimental Results &amp; Findings
            </h4>
            <p className="mt-1.5 text-sm font-medium text-[#17161E] leading-relaxed">
              {item.experimentalResults}
            </p>
            <ul className="mt-2.5 space-y-1.5 text-xs text-[#23212E]">
              {item.keyFindings.map((finding) => (
                <li key={finding} className="flex items-start gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#17161E] shrink-0 mt-0.5 opacity-70" aria-hidden="true" />
                  <span>{finding}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="overflow-hidden rounded-xl border-2 border-dashed border-[#C8ADF0] bg-[#EFE8FA]/55 min-h-[240px]">
            {item.figureOrPaperUrl ? (
              <div className="flex flex-col h-[460px]">
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#FFF9FE] border-b border-[#D7C6F3]">
                  <span className="text-xs font-semibold text-[#17161E]">
                    Research Paper PDF Preview
                  </span>
                  <a
                    href={item.figureOrPaperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#17161E] hover:underline"
                  >
                    <span>Open Full Paper PDF</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
                <iframe
                  src={item.figureOrPaperUrl}
                  title={`${item.title} research paper`}
                  className="h-full w-full bg-white"
                />
              </div>
            ) : (
              <div className="flex h-[240px] w-full flex-col items-center justify-center p-6 text-center text-[#2D2B3D]">
                <FileUp className="h-8 w-8 mb-2.5 opacity-75" aria-hidden="true" />
                <p className="font-display text-base font-bold text-[#17161E]">
                  Research Paper PDF / Figure Embed Slot
                </p>
                <p className="mt-1.5 text-xs sm:text-sm text-[#3B384A] max-w-md leading-relaxed">
                  Paste a PDF file path or external paper link into{' '}
                  <span className="font-mono">figureOrPaperUrl</span> for{' '}
                  <span className="font-semibold text-[#17161E]">{item.shortLabel}</span> to preview
                  your research paper and figures here.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const ResearchSection: React.FC = () => {
  const { ref, isVisible } = useReveal();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const galleryItems = useMemo(
    () =>
      RESEARCH_ITEMS.map((item, idx) => ({
        image: item.paperPreviewImageUrl || buildResearchCardTextureUrl(item, idx),
        text: item.shortLabel,
      })),
    []
  );

  const selectedPaper =
    selectedIndex !== null && RESEARCH_ITEMS[selectedIndex] ? RESEARCH_ITEMS[selectedIndex] : null;

  return (
    <section
      id="research"
      className="relative overflow-hidden bg-[linear-gradient(155deg,#C8ADF0_0%,#D7C6F3_48%,#C9B0F1_100%)] py-16 sm:py-20 lg:py-24 border-t border-[#17161E]/8"
    >
      <FourPointStar size={26} twinkle className="absolute left-10 top-12 hidden sm:block" color="#FFF9FE" />
      <CuteHeartAccent size={18} color="#F7E3FC" className="absolute right-12 top-16 hidden sm:block" delay="0.6s" />

      <div
        ref={ref}
        className={`mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#2D2B3D] mb-2">
              Research, Case Studies &amp; Innovation
            </p>
            <h2
              className="font-display font-extrabold tracking-tight text-[#17161E] text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Applied AI Research &amp; Case Studies
            </h2>
            <p className="mt-3 text-base text-[#23212E] leading-relaxed">
              Authored research papers spanning Explainable Chest Radiograph Vision-Language Triage,
              Service-Oriented Smart Item Recovery, and HealthScope Public Health Analytics. Drag or
              scroll the orbital gallery, hover any card for 3D inspection, and click to read full
              embedded IEEE manuscripts.
            </p>
          </div>
          <p className="text-xs font-mono text-[#2D2B3D]">
            3D Orbital Carousel · 3s Auto-Glide · Hover to Enlarge
          </p>
        </div>

        {/* WebGL CircularGallery Showcase Stage with Solar Orbital Backdrop */}
        <div className="relative mt-8 h-[430px] sm:h-[520px] w-full overflow-hidden rounded-3xl border-2 border-[#FFF9FE]/75 bg-[radial-gradient(circle_at_50%_58%,rgba(255,249,254,0.9)_0%,rgba(239,232,250,0.48)_42%,rgba(200,173,240,0.22)_100%)] shadow-[0_24px_60px_rgba(23,22,30,0.14)]">
          {/* Subtle Concentric Orbital Rings ("Planets around Sun") */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
          >
            <div className="animate-orbit-ring h-[460px] w-[460px] rounded-full border border-dashed border-[#FFF9FE]/70" />
            <div className="absolute h-[290px] w-[290px] rounded-full border border-[#FFF9FE]/55" />
          </div>

          <CircularGallery
            items={galleryItems}
            bend={3.2}
            textColor="#17161E"
            borderRadius={0.07}
            font="700 28px Outfit, sans-serif"
            scrollSpeed={2.2}
            scrollEase={0.045}
            autoStepMs={3000}
            onSelectIndex={(idx) => setSelectedIndex(idx % RESEARCH_ITEMS.length)}
          />
        </div>

        {/* Quick-Inspect Study Buttons (Opens Full Research Details & Paper Embed Modal) */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {RESEARCH_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="cute-lift inline-flex items-center gap-2 rounded-xl bg-[#FFF9FE]/90 px-4 py-2 text-xs font-semibold text-[#17161E] border border-[#FFF9FE] shadow-[0_6px_18px_rgba(23,22,30,0.08)] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{item.shortLabel}</span>
            </button>
          ))}
        </div>
      </div>

      <ResearchPaperModal
        item={selectedPaper}
        onClose={() => setSelectedIndex(null)}
        onPrev={() =>
          setSelectedIndex((prev) =>
            prev === null ? null : (prev - 1 + RESEARCH_ITEMS.length) % RESEARCH_ITEMS.length
          )
        }
        onNext={() =>
          setSelectedIndex((prev) =>
            prev === null ? null : (prev + 1) % RESEARCH_ITEMS.length
          )
        }
      />
    </section>
  );
};

interface FlattenedCert extends CertificationCredential {
  categoryName: string;
}

const CertificateSealPlaque: React.FC<{ cert: FlattenedCert }> = ({ cert }) => (
  <div className="relative flex h-full w-full flex-col justify-between bg-[linear-gradient(135deg,#FFF9FE_0%,#EFE8FA_55%,#E2D3FA_100%)] p-4 text-[#17161E]">
    <div className="flex items-center justify-between text-[10px] font-mono text-[#3B384A] uppercase tracking-wider">
      <span>{cert.issuer}</span>
      <span>Verified Track</span>
    </div>
    <div className="my-auto text-center px-2">
      <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#17161E] text-[#FFF9FE] shadow-xs">
        <Award className="h-4 w-4 cute-icon-wiggle" aria-hidden="true" />
      </div>
      <p className="font-display text-xs sm:text-sm font-bold text-[#17161E] leading-snug line-clamp-2">
        {cert.title}
      </p>
      <p className="mt-1 text-[10px] text-[#3B384A]">Awarded to P. Kavya Sai</p>
    </div>
    <div className="flex items-center justify-between border-t border-[#17161E]/10 pt-1.5 text-[10px] font-mono text-[#3B384A]">
      <span>{cert.categoryName}</span>
      <span>2025–2026</span>
    </div>
  </div>
);

const CertificateLightboxModal: React.FC<{
  cert: FlattenedCert | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasMultiple: boolean;
}> = ({ cert, onClose, onPrev, onNext, hasMultiple }) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    if (!cert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowLeft') onPrev();
      if (hasMultiple && e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cert, onClose, onPrev, onNext, hasMultiple]);

  if (!cert) return null;
  const hasImage = Boolean(cert.imageUrl) && !imgFailed;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17161E]/65 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-pop relative w-full max-w-2xl rounded-2xl bg-[#FFF9FE] p-5 sm:p-7 text-[#17161E] shadow-2xl border border-[#D7C6F3]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#17161E]/10">
          <div>
            <p className="text-xs font-semibold text-[#3B384A]">
              {cert.issuer} · {cert.categoryName}
            </p>
            <h3 id="cert-modal-title" className="mt-1 font-display text-lg sm:text-xl font-extrabold">
              {cert.title}
            </h3>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={onPrev}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EFE8FA] text-[#17161E] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
                  aria-label="Previous certificate"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EFE8FA] text-[#17161E] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
                  aria-label="Next certificate"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EFE8FA] text-[#17161E] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
              aria-label="Close certificate preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#D7C6F3] bg-[#EFE8FA]">
          {hasImage ? (
            <img
              src={cert.imageUrl}
              alt={`${cert.title} full certificate`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-contain bg-[#FAF6FF]"
            />
          ) : (
            <CertificateSealPlaque cert={cert} />
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-[#23212E]">{cert.focus}</p>
          {cert.credentialUrl && (
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#17161E] px-4 py-2 text-xs font-semibold text-[#FFF9FE] hover:bg-[#2A2838] transition-colors shrink-0"
            >
              <span>Verify Credential</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const CardSwapSlideImage: React.FC<{ cert: FlattenedCert }> = ({ cert }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [cert.imageUrl]);

  if (cert.imageUrl && !failed) {
    return (
      <img
        src={cert.imageUrl}
        alt={`${cert.title} certificate by ${cert.issuer}`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain bg-[#FAF6FF] p-1"
      />
    );
  }

  return <CertificateSealPlaque cert={cert} />;
};

export const CredentialsAndAchievementsSection: React.FC = () => {
  const { ref, isVisible } = useReveal();
  const cardSwapRef = useRef<CardSwapHandle>(null);
  const [autoPlay, setAutoPlay] = useState(true);
  const [activeSwapIndex, setActiveSwapIndex] = useState(0);
  const [inspectedIndex, setInspectedIndex] = useState<number | null>(null);
  const [deckMetrics, setDeckMetrics] = useState({
    width: 640,
    height: 460,
    cardDistance: 44,
    verticalDistance: 38,
  });

  useEffect(() => {
    const updateDeck = () => {
      if (window.innerWidth < 640) {
        setDeckMetrics({ width: 320, height: 240, cardDistance: 18, verticalDistance: 18 });
      } else if (window.innerWidth < 1024) {
        setDeckMetrics({ width: 520, height: 380, cardDistance: 32, verticalDistance: 30 });
      } else if (window.innerWidth < 1280) {
        setDeckMetrics({ width: 580, height: 420, cardDistance: 38, verticalDistance: 34 });
      } else {
        setDeckMetrics({ width: 650, height: 465, cardDistance: 44, verticalDistance: 38 });
      }
    };
    updateDeck();
    window.addEventListener('resize', updateDeck);
    return () => window.removeEventListener('resize', updateDeck);
  }, []);

  // Deduplicated flat list of verified credentials across all institutions (no category tabs)
  const visibleCards: FlattenedCert[] = useMemo(() => {
    const seen = new Set<string>();
    const list: FlattenedCert[] = [];
    CERTIFICATION_CATEGORIES.forEach((category) => {
      category.credentials.forEach((cred) => {
        const key = cred.imageUrl || `${cred.issuer}::${cred.title}`;
        if (!seen.has(key)) {
          seen.add(key);
          list.push({
            ...cred,
            categoryName: category.name,
          });
        }
      });
    });
    return list;
  }, []);

  const handleActiveSwapChange = useCallback((idx: number) => {
    setActiveSwapIndex(idx);
  }, []);

  const activeCert = visibleCards[activeSwapIndex] ?? visibleCards[0];
  const inspectedCert =
    inspectedIndex !== null && visibleCards[inspectedIndex] ? visibleCards[inspectedIndex] : null;

  return (
    <section
      id="credentials"
      className="relative overflow-hidden bg-[#EFE8FA] py-16 sm:py-20 lg:py-24 border-t border-[#17161E]/8"
    >
      <FourPointStar size={24} className="absolute right-10 top-12 hidden sm:block" color="#C8ADF0" />
      <FourPointStar size={20} twinkle className="absolute left-12 bottom-16 hidden sm:block" color="#C8ADF0" delay="0.9s" />

      <div
        ref={ref}
        className={`mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* 11. Certifications & Courses — GSAP 3D CardSwap Slideshow */}
        <div id="certifications" className="scroll-mt-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#3B384A] mb-2">
              11. Certifications &amp; Courses
            </p>
            <h2
              className="font-display font-extrabold tracking-tight text-[#17161E] text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Verified Credentials Across Institutions
            </h2>
            <p className="mt-2 text-base text-[#23212E] leading-relaxed">
              Interactive GSAP 3D card-swap slideshow showcasing verified credentials across AWS,
              Microsoft, Duke University, ISRO, Packt, University of Michigan, Google Cloud, and
              Princeton University.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Active Certificate Spotlight & Slideshow Controls */}
            {activeCert && (
              <div className="lg:col-span-4 rounded-3xl bg-[#FFF9FE] p-6 sm:p-7 shadow-[0_18px_44px_rgba(116,86,168,0.12)] border border-[#D7C6F3] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#3B384A]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#17161E]">
                      <ShieldCheck className="h-4 w-4 cute-icon-wiggle" aria-hidden="true" />
                      <span>{activeCert.issuer}</span>
                    </span>
                    <span className="font-mono font-bold text-[#17161E] tabular-nums">
                      {String(activeSwapIndex + 1).padStart(2, '0')} /{' '}
                      {String(visibleCards.length).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl sm:text-2xl font-extrabold text-[#17161E] leading-snug">
                    {activeCert.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#23212E] leading-relaxed">
                    {activeCert.focus}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#17161E]/10 space-y-4">
                  {/* Primary Actions: Inspect Full Preview & Verify */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setInspectedIndex(activeSwapIndex)}
                      className="cute-lift inline-flex items-center gap-1.5 rounded-xl bg-[#17161E] px-4 py-2 text-xs font-semibold text-[#FFF9FE] hover:bg-[#2A2838] transition-colors cursor-pointer"
                    >
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Inspect Certificate</span>
                    </button>

                    {activeCert.credentialUrl && (
                      <a
                        href={activeCert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cute-lift inline-flex items-center gap-1.5 rounded-xl bg-[#EFE8FA] border border-[#D7C6F3] px-4 py-2 text-xs font-semibold text-[#17161E] hover:bg-[#C8ADF0]/35 transition-colors"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  {/* Slideshow & Swap Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => cardSwapRef.current?.prev()}
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFE8FA] border border-[#D7C6F3] text-[#17161E] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
                        aria-label="Previous certificate card"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => cardSwapRef.current?.next()}
                        className="inline-flex items-center gap-1.5 h-9 rounded-xl bg-[#EFE8FA] border border-[#D7C6F3] px-3 text-xs font-semibold text-[#17161E] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
                        aria-label="Swap to next certificate card"
                      >
                        <Repeat className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Swap Card</span>
                        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setAutoPlay((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 h-9 rounded-xl bg-[#EFE8FA] border border-[#D7C6F3] px-3 text-xs font-semibold text-[#17161E] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
                        aria-label={autoPlay ? 'Pause certificate slideshow' : 'Play certificate slideshow'}
                      >
                        {autoPlay ? (
                          <>
                            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Pause</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Auto-Slide</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <p className="text-[11px] font-mono text-[#3B384A]">
                    Hover deck to pause · Click any card to swap
                  </p>
                </div>
              </div>
            )}

            {/* Right Column: Enlarged GSAP CardSwap Perspective Stack */}
            <div className="lg:col-span-8 flex items-center justify-center pt-16 pb-16 sm:pt-24 sm:pb-24 min-h-[360px] sm:min-h-[540px] xl:min-h-[600px]">
              <CardSwap
                ref={cardSwapRef}
                width={deckMetrics.width}
                height={deckMetrics.height}
                cardDistance={deckMetrics.cardDistance}
                verticalDistance={deckMetrics.verticalDistance}
                delay={4200}
                autoPlay={autoPlay}
                pauseOnHover={true}
                swapOnClick={true}
                skewAmount={3}
                easing="elastic"
                onActiveIndexChange={handleActiveSwapChange}
              >
                {visibleCards.map((cert, idx) => (
                  <Card
                    key={`${cert.issuer}-${cert.title}`}
                    className="overflow-hidden cursor-pointer group border-2 border-[#D7C6F3] bg-[#FFF9FE]"
                  >
                    <div className="flex h-full w-full flex-col justify-between">
                      <div className="relative flex-1 overflow-hidden bg-[#FAF6FF]">
                        <CardSwapSlideImage cert={cert} />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setInspectedIndex(idx);
                          }}
                          className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg bg-[#17161E]/85 px-2.5 py-1 text-[11px] font-semibold text-[#FFF9FE] opacity-90 hover:opacity-100 transition-opacity cursor-pointer"
                          aria-label={`Zoom ${cert.title}`}
                        >
                          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Zoom</span>
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-3 border-t border-[#D7C6F3]/80 bg-[#FFF9FE] px-4 py-2">
                        <div className="min-w-0">
                          <p className="text-[10px] font-mono font-semibold text-[#3B384A] truncate">
                            {cert.issuer}
                          </p>
                          <p className="font-display text-xs sm:text-sm font-bold text-[#17161E] truncate">
                            {cert.title}
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] font-semibold text-[#3B384A] group-hover:text-[#17161E]">
                          Click to swap →
                        </span>
                      </div>
                    </div>
                  </Card>
                ))}
              </CardSwap>
            </div>
          </div>
        </div>

        {/* Achievements & Leadership */}
        <div id="achievements" className="mt-16 pt-12 border-t border-[#17161E]/10 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-7">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#3B384A] mb-1">
                Milestones
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#17161E]">
                Achievements &amp; Leadership
              </h3>
            </div>
            <p className="text-sm text-[#2D2B3D]">
              Hackathon leadership, competitive programming, and academic distinctions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ACHIEVEMENTS.map((ach, idx) => (
              <div
                key={ach.title}
                style={{ transitionDelay: `${idx * 70}ms` }}
                className="stagger-child cute-lift cert-sheen group rounded-2xl bg-[#FFF9FE] p-5 sm:p-6 shadow-[0_12px_28px_rgba(116,86,168,0.09)] border border-[#D7C6F3]/80 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#3B384A]">
                    <span className="inline-flex items-center gap-1.5">
                      {ach.category === 'Academic Achievements' ? (
                        <BookOpen className="h-3.5 w-3.5 cute-icon-wiggle" aria-hidden="true" />
                      ) : (
                        <Award className="h-3.5 w-3.5 cute-icon-wiggle" aria-hidden="true" />
                      )}
                      <span>{ach.category}</span>
                    </span>
                    <span className="font-mono font-bold text-[#17161E] tabular-nums">
                      {ach.metric}
                    </span>
                  </div>
                  <h4 className="mt-2.5 font-display text-base sm:text-lg font-bold text-[#17161E]">
                    {ach.title}
                  </h4>
                  <p className="mt-2 text-sm text-[#23212E] leading-relaxed">{ach.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CertificateLightboxModal
        cert={inspectedCert}
        onClose={() => setInspectedIndex(null)}
        hasMultiple={visibleCards.length > 1}
        onPrev={() =>
          setInspectedIndex((prev) =>
            prev === null ? null : (prev - 1 + visibleCards.length) % visibleCards.length
          )
        }
        onNext={() =>
          setInspectedIndex((prev) => (prev === null ? null : (prev + 1) % visibleCards.length))
        }
      />
    </section>
  );
};
