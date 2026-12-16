import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  FileUp,
  FlaskConical,
  LayoutGrid,
  Pause,
  Play,
  Presentation,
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
              <div className="flex flex-col h-[380px]">
                <div className="flex items-center justify-between px-4 py-2 bg-[#FFF9FE] border-b border-[#D7C6F3]">
                  <span className="text-xs font-semibold text-[#17161E]">
                    Research Paper / Figure Preview
                  </span>
                  <a
                    href={item.figureOrPaperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#17161E] hover:underline"
                  >
                    <span>Open External Paper</span>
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
              Unified Research &amp; Case Study showcase across Chest X-Ray AI, HealthScope RAG,
              Agentic Guardrails, and TaxSmart AI. Drag or scroll the orbital gallery, hover any
              card for 3D inspection, and click to read full methodologies and paper slots.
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

const CertificateCard: React.FC<{
  cert: FlattenedCert;
  index: number;
  slideDirection?: 'next' | 'prev' | 'pop';
  onInspect: (cert: FlattenedCert) => void;
}> = ({ cert, index, slideDirection = 'pop', onInspect }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const hasImage = Boolean(cert.imageUrl) && !imgFailed;

  const animClass =
    slideDirection === 'next'
      ? 'animate-slide-next'
      : slideDirection === 'prev'
        ? 'animate-slide-prev'
        : 'animate-card-pop';

  return (
    <article
      style={{ animationDelay: `${Math.min(index * 55, 240)}ms` }}
      className={`${animClass} cute-lift cert-sheen group flex flex-col justify-between rounded-2xl bg-[#FFF9FE] p-4 sm:p-5 shadow-[0_12px_28px_rgba(116,86,168,0.1)] border border-[#D7C6F3]/85`}
    >
      <div>
        {/* Certificate Preview Frame (Click to Zoom / Inspect) */}
        <button
          type="button"
          onClick={() => onInspect(cert)}
          className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#D7C6F3] bg-[#EFE8FA] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#17161E]"
          aria-label={`Inspect ${cert.title} certificate`}
        >
          {hasImage ? (
            <img
              src={cert.imageUrl}
              alt={`${cert.title} certificate by ${cert.issuer}`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            />
          ) : (
            <CertificateSealPlaque cert={cert} />
          )}

          <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg bg-[#17161E]/85 px-2.5 py-1 text-[10px] font-semibold text-[#FFF9FE] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <ZoomIn className="h-3 w-3" aria-hidden="true" />
            <span>Preview</span>
          </span>
        </button>

        {/* Unboxed Issuer & Category Metadata */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#3B384A]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#17161E] shrink-0 cute-icon-wiggle" aria-hidden="true" />
          <span className="font-semibold text-[#17161E]">{cert.issuer}</span>
          <span aria-hidden="true">·</span>
          <span>{cert.categoryName}</span>
        </div>

        {/* Certificate Name */}
        <h3 className="mt-1.5 font-display text-base sm:text-lg font-bold text-[#17161E] leading-snug">
          {cert.title}
        </h3>

        {/* Little Detail About the Certificate */}
        <p className="mt-1.5 text-sm text-[#23212E] leading-relaxed">{cert.focus}</p>
      </div>

      {/* Action Row */}
      <div className="mt-4 pt-3 border-t border-[#17161E]/10 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onInspect(cert)}
          className="text-xs font-semibold text-[#17161E] hover:underline cursor-pointer"
        >
          Inspect Certificate
        </button>

        {cert.credentialUrl ? (
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#3B384A] hover:text-[#17161E] transition-colors"
          >
            <span>Verify</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : (
          <span className="font-mono text-[11px] text-[#3B384A]">Link Slot</span>
        )}
      </div>
    </article>
  );
};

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

export const CredentialsAndAchievementsSection: React.FC = () => {
  const { ref, isVisible } = useReveal();
  const [selectedCertCat, setSelectedCertCat] = useState<string>('all');
  const [certViewMode, setCertViewMode] = useState<'slideshow' | 'grid'>('slideshow');
  const [pageIndex, setPageIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [cardsPerSlide, setCardsPerSlide] = useState(3);
  const [inspectedIndex, setInspectedIndex] = useState<number | null>(null);

  useEffect(() => {
    const updateCardsPerSlide = () => {
      if (window.innerWidth >= 1024) setCardsPerSlide(3);
      else if (window.innerWidth >= 640) setCardsPerSlide(2);
      else setCardsPerSlide(1);
    };
    updateCardsPerSlide();
    window.addEventListener('resize', updateCardsPerSlide);
    return () => window.removeEventListener('resize', updateCardsPerSlide);
  }, []);

  const visibleCategories =
    selectedCertCat === 'all'
      ? CERTIFICATION_CATEGORIES
      : CERTIFICATION_CATEGORIES.filter((cat) => cat.id === selectedCertCat);

  const visibleCards: FlattenedCert[] = visibleCategories.flatMap((category) =>
    category.credentials.map((cred) => ({
      ...cred,
      categoryName: category.name,
    }))
  );

  const totalPages = Math.max(1, Math.ceil(visibleCards.length / cardsPerSlide));
  const safePageIndex = pageIndex % totalPages;

  useEffect(() => {
    setPageIndex(0);
    setInspectedIndex(null);
  }, [selectedCertCat, cardsPerSlide]);

  useEffect(() => {
    if (certViewMode !== 'slideshow' || !autoPlay || isHoverPaused || totalPages <= 1) return;
    const timer = window.setInterval(() => {
      setSlideDirection('next');
      setPageIndex((prev) => (prev + 1) % totalPages);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [certViewMode, autoPlay, isHoverPaused, totalPages]);

  const slideStart = safePageIndex * cardsPerSlide;
  const slideCards = visibleCards.slice(slideStart, slideStart + cardsPerSlide);

  const handleNextPage = () => {
    setSlideDirection('next');
    setPageIndex((prev) => (prev + 1) % totalPages);
  };

  const handlePrevPage = () => {
    setSlideDirection('prev');
    setPageIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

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
        className={`mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* 11. Certifications & Courses — Interactive Card Slideshow & Grid */}
        <div id="certifications" className="scroll-mt-20">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#3B384A] mb-2">
                11. Certifications &amp; Courses
              </p>
              <h2
                className="font-display font-extrabold tracking-tight text-[#17161E] text-balance"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
              >
                Verified Credentials Across Institutions
              </h2>
              <p className="mt-2 text-base text-[#23212E] max-w-2xl leading-relaxed">
                Slide through verified certificates or click any card to inspect full previews—featuring
                ISRO, Microsoft, Princeton University, Packt, Duke University, University of Michigan,
                AWS, and Google Cloud.
              </p>
            </div>

            {/* Slideshow / All Grid View Switcher */}
            <div
              className="inline-flex items-center gap-1 rounded-xl bg-[#FFF9FE] border border-[#D7C6F3] p-1 self-start lg:self-end shrink-0"
              role="group"
              aria-label="Switch certifications display mode"
            >
              <button
                type="button"
                onClick={() => setCertViewMode('slideshow')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 cursor-pointer ${
                  certViewMode === 'slideshow'
                    ? 'bg-[#17161E] text-[#FFF9FE]'
                    : 'text-[#17161E] hover:bg-[#EFE8FA]'
                }`}
              >
                <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Slideshow</span>
              </button>
              <button
                type="button"
                onClick={() => setCertViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 cursor-pointer ${
                  certViewMode === 'grid'
                    ? 'bg-[#17161E] text-[#FFF9FE]'
                    : 'text-[#17161E] hover:bg-[#EFE8FA]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All Cards</span>
              </button>
            </div>
          </div>

          {/* 6-Category Filter Bar */}
          <div
            className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#C8ADF0]/35 p-1"
            role="group"
            aria-label="Filter certifications by category"
          >
            <button
              type="button"
              onClick={() => setSelectedCertCat('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCertCat === 'all'
                  ? 'bg-[#17161E] text-[#FFF9FE] shadow-xs'
                  : 'text-[#17161E] hover:bg-[#FFF9FE]/60'
              }`}
            >
              All Categories
            </button>
            {CERTIFICATION_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCertCat(cat.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCertCat === cat.id
                    ? 'bg-[#17161E] text-[#FFF9FE] shadow-xs'
                    : 'text-[#17161E] hover:bg-[#FFF9FE]/60'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {certViewMode === 'slideshow' ? (
            <div
              className="mt-8"
              onMouseEnter={() => setIsHoverPaused(true)}
              onMouseLeave={() => setIsHoverPaused(false)}
            >
              {/* Animated Slideshow Track */}
              <div
                key={`${selectedCertCat}-${safePageIndex}`}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {slideCards.map((cert, index) => {
                  const globalIdx = slideStart + index;
                  return (
                    <CertificateCard
                      key={`${cert.categoryName}-${cert.issuer}-${cert.title}`}
                      cert={cert}
                      index={index}
                      slideDirection={slideDirection}
                      onInspect={() => setInspectedIndex(globalIdx)}
                    />
                  );
                })}
              </div>

              {/* Slideshow Controls & Progress Dots */}
              {totalPages > 1 && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrevPage}
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF9FE] border border-[#D7C6F3] text-[#17161E] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
                      aria-label="Previous certificates slide"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextPage}
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF9FE] border border-[#D7C6F3] text-[#17161E] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
                      aria-label="Next certificates slide"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setAutoPlay((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFF9FE] border border-[#D7C6F3] px-3 py-2 text-xs font-semibold text-[#17161E] hover:bg-[#17161E] hover:text-[#FFF9FE] transition-colors cursor-pointer"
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
                    <span className="ml-1 font-mono text-xs font-semibold text-[#3B384A] tabular-nums">
                      Slide {safePageIndex + 1} / {totalPages}
                    </span>
                  </div>

                  <div className="flex items-center gap-2" role="tablist" aria-label="Certificate slideshow pages">
                    {Array.from({ length: totalPages }).map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        role="tab"
                        aria-selected={idx === safePageIndex}
                        aria-label={`Certificate slide ${idx + 1}`}
                        onClick={() => {
                          setSlideDirection(idx >= safePageIndex ? 'next' : 'prev');
                          setPageIndex(idx);
                        }}
                        className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                          idx === safePageIndex
                            ? 'w-7 bg-[#17161E]'
                            : 'w-2.5 bg-[#17161E]/25 hover:bg-[#17161E]/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Full Grid View */
            <div
              key={`${selectedCertCat}-grid`}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visibleCards.map((cert, index) => (
                <CertificateCard
                  key={`${cert.categoryName}-${cert.issuer}-${cert.title}`}
                  cert={cert}
                  index={index}
                  onInspect={() => setInspectedIndex(index)}
                />
              ))}
            </div>
          )}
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
