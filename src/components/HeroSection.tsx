import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Calendar, RotateCw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/portfolioData';
import { AnimatedHeading } from './AnimatedHeading';
import { HeroCodeWindow } from './HeroCodeWindow';
import { HeroMathSymbols } from './HeroMathSymbols';
import { RippleLayer, useRipple } from './RippleLayer';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const { t } = useLanguage();
  const roles = t.hero.roles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const bookRipple = useRipple();

  const sectionRef = useRef<HTMLElement>(null);
  const flipCardRef = useRef<HTMLDivElement>(null);
  const heroLeftRef = useRef<HTMLDivElement>(null);
  const heroRightRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Entrance reveal
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(heroLeftRef.current, {
        y: 22,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
      });
      gsap.from(heroRightRef.current, {
        y: 28,
        opacity: 0,
        duration: 0.85,
        delay: 0.12,
        ease: 'power3.out',
      });
    });
    return () => ctx.revert();
  }, []);

  const advanceFlip = useCallback(() => {
    if (isFlipping) return;
    const upcoming = (roleIndex + 1) % roles.length;
    setNextIndex(upcoming);

    if (prefersReducedMotion() || !flipCardRef.current) {
      setRoleIndex(upcoming);
      return;
    }

    setIsFlipping(true);
    const el = flipCardRef.current;

    const tl = gsap.timeline({
      onComplete: () => {
        setRoleIndex(upcoming);
        gsap.set(el, { rotateX: 0 });
        setIsFlipping(false);
      },
    });

    tl.to(el, {
      rotateX: -90,
      duration: 0.24,
      ease: 'power2.in',
      transformOrigin: 'center top',
    })
      .add(() => {
        setRoleIndex(upcoming);
      })
      .fromTo(
        el,
        { rotateX: 90 },
        {
          rotateX: 0,
          duration: 0.36,
          ease: 'back.out(1.7)',
          transformOrigin: 'center top',
        }
      );
  }, [isFlipping, roleIndex, roles.length]);

  useEffect(() => {
    if (isPaused) return;
    const interval = window.setInterval(() => {
      advanceFlip();
    }, 3100);
    return () => window.clearInterval(interval);
  }, [advanceFlip, isPaused]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="bg-math-grid snap-start scroll-mt-16 relative overflow-hidden border-b border-[#D4DBE4] py-14 sm:py-20 lg:py-24 dark:border-[#263042]"
    >
      <HeroMathSymbols containerRef={sectionRef} />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Intro + Ring-Bound Flip Calendar + CTAs */}
        <div
          ref={heroLeftRef}
          className="flex flex-col justify-center lg:col-span-7"
        >
          <p className="font-mono-tabular mb-4 text-xs font-medium tracking-wide text-[#556070] dark:text-[#94A3B8]">
            {PROFILE.discipline} · {PROFILE.university} · {PROFILE.graduationYear}
          </p>

          <AnimatedHeading
            as="h1"
            text={`${t.hero.greetingPrefix} ${PROFILE.name}.`}
            subline={t.hero.iAmA}
            sublineClassName="mt-2 block text-[#556070] dark:text-[#94A3B8]"
            className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-balance text-[#12161F] sm:text-5xl lg:text-[3.5rem] dark:text-[#F1F4F9]"
          />

          {/* Ring-Bound Flip Calendar */}
          <div
            className="mt-6 max-w-md"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative pt-3">
              {/* Twin metal spiral binding rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 z-20 flex justify-between"
              >
                {[0, 1, 2, 3, 4].map((ring) => (
                  <div key={ring} className="flex flex-col items-center">
                    <div className="h-5 w-2.5 rounded-full border-2 border-[#64748B] bg-gradient-to-b from-[#E2E8F0] to-[#94A3B8] shadow-xs dark:border-[#94A3B8] dark:from-[#475569] dark:to-[#1E293B]" />
                  </div>
                ))}
              </div>

              {/* Calendar Base Deck (next page peeking subtly underneath) */}
              <div className="perspective-1000 relative rounded-xl border border-[#D4DBE4] bg-[#EEF1F5] p-1.5 shadow-sm dark:border-[#263042] dark:bg-[#141923]">
                {/* Underlying card preview */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1.5 flex items-center justify-between rounded-lg border border-[#D4DBE4] bg-white px-5 py-5 opacity-45 dark:border-[#263042] dark:bg-[#1B2230]"
                >
                  <span className="font-display text-2xl font-bold text-[#12161F] sm:text-3xl dark:text-[#F1F4F9]">
                    {roles[nextIndex]}
                  </span>
                </div>

                {/* Active Flipping Page */}
                <button
                  type="button"
                  onClick={advanceFlip}
                  aria-label={`${roles[roleIndex]}. ${t.hero.clickToFlip}`}
                  className="w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] dark:focus-visible:outline-[#4F83FF]"
                >
                  <div
                    ref={flipCardRef}
                    className="preserve-3d relative flex min-h-[104px] flex-col justify-between rounded-lg border border-[#D4DBE4] bg-white px-5 pb-4 pt-6 shadow-md transition-colors dark:border-[#263042] dark:bg-[#1B2230]"
                  >
                    {/* Punch holes along top edge */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-6 top-2 flex justify-between"
                    >
                      {[0, 1, 2, 3, 4].map((hole) => (
                        <span
                          key={hole}
                          className="h-2 w-2 rounded-full bg-[#CBD5E1] shadow-inner dark:bg-[#0B0E14]"
                        />
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <span className="font-display text-2xl font-bold tracking-tight text-[#1D4ED8] sm:text-3xl dark:text-[#4F83FF]">
                        {roles[roleIndex]}
                      </span>
                      <RotateCw
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#556070] dark:text-[#94A3B8]"
                      />
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[#EEF1F5] pt-2 text-xs text-[#556070] dark:border-[#263042] dark:text-[#94A3B8]">
                      <span className="font-mono-tabular">
                        0{roleIndex + 1} / 0{roles.length}
                      </span>
                      <span>{t.hero.clickToFlip}</span>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#556070] dark:text-[#94A3B8]">
            {t.hero.bio}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:bg-[#4F83FF] dark:text-[#0B0E14] dark:hover:bg-[#3B71F7]"
            >
              {t.hero.startProject}
              <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
            </a>

            <a
              href="#doors"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#D4DBE4] bg-white px-6 py-2.5 text-sm font-semibold text-[#12161F] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:hover:bg-[#1B2230]"
            >
              {t.hero.seeWork}
            </a>

            <button
              type="button"
              onPointerDown={bookRipple.onPointerDown}
              onClick={(e) => {
                bookRipple.onKeyboardClick(e);
                onOpenBooking();
              }}
              className="relative inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#1D4ED8]/35 bg-[#EEF1F5] px-6 py-2.5 text-sm font-semibold text-[#1D4ED8] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#4F83FF]/40 dark:bg-[#141923] dark:text-[#4F83FF] dark:hover:bg-[#4F83FF] dark:hover:text-[#0B0E14]"
            >
              <RippleLayer ripples={bookRipple.ripples} />
              <Calendar aria-hidden="true" className="h-4 w-4" />
              {t.hero.bookMe}
            </button>
          </div>

          <HeroCodeWindow />
        </div>

        {/* Right Column: Graduation Portrait */}
        <div
          ref={heroRightRef}
          className="flex items-center justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[380px]">
            {/* Mathematical Coordinate Backing Frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-t-[190px] rounded-b-2xl border border-dashed border-[#CBD5E1] dark:border-[#263042]"
            />

            {/* Arched Portrait Container */}
            <div className="relative overflow-hidden rounded-t-[180px] rounded-b-2xl border border-[#D4DBE4] bg-gradient-to-b from-[#EEF1F5] to-[#E2E7EE] shadow-lg dark:border-[#263042] dark:from-[#1B2230] dark:to-[#141923]">
              <img
                src={PROFILE.heroImage}
                alt={t.hero.portraitAlt}
                className="aspect-[3/4] w-full object-cover object-top"
              />
              {/* Clean editorial caption plate at base */}
              <div className="flex items-center justify-between border-t border-[#D4DBE4] bg-white/95 px-5 py-3 text-xs backdrop-blur-xs dark:border-[#263042] dark:bg-[#141923]/95">
                <span className="font-semibold text-[#12161F] dark:text-[#F1F4F9]">
                  {PROFILE.name}
                </span>
                <span className="font-mono-tabular text-[#556070] dark:text-[#94A3B8]">
                  {PROFILE.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
