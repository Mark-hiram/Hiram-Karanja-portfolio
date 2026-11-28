import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { HAS_REAL_PROJECTS, PROJECTS } from '../data/portfolioData';
import { useSectionEntrance } from '../hooks/useSectionEntrance';
import { ProjectStackDeck } from './ProjectStackDeck';

export function ProjectsSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  useSectionEntrance(sectionRef, containerRef);

  if (!HAS_REAL_PROJECTS) {
    return null;
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="snap-start scroll-mt-16 border-b border-[#D4DBE4] bg-[#F7F8FA] py-16 sm:py-24 dark:border-[#263042] dark:bg-[#0B0E14]"
    >
      <div ref={containerRef} className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono-tabular text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
            {t.projects.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-balance text-[#12161F] sm:text-5xl dark:text-[#F1F4F9]">
            {t.projects.pageHeading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#556070] dark:text-[#94A3B8]">
            {t.projects.pageIntro}
          </p>
        </div>

        <ProjectStackDeck projects={PROJECTS} baseTopOffset={80} />
      </div>
    </section>
  );
}
