import { useEffect, useState } from 'react';
import { Award, ExternalLink, Eye, FileText, Plus, Trash2, Upload, X } from 'lucide-react';
import { CertificateItem } from '../data/portfolioData';

interface CertificatesManagerProps {
  certificates: CertificateItem[];
  onAddCertificate: (cert: CertificateItem) => void;
  onRemoveCertificate: (id: string) => void;
}

export function CertificatesManager({
  certificates,
  onAddCertificate,
  onRemoveCertificate,
}: CertificatesManagerProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [year, setYear] = useState('');
  const [credentialId, setCredentialId] = useState('');
  const [focus, setFocus] = useState('');
  const [attachmentUrl, setAttachmentUrl] = useState<string | undefined>();
  const [attachmentName, setAttachmentName] = useState<string | undefined>();
  const [attachmentType, setAttachmentType] = useState<'image' | 'pdf' | undefined>();
  const [fileError, setFileError] = useState<string | null>(null);
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const isPdf = file.type === 'application/pdf';
    const isImage = file.type.startsWith('image/');
    if (!isPdf && !isImage) {
      setFileError('Please select a PNG, JPG, WebP, or PDF file.');
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      setFileError('File exceeds 3 MB. Please use a smaller scan or PDF.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAttachmentUrl(reader.result);
        setAttachmentName(file.name);
        setAttachmentType(isPdf ? 'pdf' : 'image');
      }
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setTitle('');
    setIssuer('');
    setYear('');
    setCredentialId('');
    setFocus('');
    setAttachmentUrl(undefined);
    setAttachmentName(undefined);
    setAttachmentType(undefined);
    setFileError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !issuer.trim()) return;

    onAddCertificate({
      id: `cert-custom-${Date.now()}`,
      title: title.trim(),
      issuer: issuer.trim(),
      year: year.trim() || '[YEAR]',
      credentialId: credentialId.trim() || '[CREDENTIAL / GRADE]',
      focus: focus.trim() || 'Verified certificate / training record',
      attachmentUrl,
      attachmentName,
      attachmentType,
      isCustom: true,
    });

    resetForm();
    setFormOpen(false);
  };

  return (
    <div>
      {/* Action Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
          Showing {certificates.length} credential{certificates.length === 1 ? '' : 's'}
        </p>

        <button
          type="button"
          onClick={() => setFormOpen((prev) => !prev)}
          aria-expanded={formOpen}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:bg-[#4F83FF] dark:text-[#0B0E14] dark:hover:bg-[#3B71F7]"
        >
          {formOpen ? (
            <>
              <X aria-hidden="true" className="h-4 w-4" />
              Cancel
            </>
          ) : (
            <>
              <Plus aria-hidden="true" className="h-4 w-4" />
              Add certificate
            </>
          )}
        </button>
      </div>

      {/* Add Certificate Form */}
      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 rounded-2xl border border-[#D4DBE4] bg-white p-6 shadow-xs dark:border-[#263042] dark:bg-[#141923]"
        >
          <h3 className="font-display text-lg font-bold text-[#12161F] dark:text-[#F1F4F9]">
            Add a new certificate
          </h3>
          <p className="mt-1 text-xs text-[#556070] dark:text-[#94A3B8]">
            Enter the certificate details and optionally attach an image scan or PDF copy.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="cert-title"
                className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
              >
                Certificate title *
              </label>
              <input
                id="cert-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Cisco Networking Essentials"
                className="mt-1.5 w-full rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#12161F] focus:border-[#1D4ED8] focus:outline-none dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:focus:border-[#4F83FF]"
              />
            </div>

            <div>
              <label
                htmlFor="cert-issuer"
                className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
              >
                Issuing institution *
              </label>
              <input
                id="cert-issuer"
                type="text"
                required
                value={issuer}
                onChange={(e) => setIssuer(e.target.value)}
                placeholder="e.g. Meru University / Coursera"
                className="mt-1.5 w-full rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#12161F] focus:border-[#1D4ED8] focus:outline-none dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:focus:border-[#4F83FF]"
              />
            </div>

            <div>
              <label
                htmlFor="cert-year"
                className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
              >
                Date or period
              </label>
              <input
                id="cert-year"
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="e.g. 2024 or 05/2023 – 08/2023"
                className="mt-1.5 w-full rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#12161F] focus:border-[#1D4ED8] focus:outline-none dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:focus:border-[#4F83FF]"
              />
            </div>

            <div>
              <label
                htmlFor="cert-grade"
                className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
              >
                Grade or credential ID
              </label>
              <input
                id="cert-grade"
                type="text"
                value={credentialId}
                onChange={(e) => setCredentialId(e.target.value)}
                placeholder="e.g. Distinction / Credential #12345"
                className="mt-1.5 w-full rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#12161F] focus:border-[#1D4ED8] focus:outline-none dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:focus:border-[#4F83FF]"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="cert-focus"
                className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
              >
                Skills or focus covered
              </label>
              <input
                id="cert-focus"
                type="text"
                value={focus}
                onChange={(e) => setFocus(e.target.value)}
                placeholder="e.g. Routing, switching, network security, and TCP/IP"
                className="mt-1.5 w-full rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#12161F] focus:border-[#1D4ED8] focus:outline-none dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:focus:border-[#4F83FF]"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="cert-file"
                className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
              >
                Attach certificate file (optional PNG, JPG, or PDF, max 3 MB)
              </label>
              <div className="mt-1.5 flex flex-wrap items-center gap-3">
                <label
                  htmlFor="cert-file"
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-4 py-2 text-xs font-semibold text-[#12161F] transition-colors hover:bg-[#EEF1F5] dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9] dark:hover:bg-[#1B2230]"
                >
                  <Upload aria-hidden="true" className="h-4 w-4" />
                  Choose file
                </label>
                <input
                  id="cert-file"
                  type="file"
                  accept="image/*,application/pdf"
                  onChange={handleFileChange}
                  className="sr-only"
                />
                {attachmentName && (
                  <span className="font-mono-tabular text-xs text-[#115E59] dark:text-[#5EEAD4]">
                    Attached: {attachmentName}
                  </span>
                )}
              </div>
              {fileError && (
                <p className="mt-1.5 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                  {fileError}
                </p>
              )}
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                resetForm();
                setFormOpen(false);
              }}
              className="min-h-[42px] cursor-pointer rounded-lg border border-[#D4DBE4] px-4 py-2 text-sm font-semibold text-[#556070] hover:text-[#12161F] dark:border-[#263042] dark:text-[#94A3B8] dark:hover:text-[#F1F4F9]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[42px] cursor-pointer rounded-lg bg-[#1D4ED8] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#4F83FF] dark:text-[#0B0E14]"
            >
              Save certificate
            </button>
          </div>
        </form>
      )}

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {certificates.map((cert) => (
          <article
            key={cert.id}
            className="flex flex-col justify-between rounded-2xl border border-[#D4DBE4] bg-white p-6 transition-shadow hover:shadow-sm dark:border-[#263042] dark:bg-[#141923]"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono-tabular text-xs text-[#1D4ED8] dark:text-[#4F83FF]">
                  {cert.year} · {cert.issuer}
                </span>
                <Award
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-[#D97706] dark:text-[#F59E0B]"
                />
              </div>

              <h3 className="font-display mt-3 text-xl font-bold text-[#12161F] dark:text-[#F1F4F9]">
                {cert.title}
              </h3>

              <p className="mt-2 text-sm text-[#556070] dark:text-[#94A3B8]">
                {cert.focus}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF1F5] pt-3 dark:border-[#263042]">
              <span className="font-mono-tabular max-w-full break-all text-xs text-[#556070] dark:text-[#94A3B8]">
                {cert.credentialId}
              </span>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[#D4DBE4] bg-white px-2.5 py-1 text-xs font-semibold text-[#1D4ED8] transition-colors hover:bg-[#EEF1F5] dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#4F83FF] dark:hover:bg-[#1B2230]"
                  >
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                    Verify
                  </a>
                )}

                {cert.attachmentUrl && (
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-md border border-[#D4DBE4] bg-[#F7F8FA] px-2.5 py-1 text-xs font-semibold text-[#12161F] transition-colors hover:bg-[#EEF1F5] dark:border-[#263042] dark:bg-[#0B0E14] dark:text-[#F1F4F9]"
                  >
                    {cert.attachmentType === 'pdf' ? (
                      <FileText aria-hidden="true" className="h-3.5 w-3.5" />
                    ) : (
                      <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                    )}
                    View file
                  </button>
                )}

                {cert.isCustom && (
                  <button
                    type="button"
                    onClick={() => onRemoveCertificate(cert.id)}
                    aria-label={`Remove ${cert.title}`}
                    className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-md border border-[#D4DBE4] px-2.5 py-1 text-xs font-medium text-[#556070] transition-colors hover:border-[#B91C1C]/40 hover:text-[#B91C1C] dark:border-[#263042] dark:text-[#94A3B8] dark:hover:text-[#FCA5A5]"
                  >
                    <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                    Remove
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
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
                  {previewCert.title}
                </h4>
                <p className="font-mono-tabular text-xs text-[#94A3B8]">
                  {previewCert.issuer} · {previewCert.year}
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
