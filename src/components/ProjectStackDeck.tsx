import { RefObject, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Calculator,
  ChevronRight,
  Code2,
  Cpu,
  FolderKanban,
  Layers,
  Smartphone,
  TrendingUp,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ProjectIconKey, ProjectItem } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';
import { hasPlaceholder, validText } from '../utils/placeholders';
import { TiltCard } from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

function AppProjectIcon({
  icon,
  device,
}: {
  icon?: ProjectIconKey;
  device?: 'laptop' | 'phone';
}) {
  const IconComponent =
    icon === 'code'
      ? Code2
      : icon === 'cpu'
        ? Cpu
        : icon === 'chart'
          ? BarChart3
          : icon === 'calculator'
            ? Calculator
            : icon === 'smartphone'
              ? Smartphone
              : icon === 'layers'
                ? Layers
                : device === 'phone'
                  ? Smartphone
                  : FolderKanban;

  return (
    <div
      aria-hidden="true"
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4DBE4] bg-[#EEF1F5] text-[#1D4ED8] shadow-xs dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#4F83FF]"
    >
      <IconComponent className="h-5 w-5" />
    </div>
  );
}

function DeviceMockup({
  project,
  title,
  scrollContainerRef,
}: {
  project: ProjectItem;
  title: string;
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}) {
  const prefersReduced = usePrefersReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState<boolean>(prefersReduced);
  const imageSrc = validText(project.image);

  useEffect(() => {
    if (!imageSrc) return;
    if (prefersReduced) {
      setRevealed(true);
      return;
    }

    const el = frameRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !entry.isIntersecting) return;
        setRevealed(true);
        observer.disconnect();
      },
      {
        root: scrollContainerRef?.current ?? null,
        threshold: 0.2,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [imageSrc, prefersReduced, scrollContainerRef]);

  if (!imageSrc) return null;

  const curtainOverlay = !prefersReduced && (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-10 origin-right bg-[#EEF1F5] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-[#141923] ${
        revealed ? 'scale-x-0' : 'scale-x-100'
      }`}
    >
      <div className="absolute inset-y-0 left-0 w-1 bg-[#1D4ED8]/70 dark:bg-[#4F83FF]/75" />
    </div>
  );

  if (project.device === 'phone') {
    return (
      <div ref={frameRef} className="flex items-center justify-center py-2">
        <div className="relative w-[220px] rounded-[2.2rem] border-[6px] border-[#1E293B] bg-[#0F172A] p-2 shadow-xl sm:w-[240px] dark:border-[#334155]">
          <div
            aria-hidden="true"
            className="mx-auto mb-2 h-3.5 w-16 rounded-full bg-[#1E293B]"
          />
          <div className="relative overflow-hidden rounded-[1.5rem] bg-white dark:bg-[#0B0E14]">
            <img
              src={imageSrc}
              alt={validText(project.imageAlt) ?? title}
              referrerPolicy="no-referrer"
              className="aspect-[9/16] w-full object-cover"
            />
            {curtainOverlay}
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
    <div ref={frameRef} className="flex flex-col items-center justify-center">
      <div className="w-full rounded-t-xl border-[6px] border-[#1E293B] bg-[#0F172A] p-1.5 shadow-xl dark:border-[#334155]">
        <div className="mb-1 flex items-center justify-center">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#475569]" />
        </div>
        <div className="relative overflow-hidden rounded-sm bg-white dark:bg-[#0B0E14]">
          <img
            src={imageSrc}
            alt={validText(project.imageAlt) ?? title}
            referrerPolicy="no-referrer"
            className="aspect-video w-full object-cover"
          />
          {curtainOverlay}
        </div>
      </div>
      <div
        aria-hidden="true"
        className="h-3 w-[104%] rounded-b-lg border-t border-[#475569] bg-gradient-to-b from-[#CBD5E1] to-[#94A3B8] shadow-md dark:from-[#475569] dark:to-[#1E293B]"
      />
    </div>
  );
}

interface ResolvedProject {
  raw: ProjectItem;
  title: string;
  category?: string;
  year?: string;
  description?: string;
  role?: string;
  problem?: string;
  whatIDid?: string;
  result?: string;
  impactStat?: string;
  features: string[];
  tools: string[];
  image?: string;
  liveUrl?: string;
  liveLabel: string;
  repoUrl?: string;
  repoLabel: string;
}

interface ProjectStackDeckProps {
  projects: ProjectItem[];
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
  baseTopOffset?: number;
}

export function ProjectStackDeck({
  projects,
  scrollContainerRef,
  baseTopOffset = 20,
}: ProjectStackDeckProps) {
  const { t } = useLanguage();
  const deckRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const detailCloseRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [unpinnedMap, setUnpinnedMap] = useState<Record<number, boolean>>({});
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const resolvedProjects = useMemo<ResolvedProject[]>(() => {
    return projects
      .filter((project) => Boolean(validText(project.title)))
      .map((project) => {
        const pText = t.projects.items[project.id];
        const title = validText(pText?.title) ?? validText(project.title) ?? '';
        return {
          raw: project,
          title,
          category: validText(pText?.category) ?? validText(project.category),
          year: validText(project.year),
          description: validText(pText?.description) ?? validText(project.description),
          role: validText(pText?.role) ?? validText(project.role),
          problem: validText(pText?.problem) ?? validText(project.problem),
          whatIDid: validText(pText?.whatIDid) ?? validText(project.whatIDid),
          result: validText(pText?.result) ?? validText(project.result),
          impactStat: validText(pText?.impactStat) ?? validText(project.impactStat),
          features: (pText?.features ?? project.features ?? []).filter(
            (feature) => !hasPlaceholder(feature) && Boolean(feature.trim())
          ),
          tools: project.tools.filter((tool) => !hasPlaceholder(tool) && Boolean(tool.trim())),
          image: validText(project.image),
          liveUrl: validText(project.liveUrl),
          liveLabel:
            validText(pText?.liveUrlLabel) ??
            validText(project.liveUrlLabel) ??
            t.projects.liveDemoLabel,
          repoUrl: validText(project.repoUrl),
          repoLabel:
            validText(pText?.repoUrlLabel) ??
            validText(project.repoUrlLabel) ??
            t.projects.codeLabel,
        };
      });
  }, [projects, t.projects]);

  const { categories, categoryCounts } = useMemo(() => {
    const counts = new Map<string, number>();
    const list: string[] = [];
    resolvedProjects.forEach((p) => {
      if (p.category) {
        if (!counts.has(p.category)) {
          list.push(p.category);
        }
        counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
      }
    });
    return { categories: list, categoryCounts: counts };
  }, [resolvedProjects]);

  const effectiveCategory =
    activeCategory === 'ALL' || categories.includes(activeCategory)
      ? activeCategory
      : 'ALL';

  const filteredProjects = useMemo(() => {
    if (effectiveCategory === 'ALL') return resolvedProjects;
    return resolvedProjects.filter((p) => p.category === effectiveCategory);
  }, [effectiveCategory, resolvedProjects]);

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, filteredProjects.length);
  }, [filteredProjects.length]);

  const handleSelectCategory = (category: string) => {
    setActiveCategory(category);
    const scroller = scrollContainerRef?.current;
    if (scroller && scroller.scrollTop > 220) {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      scroller.scrollTo({
        top: 0,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    }
  };

  const selectedProject = useMemo(
    () => resolvedProjects.find((p) => p.raw.id === selectedProjectId) ?? null,
    [resolvedProjects, selectedProjectId]
  );

  // Measure each card; if taller than the viewport/container, disable pinning so nothing gets cut off
  useEffect(() => {
    if (filteredProjects.length === 0) {
      setUnpinnedMap({});
      return;
    }

    const evaluateHeights = () => {
      const containerHeight =
        scrollContainerRef?.current?.clientHeight ?? window.innerHeight;
      const nextMap: Record<number, boolean> = {};

      cardRefs.current.forEach((card, index) => {
        if (!card || index >= filteredProjects.length) return;
        const topOffset = baseTopOffset + Math.min(index, 5) * 18;
        const maxAvailable = containerHeight - topOffset - 16;
        nextMap[index] = card.scrollHeight > maxAvailable;
      });

      setUnpinnedMap(nextMap);
    };

    evaluateHeights();
    window.addEventListener('resize', evaluateHeights);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(evaluateHeights);
      cardRefs.current.forEach((card) => {
        if (card) observer?.observe(card);
      });
    }

    return () => {
      window.removeEventListener('resize', evaluateHeights);
      observer?.disconnect();
    };
  }, [baseTopOffset, filteredProjects.length, scrollContainerRef]);

  // GSAP ScrollTrigger depth scaling as new cards stack over earlier ones
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !deckRef.current || filteredProjects.length < 2) return;

    const scrollerEl = scrollContainerRef?.current ?? undefined;
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card, index) => {
        if (!card || index >= filteredProjects.length - 1) return;
        if (unpinnedMap[index]) return;
        const nextCard = cardRefs.current[index + 1];
        if (!nextCard) return;

        gsap.to(card, {
          scale: 0.96,
          opacity: 0.92,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            scroller: scrollerEl,
            start: 'top 82%',
            end: 'top 22%',
            scrub: true,
          },
        });
      });
    }, deckRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [filteredProjects.length, scrollContainerRef, unpinnedMap]);

  // Manage focus & Escape key for the Project Case Study modal
  useEffect(() => {
    if (!selectedProject) return;
    detailCloseRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setSelectedProjectId(null);
        lastTriggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [selectedProject]);

  const openProjectDetails = (projectId: string, triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl ?? (document.activeElement as HTMLElement | null);
    setSelectedProjectId(projectId);
  };

  const closeProjectDetails = () => {
    setSelectedProjectId(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  if (resolvedProjects.length === 0) {
    return (
      <div className="rounded-3xl border border-[#D4DBE4] bg-white p-8 text-base font-medium text-[#556070] shadow-xs sm:p-10 dark:border-[#263042] dark:bg-[#141923] dark:text-[#94A3B8]">
        {t.projects.emptyNotice}
      </div>
    );
  }

  return (
    <div>
      {/* Category Filter Buttons */}
      {categories.length > 0 && (
        <div
          role="group"
          aria-label={t.projects.filterLabel}
          className="mb-8 flex flex-wrap items-center gap-2.5"
        >
          <button
            type="button"
            onClick={() => handleSelectCategory('ALL')}
            aria-pressed={effectiveCategory === 'ALL'}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:focus-visible:outline-[#4F83FF] ${
              effectiveCategory === 'ALL'
                ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white dark:border-[#4F83FF] dark:bg-[#4F83FF] dark:text-[#0B0E14]'
                : 'border-[#D4DBE4] bg-white text-[#556070] hover:border-[#1D4ED8] hover:text-[#12161F] dark:border-[#263042] dark:bg-[#141923] dark:text-[#94A3B8] dark:hover:border-[#4F83FF] dark:hover:text-[#F1F4F9]'
            }`}
          >
            <span>{t.projects.allCategories}</span>
            <span className="font-mono-tabular opacity-80">
              ({resolvedProjects.length})
            </span>
          </button>

          {categories.map((cat) => {
            const isSelected = effectiveCategory === cat;
            const count = categoryCounts.get(cat) ?? 0;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleSelectCategory(cat)}
                aria-pressed={isSelected}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:focus-visible:outline-[#4F83FF] ${
                  isSelected
                    ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white dark:border-[#4F83FF] dark:bg-[#4F83FF] dark:text-[#0B0E14]'
                    : 'border-[#D4DBE4] bg-white text-[#556070] hover:border-[#1D4ED8] hover:text-[#12161F] dark:border-[#263042] dark:bg-[#141923] dark:text-[#94A3B8] dark:hover:border-[#4F83FF] dark:hover:text-[#F1F4F9]'
                }`}
              >
                <span>{cat}</span>
                <span className="font-mono-tabular opacity-80">({count})</span>
              </button>
            );
          })}
        </div>
      )}

      {filteredProjects.length === 0 ? (
        <div className="rounded-3xl border border-[#D4DBE4] bg-white p-8 text-sm text-[#556070] dark:border-[#263042] dark:bg-[#141923] dark:text-[#94A3B8]">
          {t.projects.noCategoryMatches}
        </div>
      ) : (
        <div ref={deckRef} className="relative space-y-8 pb-8 sm:space-y-10">
          {filteredProjects.map((project, index) => {
            const hasImage = Boolean(project.image);
            const hasCaseStudy = Boolean(
              project.problem || project.whatIDid || project.result
            );
            const isEven = index % 2 === 0;
            const isTall = Boolean(unpinnedMap[index]);
            const stickyTop = baseTopOffset + Math.min(index, 5) * 18;

            return (
              <article
                key={project.raw.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                style={isTall ? undefined : { top: `${stickyTop}px` }}
                className={`${isTall ? 'relative' : 'sticky'} origin-top`}
              >
                <TiltCard
                  maxTilt={2.2}
                  onClick={(e) => {
                    if (!hasCaseStudy) return;
                    if ((e.target as HTMLElement).closest('a, button')) return;
                    openProjectDetails(project.raw.id, e.currentTarget);
                  }}
                  className={`${
                    hasCaseStudy
                      ? 'cursor-pointer hover:border-[#1D4ED8]/60 dark:hover:border-[#4F83FF]/60'
                      : ''
                  } rounded-3xl border border-[#D4DBE4] bg-white p-6 shadow-lg transition-colors sm:p-10 lg:p-12 dark:border-[#263042] dark:bg-[#141923]`}
                >
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Text Column: always above screenshot on small screens, alternates left/right on lg+ */}
                  <div
                    className={`order-1 flex flex-col justify-between ${
                      hasImage
                        ? isEven
                          ? 'lg:order-1 lg:col-span-6'
                          : 'lg:order-2 lg:col-span-6'
                        : 'lg:col-span-12'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3.5">
                        <AppProjectIcon
                          icon={project.raw.icon}
                          device={project.raw.device}
                        />
                        <div className="font-mono-tabular flex flex-wrap items-center gap-2 text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
                          <span>0{index + 1}</span>
                          {project.category && (
                            <>
                              <span aria-hidden="true">/</span>
                              <span>{project.category}</span>
                            </>
                          )}
                          {project.year && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#556070] dark:text-[#94A3B8]">
                                {project.year}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      <h3 className="font-display mt-5 text-2xl font-bold tracking-tight text-[#12161F] sm:text-3xl lg:text-4xl dark:text-[#F1F4F9]">
                        {project.title}
                      </h3>

                      {project.role && (
                        <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#12161F] dark:text-[#F1F4F9]">
                          <Briefcase
                            aria-hidden="true"
                            className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#4F83FF]"
                          />
                          <span className="text-[#556070] dark:text-[#94A3B8]">
                            {t.projects.roleLabel}:
                          </span>
                          <span>{project.role}</span>
                        </div>
                      )}

                      {project.impactStat && (
                        <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#115E59]/25 bg-[#115E59]/8 px-3 py-1.5 text-xs font-semibold text-[#115E59] dark:border-[#5EEAD4]/25 dark:bg-[#5EEAD4]/10 dark:text-[#5EEAD4]">
                          <TrendingUp aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                          <span>{project.impactStat}</span>
                        </div>
                      )}

                      {project.description && (
                        <p className="mt-4 text-sm leading-relaxed text-[#556070] sm:text-base dark:text-[#94A3B8]">
                          {project.description}
                        </p>
                      )}

                      {project.features.length > 0 && (
                        <div className="mt-5">
                          <p className="text-xs font-medium text-[#556070] dark:text-[#94A3B8]">
                            {t.projects.featuresLabel}
                          </p>
                          <ul className="mt-2 flex flex-wrap gap-2">
                            {project.features.map((feature) => (
                              <li
                                key={feature}
                                className="rounded-md border border-[#D4DBE4] bg-[#EEF1F5] px-2.5 py-1 text-xs font-medium text-[#12161F] first-letter:uppercase dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9]"
                              >
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {(project.tools.length > 0 ||
                      project.liveUrl ||
                      project.repoUrl ||
                      hasCaseStudy) && (
                      <div className="mt-6 border-t border-[#EEF1F5] pt-5 dark:border-[#263042]">
                        {project.tools.length > 0 && (
                          <div>
                            <p className="text-xs font-medium text-[#556070] dark:text-[#94A3B8]">
                              {t.projects.toolsLabel}
                            </p>
                            <ul className="mt-2 flex flex-wrap gap-2">
                              {project.tools.map((tool) => (
                                <li
                                  key={tool}
                                  className="font-mono-tabular rounded-md border border-[#D4DBE4] bg-[#F7F8FA] px-2.5 py-1 text-xs font-medium text-[#12161F] dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9]"
                                >
                                  {tool}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {(hasCaseStudy || project.liveUrl || project.repoUrl) && (
                          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-semibold">
                            {hasCaseStudy && (
                              <button
                                type="button"
                                aria-haspopup="dialog"
                                onClick={(e) =>
                                  openProjectDetails(project.raw.id, e.currentTarget)
                                }
                                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-4 py-2 text-xs font-semibold text-[#12161F] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:hover:border-[#4F83FF] dark:hover:text-[#4F83FF]"
                              >
                                <span>{t.projects.viewDetails}</span>
                                <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                              </button>
                            )}

                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] items-center gap-1.5 text-[#1D4ED8] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:text-[#4F83FF]"
                              >
                                <span>{project.liveLabel}</span>
                                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                              </a>
                            )}

                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] items-center gap-1.5 text-[#556070] hover:text-[#12161F] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#F1F4F9]"
                              >
                                <span>{project.repoLabel}</span>
                                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Screenshot Column: stacked below text on small screens, alternates on lg+ */}
                  {hasImage && (
                    <div
                      className={`order-2 ${
                        isEven ? 'lg:order-2' : 'lg:order-1'
                      } lg:col-span-6`}
                    >
                      <DeviceMockup
                        project={project.raw}
                        title={project.title}
                        scrollContainerRef={scrollContainerRef}
                      />
                    </div>
                  )}
                  </div>
                </TiltCard>
              </article>
            );
          })}
        </div>
      )}

      {/* Case Study Detail Modal (Problem, What I did, Result) */}
      {selectedProject && (
        <div
          data-project-detail-modal="true"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeProjectDetails();
          }}
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-xs sm:p-6"
        >
          <div className="my-auto w-full max-w-3xl rounded-3xl border border-[#D4DBE4] bg-white p-6 text-[#12161F] shadow-2xl sm:p-8 dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9]">
            <div className="flex items-start justify-between gap-4 border-b border-[#EEF1F5] pb-5 dark:border-[#263042]">
              <div className="flex items-start gap-3.5">
                <AppProjectIcon
                  icon={selectedProject.raw.icon}
                  device={selectedProject.raw.device}
                />
                <div>
                  <div className="font-mono-tabular flex flex-wrap items-center gap-2 text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
                    {selectedProject.category && <span>{selectedProject.category}</span>}
                    {selectedProject.category && selectedProject.year && (
                      <span aria-hidden="true">·</span>
                    )}
                    {selectedProject.year && (
                      <span className="text-[#556070] dark:text-[#94A3B8]">
                        {selectedProject.year}
                      </span>
                    )}
                  </div>
                  <h3
                    id="project-detail-title"
                    className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                  {selectedProject.role && (
                    <p className="mt-1 text-xs font-semibold text-[#556070] dark:text-[#94A3B8]">
                      {t.projects.roleLabel}:{' '}
                      <span className="text-[#12161F] dark:text-[#F1F4F9]">
                        {selectedProject.role}
                      </span>
                    </p>
                  )}
                </div>
              </div>

              <button
                ref={detailCloseRef}
                type="button"
                onClick={closeProjectDetails}
                aria-label={t.projects.closeDetails}
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D4DBE4] bg-[#F7F8FA] text-[#12161F] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:hover:border-[#4F83FF] dark:hover:text-[#4F83FF]"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              {selectedProject.impactStat && (
                <div className="inline-flex items-center gap-2 rounded-lg border border-[#115E59]/25 bg-[#115E59]/8 px-3 py-1.5 text-xs font-semibold text-[#115E59] dark:border-[#5EEAD4]/25 dark:bg-[#5EEAD4]/10 dark:text-[#5EEAD4]">
                  <TrendingUp aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {t.projects.impactLabel}: {selectedProject.impactStat}
                  </span>
                </div>
              )}

              {selectedProject.description && (
                <p className="text-sm leading-relaxed text-[#556070] sm:text-base dark:text-[#94A3B8]">
                  {selectedProject.description}
                </p>
              )}

              {selectedProject.features.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-[#556070] dark:text-[#94A3B8]">
                    {t.projects.featuresLabel}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {selectedProject.features.map((feature) => (
                      <li
                        key={feature}
                        className="rounded-md border border-[#D4DBE4] bg-[#EEF1F5] px-2.5 py-1 text-xs font-medium text-[#12161F] first-letter:uppercase dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9]"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {(selectedProject.problem ||
                selectedProject.whatIDid ||
                selectedProject.result) && (
                <div className="grid grid-cols-1 gap-4">
                  {selectedProject.problem && (
                    <div className="rounded-2xl border border-[#D4DBE4] bg-[#F7F8FA] p-5 dark:border-[#263042] dark:bg-[#0B0E14]">
                      <h4 className="font-mono-tabular text-xs font-semibold text-[#1D4ED8] dark:text-[#4F83FF]">
                        {t.projects.problemLabel}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#12161F] dark:text-[#F1F4F9]">
                        {selectedProject.problem}
                      </p>
                    </div>
                  )}

                  {selectedProject.whatIDid && (
                    <div className="rounded-2xl border border-[#D4DBE4] bg-[#F7F8FA] p-5 dark:border-[#263042] dark:bg-[#0B0E14]">
                      <h4 className="font-mono-tabular text-xs font-semibold text-[#1D4ED8] dark:text-[#4F83FF]">
                        {t.projects.whatIDidLabel}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#12161F] dark:text-[#F1F4F9]">
                        {selectedProject.whatIDid}
                      </p>
                    </div>
                  )}

                  {selectedProject.result && (
                    <div className="rounded-2xl border border-[#D4DBE4] bg-[#F7F8FA] p-5 dark:border-[#263042] dark:bg-[#0B0E14]">
                      <h4 className="font-mono-tabular text-xs font-semibold text-[#115E59] dark:text-[#5EEAD4]">
                        {t.projects.resultLabel}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#12161F] dark:text-[#F1F4F9]">
                        {selectedProject.result}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {selectedProject.image && (
                <div className="pt-2">
                  <DeviceMockup
                    project={selectedProject.raw}
                    title={selectedProject.title}
                  />
                </div>
              )}

              {selectedProject.tools.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-[#556070] dark:text-[#94A3B8]">
                    {t.projects.toolsLabel}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {selectedProject.tools.map((tool) => (
                      <li
                        key={tool}
                        className="font-mono-tabular rounded-md border border-[#D4DBE4] bg-[#F7F8FA] px-2.5 py-1 text-xs font-medium text-[#12161F] dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9]"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {(selectedProject.liveUrl || selectedProject.repoUrl) && (
                <div className="flex flex-wrap items-center gap-5 border-t border-[#EEF1F5] pt-5 text-sm font-semibold dark:border-[#263042]">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-[#1D4ED8] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:text-[#4F83FF]"
                    >
                      {selectedProject.liveLabel}
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  )}
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-[#556070] hover:text-[#12161F] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#F1F4F9]"
                    >
                      {selectedProject.repoLabel}
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
