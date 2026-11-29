import { useEffect, useState } from 'react';
import { Award, ExternalLink, Eye, FileText, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CertificateItem } from '../data/portfolioData';
import { hasPlaceholder, validText } from '../utils/placeholders';

interface CertificatesManagerProps {
  certificates: CertificateItem[];
}

export function CertificatesManager({ certificates }: CertificatesManagerProps) {
  const { t } = useLanguage();
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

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

          return (
            <article
              key={cert.id}
              className="flex flex-col justify-between rounded-2xl border border-[#D4DBE4] bg-white p-6 transition-shadow hover:shadow-sm dark:border-[#263042] dark:bg-[#141923]"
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

                {displayFocus && (
                  <p className="mt-2 text-sm text-[#556070] dark:text-[#94A3B8]">
                    {displayFocus}
                  </p>
                )}
              </div>

              {(displayCredential || verifyUrl || attachmentUrl) && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF1F5] pt-3 dark:border-[#263042]">
                  {displayCredential ? (
                    <span className="font-mono-tabular max-w-full break-words text-xs text-[#556070] dark:text-[#94A3B8]">
                      {displayCredential}
                    </span>
                  ) : (
                    <span />
                  )}

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {verifyUrl && (
                      <a
                        href={verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[#D4DBE4] bg-white px-2.5 py-1 text-xs font-semibold text-[#1D4ED8] transition-colors hover:bg-[#EEF1F5] dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#4F83FF] dark:hover:bg-[#1B2230]"
                      >
                        <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 print:hidden" />
                        <span>{t.certificates.verifyBtn}</span>
                      </a>
                    )}

                    {attachmentUrl && (
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="print:hidden inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-md border border-[#D4DBE4] bg-[#F7F8FA] px-2.5 py-1 text-xs font-semibold text-[#12161F] transition-colors hover:bg-[#EEF1F5] dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9]"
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
                </div>
              )}
            </article>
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
          className="print:hidden fixed inset-0 z-[60] flex items-center justify-center bg-[#0B0E14]/90 p-4 backdrop-blur-sm sm:p-8"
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
