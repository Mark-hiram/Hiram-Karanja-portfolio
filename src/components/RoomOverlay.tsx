import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowLeft, Image as ImageIcon, Layers, Printer } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  CertificateItem,
  DOORS,
  DoorId,
  GALLERY_ITEMS,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { hasPlaceholder, validText } from '../utils/placeholders';
import { triggerPrint } from '../utils/print';
import { CertificatesManager } from './CertificatesManager';
import { GalleryPlate } from './GalleryPlate';
import { ProjectStackDeck } from './ProjectStackDeck';

interface RoomOverlayProps {
  activeRoom: DoorId | null;
  onClose: () => void;
  onSelectGalleryItem: (index: number) => void;
  certificates: CertificateItem[];
}

export function RoomOverlay({
  activeRoom,
  onClose,
  onSelectGalleryItem,
  certificates,
}: RoomOverlayProps) {
  const { lang, setLang, t } = useLanguage();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const backButtonRef = useRef<HTMLButtonElement>(null);
  const isClosingRef = useRef(false);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleCloseWithTransition = useCallback(() => {
    if (isClosingRef.current) return;

    if (prefersReducedMotion() || !contentRef.current) {
      onClose();
      return;
    }

    isClosingRef.current = true;
    gsap.to(contentRef.current, {
      opacity: 0,
      scale: 0.94,
      duration: 0.26,
      ease: 'power2.in',
      onComplete: () => {
        isClosingRef.current = false;
        onClose();
      },
    });
  }, [onClose]);

  useEffect(() => {
    if (!activeRoom) return;
    isClosingRef.current = false;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (!prefersReducedMotion() && contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, scale: 0.96 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.35,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }

    backButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.querySelector('[data-project-detail-modal]')) return;
        handleCloseWithTransition();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeRoom, handleCloseWithTransition]);

  if (!activeRoom) return null;

  const doorMeta = DOORS.find((d) => d.id === activeRoom)!;
  const doorText = t.doors.items[activeRoom];

  const visibleGalleryItems = GALLERY_ITEMS.filter((item) => {
    const gItem = t.gallery.items[item.id];
    const title = gItem?.title ?? item.title;
    if (hasPlaceholder(title)) return false;
    if (item.kind === 'photo' && (!item.image || hasPlaceholder(item.image))) {
      return false;
    }
    return true;
  });

  return (
    <div
      ref={scrollContainerRef}
      data-room-overlay="true"
      role="dialog"
      aria-modal="true"
      aria-label={
        activeRoom === 'projects' ? t.projects.pageHeading : doorText.label
      }
      className="fixed inset-0 z-50 overflow-y-auto bg-[#F7F8FA] text-[#12161F] print:static print:inset-auto print:overflow-visible print:bg-white print:text-[#12161F] dark:bg-[#0B0E14] dark:text-[#F1F4F9]"
    >
      <div
        ref={contentRef}
        className="mx-auto max-w-6xl px-4 pb-24 pt-6 print:px-0 print:pb-6 print:pt-2 sm:px-6 sm:pb-28 sm:pt-10"
      >
        {/* Top Bar with Language Switcher & Room Number (leaves space on right for PullCordThemeSwitch) */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#D4DBE4] pb-5 pr-14 print:mb-6 print:pr-0 print:border-[#CBD5E1] sm:pr-20 dark:border-[#263042]">
          <div className="font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
            {t.doors.roomLabel} {doorMeta.plateNumber} ·{' '}
            {activeRoom === 'projects' ? t.projects.pageHeading : doorText.label}
          </div>

          <div className="print:hidden flex items-center gap-2.5">
            <button
              type="button"
              onClick={triggerPrint}
              aria-label={t.nav.printPortfolio}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4DBE4] bg-white px-3 py-1.5 text-xs font-semibold text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:hover:bg-[#1B2230]"
            >
              <Printer aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{t.nav.printPortfolio}</span>
            </button>

            <div
              role="group"
              aria-label={t.nav.langSwitchLabel}
              className="flex items-center rounded-lg border border-[#D4DBE4] bg-[#EEF1F5] p-0.5 shrink-0 dark:border-[#263042] dark:bg-[#141923]"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`min-h-[30px] cursor-pointer rounded-md px-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1D4ED8] ${
                  lang === 'en'
                    ? 'bg-white text-[#12161F] shadow-xs dark:bg-[#1B2230] dark:text-[#F1F4F9]'
                    : 'text-[#556070] hover:text-[#12161F] dark:text-[#94A3B8] dark:hover:text-[#F1F4F9]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('sw')}
                aria-pressed={lang === 'sw'}
                className={`min-h-[30px] cursor-pointer rounded-md px-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1D4ED8] ${
                  lang === 'sw'
                    ? 'bg-white text-[#12161F] shadow-xs dark:bg-[#1B2230] dark:text-[#F1F4F9]'
                    : 'text-[#556070] hover:text-[#12161F] dark:text-[#94A3B8] dark:hover:text-[#F1F4F9]'
                }`}
              >
                SW
              </button>
            </div>
          </div>
        </div>

        {/* Room Heading */}
        {activeRoom === 'projects' ? (
          <div className="mb-10 max-w-2xl">
            <h1 className="font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {t.projects.pageHeading}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#556070] sm:text-lg dark:text-[#94A3B8]">
              {t.projects.pageIntro}
            </p>
          </div>
        ) : (
          <div className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {doorText.label}
            </h2>
            <p className="mt-2 text-base text-[#556070] dark:text-[#94A3B8]">
              {doorText.summary}
            </p>
          </div>
        )}

        {/* Room Content */}
        {activeRoom === 'projects' && (
          <ProjectStackDeck
            projects={PROJECTS}
            scrollContainerRef={scrollContainerRef}
            baseTopOffset={20}
          />
        )}

        {activeRoom === 'skills' && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SKILL_GROUPS.map((group) => {
              const gText = t.skills.groups[group.id] ?? group;
              return (
                <div
                  key={group.id}
                  className="rounded-2xl border border-[#D4DBE4] bg-white p-6 dark:border-[#263042] dark:bg-[#141923]"
                >
                  <div className="flex items-center gap-2 text-[#1D4ED8] dark:text-[#4F83FF]">
                    <Layers aria-hidden="true" className="h-4 w-4" />
                    <h3 className="font-display text-lg font-bold text-[#12161F] dark:text-[#F1F4F9]">
                      {gText.domain}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-[#556070] dark:text-[#94A3B8]">
                    {gText.subtitle}
                  </p>

                  <ul className="mt-5 divide-y divide-[#EEF1F5] dark:divide-[#263042]">
                    {gText.items.map((item) => (
                      <li key={item.name} className="py-3 first:pt-0 last:pb-0">
                        <div className="text-sm font-semibold">{item.name}</div>
                        <div className="font-mono-tabular mt-0.5 text-xs text-[#556070] dark:text-[#94A3B8]">
                          {item.context}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}

        {activeRoom === 'gallery' && (
          <div
            className={`grid grid-cols-1 gap-6 ${
              visibleGalleryItems.length === 4
                ? 'sm:grid-cols-2'
                : 'sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {visibleGalleryItems.map((item, idx) => {
              const gItem = t.gallery.items[item.id];
              const title = gItem?.title ?? item.title;
              const caption = validText(gItem?.caption ?? item.caption);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectGalleryItem(idx)}
                  className="group cursor-pointer overflow-hidden rounded-xl border border-[#D4DBE4] bg-white text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#1D4ED8] dark:border-[#263042] dark:bg-[#141923]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EEF1F5] dark:bg-[#1B2230]">
                    {item.kind === 'photo' && item.image ? (
                      <img
                        src={item.image}
                        alt={title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <GalleryPlate variant={item.plateVariant || 'fourier'} />
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold">{title}</span>
                      <ImageIcon
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#556070] dark:text-[#94A3B8]"
                      />
                    </div>
                    {caption && (
                      <p className="mt-1 text-xs text-[#556070] dark:text-[#94A3B8]">
                        {caption}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {activeRoom === 'certificates' && (
          <CertificatesManager certificates={certificates} />
        )}
      </div>

      {/* Floating "Back to the doors" pill at bottom left */}
      <button
        ref={backButtonRef}
        type="button"
        onClick={handleCloseWithTransition}
        style={{
          left: 'calc(env(safe-area-inset-left, 0px) + 1.25rem)',
          bottom: 'calc(env(safe-area-inset-bottom, 0px) + 1.25rem)',
        }}
        className="print:hidden fixed z-20 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#D4DBE4] bg-white/95 px-5 py-2.5 text-sm font-semibold text-[#12161F] shadow-lg backdrop-blur-md transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#263042] dark:bg-[#141923]/95 dark:text-[#F1F4F9] dark:hover:border-[#4F83FF] dark:hover:text-[#4F83FF] dark:focus-visible:outline-[#4F83FF]"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        {t.doors.backToDoors}
      </button>
    </div>
  );
}
