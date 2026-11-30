import { useRef, useState } from 'react';
import { ExternalLink, MessageCircle, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BookingServiceKey, CLIENT_FEEDBACK } from '../data/portfolioData';
import { useSectionEntrance } from '../hooks/useSectionEntrance';
import { AnimatedHeading } from './AnimatedHeading';
import { RippleLayer, useRipple } from './RippleLayer';
import { hasPlaceholder, validText } from '../utils/placeholders';
import { openWhatsAppWithMessage } from '../utils/whatsapp';

const SERVICE_KEYS: BookingServiceKey[] = [
  'computer-repair',
  'software-installation',
  'cctv-installation',
  'network-setup',
  'graphic-design',
  'other',
];

const STARS = [1, 2, 3, 4, 5] as const;

interface FeedbackErrors {
  name?: string;
  service?: string;
  rating?: string;
  comment?: string;
}

export function FeedbackSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const starButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  useSectionEntrance(sectionRef, containerRef);

  const [name, setName] = useState('');
  const [service, setService] = useState<BookingServiceKey | ''>('');
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState('');
  const [mayPublish, setMayPublish] = useState(false);
  const [errors, setErrors] = useState<FeedbackErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const submitRipple = useRipple();
  const openAgainRipple = useRipple();

  const approvedFeedback = CLIENT_FEEDBACK.filter(
    (item) =>
      item.approved &&
      !hasPlaceholder(item.name) &&
      !hasPlaceholder(item.service) &&
      !hasPlaceholder(item.comment)
  );

  const handleStarKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    starValue: number
  ) => {
    let nextValue: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      nextValue = starValue < 5 ? starValue + 1 : 1;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      nextValue = starValue > 1 ? starValue - 1 : 5;
    }

    if (nextValue !== null) {
      setRating(nextValue);
      if (errors.rating) setErrors((prev) => ({ ...prev, rating: undefined }));
      starButtonRefs.current[nextValue - 1]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FeedbackErrors = {};

    if (!name.trim()) {
      nextErrors.name = t.feedback.errors.nameRequired;
    }
    if (!service) {
      nextErrors.service = t.feedback.errors.serviceRequired;
    }
    if (rating < 1 || rating > 5) {
      nextErrors.rating = t.feedback.errors.ratingRequired;
    }
    if (!comment.trim()) {
      nextErrors.comment = t.feedback.errors.commentRequired;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedUrl(null);
      return;
    }

    const serviceLabel = t.booking.services[service as BookingServiceKey];
    const permissionText = mayPublish
      ? t.feedback.waMessage.permissionYes
      : t.feedback.waMessage.permissionNo;

    const message = [
      t.feedback.waMessage.intro,
      `${t.feedback.waMessage.name}: ${name.trim()}`,
      `${t.feedback.waMessage.service}: ${serviceLabel}`,
      `${t.feedback.waMessage.rating}: ${rating} / 5`,
      `${t.feedback.waMessage.comment}: ${comment.trim()}`,
      `${t.feedback.waMessage.permission}: ${permissionText}`,
    ].join('\n');

    const url = openWhatsAppWithMessage(message);
    setSubmittedUrl(url);
    setErrors({});
    setName('');
    setService('');
    setRating(0);
    setHoverRating(0);
    setComment('');
    setMayPublish(false);
  };

  const activeStarDisplay = hoverRating || rating;

  return (
    <section
      id="feedback"
      ref={sectionRef}
      className="snap-start scroll-mt-16 border-b border-[#D4DBE4] bg-[#EEF1F5] py-16 sm:py-24 dark:border-[#263042] dark:bg-[#141923]"
    >
      <div ref={containerRef} className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
              {t.feedback.eyebrow}
            </p>
            <AnimatedHeading
              as="h2"
              text={t.feedback.heading}
              className="font-display mt-2 text-3xl font-bold tracking-tight text-balance text-[#12161F] sm:text-4xl dark:text-[#F1F4F9]"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#556070] dark:text-[#94A3B8]">
            {t.feedback.subtitle}
          </p>
        </div>

        <div
          className={`grid grid-cols-1 gap-8 ${
            approvedFeedback.length > 0 ? 'lg:grid-cols-12' : 'max-w-3xl'
          }`}
        >
          {/* Feedback Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className={`rounded-2xl border border-[#D4DBE4] bg-white p-6 shadow-xs sm:p-8 dark:border-[#263042] dark:bg-[#0B0E14] ${
              approvedFeedback.length > 0 ? 'lg:col-span-6' : ''
            }`}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="feedback-name"
                  className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
                >
                  {t.feedback.nameLabel}
                </label>
                <input
                  id="feedback-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'feedback-name-error' : undefined}
                  placeholder={t.feedback.namePlaceholder}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#12161F] focus:border-[#1D4ED8] focus:outline-none dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:focus:border-[#4F83FF]"
                />
                {errors.name && (
                  <p
                    id="feedback-name-error"
                    className="mt-1 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="feedback-service"
                  className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
                >
                  {t.feedback.serviceLabel}
                </label>
                <select
                  id="feedback-service"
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
                    errors.service ? 'feedback-service-error' : undefined
                  }
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#12161F] focus:border-[#1D4ED8] focus:outline-none dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:focus:border-[#4F83FF]"
                >
                  <option value="">{t.feedback.servicePlaceholder}</option>
                  {SERVICE_KEYS.map((key) => (
                    <option key={key} value={key}>
                      {t.booking.services[key]}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p
                    id="feedback-service-error"
                    className="mt-1 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]"
                  >
                    {errors.service}
                  </p>
                )}
              </div>
            </div>

            {/* Interactive Star Rating (1 to 5) */}
            <div className="mt-4">
              <span
                id="feedback-rating-label"
                className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
              >
                {t.feedback.ratingLabel}
              </span>
              <div
                role="radiogroup"
                aria-labelledby="feedback-rating-label"
                aria-invalid={Boolean(errors.rating)}
                aria-describedby={
                  errors.rating ? 'feedback-rating-error' : undefined
                }
                onMouseLeave={() => setHoverRating(0)}
                className="mt-2 inline-flex items-center gap-1.5"
              >
                {STARS.map((star) => {
                  const filled = star <= activeStarDisplay;
                  const isChecked = rating === star;
                  return (
                    <button
                      key={star}
                      ref={(el) => {
                        starButtonRefs.current[star - 1] = el;
                      }}
                      type="button"
                      role="radio"
                      aria-checked={isChecked}
                      aria-label={t.feedback.starLabel(star)}
                      tabIndex={
                        isChecked || (rating === 0 && star === 1) ? 0 : -1
                      }
                      onClick={() => {
                        setRating(star);
                        if (errors.rating) {
                          setErrors((prev) => ({ ...prev, rating: undefined }));
                        }
                      }}
                      onMouseEnter={() => setHoverRating(star)}
                      onKeyDown={(e) => handleStarKeyDown(e, star)}
                      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] transition-colors hover:border-[#D97706] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:border-[#263042] dark:bg-[#141923] dark:hover:border-[#F59E0B] dark:focus-visible:outline-[#4F83FF]"
                    >
                      <Star
                        aria-hidden="true"
                        className={`h-5 w-5 transition-colors ${
                          filled
                            ? 'fill-[#D97706] text-[#D97706] dark:fill-[#F59E0B] dark:text-[#F59E0B]'
                            : 'text-[#94A3B8] dark:text-[#475569]'
                        }`}
                      />
                    </button>
                  );
                })}
                {rating > 0 && (
                  <span className="font-mono-tabular ml-2 text-xs font-semibold text-[#12161F] dark:text-[#F1F4F9]">
                    {rating} / 5
                  </span>
                )}
              </div>
              {errors.rating && (
                <p
                  id="feedback-rating-error"
                  className="mt-1 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]"
                >
                  {errors.rating}
                </p>
              )}
            </div>

            <div className="mt-4">
              <label
                htmlFor="feedback-comment"
                className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
              >
                {t.feedback.commentLabel}
              </label>
              <textarea
                id="feedback-comment"
                rows={3}
                required
                value={comment}
                onChange={(e) => {
                  setComment(e.target.value);
                  if (errors.comment) {
                    setErrors((prev) => ({ ...prev, comment: undefined }));
                  }
                }}
                aria-invalid={Boolean(errors.comment)}
                aria-describedby={
                  errors.comment ? 'feedback-comment-error' : undefined
                }
                placeholder={t.feedback.commentPlaceholder}
                className="mt-1.5 w-full rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#12161F] focus:border-[#1D4ED8] focus:outline-none dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:focus:border-[#4F83FF]"
              />
              {errors.comment && (
                <p
                  id="feedback-comment-error"
                  className="mt-1 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]"
                >
                  {errors.comment}
                </p>
              )}
            </div>

            <div className="mt-4">
              <label
                htmlFor="feedback-publish"
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-3 text-sm text-[#12161F] dark:text-[#F1F4F9]"
              >
                <input
                  id="feedback-publish"
                  type="checkbox"
                  checked={mayPublish}
                  onChange={(e) => setMayPublish(e.target.checked)}
                  className="h-5 w-5 rounded border-[#D4DBE4] accent-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:border-[#263042] dark:accent-[#4F83FF]"
                />
                <span>{t.feedback.publishLabel}</span>
              </label>
            </div>

            {submittedUrl && (
              <div
                role="status"
                aria-live="polite"
                className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#115E59]/30 bg-[#115E59]/10 px-4 py-3 text-sm text-[#115E59] dark:border-[#5EEAD4]/30 dark:bg-[#5EEAD4]/10 dark:text-[#5EEAD4]"
              >
                <span className="font-medium">{t.feedback.whatsappNotice}</span>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerDown={openAgainRipple.onPointerDown}
                  onClick={openAgainRipple.onKeyboardClick}
                  className="relative inline-flex items-center gap-1.5 rounded-md px-1.5 py-0.5 font-semibold underline focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
                >
                  <RippleLayer ripples={openAgainRipple.ripples} />
                  {t.feedback.openWhatsappAgain}
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </div>
            )}

            <div className="mt-6 flex justify-end border-t border-[#EEF1F5] pt-4 dark:border-[#263042]">
              <button
                type="submit"
                onPointerDown={submitRipple.onPointerDown}
                onClick={submitRipple.onKeyboardClick}
                className="relative inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] sm:w-auto dark:bg-[#4F83FF] dark:text-[#0B0E14] dark:hover:bg-[#3B71F7]"
              >
                <RippleLayer ripples={submitRipple.ripples} />
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                {t.feedback.submitBtn}
              </button>
            </div>
          </form>

          {/* Approved Feedback List — Hidden until approved entries exist */}
          {approvedFeedback.length > 0 && (
            <div className="space-y-4 lg:col-span-6">
              <h3 className="font-display text-lg font-bold text-[#12161F] dark:text-[#F1F4F9]">
                {t.feedback.approvedHeading}
              </h3>
              <div className="space-y-4">
                {approvedFeedback.map((entry) => {
                  const dateText = validText(entry.date);
                  return (
                    <article
                      key={entry.id}
                      className="rounded-2xl border border-[#D4DBE4] bg-white p-6 dark:border-[#263042] dark:bg-[#0B0E14]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-bold text-[#12161F] dark:text-[#F1F4F9]">
                            {entry.name}
                          </h4>
                          <p className="font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
                            {entry.service}
                            {dateText ? ` · ${dateText}` : ''}
                          </p>
                        </div>

                        <div
                          aria-label={t.feedback.starLabel(entry.rating)}
                          className="flex items-center gap-0.5"
                        >
                          {STARS.map((star) => (
                            <Star
                              key={star}
                              aria-hidden="true"
                              className={`h-4 w-4 ${
                                star <= entry.rating
                                  ? 'fill-[#D97706] text-[#D97706] dark:fill-[#F59E0B] dark:text-[#F59E0B]'
                                  : 'text-[#CBD5E1] dark:text-[#334155]'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#556070] dark:text-[#94A3B8]">
                        {entry.comment}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
