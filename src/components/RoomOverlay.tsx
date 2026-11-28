import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ExternalLink, FolderKanban, Image as ImageIcon, Layers } from 'lucide-react';
import {
  CertificateItem,
  DOORS,
  DoorId,
  GALLERY_ITEMS,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { CertificatesManager } from './CertificatesManager';
import { GalleryPlate } from './GalleryPlate';

interface RoomOverlayProps {
  activeRoom: DoorId | null;
  onClose: () => void;
  onSelectGalleryItem: (index: number) => void;
  certificates: CertificateItem[];
  onAddCertificate: (cert: CertificateItem) => void;
  onRemoveCertificate: (id: string) => void;
}

export function RoomOverlay({
  activeRoom,
  onClose,
  onSelectGalleryItem,
  certificates,
  onAddCertificate,
  onRemoveCertificate,
}: RoomOverlayProps) {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${doorMeta.label} room`}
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
            Back to the doors
          </button>

          <div className="font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
            Room {doorMeta.plateNumber} · {doorMeta.label}
          </div>
        </div>

        {/* Room Heading */}
        <div className="mb-10">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {doorMeta.label}
          </h2>
          <p className="mt-2 max-w-2xl text-base text-[#556070] dark:text-[#94A3B8]">
            {doorMeta.summary}
          </p>
        </div>

        {/* Room Content */}
        {activeRoom === 'projects' && (
          <div className="space-y-8">
            {PROJECTS.map((project, idx) => (
              <article
                key={project.id}
                className="grid grid-cols-1 gap-6 rounded-2xl border border-[#D4DBE4] bg-white p-6 md:grid-cols-12 dark:border-[#263042] dark:bg-[#141923]"
              >
                <div className="flex flex-col justify-between md:col-span-6">
                  <div>
                    <div className="font-mono-tabular flex items-center gap-2 text-xs text-[#556070] dark:text-[#94A3B8]">
                      <span>0{idx + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="font-display mt-2 text-2xl font-bold">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#556070] dark:text-[#94A3B8]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4">
                    <p className="font-mono-tabular text-xs text-[#12161F] dark:text-[#F1F4F9]">
                      {project.tools.join(' · ')}
                    </p>
                    <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#1D4ED8] dark:text-[#4F83FF]">
                      <span className="inline-flex items-center gap-1">
                        <FolderKanban aria-hidden="true" className="h-3.5 w-3.5" />
                        {project.liveUrlLabel}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                        {project.repoUrlLabel}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-[#D4DBE4] bg-[#EEF1F5] md:col-span-6 dark:border-[#263042] dark:bg-[#0B0E14]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    className="aspect-video h-full w-full object-cover"
                  />
                </div>
              </article>
            ))}
          </div>
        )}

        {activeRoom === 'skills' && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-[#D4DBE4] bg-white p-6 dark:border-[#263042] dark:bg-[#141923]"
              >
                <div className="flex items-center gap-2 text-[#1D4ED8] dark:text-[#4F83FF]">
                  <Layers aria-hidden="true" className="h-4 w-4" />
                  <h3 className="font-display text-lg font-bold text-[#12161F] dark:text-[#F1F4F9]">
                    {group.domain}
                  </h3>
                </div>
                <p className="mt-1 text-xs text-[#556070] dark:text-[#94A3B8]">
                  {group.subtitle}
                </p>

                <ul className="mt-5 divide-y divide-[#EEF1F5] dark:divide-[#263042]">
                  {group.items.map((item) => (
                    <li key={item.name} className="py-3 first:pt-0 last:pb-0">
                      <div className="text-sm font-semibold">{item.name}</div>
                      <div className="font-mono-tabular mt-0.5 text-xs text-[#556070] dark:text-[#94A3B8]">
                        {item.context}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {activeRoom === 'gallery' && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.map((item, idx) => (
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
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <GalleryPlate variant={item.plateVariant || 'fourier'} />
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{item.title}</span>
                    <ImageIcon aria-hidden="true" className="h-4 w-4 shrink-0 text-[#556070] dark:text-[#94A3B8]" />
                  </div>
                  <p className="mt-1 text-xs text-[#556070] dark:text-[#94A3B8]">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}

        {activeRoom === 'certificates' && (
          <CertificatesManager
            certificates={certificates}
            onAddCertificate={onAddCertificate}
            onRemoveCertificate={onRemoveCertificate}
          />
        )}
      </div>
    </div>
  );
}
