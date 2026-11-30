import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Calendar, ExternalLink, MessageCircle, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BookingServiceKey } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';
import { getLocalTodayIso, openWhatsAppWithMessage } from '../utils/whatsapp';
import { RippleLayer, useRipple } from './RippleLayer';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: BookingServiceKey | '';
}

const SERVICE_KEYS: BookingServiceKey[] = [
  'computer-repair',
  'software-installation',
  'cctv-installation',
  'network-setup',
  'graphic-design',
  'other',
];

interface BookingErrors {
  name?: string;
  service?: string;
  preferredDate?: string;
  location?: string;
  details?: string;
}

export function BookingModal({
  isOpen,
  onClose,
  initialService = '',
}: BookingModalProps) {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [service, setService] = useState<BookingServiceKey | ''>(initialService);
  const [preferredDate, setPreferredDate] = useState('');
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<BookingErrors>({});
  const prefersReducedMotion = usePrefersReducedMotion();
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const submitRipple = useRipple();
  const openAgainRipple = useRipple();

  const nameInputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const tickCircleRef = useRef<SVGCircleElement>(null);
  const tickCheckRef = useRef<SVGPathElement>(null);
  const todayIso = getLocalTodayIso();

  useEffect(() => {
    if (!isOpen) return;
    setService(initialService);
    setSubmittedUrl(null);
    setErrors({});

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, initialService, onClose]);

  useEffect(() => {
    if (!submittedUrl) return;
    const circle = tickCircleRef.current;
    const check = tickCheckRef.current;
    if (!circle || !check) return;

    const circleLen = 63;
    const checkLen = 20;

    if (prefersReducedMotion) {
      circle.style.strokeDashoffset = '0';
      check.style.strokeDashoffset = '0';
      return;
    }

    const tl = gsap.timeline();
    tl.fromTo(
      circle,
      { strokeDashoffset: circleLen },
      { strokeDashoffset: 0, duration: 0.35, ease: 'power2.out' }
    ).fromTo(
      check,
      { strokeDashoffset: checkLen },
      { strokeDashoffset: 0, duration: 0.28, ease: 'power2.out' },
      '-=0.12'
    );

    return () => {
      tl.kill();
    };
  }, [prefersReducedMotion, submittedUrl]);

  if (!isOpen) return null;

  const handleClose = () => {
    setErrors({});
    setSubmittedUrl(null);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const currentToday = getLocalTodayIso();
    const nextErrors: BookingErrors = {};

    if (!name.trim()) {
      nextErrors.name = t.booking.errors.nameRequired;
    }
    if (!service) {
      nextErrors.service = t.booking.errors.serviceRequired;
    }
    if (!preferredDate) {
      nextErrors.preferredDate = t.booking.errors.dateRequired;
    } else if (preferredDate < currentToday) {
      nextErrors.preferredDate = t.booking.errors.pastDate;
    }
    if (!location.trim()) {
      nextErrors.location = t.booking.errors.locationRequired;
    }
    if (!details.trim()) {
      nextErrors.details = t.booking.errors.detailsRequired;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedUrl(null);
      return;
    }

    const serviceLabel = t.booking.services[service as BookingServiceKey];
    const message = [
      t.booking.waMessage.intro,
      `${t.booking.waMessage.name}: ${name.trim()}`,
      `${t.booking.waMessage.service}: ${serviceLabel}`,
      `${t.booking.waMessage.date}: ${preferredDate}`,
      `${t.booking.waMessage.location}: ${location.trim()}`,
      `${t.booking.waMessage.details}: ${details.trim()}`,
    ].join('\n');

    const url = openWhatsAppWithMessage(message);
    setSubmittedUrl(url);
    setErrors({});
    setName('');
    setService('');
    setPreferredDate('');
    setLocation('');
    setDetails('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={handleClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0B0E14]/80 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#D4DBE4] bg-white p-5 text-[#12161F] shadow-2xl sm:p-8 dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#EEF1F5] pb-4 dark:border-[#263042]">
          <div>
            <div className="font-mono-tabular flex items-center gap-2 text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
              <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </div>
            <h2
              id="booking-modal-title"
              className="font-display mt-1 text-2xl font-bold tracking-tight"
            >
              {t.booking.title}
            </h2>
            <p className="mt-1 text-sm text-[#556070] dark:text-[#94A3B8]">
              {t.booking.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label={t.booking.closeLabel}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-[#1D4ED8] dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:hover:bg-[#1B2230]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="booking-name"
                className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
              >
                {t.booking.nameLabel}
              </label>
              <input
                ref={nameInputRef}
                id="booking-name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'booking-name-error' : undefined}
                placeholder={t.booking.namePlaceholder}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#12161F] focus:border-[#1D4ED8] focus:outline-none dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:focus:border-[#4F83FF]"
              />
              {errors.name && (
                <p
                  id="booking-name-error"
                  className="mt-1 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-service"
                className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
              >
                {t.booking.serviceLabel}
              </label>
              <select
                id="booking-service"
                required
                value={service}
                onChange={(e) => {
                  setService(e.target.value as BookingServiceKey | '');
                  if (errors.service) {
                    setErrors((prev) => ({ ...prev, service: undefined }));
                  }
                }}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={
                  errors.service ? 'booking-service-error' : undefined
                }
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#12161F] focus:border-[#1D4ED8] focus:outline-none dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:focus:border-[#4F83FF]"
              >
                <option value="">{t.booking.servicePlaceholder}</option>
                {SERVICE_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t.booking.services[key]}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p
                  id="booking-service-error"
                  className="mt-1 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]"
                >
                  {errors.service}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-date"
                className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
              >
                {t.booking.dateLabel}
              </label>
              <input
                id="booking-date"
                type="date"
                required
                min={todayIso}
                value={preferredDate}
                onChange={(e) => {
                  setPreferredDate(e.target.value);
                  if (errors.preferredDate) {
                    setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                  }
                }}
                aria-invalid={Boolean(errors.preferredDate)}
                aria-describedby={
                  errors.preferredDate ? 'booking-date-error' : undefined
                }
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#12161F] focus:border-[#1D4ED8] focus:outline-none dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:focus:border-[#4F83FF]"
              />
              {errors.preferredDate && (
                <p
                  id="booking-date-error"
                  className="mt-1 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]"
                >
                  {errors.preferredDate}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-location"
                className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
              >
                {t.booking.locationLabel}
              </label>
              <input
                id="booking-location"
                type="text"
                required
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  if (errors.location) {
                    setErrors((prev) => ({ ...prev, location: undefined }));
                  }
                }}
                aria-invalid={Boolean(errors.location)}
                aria-describedby={
                  errors.location ? 'booking-location-error' : undefined
                }
                placeholder={t.booking.locationPlaceholder}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#12161F] focus:border-[#1D4ED8] focus:outline-none dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:focus:border-[#4F83FF]"
              />
              {errors.location && (
                <p
                  id="booking-location-error"
                  className="mt-1 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]"
                >
                  {errors.location}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="booking-details"
              className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
            >
              {t.booking.detailsLabel}
            </label>
            <textarea
              id="booking-details"
              rows={3}
              required
              value={details}
              onChange={(e) => {
                setDetails(e.target.value);
                if (errors.details) {
                  setErrors((prev) => ({ ...prev, details: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.details)}
              aria-describedby={
                errors.details ? 'booking-details-error' : undefined
              }
              placeholder={t.booking.detailsPlaceholder}
              className="mt-1.5 w-full rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#12161F] focus:border-[#1D4ED8] focus:outline-none dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:focus:border-[#4F83FF]"
            />
            {errors.details && (
              <p
                id="booking-details-error"
                className="mt-1 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]"
              >
                {errors.details}
              </p>
            )}
          </div>

          {submittedUrl && (
            <div
              role="status"
              aria-live="polite"
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#115E59]/30 bg-[#115E59]/10 px-4 py-3 text-sm text-[#115E59] dark:border-[#5EEAD4]/30 dark:bg-[#5EEAD4]/10 dark:text-[#5EEAD4]"
            >
              <div className="flex items-center gap-2.5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5 shrink-0"
                >
                  <circle
                    ref={tickCircleRef}
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray="63"
                    strokeDashoffset="0"
                  />
                  <path
                    ref={tickCheckRef}
                    d="M7.5 12.5l3 3 6-6.5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="20"
                    strokeDashoffset="0"
                  />
                </svg>
                <span className="font-medium">{t.booking.whatsappNotice}</span>
              </div>
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                onPointerDown={openAgainRipple.onPointerDown}
                onClick={openAgainRipple.onKeyboardClick}
                className="relative inline-flex items-center gap-1.5 rounded-md px-1.5 py-0.5 font-semibold underline focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
              >
                <RippleLayer ripples={openAgainRipple.ripples} />
                {t.booking.openWhatsappAgain}
                <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#EEF1F5] pt-4 dark:border-[#263042]">
            <button
              type="submit"
              onPointerDown={submitRipple.onPointerDown}
              onClick={submitRipple.onKeyboardClick}
              className="relative inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] sm:w-auto dark:bg-[#4F83FF] dark:text-[#0B0E14] dark:hover:bg-[#3B71F7]"
            >
              <RippleLayer ripples={submitRipple.ripples} />
              <MessageCircle aria-hidden="true" className="h-4 w-4" />
              {t.booking.submitBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
