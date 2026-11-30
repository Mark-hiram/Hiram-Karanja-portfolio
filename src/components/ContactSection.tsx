import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Calendar, Check, Copy, Mail, Phone, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE, SOCIAL_LINKS, SocialLinkItem } from '../data/portfolioData';
import { useSectionEntrance } from '../hooks/useSectionEntrance';
import { validText } from '../utils/placeholders';
import { AnimatedHeading } from './AnimatedHeading';
import { RippleLayer, useRipple } from './RippleLayer';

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

  if (id === 'instagram') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }

  if (id === 'whatsapp') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 shrink-0"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.19-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23m-4.53 3.7c-.21 0-.54.08-.83.39-.28.31-1.09 1.07-1.09 2.61 0 1.54 1.12 3.02 1.28 3.23.16.21 2.17 3.46 5.36 4.71 2.65 1.04 3.19.83 3.77.78.57-.05 1.85-.75 2.11-1.48.26-.73.26-1.35.18-1.48-.08-.13-.28-.21-.6-.36-.31-.16-1.85-.91-2.13-1.02-.29-.1-.49-.16-.7.16-.21.31-.81 1.02-.99 1.23-.18.21-.36.23-.68.08-.31-.16-1.32-.49-2.51-1.55-.93-.83-1.56-1.85-1.74-2.16-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.55.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.16-.7-1.7-.96-2.32-.25-.61-.51-.52-.7-.53Z" />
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
      <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z" />
    </svg>
  );
}

interface ContactSectionProps {
  onOpenBooking: () => void;
}

export function ContactSection({ onOpenBooking }: ContactSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  useSectionEntrance(sectionRef, containerRef);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const bookRipple = useRipple();
  const whatsappRipple = useRipple();
  const buttonTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const availability = validText(PROFILE.availability);
  const visibleSocialLinks = SOCIAL_LINKS.filter((item) => Boolean(validText(item.url)));

  useEffect(() => {
    return () => {
      if (buttonTimerRef.current) window.clearTimeout(buttonTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showCopyFeedback = () => {
    if (buttonTimerRef.current) window.clearTimeout(buttonTimerRef.current);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);

    setCopiedEmail(true);
    setToastVisible(true);

    buttonTimerRef.current = window.setTimeout(() => {
      setCopiedEmail(false);
    }, 2200);

    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 3500);
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
        showCopyFeedback();
        return;
      }
      throw new Error('Clipboard API unavailable');
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = PROFILE.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (ok) {
          showCopyFeedback();
          return;
        }
      } catch {
        // Ignore fallback failure
      }
      setCopiedEmail(false);
      setToastVisible(false);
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
              <AnimatedHeading
                as="h2"
                text={t.contact.heading}
                className="font-display mt-3 text-3xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl"
              />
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
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-5 py-2.5 text-sm font-semibold text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:hover:bg-[#1B2230]"
                >
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  {PROFILE.phone}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#D4DBE4] bg-white px-4 py-2.5 text-sm font-semibold text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:hover:bg-[#1B2230]"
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
                  onPointerDown={bookRipple.onPointerDown}
                  onClick={(e) => {
                    bookRipple.onKeyboardClick(e);
                    onOpenBooking();
                  }}
                  className="relative inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#1D4ED8]/35 bg-[#EEF1F5] px-4 py-2.5 text-sm font-semibold text-[#1D4ED8] transition-colors hover:bg-[#1D4ED8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#4F83FF]/40 dark:bg-[#0B0E14] dark:text-[#4F83FF] dark:hover:bg-[#4F83FF] dark:hover:text-[#0B0E14]"
                >
                  <RippleLayer ripples={bookRipple.ripples} />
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
            </div>
          </div>

          {visibleSocialLinks.length > 0 && (
            <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#EEF1F5] pt-6 sm:flex-row sm:items-center dark:border-[#263042]">
              <div className="font-mono-tabular text-xs font-medium text-[#556070] dark:text-[#94A3B8]">
                {t.contact.socialLabel}
              </div>
              <nav
                aria-label={t.contact.socialLabel}
                className="flex flex-wrap items-center gap-2.5"
              >
                {visibleSocialLinks.map((social) => {
                  const isWhatsApp = social.id === 'whatsapp';
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.contact.socialAriaLabel(social.label)}
                      onPointerDown={isWhatsApp ? whatsappRipple.onPointerDown : undefined}
                      onClick={isWhatsApp ? whatsappRipple.onKeyboardClick : undefined}
                      className="relative inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2 text-xs font-semibold text-[#12161F] transition-colors hover:border-[#1D4ED8] hover:bg-[#EEF1F5] hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:hover:border-[#4F83FF] dark:hover:bg-[#1B2230] dark:hover:text-[#4F83FF]"
                    >
                      {isWhatsApp && <RippleLayer ripples={whatsappRipple.ripples} />}
                      <SocialIcon id={social.id} />
                      <span>{social.label}</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 opacity-70" />
                    </a>
                  );
                })}
              </nav>
            </div>
          )}
        </div>
      </div>

      {/* Toast notification for Copy Email to Clipboard */}
      <div
        role="status"
        aria-live="polite"
        style={{
          left: 'calc(env(safe-area-inset-left, 0px) + 1.25rem)',
          bottom: 'calc(env(safe-area-inset-bottom, 0px) + 1.25rem)',
        }}
        className="pointer-events-none fixed z-[60] max-w-[calc(100vw-2.5rem)] sm:max-w-sm"
      >
        {toastVisible && (
          <div className="pointer-events-auto flex items-start gap-3 rounded-xl border border-[#115E59]/30 bg-white px-4 py-3 text-[#12161F] shadow-xl backdrop-blur-md transition-opacity duration-200 motion-reduce:transition-none dark:border-[#5EEAD4]/30 dark:bg-[#141923] dark:text-[#F1F4F9]">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#115E59]/12 text-[#115E59] dark:bg-[#5EEAD4]/15 dark:text-[#5EEAD4]">
              <Check aria-hidden="true" className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold">
                {t.contact.emailCopiedToast}
              </p>
              <p className="font-mono-tabular mt-0.5 truncate text-[11px] text-[#556070] dark:text-[#94A3B8]">
                {PROFILE.email}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setToastVisible(false)}
              aria-label={t.contact.dismissToast}
              className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#556070] transition-colors hover:bg-[#EEF1F5] hover:text-[#12161F] focus-visible:outline-2 focus-visible:outline-[#1D4ED8] dark:text-[#94A3B8] dark:hover:bg-[#1B2230] dark:hover:text-[#F1F4F9]"
            >
              <X aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
