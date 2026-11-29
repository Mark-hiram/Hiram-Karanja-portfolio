import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { DOORS, DoorId, PROJECTS } from '../data/portfolioData';
import { useSectionEntrance } from '../hooks/useSectionEntrance';
import { hasPlaceholder, validText } from '../utils/placeholders';

gsap.registerPlugin(ScrollTrigger);

interface DoorsSectionProps {
  activeRoom: DoorId | null;
  onOpenRoom: (roomId: DoorId) => void;
}

const VISIBLE_DOORS = DOORS;

export function DoorsSection({ activeRoom, onOpenRoom }: DoorsSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  useSectionEntrance(sectionRef, containerRef);
  const doorLeafRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const portalRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [hoveredDoor, setHoveredDoor] = useState<DoorId | null>(null);
  const [isZooming, setIsZooming] = useState(false);
  const prevRoomRef = useRef<DoorId | null>(null);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reset doors cleanly whenever returning from a room with a reverse transition
  useEffect(() => {
    const previousRoom = prevRoomRef.current;
    prevRoomRef.current = activeRoom;

    if (activeRoom !== null) return;
    setIsZooming(false);
    setHoveredDoor(null);

    if (gridRef.current) {
      gsap.set(gridRef.current, { clearProps: 'transform,opacity' });
    }

    VISIBLE_DOORS.forEach((door) => {
      const leaf = doorLeafRefs.current[door.id];
      const portal = portalRefs.current[door.id];
      const isReturningDoor = previousRoom === door.id;

      if (leaf) {
        if (isReturningDoor && !prefersReducedMotion()) {
          gsap.fromTo(
            leaf,
            { rotateY: -65 },
            {
              rotateY: 0,
              duration: 0.5,
              ease: 'power2.out',
              transformOrigin: 'left center',
            }
          );
        } else {
          gsap.set(leaf, { rotateY: 0 });
        }
      }

      if (portal) {
        if (isReturningDoor && !prefersReducedMotion()) {
          gsap.fromTo(
            portal,
            { scale: 1.25, opacity: 0.25 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.42,
              ease: 'power3.out',
              clearProps: 'transform,opacity,zIndex',
            }
          );
        } else {
          gsap.set(portal, { clearProps: 'transform,opacity,zIndex' });
        }
      }
    });
  }, [activeRoom]);

  // Subtle entrance reveal on scroll
  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.door-card-item', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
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

  const handlePeek = (doorId: DoorId, open: boolean) => {
    if (isZooming) return;
    setHoveredDoor(open ? doorId : null);
    const leaf = doorLeafRefs.current[doorId];
    if (!leaf) return;

    if (prefersReducedMotion()) {
      gsap.set(leaf, { rotateY: open ? -26 : 0 });
      return;
    }

    gsap.to(leaf, {
      rotateY: open ? -26 : 0,
      duration: 0.35,
      ease: 'power2.out',
      transformOrigin: 'left center',
    });
  };

  const handleEnterDoor = (doorId: DoorId) => {
    if (isZooming) return;
    setIsZooming(true);

    const leaf = doorLeafRefs.current[doorId];
    const portal = portalRefs.current[doorId];

    if (prefersReducedMotion() || !leaf || !portal) {
      onOpenRoom(doorId);
      setIsZooming(false);
      return;
    }

    // Bring clicked portal forward and calculate camera zoom center
    gsap.set(portal, { zIndex: 30 });

    const tl = gsap.timeline({
      onComplete: () => {
        onOpenRoom(doorId);
      },
    });

    tl.to(leaf, {
      rotateY: -108,
      duration: 0.42,
      ease: 'power3.inOut',
      transformOrigin: 'left center',
    }).to(
      portal,
      {
        scale: 2.35,
        opacity: 0,
        duration: 0.48,
        ease: 'power2.in',
        transformOrigin: 'center center',
      },
      '-=0.12'
    );
  };

  const visibleProjects = PROJECTS.filter((p) => Boolean(validText(p.title)));

  return (
    <section
      id="doors"
      ref={sectionRef}
      className="snap-start scroll-mt-16 border-b border-[#D4DBE4] bg-[#EEF1F5] py-16 sm:py-24 dark:border-[#263042] dark:bg-[#141923]"
    >
      <div ref={containerRef} className="print:hidden mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
              {t.doors.eyebrow}
            </p>
            <h2 className="font-display mt-2 max-w-xl text-3xl font-bold tracking-tight text-balance text-[#12161F] sm:text-4xl dark:text-[#F1F4F9]">
              {t.doors.heading}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#556070] dark:text-[#94A3B8]">
            {t.doors.subtitle}
          </p>
        </div>

        <div
          ref={gridRef}
          className={`grid grid-cols-1 gap-8 ${
            VISIBLE_DOORS.length === 3
              ? 'md:grid-cols-3'
              : 'sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {VISIBLE_DOORS.map((door) => {
            const isPeeking = hoveredDoor === door.id;
            const doorText = t.doors.items[door.id];
            const visibleInsideList = doorText.insideList.filter(
              (item) => !hasPlaceholder(item)
            );
            return (
              <div
                key={door.id}
                ref={(el) => {
                  portalRefs.current[door.id] = el;
                }}
                className="door-card-item flex flex-col items-center"
              >
                {/* Arched Architectural Door Frame */}
                <div className="perspective-1400 relative w-full max-w-[260px]">
                  <button
                    type="button"
                    onClick={() => handleEnterDoor(door.id)}
                    onMouseEnter={() => handlePeek(door.id, true)}
                    onMouseLeave={() => handlePeek(door.id, false)}
                    onFocus={() => handlePeek(door.id, true)}
                    onBlur={() => handlePeek(door.id, false)}
                    aria-label={`${t.doors.openDoorLabel(doorText.label)}${
                      visibleInsideList.length > 0
                        ? `. ${visibleInsideList.join(', ')}`
                        : ''
                    }`}
                    className="group relative block w-full cursor-pointer rounded-t-[130px] rounded-b-lg border-4 border-[#CBD5E1] bg-[#0F172A] p-2 shadow-md transition-shadow hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] dark:border-[#334155] dark:bg-[#05080F] dark:focus-visible:outline-[#4F83FF]"
                  >
                    {/* Interior Alcove (revealed as door swings open) */}
                    <div className="relative flex aspect-[3/4.4] w-full flex-col justify-end overflow-hidden rounded-t-[118px] rounded-b-sm bg-gradient-to-b from-[#0F172A] via-[#1E293B] to-[#0B0E14] p-4 text-left">
                      {/* Soft interior spotlight */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-x-4 top-6 h-24 rounded-full bg-white/10 blur-xl transition-opacity duration-300 ${
                          isPeeking ? 'opacity-100' : 'opacity-20'
                        }`}
                      />

                      <div className="relative z-0 space-y-2 pb-2 pl-6">
                        <p className="font-mono-tabular text-[11px] font-medium text-[#93C5FD]">
                          {t.doors.insidePrefix} {doorText.label}
                        </p>
                        {visibleInsideList.length > 0 && (
                          <ul className="space-y-1.5 text-xs font-medium text-[#F1F4F9]">
                            {visibleInsideList.map((item) => (
                              <li key={item} className="leading-snug">
                                {item}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      {/* 3D Hinged Door Leaf */}
                      <div
                        ref={(el) => {
                          doorLeafRefs.current[door.id] = el;
                        }}
                        className={`preserve-3d absolute inset-0 flex flex-col items-center justify-between rounded-t-[118px] rounded-b-sm border border-white/15 px-5 py-7 shadow-inner ${door.doorBg}`}
                        style={{ transformOrigin: 'left center' }}
                      >
                        {/* Recessed inner arch moulding */}
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-3 rounded-t-[106px] rounded-b-xs border ${door.doorAccent}`}
                        />

                        {/* Engraved Brass Name Plate */}
                        <div className="relative z-10 mt-6 rounded-sm border border-[#F59E0B]/50 bg-[#FFFBEB] px-3.5 py-1.5 text-center shadow-xs dark:bg-[#FEF3C7]">
                          <span className="font-mono-tabular block text-[10px] font-medium text-[#92400E]">
                            {door.plateNumber}
                          </span>
                          <span className="font-display block text-sm font-bold tracking-tight text-[#12161F]">
                            {doorText.label}
                          </span>
                        </div>

                        {/* Middle architectural panel */}
                        <div
                          aria-hidden="true"
                          className="relative z-10 my-auto h-20 w-full max-w-[110px] rounded-sm border border-white/15 bg-black/10"
                        />

                        {/* Brass Door Handle (right side) */}
                        <div
                          aria-hidden="true"
                          className="absolute right-4 top-1/2 z-10 flex -translate-y-1/2 items-center"
                        >
                          <div className="flex h-9 w-3 flex-col items-center justify-center rounded-full border border-[#B45309] bg-gradient-to-b from-[#FDE68A] via-[#F59E0B] to-[#B45309] shadow-sm">
                            <span className="h-2.5 w-1 rounded-full bg-[#78350F]/40" />
                          </div>
                          <div className="-ml-1.5 h-2 w-5 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FDE68A] shadow-xs transition-transform duration-200 group-hover:rotate-[-8deg]" />
                        </div>

                        {/* Threshold step detail */}
                        <div
                          aria-hidden="true"
                          className="relative z-10 font-mono-tabular text-[11px] font-medium text-white/80"
                        >
                          <span className="hidden opacity-0 transition-opacity duration-200 motion-reduce:transition-none group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:block">
                            {t.doors.clickToEnter}
                          </span>
                          <span className="block [@media(hover:hover)_and_(pointer:fine)]:hidden">
                            {t.doors.tapToEnter}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Below-door quiet summary */}
                <p className="mt-4 max-w-[240px] text-center text-xs leading-relaxed text-[#556070] dark:text-[#94A3B8]">
                  {doorText.summary}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Print-only Projects Summary so main portfolio PDF export includes My Projects */}
      {visibleProjects.length > 0 && (
        <div className="mx-auto hidden max-w-6xl px-4 print:block sm:px-6">
          <div className="mb-6">
            <p className="font-mono-tabular text-xs font-medium text-[#1D4ED8]">
              {t.projects.eyebrow}
            </p>
            <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-[#12161F]">
              {t.projects.pageHeading}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#556070]">
              {t.projects.pageIntro}
            </p>
          </div>

          <div className="space-y-4">
            {visibleProjects.map((project, idx) => {
              const pText = t.projects.items[project.id];
              const title = validText(pText?.title) ?? validText(project.title) ?? '';
              const category = validText(pText?.category) ?? validText(project.category);
              const year = validText(project.year);
              const description = validText(pText?.description) ?? validText(project.description);
              const role = validText(pText?.role) ?? validText(project.role);
              const impactStat = validText(pText?.impactStat) ?? validText(project.impactStat);
              const features = (pText?.features ?? project.features ?? []).filter(
                (f) => !hasPlaceholder(f) && Boolean(f.trim())
              );
              const tools = project.tools.filter(
                (tool) => !hasPlaceholder(tool) && Boolean(tool.trim())
              );
              const liveUrl = validText(project.liveUrl);
              const repoUrl = validText(project.repoUrl);

              return (
                <article
                  key={project.id}
                  className="rounded-2xl border border-[#CBD5E1] bg-white p-5"
                >
                  <div className="font-mono-tabular flex flex-wrap items-center gap-2 text-xs text-[#1D4ED8]">
                    <span>0{idx + 1}</span>
                    {category && (
                      <>
                        <span>/</span>
                        <span>{category}</span>
                      </>
                    )}
                    {year && (
                      <>
                        <span>·</span>
                        <span className="text-[#556070]">{year}</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display mt-2 text-xl font-bold text-[#12161F]">
                    {title}
                  </h3>

                  {role && (
                    <p className="mt-1 text-xs font-semibold text-[#556070]">
                      {t.projects.roleLabel}: <span className="text-[#12161F]">{role}</span>
                    </p>
                  )}

                  {impactStat && (
                    <p className="mt-2 text-xs font-semibold text-[#115E59]">
                      {t.projects.impactLabel}: {impactStat}
                    </p>
                  )}

                  {description && (
                    <p className="mt-2 text-sm leading-relaxed text-[#556070]">
                      {description}
                    </p>
                  )}

                  {features.length > 0 && (
                    <p className="mt-2 text-xs text-[#556070]">
                      <span className="font-semibold text-[#12161F]">
                        {t.projects.featuresLabel}:{' '}
                      </span>
                      {features.join(' · ')}
                    </p>
                  )}

                  {tools.length > 0 && (
                    <p className="mt-1.5 text-xs text-[#556070]">
                      <span className="font-semibold text-[#12161F]">
                        {t.projects.toolsLabel}:{' '}
                      </span>
                      {tools.join(', ')}
                    </p>
                  )}

                  {(liveUrl || repoUrl) && (
                    <div className="font-mono-tabular mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#1D4ED8]">
                      {liveUrl && <span>{t.projects.liveDemoLabel}: {liveUrl}</span>}
                      {repoUrl && <span>{t.projects.codeLabel}: {repoUrl}</span>}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
