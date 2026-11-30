import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Calendar,
  Ear,
  Lightbulb,
  MessageSquareText,
  Receipt,
  Scale,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSectionEntrance } from '../hooks/useSectionEntrance';
import { AnimatedHeading } from './AnimatedHeading';
import { RippleLayer, useRipple } from './RippleLayer';
import { TiltCard } from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

interface WhyBookMeSectionProps {
  onOpenBooking: () => void;
}

const REASON_ICONS = [
  Ear,
  MessageSquareText,
  Receipt,
  Wrench,
  ShieldCheck,
  Scale,
  Lightbulb,
] as const;

export function WhyBookMeSection({ onOpenBooking }: WhyBookMeSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const bookRipple = useRipple();
  useSectionEntrance(sectionRef, containerRef);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.why-book-card', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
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

  return (
    <section
      id="why-book-me"
      ref={sectionRef}
      className="snap-start scroll-mt-16 border-b border-[#D4DBE4] bg-[#EEF1F5] py-16 sm:py-24 dark:border-[#263042] dark:bg-[#141923]"
    >
      <div ref={containerRef} className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <AnimatedHeading
            as="h2"
            text={t.whyBookMe.heading}
            className="font-display text-3xl font-bold tracking-tight text-balance text-[#12161F] sm:text-4xl dark:text-[#F1F4F9]"
          />
          <p className="mt-3 text-base leading-relaxed text-[#556070] sm:text-lg dark:text-[#94A3B8]">
            {t.whyBookMe.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.whyBookMe.reasons.map((reason, idx) => {
            const IconComponent = REASON_ICONS[idx] ?? Ear;
            return (
              <div key={reason.title} className="why-book-card">
                <TiltCard
                  as="article"
                  maxTilt={3}
                  className="flex h-full flex-col justify-between rounded-2xl border border-[#D4DBE4] bg-white p-6 shadow-xs dark:border-[#263042] dark:bg-[#0B0E14]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono-tabular text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
                        0{idx + 1}
                      </span>
                      <div
                        aria-hidden="true"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] text-[#1D4ED8] dark:border-[#263042] dark:bg-[#141923] dark:text-[#4F83FF]"
                      >
                        <IconComponent className="h-4 w-4" />
                      </div>
                    </div>

                    <h3 className="font-display mt-4 text-lg font-bold text-[#12161F] dark:text-[#F1F4F9]">
                      {reason.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#556070] dark:text-[#94A3B8]">
                      {reason.description}
                    </p>
                  </div>
                </TiltCard>
              </div>
            );
          })}

          <div className="why-book-card lg:col-span-2">
            <TiltCard
              maxTilt={2.5}
              className="flex h-full flex-col justify-between rounded-2xl border border-[#1D4ED8]/30 bg-white p-6 shadow-xs sm:p-8 dark:border-[#4F83FF]/35 dark:bg-[#0B0E14]"
            >
              <p className="font-display text-xl font-bold tracking-tight text-balance text-[#12161F] sm:text-2xl dark:text-[#F1F4F9]">
                {t.whyBookMe.closingText}
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onPointerDown={bookRipple.onPointerDown}
                  onClick={(e) => {
                    bookRipple.onKeyboardClick(e);
                    onOpenBooking();
                  }}
                  className="relative inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:bg-[#4F83FF] dark:text-[#0B0E14] dark:hover:bg-[#3B71F7]"
                >
                  <RippleLayer ripples={bookRipple.ripples} />
                  <Calendar aria-hidden="true" className="h-4 w-4" />
                  {t.whyBookMe.bookMe}
                </button>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
