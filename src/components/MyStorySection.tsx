import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { STORY_ENTRIES } from '../data/portfolioData';
import { useSectionEntrance } from '../hooks/useSectionEntrance';
import { AnimatedHeading } from './AnimatedHeading';

gsap.registerPlugin(ScrollTrigger);

export function MyStorySection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const yearDisplayRef = useRef<HTMLDivElement>(null);
  const timelineTrackRef = useRef<HTMLDivElement>(null);
  const timelineFillRef = useRef<HTMLDivElement>(null);
  const entryRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  useSectionEntrance(sectionRef, containerRef);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (!prefersReduced && timelineTrackRef.current && timelineFillRef.current) {
        gsap.fromTo(
          timelineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineTrackRef.current,
              start: 'top 68%',
              end: 'bottom 62%',
              scrub: true,
            },
          }
        );
      } else if (timelineFillRef.current) {
        gsap.set(timelineFillRef.current, { scaleY: 1 });
      }

      entryRefs.current.forEach((entryEl, idx) => {
        if (!entryEl) return;

        ScrollTrigger.create({
          trigger: entryEl,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });

        if (!prefersReduced) {
          gsap.from(entryEl, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: entryEl,
              start: 'top 82%',
              once: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Subtle vertical tick animation when active year changes
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !yearDisplayRef.current) return;

    gsap.fromTo(
      yearDisplayRef.current,
      { y: 12, opacity: 0.35 },
      { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }
    );
  }, [activeIndex]);

  const activeEntry = STORY_ENTRIES[activeIndex] ?? STORY_ENTRIES[0];

  return (
    <section
      id="my-story"
      ref={sectionRef}
      className="bg-math-grid snap-start scroll-mt-16 border-b border-[#D4DBE4] py-16 sm:py-24 dark:border-[#263042]"
    >
      <div ref={containerRef} className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14 max-w-2xl">
          <p className="font-mono-tabular text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
            {t.story.eyebrow}
          </p>
          <AnimatedHeading
            as="h2"
            text={t.story.heading}
            className="font-display mt-2 text-3xl font-bold tracking-tight text-balance text-[#12161F] sm:text-5xl dark:text-[#F1F4F9]"
          />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Large Sticky Scroll-Changing Year */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-[#D4DBE4] bg-white p-6 shadow-xs sm:p-8 dark:border-[#263042] dark:bg-[#141923]">
              <div className="font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
                {t.story.activeMarker} · 0{activeIndex + 1} / 0{STORY_ENTRIES.length}
              </div>

              <div
                ref={yearDisplayRef}
                aria-live="polite"
                className="font-display mt-3 text-4xl font-bold tracking-tight text-[#1D4ED8] sm:text-5xl lg:text-6xl dark:text-[#4F83FF]"
              >
                {activeEntry.year}
              </div>

              <div className="mt-4 border-t border-[#EEF1F5] pt-4 text-sm text-[#556070] dark:border-[#263042] dark:text-[#94A3B8]">
                <span className="font-semibold text-[#12161F] dark:text-[#F1F4F9]">
                  {t.story.types[activeEntry.type]}:
                </span>{' '}
                {activeEntry.organisation}
              </div>

              {/* Interactive year jump selector */}
              <div className="mt-5 flex flex-wrap gap-2">
                {STORY_ENTRIES.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      entryRefs.current[idx]?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                      });
                    }}
                    className={`font-mono-tabular min-h-[36px] cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1D4ED8] ${
                      idx === activeIndex
                        ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white dark:border-[#4F83FF] dark:bg-[#4F83FF] dark:text-[#0B0E14]'
                        : 'border-[#D4DBE4] bg-[#F7F8FA] text-[#556070] hover:text-[#12161F] dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#94A3B8] dark:hover:text-[#F1F4F9]'
                    }`}
                  >
                    {item.year}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Education and Experience Milestones with scroll-filling timeline line */}
          <div
            ref={timelineTrackRef}
            className="relative space-y-8 pl-7 sm:pl-10 lg:col-span-7"
          >
            {/* Vertical background track & scroll-driven fill */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 left-2.5 top-6 w-[2px] overflow-hidden rounded-full bg-[#D4DBE4] sm:left-3 dark:bg-[#263042]"
            >
              <div
                ref={timelineFillRef}
                className="h-full w-full origin-top scale-y-0 rounded-full bg-[#1D4ED8] dark:bg-[#4F83FF]"
              />
            </div>

            {STORY_ENTRIES.map((entry, idx) => {
              const isActive = idx === activeIndex;
              const isReached = idx <= activeIndex;
              const sText = t.story.entries[entry.id];
              const title = sText?.title ?? entry.title;
              const summary = sText?.summary ?? entry.summary;
              const highlights = sText?.highlights ?? entry.highlights;

              return (
                <article
                  key={entry.id}
                  ref={(el) => {
                    entryRefs.current[idx] = el;
                  }}
                  className={`relative rounded-2xl border p-6 transition-colors duration-300 sm:p-8 ${
                    isActive
                      ? 'border-[#1D4ED8]/50 bg-white shadow-md dark:border-[#4F83FF]/50 dark:bg-[#141923]'
                      : 'border-[#D4DBE4] bg-white/80 dark:border-[#263042] dark:bg-[#141923]/70'
                  }`}
                >
                  {/* Milestone dot marker on the timeline rail */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[1.45rem] top-7 h-3 w-3 rounded-full border-2 transition-colors duration-300 sm:-left-[2.1rem] ${
                      isReached
                        ? 'border-[#1D4ED8] bg-[#1D4ED8] dark:border-[#4F83FF] dark:bg-[#4F83FF]'
                        : 'border-[#CBD5E1] bg-[#F7F8FA] dark:border-[#334155] dark:bg-[#0B0E14]'
                    }`}
                  />
                  <div className="font-mono-tabular flex flex-wrap items-center gap-2 text-xs text-[#556070] dark:text-[#94A3B8]">
                    <span className="font-semibold text-[#1D4ED8] dark:text-[#4F83FF]">
                      {entry.year}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{t.story.types[entry.type]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.location}</span>
                  </div>

                  <h3 className="font-display mt-3 text-xl font-bold text-[#12161F] sm:text-2xl dark:text-[#F1F4F9]">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#556070] dark:text-[#94A3B8]">
                    {entry.organisation}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#556070] sm:text-base dark:text-[#94A3B8]">
                    {summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#EEF1F5] pt-4 text-sm text-[#12161F] dark:border-[#263042] dark:text-[#F1F4F9]">
                    {highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8] dark:bg-[#4F83FF]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
