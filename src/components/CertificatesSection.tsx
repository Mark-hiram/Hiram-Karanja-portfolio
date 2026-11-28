import { CertificateItem } from '../data/portfolioData';
import { CertificatesManager } from './CertificatesManager';

interface CertificatesSectionProps {
  certificates: CertificateItem[];
  onAddCertificate: (cert: CertificateItem) => void;
  onRemoveCertificate: (id: string) => void;
}

export function CertificatesSection({
  certificates,
  onAddCertificate,
  onRemoveCertificate,
}: CertificatesSectionProps) {
  return (
    <section
      id="certificates"
      className="snap-start scroll-mt-16 border-b border-[#D4DBE4] bg-[#F7F8FA] py-16 sm:py-24 dark:border-[#263042] dark:bg-[#0B0E14]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
              Credentials
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-balance text-[#12161F] sm:text-4xl dark:text-[#F1F4F9]">
              Academic &amp; technical certificates
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#556070] dark:text-[#94A3B8]">
            Verified qualifications from your CV plus the ability to add and attach additional certificates directly.
          </p>
        </div>

        <CertificatesManager
          certificates={certificates}
          onAddCertificate={onAddCertificate}
          onRemoveCertificate={onRemoveCertificate}
        />
      </div>
    </section>
  );
}
