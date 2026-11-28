import { useRef, useState } from 'react';
import { ArrowUpRight, Calendar, Check, Copy, Mail, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  PROFILE,
  SOCIAL_LINKS,
  SocialLinkItem,
} from '../data/portfolioData';
import { useSectionEntrance } from '../hooks/useSectionEntrance';
import { validText } from '../utils/placeholders';

function SocialIcon({ id }: { id: SocialLinkItem['id'] }) {
  if (id === 'github') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 shrink-0"
      >
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
      </svg>
    );
  }

  if (id === 'linkedin') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 shrink-0"
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4 shrink-0"
    >
      <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23Z" />
    </svg>
  );
}

interface ContactFooterProps {
  onOpenBooking: () => void;
  onOpenProjects: () => void;
}

export function ContactFooter({ onOpenBooking, onOpenProjects }: ContactFooterProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  useSectionEntrance(sectionRef, containerRef);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const availability = validText(PROFILE.availability);
  const visibleSocialLinks = SOCIAL_LINKS.filter((item) => Boolean(validText(item.url)));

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

                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#1D4ED8]/35 bg-[#EEF1F5] px-4 py-2.5 text-sm font-semibold text-[#1D4ED8] transition-colors hover:bg-[#1D4ED8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#4F83FF]/40 dark:bg-[#141923] dark:text-[#4F83FF] dark:hover:bg-[#4F83FF] dark:hover:text-[#0B0E14]"
                >
                  <Calendar aria-hidden="true" className="h-4 w-4" />
                  {t.contact.bookMe}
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

              {visibleSocialLinks.length > 0 && (
                <div className="pt-1">
                  <div className="font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
                    {t.contact.socialLabel}
                  </div>
                  <nav
                    aria-label={t.contact.socialLabel}
                    className="mt-2.5 flex flex-wrap items-center gap-2.5"
                  >
                    {visibleSocialLinks.map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t.contact.socialAriaLabel(social.label)}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2 text-xs font-semibold text-[#12161F] transition-colors hover:border-[#1D4ED8] hover:bg-[#EEF1F5] hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:hover:border-[#4F83FF] dark:hover:bg-[#1B2230] dark:hover:text-[#4F83FF]"
                      >
                        <SocialIcon id={social.id} />
                        <span>{social.label}</span>
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 opacity-70" />
                      </a>
                    ))}
                  </nav>
                </div>
              )}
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
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onOpenProjects();
              }}
              className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]"
            >
              {t.contact.footerLinks.projects}
            </a>
            <a href="#skills" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
              {t.contact.footerLinks.skills}
            </a>
            <a href="#gallery" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
              {t.contact.footerLinks.gallery}
            </a>
            <a href="#my-story" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
              {t.contact.footerLinks.myStory}
            </a>
            <a href="#why-book-me" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
              {t.contact.footerLinks.whyBookMe}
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
