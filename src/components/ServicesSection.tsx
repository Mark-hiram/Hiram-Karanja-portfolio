import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Calendar,
  Cctv,
  Download,
  MessageCircle,
  Palette,
  Wifi,
  Wrench,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BookingServiceKey, WHATSAPP_NUMBER } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';
import { useSectionEntrance } from '../hooks/useSectionEntrance';
import { AnimatedHeading } from './AnimatedHeading';
import { RippleLayer, useRipple } from './RippleLayer';
import { TiltCard } from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onOpenBooking: (service?: BookingServiceKey) => void;
}

const SERVICE_ICONS = {
  'computer-repair': Wrench,
  'software-installation': Download,
  'network-setup': Wifi,
  'cctv-installation': Cctv,
  'graphic-design': Palette,
} as const;

interface ServiceCardProps {
  index: number;
  id: keyof typeof SERVICE_ICONS;
  title: string;
  description: string;
  askForQuoteLabel: string;
  bookMeLabel: string;
  quoteUrl: string;
  onBook: () => void;
}

function ServiceCard({
  index,
  id,
  title,
  description,
  askForQuoteLabel,
  bookMeLabel,
  quoteUrl,
  onBook,
}: ServiceCardProps) {
  const prefersReduced = usePrefersReducedMotion();
  const iconRef = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState<boolean>(prefersReduced);
  const quoteRipple = useRipple();
  const bookRipple = useRipple();

  useEffect(() => {
    if (prefersReduced) {
      setLit(true);
      return;
    }

    const el = iconRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setLit(true);
      return;
    }

    let timeoutId: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !entry.isIntersecting) return;
        timeoutId = window.setTimeout(() => setLit(true), index * 90);
        observer.disconnect();
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [prefersReduced, index]);

  const IconComponent = SERVICE_ICONS[id];

  return (
    <div className="service-card">
      <TiltCard
        as="article"
        maxTilt={2.5}
        className="flex h-full flex-col justify-between rounded-2xl border border-[#D4DBE4] bg-white p-6 shadow-xs dark:border-[#263042] dark:bg-[#0B0E14]"
      >
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono-tabular text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
              0{index + 1}
            </span>
            <div
              ref={iconRef}
              aria-hidden="true"
              className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                prefersReduced ? '' : 'transition-all duration-500 ease-out'
              } ${
                lit
                  ? 'scale-100 border-[#1D4ED8]/45 bg-[#1D4ED8]/10 text-[#1D4ED8] shadow-[0_0_16px_rgba(29,78,216,0.22)] dark:border-[#4F83FF]/50 dark:bg-[#4F83FF]/15 dark:text-[#4F83FF] dark:shadow-[0_0_18px_rgba(79,131,255,0.26)]'
                  : 'scale-95 border-[#D4DBE4] bg-[#F7F8FA] text-[#556070] dark:border-[#263042] dark:bg-[#141923] dark:text-[#94A3B8]'
              }`}
            >
              <IconComponent className="h-4 w-4" />
            </div>
          </div>

          <h3 className="font-display mt-4 text-xl font-bold text-[#12161F] dark:text-[#F1F4F9]">
            {title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#556070] dark:text-[#94A3B8]">
            {description}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#EEF1F5] pt-4 dark:border-[#263042]">
          <a
            href={quoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            onPointerDown={quoteRipple.onPointerDown}
            onClick={quoteRipple.onKeyboardClick}
            className="relative inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2 text-xs font-semibold text-[#12161F] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:hover:border-[#4F83FF] dark:hover:text-[#4F83FF]"
          >
            <RippleLayer ripples={quoteRipple.ripples} />
            <MessageCircle aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{askForQuoteLabel}</span>
          </a>

          <button
            type="button"
            onPointerDown={bookRipple.onPointerDown}
            onClick={(e) => {
              bookRipple.onKeyboardClick(e);
              onBook();
            }}
            className="relative inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:bg-[#4F83FF] dark:text-[#0B0E14] dark:hover:bg-[#3B71F7]"
          >
            <RippleLayer ripples={bookRipple.ripples} />
            <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{bookMeLabel}</span>
          </button>
        </div>
      </TiltCard>
    </div>
  );
}

export function ServicesSection({ onOpenBooking }: ServicesSectionProps) {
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
      gsap.from('.service-card', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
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
      id="services"
      ref={sectionRef}
      className="snap-start scroll-mt-16 border-b border-[#D4DBE4] bg-[#EEF1F5] py-16 sm:py-24 dark:border-[#263042] dark:bg-[#141923]"
    >
      <div ref={containerRef} className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
              {t.services.eyebrow}
            </p>
            <AnimatedHeading
              as="h2"
              text={t.services.heading}
              className="font-display mt-2 text-3xl font-bold tracking-tight text-balance text-[#12161F] sm:text-4xl dark:text-[#F1F4F9]"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#556070] dark:text-[#94A3B8]">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((service, idx) => {
            const quoteText = encodeURIComponent(
              t.services.quoteMessage(service.title)
            );
            const quoteUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${quoteText}`;

            return (
              <ServiceCard
                key={service.id}
                index={idx}
                id={service.id}
                title={service.title}
                description={service.description}
                askForQuoteLabel={t.services.askForQuote}
                bookMeLabel={t.services.bookMe}
                quoteUrl={quoteUrl}
                onBook={() => onOpenBooking(service.id)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
