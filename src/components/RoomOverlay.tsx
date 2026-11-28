import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ExternalLink, FolderKanban, Image as ImageIcon, Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  CertificateItem,
  DOORS,
  DoorId,
  GALLERY_ITEMS,
  HAS_REAL_PROJECTS,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { hasPlaceholder, validText } from '../utils/placeholders';
import { CertificatesManager } from './CertificatesManager';
import { GalleryPlate } from './GalleryPlate';

interface RoomOverlayProps {
  activeRoom: DoorId | null;
  onClose: () => void;
  onSelectGalleryItem: (index: number) => void;
  certificates: CertificateItem[];
}

export function RoomOverlay({
  activeRoom,
  onClose,
  onSelectGalleryItem,
  certificates,
}: RoomOverlayProps) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const backButtonRef = useRef<HTMLButtonElement>(null);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!activeRoom) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (!prefersReducedMotion() && containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.35, ease: 'power3.out' }
      );
    }

    backButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeRoom, onClose]);

  if (!activeRoom) return null;

  const doorMeta = DOORS.find((d) => d.id === activeRoom)!;
  const doorText = t.doors.items[activeRoom];

  const visibleProjects = PROJECTS.filter(
    (p) => !hasPlaceholder(p.title) && !hasPlaceholder(p.description)
  );
  const visibleGalleryItems = GALLERY_ITEMS.filter((item) => {
    const gItem = t.gallery.items[item.id];
    const title = gItem?.title ?? item.title;
    if (hasPlaceholder(title)) return false;
    if (item.kind === 'photo' && (!item.image || hasPlaceholder(item.image))) {
      return false;
    }
    return true;
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${doorText.label}`}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#F7F8FA] text-[#12161F] dark:bg-[#0B0E14] dark:text-[#F1F4F9]"
    >
      <div ref={containerRef} className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Top Bar with Back to the doors */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#D4DBE4] pb-6 dark:border-[#263042]">
          <button
            ref={backButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#D4DBE4] bg-white px-4 py-2 text-sm font-semibold text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:hover:bg-[#1B2230]"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            {t.doors.backToDoors}
          </button>

          <div className="font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
            {t.doors.roomLabel} {doorMeta.plateNumber} · {doorText.label}
          </div>
        </div>

        {/* Room Heading */}
        <div className="mb-10">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {doorText.label}
          </h2>
          <p className="mt-2 max-w-2xl text-base text-[#556070] dark:text-[#94A3B8]">
            {doorText.summary}
          </p>
        </div>

        {/* Room Content */}
        {activeRoom === 'projects' && HAS_REAL_PROJECTS && (
          <div className="space-y-8">
            {visibleProjects.map((project, idx) => {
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

              return (
                <article
                  key={project.id}
                  className="grid grid-cols-1 gap-6 rounded-2xl border border-[#D4DBE4] bg-white p-6 md:grid-cols-12 dark:border-[#263042] dark:bg-[#141923]"
                >
                  <div className={`flex flex-col justify-between ${hasImage ? 'md:col-span-6' : 'md:col-span-12'}`}>
                    <div>
                      <div className="font-mono-tabular flex items-center gap-2 text-xs text-[#556070] dark:text-[#94A3B8]">
                        <span>0{idx + 1}</span>
                        {category && (
                          <>
                            <span aria-hidden="true">·</span>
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
                      <h3 className="font-display mt-2 text-2xl font-bold">
                        {title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#556070] dark:text-[#94A3B8]">
                        {description}
                      </p>
                    </div>

                    {(tools.length > 0 || (liveUrl && liveLabel) || (repoUrl && repoLabel)) && (
                      <div className="mt-6 space-y-4">
                        {tools.length > 0 && (
                          <p className="font-mono-tabular text-xs text-[#12161F] dark:text-[#F1F4F9]">
                            {tools.join(' · ')}
                          </p>
                        )}
                        {((liveUrl && liveLabel) || (repoUrl && repoLabel)) && (
                          <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#1D4ED8] dark:text-[#4F83FF]">
                            {liveUrl && liveLabel && (
                              <a
                                href={liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 hover:underline"
                              >
                                <FolderKanban aria-hidden="true" className="h-3.5 w-3.5" />
                                {liveLabel}
                              </a>
                            )}
                            {repoUrl && repoLabel && (
                              <a
                                href={repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 hover:underline"
                              >
                                <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                                {repoLabel}
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {hasImage && project.image && (
                    <div className="overflow-hidden rounded-xl border border-[#D4DBE4] bg-[#EEF1F5] md:col-span-6 dark:border-[#263042] dark:bg-[#0B0E14]">
                      <img
                        src={project.image}
                        alt={project.imageAlt ?? title}
                        referrerPolicy="no-referrer"
                        className="aspect-video h-full w-full object-cover"
                      />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {activeRoom === 'skills' && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SKILL_GROUPS.map((group) => {
              const gText = t.skills.groups[group.id] ?? group;
              return (
                <div
                  key={group.id}
                  className="rounded-2xl border border-[#D4DBE4] bg-white p-6 dark:border-[#263042] dark:bg-[#141923]"
                >
                  <div className="flex items-center gap-2 text-[#1D4ED8] dark:text-[#4F83FF]">
                    <Layers aria-hidden="true" className="h-4 w-4" />
                    <h3 className="font-display text-lg font-bold text-[#12161F] dark:text-[#F1F4F9]">
                      {gText.domain}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-[#556070] dark:text-[#94A3B8]">
                    {gText.subtitle}
                  </p>

                  <ul className="mt-5 divide-y divide-[#EEF1F5] dark:divide-[#263042]">
                    {gText.items.map((item) => (
                      <li key={item.name} className="py-3 first:pt-0 last:pb-0">
                        <div className="text-sm font-semibold">{item.name}</div>
                        <div className="font-mono-tabular mt-0.5 text-xs text-[#556070] dark:text-[#94A3B8]">
                          {item.context}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}

        {activeRoom === 'gallery' && (
          <div
            className={`grid grid-cols-1 gap-6 ${
              visibleGalleryItems.length === 4
                ? 'sm:grid-cols-2'
                : 'sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {visibleGalleryItems.map((item, idx) => {
              const gItem = t.gallery.items[item.id];
              const title = gItem?.title ?? item.title;
              const caption = validText(gItem?.caption ?? item.caption);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectGalleryItem(idx)}
                  className="group cursor-pointer overflow-hidden rounded-xl border border-[#D4DBE4] bg-white text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#1D4ED8] dark:border-[#263042] dark:bg-[#141923]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EEF1F5] dark:bg-[#1B2230]">
                    {item.kind === 'photo' && item.image ? (
                      <img
                        src={item.image}
                        alt={title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <GalleryPlate variant={item.plateVariant || 'fourier'} />
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold">{title}</span>
                      <ImageIcon aria-hidden="true" className="h-4 w-4 shrink-0 text-[#556070] dark:text-[#94A3B8]" />
                    </div>
                    {caption && (
                      <p className="mt-1 text-xs text-[#556070] dark:text-[#94A3B8]">
                        {caption}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {activeRoom === 'certificates' && (
          <CertificatesManager certificates={certificates} />
        )}
      </div>
    </div>
  );
}
