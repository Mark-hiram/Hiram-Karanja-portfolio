import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSectionEntrance } from '../hooks/useSectionEntrance';
import { AnimatedHeading } from './AnimatedHeading';

export function FaqSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string | null>(
    () => t.faq.items[0]?.id ?? null
  );

  useSectionEntrance(sectionRef, containerRef);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="snap-start scroll-mt-16 border-b border-[#D4DBE4] bg-[#F7F8FA] py-16 sm:py-24 dark:border-[#263042] dark:bg-[#0B0E14]"
    >
      <div ref={containerRef} className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
              {t.faq.eyebrow}
            </p>
            <AnimatedHeading
              as="h2"
              text={t.faq.heading}
              className="font-display mt-2 text-3xl font-bold tracking-tight text-balance text-[#12161F] sm:text-4xl dark:text-[#F1F4F9]"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#556070] dark:text-[#94A3B8]">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="max-w-3xl space-y-4">
          {t.faq.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-[#D4DBE4] bg-white shadow-xs transition-colors dark:border-[#263042] dark:bg-[#141923]"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1D4ED8] dark:focus-visible:outline-[#4F83FF]"
                  >
                    <span className="font-display text-base font-bold text-[#12161F] sm:text-lg dark:text-[#F1F4F9]">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[#556070] transition-transform duration-200 motion-reduce:transition-none dark:text-[#94A3B8] ${
                        isOpen ? 'rotate-180 text-[#1D4ED8] dark:text-[#4F83FF]' : ''
                      }`}
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="border-t border-[#EEF1F5] px-6 py-4 text-sm leading-relaxed text-[#556070] sm:text-base dark:border-[#263042] dark:text-[#94A3B8]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
