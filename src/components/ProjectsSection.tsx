import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { HAS_REAL_PROJECTS, PROJECTS, ProjectItem } from '../data/portfolioData';
import { useSectionEntrance } from '../hooks/useSectionEntrance';
import { hasPlaceholder, validText } from '../utils/placeholders';

gsap.registerPlugin(ScrollTrigger);

function DeviceMockup({ project }: { project: ProjectItem }) {
  if (!project.image || hasPlaceholder(project.image)) return null;

  if (project.device === 'phone') {
    return (
      <div className="flex items-center justify-center py-2">
        {/* Phone Bezel */}
        <div className="relative w-[220px] rounded-[2.2rem] border-[6px] border-[#1E293B] bg-[#0F172A] p-2 shadow-xl sm:w-[240px] dark:border-[#334155]">
          <div
            aria-hidden="true"
            className="mx-auto mb-2 h-3.5 w-16 rounded-full bg-[#1E293B]"
          />
          <div className="overflow-hidden rounded-[1.5rem] bg-white dark:bg-[#0B0E14]">
            <img
              src={project.image}
              alt={project.imageAlt ?? project.title}
              referrerPolicy="no-referrer"
              className="aspect-[9/16] w-full object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="mx-auto mt-2 h-1 w-14 rounded-full bg-[#475569]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center">
      {/* Laptop Lid / Screen */}
      <div className="w-full rounded-t-xl border-[6px] border-[#1E293B] bg-[#0F172A] p-1.5 shadow-xl dark:border-[#334155]">
        <div className="mb-1 flex items-center justify-center">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#475569]" />
        </div>
        <div className="overflow-hidden rounded-sm bg-white dark:bg-[#0B0E14]">
          <img
            src={project.image}
            alt={project.imageAlt ?? project.title}
            referrerPolicy="no-referrer"
            className="aspect-video w-full object-cover scale-[1.08]"
          />
        </div>
      </div>
      {/* Laptop Base */}
      <div
        aria-hidden="true"
        className="h-3 w-[106%] rounded-b-lg border-t border-[#475569] bg-gradient-to-b from-[#CBD5E1] to-[#94A3B8] shadow-md dark:from-[#475569] dark:to-[#1E293B]"
      />
    </div>
  );
}

export function ProjectsSection() {
  const { t } = useLanguage();
  const visibleProjects = PROJECTS.filter(
    (project) => !hasPlaceholder(project.title) && !hasPlaceholder(project.description)
  );
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  useSectionEntrance(sectionRef, containerRef);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !sectionRef.current || visibleProjects.length === 0) return;

    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card, index) => {
        if (!card || index === cardRefs.current.length - 1) return;
        const nextCard = cardRefs.current[index + 1];
        if (!nextCard) return;

        gsap.to(card, {
          scale: 0.94,
          opacity: 0.88,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 75%',
            end: 'top 18%',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [visibleProjects.length]);

  if (!HAS_REAL_PROJECTS || visibleProjects.length === 0) {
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
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-balance text-[#12161F] sm:text-4xl dark:text-[#F1F4F9]">
            {t.projects.heading}
          </h2>
          <p className="mt-3 text-base text-[#556070] dark:text-[#94A3B8]">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Stacking Cards Deck */}
        <div className="relative space-y-10 pb-8">
          {visibleProjects.map((project, index) => {
            const pText = t.projects.items[project.id];
            const title = validText(pText?.title) ?? project.title;
            const category = validText(pText?.category ?? project.category);
            const year = validText(project.year);
            const description = validText(pText?.description) ?? project.description;
            const tools = project.tools.filter((tool) => !hasPlaceholder(tool));
            const liveUrl = validText(project.liveUrl);
            const liveLabel = validText(pText?.liveUrlLabel ?? project.liveUrlLabel);
            const repoUrl = validText(project.repoUrl);
            const repoLabel = validText(pText?.repoUrlLabel ?? project.repoUrlLabel);
            const hasImage = Boolean(project.image && !hasPlaceholder(project.image));
            const stickyTopClasses = [
              'lg:top-20',
              'lg:top-24',
              'lg:top-28',
            ][index % 3];

            return (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className={`sticky top-20 ${stickyTopClasses} origin-top rounded-2xl border border-[#D4DBE4] bg-white p-6 shadow-md transition-colors sm:p-10 dark:border-[#263042] dark:bg-[#141923]`}
              >
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Left: Project Metadata & Summary */}
                  <div className={`flex flex-col justify-between ${hasImage ? 'lg:col-span-6' : 'lg:col-span-12'}`}>
                    <div>
                      <div className="font-mono-tabular flex flex-wrap items-center gap-2 text-xs text-[#556070] dark:text-[#94A3B8]">
                        <span>0{index + 1}</span>
                        {category && (
                          <>
                            <span aria-hidden="true">/</span>
                            <span>{category}</span>
                          </>
                        )}
                        {year && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{year}</span>
                          </>
                        )}
                      </div>

                      <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#12161F] sm:text-3xl dark:text-[#F1F4F9]">
                        {title}
                      </h3>

                      <p className="mt-4 text-sm leading-relaxed text-[#556070] sm:text-base dark:text-[#94A3B8]">
                        {description}
                      </p>
                    </div>

                    {(tools.length > 0 || (liveUrl && liveLabel) || (repoUrl && repoLabel)) && (
                      <div className="mt-6 border-t border-[#EEF1F5] pt-5 dark:border-[#263042]">
                        {tools.length > 0 && (
                          <>
                            <p className="text-xs font-medium text-[#556070] dark:text-[#94A3B8]">
                              {t.projects.toolsLabel}
                            </p>
                            <p className="font-mono-tabular mt-1.5 text-xs font-medium text-[#12161F] sm:text-sm dark:text-[#F1F4F9]">
                              {tools.join(' · ')}
                            </p>
                          </>
                        )}

                        {((liveUrl && liveLabel) || (repoUrl && repoLabel)) && (
                          <div className="mt-5 flex flex-wrap items-center gap-5 text-sm font-semibold text-[#1D4ED8] dark:text-[#4F83FF]">
                            {liveUrl && liveLabel && (
                              <a
                                href={liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                              >
                                {liveLabel}
                                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                              </a>
                            )}
                            {repoUrl && repoLabel && (
                              <a
                                href={repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[#556070] hover:text-[#12161F] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#F1F4F9]"
                              >
                                {repoLabel}
                                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Right: Phone or Laptop Device Frame */}
                  {hasImage && (
                    <div className="lg:col-span-6">
                      <DeviceMockup project={project} />
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
