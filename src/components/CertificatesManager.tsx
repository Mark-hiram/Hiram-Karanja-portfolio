import { KeyboardEvent as ReactKeyboardEvent, useEffect, useRef, useState } from 'react';
import { Award, ExternalLink, Eye, FileText, RotateCw, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CertificateItem } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';
import { hasPlaceholder, validText } from '../utils/placeholders';

interface CertificatesManagerProps {
  certificates: CertificateItem[];
}

export function CertificatesManager({ certificates }: CertificatesManagerProps) {
  const { t } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const frontButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const backButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const visibleCertificates = certificates.filter((cert) => {
    const cText = t.certificates.items[cert.id];
    const displayTitle = cText?.title ?? cert.title;
    return !hasPlaceholder(displayTitle);
  });

  useEffect(() => {
    if (!previewCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setPreviewCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [previewCert]);

  const flipCard = (id: string, toBack: boolean, focusOpposite = false) => {
    setFlippedMap((prev) => ({ ...prev, [id]: toBack }));
    if (focusOpposite) {
      window.requestAnimationFrame(() => {
        if (toBack) {
          backButtonRefs.current[id]?.focus();
        } else {
          frontButtonRefs.current[id]?.focus();
        }
      });
    }
  };

  const handleBackKeyDown = (id: string, e: ReactKeyboardEvent<HTMLElement>) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      flipCard(id, false, true);
    }
  };

  return (
    <div>
      {/* Count Readout */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
          {t.certificates.showingCount(visibleCertificates.length)}
        </p>
      </div>

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleCertificates.map((cert) => {
          const cText = t.certificates.items[cert.id];
          const displayTitle = cText?.title ?? cert.title;
          const displayFocus = validText(cText?.focus ?? cert.focus);
          const displayCredential = validText(
            cText?.credentialId ?? cert.credentialId
          );
          const displayYear = validText(cert.year);
          const displayIssuer = validText(cert.issuer);
          const verifyUrl = validText(cert.verifyUrl);
          const attachmentUrl = validText(cert.attachmentUrl);
          const metaParts = [displayYear, displayIssuer].filter(Boolean);
          const isFlipped = Boolean(flippedMap[cert.id]);

          return (
            <div key={cert.id} className="perspective-1000">
              <div
                className={`preserve-3d grid ${
                  prefersReducedMotion
                    ? ''
                    : 'transition-transform duration-500 ease-out'
                }`}
                style={{
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                {/* Front Face */}
                <button
                  ref={(el) => {
                    frontButtonRefs.current[cert.id] = el;
                  }}
                  type="button"
                  onClick={() => flipCard(cert.id, true, true)}
                  aria-expanded={isFlipped}
                  aria-controls={`cert-details-${cert.id}`}
                  aria-label={t.certificates.detailsAriaLabel(displayTitle)}
                  aria-hidden={isFlipped}
                  tabIndex={isFlipped ? -1 : 0}
                  className={`backface-hidden col-start-1 row-start-1 flex h-full w-full cursor-pointer flex-col justify-between rounded-2xl border border-[#D4DBE4] bg-white p-6 text-left transition-shadow hover:border-[#1D4ED8]/50 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:border-[#263042] dark:bg-[#141923] dark:hover:border-[#4F83FF]/50 dark:focus-visible:outline-[#4F83FF] ${
                    isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-mono-tabular text-xs text-[#1D4ED8] dark:text-[#4F83FF]">
                        {metaParts.join(' · ')}
                      </span>
                      <Award
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 text-[#D97706] dark:text-[#F59E0B]"
                      />
                    </div>

                    <h3 className="font-display mt-3 text-xl font-bold text-[#12161F] dark:text-[#F1F4F9]">
                      {displayTitle}
                    </h3>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#EEF1F5] pt-3 text-xs font-medium text-[#556070] dark:border-[#263042] dark:text-[#94A3B8]">
                    <span>{t.certificates.flipToDetails}</span>
                    <RotateCw aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#4F83FF]" />
                  </div>
                </button>

                {/* Back Face (Details & Actions) */}
                <article
                  id={`cert-details-${cert.id}`}
                  aria-hidden={!isFlipped}
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest('a, button')) return;
                    flipCard(cert.id, false, true);
                  }}
                  onKeyDown={(e) => handleBackKeyDown(cert.id, e)}
                  style={{ transform: 'rotateY(180deg)' }}
                  className={`backface-hidden col-start-1 row-start-1 flex h-full w-full flex-col justify-between rounded-2xl border border-[#1D4ED8]/35 bg-[#F7F8FA] p-6 text-left shadow-sm dark:border-[#4F83FF]/35 dark:bg-[#1B2230] ${
                    isFlipped ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-base font-bold text-[#12161F] dark:text-[#F1F4F9]">
                        {displayTitle}
                      </h3>
                      <button
                        ref={(el) => {
                          backButtonRefs.current[cert.id] = el;
                        }}
                        type="button"
                        onClick={() => flipCard(cert.id, false, true)}
                        tabIndex={isFlipped ? 0 : -1}
                        className="inline-flex min-h-[32px] shrink-0 cursor-pointer items-center gap-1 rounded-md border border-[#D4DBE4] bg-white px-2.5 py-1 text-xs font-semibold text-[#556070] transition-colors hover:text-[#12161F] focus-visible:outline-2 focus-visible:outline-[#1D4ED8] dark:border-[#263042] dark:bg-[#141923] dark:text-[#94A3B8] dark:hover:text-[#F1F4F9]"
                      >
                        <RotateCw aria-hidden="true" className="h-3 w-3" />
                        <span>{t.certificates.flipBack}</span>
                      </button>
                    </div>

                    {metaParts.length > 0 && (
                      <p className="font-mono-tabular mt-1 text-xs text-[#1D4ED8] dark:text-[#4F83FF]">
                        {metaParts.join(' · ')}
                      </p>
                    )}

                    {displayFocus && (
                      <p className="mt-2.5 text-sm leading-relaxed text-[#556070] dark:text-[#94A3B8]">
                        {displayFocus}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#D4DBE4] pt-3 dark:border-[#263042]">
                    {displayCredential ? (
                      <span className="font-mono-tabular max-w-full break-words text-xs text-[#556070] dark:text-[#94A3B8]">
                        {displayCredential}
                      </span>
                    ) : (
                      <span />
                    )}

                    {(verifyUrl || attachmentUrl) && (
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {verifyUrl && (
                          <a
                            href={verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isFlipped ? 0 : -1}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[#D4DBE4] bg-white px-2.5 py-1 text-xs font-semibold text-[#1D4ED8] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-[#1D4ED8] dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#4F83FF] dark:hover:bg-[#1B2230]"
                          >
                            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                            <span>{t.certificates.verifyBtn}</span>
                          </a>
                        )}

                        {attachmentUrl && (
                          <button
                            type="button"
                            tabIndex={isFlipped ? 0 : -1}
                            onClick={(e) => {
                              e.stopPropagation();
                              setPreviewCert(cert);
                            }}
                            className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-md border border-[#D4DBE4] bg-white px-2.5 py-1 text-xs font-semibold text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-[#1D4ED8] dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9]"
                          >
                            {cert.attachmentType === 'pdf' ? (
                              <FileText aria-hidden="true" className="h-3.5 w-3.5" />
                            ) : (
                              <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                            )}
                            {t.certificates.viewFileBtn}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </div>
            </div>
          );
        })}
      </div>

      {/* Attachment Preview Modal */}
      {previewCert && previewCert.attachmentUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate preview for ${previewCert.title}`}
          onClick={() => setPreviewCert(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0B0E14]/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-[#263042] bg-[#141923] text-[#F1F4F9] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#263042] px-5 py-3.5">
              <div>
                <h4 className="font-display text-base font-bold">
                  {t.certificates.items[previewCert.id]?.title ?? previewCert.title}
                </h4>
                <p className="font-mono-tabular text-xs text-[#94A3B8]">
                  {[validText(previewCert.issuer), validText(previewCert.year)]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#263042] bg-[#1B2230] text-[#F1F4F9] hover:bg-[#263042]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex max-h-[75vh] items-center justify-center bg-[#0B0E14] p-4">
              {previewCert.attachmentType === 'pdf' ? (
                <iframe
                  title={previewCert.title}
                  src={previewCert.attachmentUrl}
                  className="h-[68vh] w-full rounded-lg border border-[#263042] bg-white"
                />
              ) : (
                <img
                  src={previewCert.attachmentUrl}
                  alt={previewCert.title}
                  className="max-h-[70vh] w-full object-contain"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
