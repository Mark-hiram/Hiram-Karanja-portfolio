import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CertificateItem } from '../data/portfolioData';
import { useSectionEntrance } from '../hooks/useSectionEntrance';
import { AnimatedHeading } from './AnimatedHeading';
import { CertificatesManager } from './CertificatesManager';

interface CertificatesSectionProps {
  certificates: CertificateItem[];
}

export function CertificatesSection({ certificates }: CertificatesSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  useSectionEntrance(sectionRef, containerRef);

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="snap-start scroll-mt-16 border-b border-[#D4DBE4] bg-[#F7F8FA] py-16 sm:py-24 dark:border-[#263042] dark:bg-[#0B0E14]"
    >
      <div ref={containerRef} className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
              {t.certificates.eyebrow}
            </p>
            <AnimatedHeading
              as="h2"
              text={t.certificates.heading}
              className="font-display mt-2 text-3xl font-bold tracking-tight text-balance text-[#12161F] sm:text-4xl dark:text-[#F1F4F9]"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#556070] dark:text-[#94A3B8]">
            {t.certificates.subtitle}
          </p>
        </div>

        <CertificatesManager certificates={certificates} />
      </div>
    </section>
  );
}
