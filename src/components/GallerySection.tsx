import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GALLERY_ITEMS } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';
import { useSectionEntrance } from '../hooks/useSectionEntrance';
import { hasPlaceholder, validText } from '../utils/placeholders';
import { AnimatedHeading } from './AnimatedHeading';
import { GalleryPlate } from './GalleryPlate';

gsap.registerPlugin(ScrollTrigger);

interface GallerySectionProps {
  selectedIndex: number | null;
  onSelectIndex: (index: number | null) => void;
}

export function GallerySection({
  selectedIndex,
  onSelectIndex,
}: GallerySectionProps) {
  const { t } = useLanguage();
  const visibleGalleryItems = GALLERY_ITEMS.filter((item) => {
    const gText = t.gallery.items[item.id];
    const title = gText?.title ?? item.title;
    if (hasPlaceholder(title)) return false;
    if (item.kind === 'photo' && (!item.image || hasPlaceholder(item.image))) {
      return false;
    }
    return true;
  });

  const prefersReducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const lightboxCardRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const originRectRef = useRef<DOMRect | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const isClosingRef = useRef(false);
  const wasOpenRef = useRef(false);
  useSectionEntrance(sectionRef, containerRef);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || visibleGalleryItems.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.from('.gallery-tile', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, visibleGalleryItems.length]);

  const handleCloseLightbox = useCallback(() => {
    if (isClosingRef.current) return;

    const finishClose = () => {
      isClosingRef.current = false;
      wasOpenRef.current = false;
      originRectRef.current = null;
      onSelectIndex(null);
      window.requestAnimationFrame(() => {
        lastTriggerRef.current?.focus();
      });
    };

    if (prefersReducedMotion || !lightboxCardRef.current || !backdropRef.current) {
      finishClose();
      return;
    }

    isClosingRef.current = true;
    gsap.to(backdropRef.current, {
      opacity: 0,
      duration: 0.2,
      ease: 'power2.in',
    });
    gsap.to(lightboxCardRef.current, {
      opacity: 0,
      scale: 0.9,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: finishClose,
    });
  }, [onSelectIndex, prefersReducedMotion]);

  // Smooth zoom-open entrance when lightbox mounts
  useEffect(() => {
    if (selectedIndex === null) {
      wasOpenRef.current = false;
      isClosingRef.current = false;
      return;
    }

    if (wasOpenRef.current) {
      if (!prefersReducedMotion && mediaRef.current) {
        gsap.fromTo(
          mediaRef.current,
          { opacity: 0.55, scale: 0.97 },
          { opacity: 1, scale: 1, duration: 0.22, ease: 'power2.out', clearProps: 'transform' }
        );
      }
      return;
    }

    wasOpenRef.current = true;
    isClosingRef.current = false;

    if (prefersReducedMotion || !lightboxCardRef.current || !backdropRef.current) {
      return;
    }

    let offsetX = 0;
    let offsetY = 16;
    const rect = originRectRef.current;
    if (rect) {
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      offsetX = (centerX - window.innerWidth / 2) * 0.32;
      offsetY = (centerY - window.innerHeight / 2) * 0.32;
    }

    gsap.fromTo(
      backdropRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.24, ease: 'power2.out' }
    );
    gsap.fromTo(
      lightboxCardRef.current,
      { opacity: 0, scale: 0.84, x: offsetX, y: offsetY },
      {
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0,
        duration: 0.32,
        ease: 'power3.out',
        clearProps: 'transform',
      }
    );
  }, [prefersReducedMotion, selectedIndex]);

  // Keyboard navigation inside Lightbox
  useEffect(() => {
    if (selectedIndex === null || visibleGalleryItems.length === 0) return;
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        handleCloseLightbox();
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((selectedIndex + 1) % visibleGalleryItems.length);
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex(
          (selectedIndex - 1 + visibleGalleryItems.length) %
            visibleGalleryItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [handleCloseLightbox, onSelectIndex, selectedIndex, visibleGalleryItems.length]);

  if (visibleGalleryItems.length === 0) return null;

  const activeItem =
    selectedIndex !== null ? visibleGalleryItems[selectedIndex] : null;
  const activeTranslated =
    activeItem ? t.gallery.items[activeItem.id] : undefined;
  const activeDate = activeItem ? validText(activeItem.date) : undefined;
  const activeCaption = activeItem
    ? validText(activeTranslated?.caption ?? activeItem.caption)
    : undefined;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="snap-start scroll-mt-16 border-b border-[#D4DBE4] bg-[#F7F8FA] py-16 sm:py-24 dark:border-[#263042] dark:bg-[#0B0E14]"
    >
      <div ref={containerRef} className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
              {t.gallery.eyebrow}
            </p>
            <AnimatedHeading
              as="h2"
              text={t.gallery.heading}
              className="font-display mt-2 text-3xl font-bold tracking-tight text-balance text-[#12161F] sm:text-4xl dark:text-[#F1F4F9]"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#556070] dark:text-[#94A3B8]">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Gallery Grid */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            visibleGalleryItems.length === 4
              ? 'sm:grid-cols-2'
              : 'sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleGalleryItems.map((item, idx) => {
            const gText = t.gallery.items[item.id];
            const title = gText?.title ?? item.title;
            const caption = validText(gText?.caption ?? item.caption);
            const date = validText(item.date);

            return (
              <figure
                key={item.id}
                className="gallery-tile group overflow-hidden rounded-2xl border border-[#D4DBE4] bg-white transition-shadow hover:shadow-md dark:border-[#263042] dark:bg-[#141923]"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    originRectRef.current = e.currentTarget.getBoundingClientRect();
                    onSelectIndex(idx);
                  }}
                  aria-label={`${t.gallery.enlargeLabel} ${title}`}
                  className="relative block w-full cursor-pointer overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <div className={`${item.aspect} w-full overflow-hidden bg-[#EEF1F5] dark:bg-[#1B2230]`}>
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

                  {/* Enlarge affordance */}
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#12161F]/75 text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>

                <figcaption className="border-t border-[#EEF1F5] px-5 py-4 dark:border-[#263042]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#12161F] dark:text-[#F1F4F9]">
                      {title}
                    </span>
                    {date && (
                      <span className="font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
                        {date}
                      </span>
                    )}
                  </div>
                  {caption && (
                    <p className="mt-1.5 text-xs leading-relaxed text-[#556070] dark:text-[#94A3B8]">
                      {caption}
                    </p>
                  )}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Click-to-Enlarge Lightbox */}
      {activeItem && selectedIndex !== null && (
        <div
          ref={backdropRef}
          role="dialog"
          aria-modal="true"
          aria-label={activeTranslated?.title ?? activeItem.title}
          onClick={handleCloseLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0E14]/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            ref={lightboxCardRef}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#263042] bg-[#141923] text-[#F1F4F9] shadow-2xl"
          >
            {/* Lightbox Header */}
            <div className="flex items-center justify-between border-b border-[#263042] px-5 py-3.5">
              <div className="font-mono-tabular text-xs text-[#94A3B8]">
                0{selectedIndex + 1} / 0{visibleGalleryItems.length}
                {activeDate ? ` · ${activeDate}` : ''}
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleCloseLightbox}
                aria-label={t.gallery.closeLabel}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#263042] bg-[#1B2230] text-[#F1F4F9] transition-colors hover:bg-[#263042] focus-visible:outline-2 focus-visible:outline-[#4F83FF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Lightbox Media */}
            <div
              ref={mediaRef}
              className="relative flex max-h-[68vh] items-center justify-center bg-[#0B0E14]"
            >
              {activeItem.kind === 'photo' && activeItem.image ? (
                <img
                  src={activeItem.image}
                  alt={activeTranslated?.title ?? activeItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[68vh] w-full object-contain"
                />
              ) : (
                <div className="aspect-[4/3] w-full max-w-2xl">
                  <GalleryPlate variant={activeItem.plateVariant || 'fourier'} />
                </div>
              )}
            </div>

            {/* Lightbox Footer & Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#263042] px-5 py-4">
              <div>
                <h3 className="font-display text-lg font-bold">
                  {activeTranslated?.title ?? activeItem.title}
                </h3>
                {activeCaption && (
                  <p className="mt-0.5 text-sm text-[#94A3B8]">
                    {activeCaption}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onSelectIndex(
                      (selectedIndex - 1 + visibleGalleryItems.length) %
                        visibleGalleryItems.length
                    )
                  }
                  aria-label={t.gallery.prevLabel}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#263042] bg-[#1B2230] text-[#F1F4F9] transition-colors hover:bg-[#263042] focus-visible:outline-2 focus-visible:outline-[#4F83FF]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onSelectIndex((selectedIndex + 1) % visibleGalleryItems.length)
                  }
                  aria-label={t.gallery.nextLabel}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#263042] bg-[#1B2230] text-[#F1F4F9] transition-colors hover:bg-[#263042] focus-visible:outline-2 focus-visible:outline-[#4F83FF]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
