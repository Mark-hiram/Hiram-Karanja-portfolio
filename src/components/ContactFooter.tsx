import { useRef, useState } from 'react';
import { Check, Copy, Mail, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { HAS_REAL_PROJECTS, PROFILE } from '../data/portfolioData';
import { useSectionEntrance } from '../hooks/useSectionEntrance';
import { validText } from '../utils/placeholders';

export function ContactFooter() {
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
    <footer
      id="contact"
      ref={sectionRef}
      className="snap-start scroll-mt-16 bg-[#EEF1F5] pt-16 pb-12 text-[#12161F] sm:pt-24 dark:bg-[#141923] dark:text-[#F1F4F9]"
    >
      <div ref={containerRef} className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Main Contact Callout */}
        <div className="rounded-2xl border border-[#D4DBE4] bg-white p-8 shadow-xs sm:p-12 dark:border-[#263042] dark:bg-[#0B0E14]">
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
                  className="inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] break-all sm:break-normal sm:whitespace-nowrap shrink-0 dark:bg-[#4F83FF] dark:text-[#0B0E14] dark:hover:bg-[#3B71F7]"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
                  <span>
                    {t.contact.emailPrefix} {PROFILE.email}
                  </span>
                </a>

                <a
                  href={`tel:${PROFILE.phone}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-5 py-2.5 text-sm font-semibold text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:hover:bg-[#1B2230]"
                >
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  {PROFILE.phone}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#D4DBE4] bg-white px-4 py-2.5 text-sm font-semibold text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:hover:bg-[#1B2230]"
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

        {/* Bottom Footer Row: Site Links & Copyright */}
        <div className="mt-10 flex flex-col justify-between gap-6 border-t border-[#D4DBE4] pt-8 text-sm text-[#556070] sm:flex-row sm:items-center dark:border-[#263042] dark:text-[#94A3B8]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#home" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
              {t.contact.footerLinks.home}
            </a>
            <a href="#doors" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
              {t.contact.footerLinks.doors}
            </a>
            {HAS_REAL_PROJECTS && (
              <a href="#projects" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
                {t.contact.footerLinks.projects}
              </a>
            )}
            <a href="#skills" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
              {t.contact.footerLinks.skills}
            </a>
            <a href="#gallery" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
              {t.contact.footerLinks.gallery}
            </a>
            <a href="#my-story" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
              {t.contact.footerLinks.myStory}
            </a>
          </div>

          <div className="font-mono-tabular text-xs">
            {[PROFILE.name, availability, `© ${new Date().getFullYear()}`]
              .filter(Boolean)
              .join(' · ')}
          </div>
        </div>
      </div>
    </footer>
  );
}
