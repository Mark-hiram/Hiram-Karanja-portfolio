import { useRef, useState } from 'react';
import { Calendar, Check, Copy, Mail, Phone, Printer } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/portfolioData';
import { useSectionEntrance } from '../hooks/useSectionEntrance';
import { validText } from '../utils/placeholders';
import { triggerPrint } from '../utils/print';

interface ContactSectionProps {
  onOpenBooking: () => void;
}

export function ContactSection({ onOpenBooking }: ContactSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  useSectionEntrance(sectionRef, containerRef);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const availability = validText(PROFILE.availability);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="snap-start scroll-mt-16 border-b border-[#D4DBE4] bg-[#F7F8FA] py-16 text-[#12161F] sm:py-24 dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9]"
    >
      <div ref={containerRef} className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-[#D4DBE4] bg-white p-8 shadow-xs sm:p-12 dark:border-[#263042] dark:bg-[#141923]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono-tabular text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
                {t.contact.eyebrow}
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl">
                {t.contact.heading}
              </h2>
              <p className="mt-4 max-w-xl text-base text-[#556070] dark:text-[#94A3B8]">
                {t.contact.subtitle}
              </p>

              {/* Direct Contact Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] break-all print:border print:border-[#CBD5E1] print:bg-white print:text-[#12161F] sm:break-normal sm:whitespace-nowrap shrink-0 dark:bg-[#4F83FF] dark:text-[#0B0E14] dark:hover:bg-[#3B71F7]"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
                  <span>
                    {t.contact.emailPrefix} {PROFILE.email}
                  </span>
                </a>

                <a
                  href={`tel:${PROFILE.phone}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-5 py-2.5 text-sm font-semibold text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] print:border-[#CBD5E1] print:bg-white whitespace-nowrap shrink-0 dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:hover:bg-[#1B2230]"
                >
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  {PROFILE.phone}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="print:hidden inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#D4DBE4] bg-white px-4 py-2.5 text-sm font-semibold text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:hover:bg-[#1B2230]"
                >
                  {copiedEmail ? (
                    <>
                      <Check aria-hidden="true" className="h-4 w-4 text-[#115E59] dark:text-[#5EEAD4]" />
                      {t.contact.copied}
                    </>
                  ) : (
                    <>
                      <Copy aria-hidden="true" className="h-4 w-4" />
                      {t.contact.copyEmail}
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="print:hidden inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#1D4ED8]/35 bg-[#EEF1F5] px-4 py-2.5 text-sm font-semibold text-[#1D4ED8] transition-colors hover:bg-[#1D4ED8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#4F83FF]/40 dark:bg-[#0B0E14] dark:text-[#4F83FF] dark:hover:bg-[#4F83FF] dark:hover:text-[#0B0E14]"
                >
                  <Calendar aria-hidden="true" className="h-4 w-4" />
                  {t.contact.bookMe}
                </button>

                <button
                  type="button"
                  onClick={triggerPrint}
                  className="print:hidden inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#D4DBE4] bg-white px-4 py-2.5 text-sm font-semibold text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:hover:bg-[#1B2230]"
                >
                  <Printer aria-hidden="true" className="h-4 w-4" />
                  {t.contact.printPortfolio}
                </button>
              </div>
            </div>

            {/* Right: Direct Details Summary */}
            <div className="space-y-4 border-t border-[#EEF1F5] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0 dark:border-[#263042]">
              {availability && (
                <div>
                  <div className="font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
                    {t.contact.availabilityLabel}
                  </div>
                  <div className="mt-1 text-sm font-semibold">
                    {availability}
                  </div>
                </div>
              )}
              <div>
                <div className="font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
                  {t.contact.academicLabel}
                </div>
                <div className="mt-1 text-sm font-medium">
                  {PROFILE.discipline} · {PROFILE.university} · {PROFILE.graduationYear}
                </div>
              </div>
              <div>
                <div className="font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
                  {t.contact.locationLabel}
                </div>
                <div className="mt-1 text-sm font-medium">{PROFILE.location}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
