import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/portfolioData';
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
  const sectionRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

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
  }, []);

  // Keyboard navigation inside Lightbox
  useEffect(() => {
    if (selectedIndex === null) return;
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSelectIndex(null);
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((selectedIndex + 1) % GALLERY_ITEMS.length);
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex(
          (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, onSelectIndex]);

  const activeItem =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="snap-start scroll-mt-16 border-b border-[#D4DBE4] bg-[#F7F8FA] py-16 sm:py-24 dark:border-[#263042] dark:bg-[#0B0E14]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
              Visual Archive
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-balance text-[#12161F] sm:text-4xl dark:text-[#F1F4F9]">
              Snapshots &amp; geometric plates
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#556070] dark:text-[#94A3B8]">
            Click any frame to open the full-resolution lightbox view.
          </p>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className="gallery-tile group overflow-hidden rounded-2xl border border-[#D4DBE4] bg-white transition-shadow hover:shadow-md dark:border-[#263042] dark:bg-[#141923]"
            >
              <button
                type="button"
                onClick={() => onSelectIndex(idx)}
                aria-label={`Enlarge ${item.title}`}
                className="relative block w-full cursor-pointer overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <div className={`${item.aspect} w-full overflow-hidden bg-[#EEF1F5] dark:bg-[#1B2230]`}>
                  {item.kind === 'photo' && item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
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
                    {item.title}
                  </span>
                  <span className="font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
                    {item.date}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#556070] dark:text-[#94A3B8]">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Click-to-Enlarge Lightbox */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged view of ${activeItem.title}`}
          onClick={() => onSelectIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0E14]/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#263042] bg-[#141923] text-[#F1F4F9] shadow-2xl"
          >
            {/* Lightbox Header */}
            <div className="flex items-center justify-between border-b border-[#263042] px-5 py-3.5">
              <div className="font-mono-tabular text-xs text-[#94A3B8]">
                0{selectedIndex + 1} / 0{GALLERY_ITEMS.length} · {activeItem.date}
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => onSelectIndex(null)}
                aria-label="Close enlarged gallery image"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#263042] bg-[#1B2230] text-[#F1F4F9] transition-colors hover:bg-[#263042] focus-visible:outline-2 focus-visible:outline-[#4F83FF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Lightbox Media */}
            <div className="relative flex max-h-[68vh] items-center justify-center bg-[#0B0E14]">
              {activeItem.kind === 'photo' && activeItem.image ? (
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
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
                  {activeItem.title}
                </h3>
                <p className="mt-0.5 text-sm text-[#94A3B8]">
                  {activeItem.caption}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onSelectIndex(
                      (selectedIndex - 1 + GALLERY_ITEMS.length) %
                        GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous image"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#263042] bg-[#1B2230] text-[#F1F4F9] transition-colors hover:bg-[#263042] focus-visible:outline-2 focus-visible:outline-[#4F83FF]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onSelectIndex((selectedIndex + 1) % GALLERY_ITEMS.length)
                  }
                  aria-label="Next image"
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
