import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { SKILL_GROUPS } from '../data/portfolioData';
import { useSectionEntrance } from '../hooks/useSectionEntrance';
import { AnimatedHeading } from './AnimatedHeading';
import { SkillIconBadge } from './SkillIconBadge';
import { SkillSortingBars } from './SkillSortingBars';
import { TiltCard } from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

export function SkillsSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  useSectionEntrance(sectionRef, containerRef);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.skill-col', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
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
      id="skills"
      ref={sectionRef}
      className="snap-start scroll-mt-16 border-b border-[#D4DBE4] bg-[#EEF1F5] py-16 sm:py-24 dark:border-[#263042] dark:bg-[#141923]"
    >
      <div ref={containerRef} className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
              {t.skills.eyebrow}
            </p>
            <AnimatedHeading
              as="h2"
              text={t.skills.heading}
              className="font-display mt-2 text-3xl font-bold tracking-tight text-balance text-[#12161F] sm:text-4xl dark:text-[#F1F4F9]"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#556070] dark:text-[#94A3B8]">
            {t.skills.subtitle}
          </p>
        </div>

        <SkillSortingBars
          label={t.skills.sortingLabel}
          doneLabel={t.skills.sortingDone}
          replayLabel={t.skills.replaySort}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const gText = t.skills.groups[group.id] ?? group;
            return (
              <div key={group.id} className="skill-col">
                <TiltCard
                  maxTilt={3}
                  className="h-full rounded-2xl border border-[#D4DBE4] bg-white p-6 dark:border-[#263042] dark:bg-[#0B0E14]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-mono-tabular text-xs text-[#1D4ED8] dark:text-[#4F83FF]">
                      0{idx + 1}
                    </div>
                    <SkillIconBadge groupId={group.id} delayMs={idx * 110} />
                  </div>
                  <h3 className="font-display mt-2 text-xl font-bold text-[#12161F] dark:text-[#F1F4F9]">
                    {gText.domain}
                  </h3>
                  <p className="mt-1 text-sm text-[#556070] dark:text-[#94A3B8]">
                    {gText.subtitle}
                  </p>

                  <ul className="mt-6 divide-y divide-[#EEF1F5] dark:divide-[#263042]">
                    {gText.items.map((item) => (
                      <li key={item.name} className="py-3 first:pt-0 last:pb-0">
                        <div className="text-sm font-semibold text-[#12161F] dark:text-[#F1F4F9]">
                          {item.name}
                        </div>
                        <div className="font-mono-tabular mt-0.5 text-xs text-[#556070] dark:text-[#94A3B8]">
                          {item.context}
                        </div>
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
