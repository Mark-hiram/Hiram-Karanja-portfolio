import { useState } from 'react';
import { Check, Copy, Download, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [messageOpen, setMessageOpen] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderNote, setSenderNote] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmitNote = (e: React.FormEvent) => {
    e.preventDefault();
    setSentNotice(true);
    setSenderName('');
    setSenderEmail('');
    setSenderNote('');
    window.setTimeout(() => {
      setSentNotice(false);
      setMessageOpen(false);
    }, 2400);
  };

  return (
    <footer
      id="contact"
      className="snap-start scroll-mt-16 bg-[#EEF1F5] pt-16 pb-12 text-[#12161F] sm:pt-24 dark:bg-[#141923] dark:text-[#F1F4F9]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Main Contact Callout */}
        <div className="rounded-2xl border border-[#D4DBE4] bg-white p-8 shadow-xs sm:p-12 dark:border-[#263042] dark:bg-[#0B0E14]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono-tabular text-xs font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
                Contact
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl">
                Got a problem? Let&apos;s solve it together.
              </h2>
              <p className="mt-4 max-w-xl text-base text-[#556070] dark:text-[#94A3B8]">
                Whether it&apos;s a software build, an analytical study, or one-to-one mathematics tutoring, reach out directly below.
              </p>

              {/* Contact & CV Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:bg-[#4F83FF] dark:text-[#0B0E14] dark:hover:bg-[#3B71F7]"
                >
                  <Mail aria-hidden="true" className="h-4 w-4" />
                  Email {PROFILE.email}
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
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy aria-hidden="true" className="h-4 w-4" />
                      Copy email
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.cvPdfUrl}
                  download="Hiram_Karanja_Wangari_CV.pdf"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4DBE4] bg-white px-4 py-2.5 text-sm font-semibold text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:hover:bg-[#1B2230]"
                >
                  <Download aria-hidden="true" className="h-4 w-4" />
                  Download CV
                </a>

                <button
                  type="button"
                  onClick={() => setMessageOpen((prev) => !prev)}
                  aria-expanded={messageOpen}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#D4DBE4] bg-white px-4 py-2.5 text-sm font-semibold text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:hover:bg-[#1B2230]"
                >
                  <Send aria-hidden="true" className="h-4 w-4" />
                  {messageOpen ? 'Hide brief form' : 'Write a brief'}
                </button>
              </div>
            </div>

            {/* Right: Direct Details Summary */}
            <div className="space-y-4 border-t border-[#EEF1F5] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0 dark:border-[#263042]">
              <div>
                <div className="font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
                  Availability Status
                </div>
                <div className="mt-1 text-sm font-semibold">
                  {PROFILE.availability}
                </div>
              </div>
              <div>
                <div className="font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
                  Academic Background
                </div>
                <div className="mt-1 text-sm font-medium">
                  {PROFILE.discipline} · {PROFILE.university} · {PROFILE.graduationYear}
                </div>
              </div>
              <div>
                <div className="font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
                  Location
                </div>
                <div className="mt-1 text-sm font-medium">{PROFILE.location}</div>
              </div>
            </div>
          </div>

          {/* Expandable Quick Project Brief Form */}
          {messageOpen && (
            <form
              onSubmit={handleSubmitNote}
              className="mt-8 grid grid-cols-1 gap-4 border-t border-[#EEF1F5] pt-8 sm:grid-cols-2 dark:border-[#263042]"
            >
              <div>
                <label
                  htmlFor="brief-name"
                  className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
                >
                  Your name
                </label>
                <input
                  id="brief-name"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Jane Doe"
                  className="mt-1.5 w-full rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#12161F] focus:border-[#1D4ED8] focus:outline-none dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:focus:border-[#4F83FF]"
                />
              </div>

              <div>
                <label
                  htmlFor="brief-email"
                  className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
                >
                  Your email
                </label>
                <input
                  id="brief-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="jane@example.com"
                  className="mt-1.5 w-full rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#12161F] focus:border-[#1D4ED8] focus:outline-none dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:focus:border-[#4F83FF]"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="brief-note"
                  className="block text-xs font-semibold text-[#556070] dark:text-[#94A3B8]"
                >
                  Project or tutoring details
                </label>
                <textarea
                  id="brief-note"
                  rows={3}
                  required
                  value={senderNote}
                  onChange={(e) => setSenderNote(e.target.value)}
                  placeholder="Describe the problem, timeline, or topic..."
                  className="mt-1.5 w-full rounded-lg border border-[#D4DBE4] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#12161F] focus:border-[#1D4ED8] focus:outline-none dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:focus:border-[#4F83FF]"
                />
              </div>

              <div className="flex items-center justify-between sm:col-span-2">
                {sentNotice ? (
                  <span className="text-sm font-medium text-[#115E59] dark:text-[#5EEAD4]">
                    Brief prepared. Reach out via {PROFILE.email} to connect directly.
                  </span>
                ) : (
                  <span className="text-xs text-[#556070] dark:text-[#94A3B8]">
                    Note: connect a mail endpoint or use direct email above.
                  </span>
                )}
                <button
                  type="submit"
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#4F83FF] dark:text-[#0B0E14]"
                >
                  Send brief
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Bottom Footer Row: Site Links, Availability & Copyright */}
        <div className="mt-10 flex flex-col justify-between gap-6 border-t border-[#D4DBE4] pt-8 text-sm text-[#556070] sm:flex-row sm:items-center dark:border-[#263042] dark:text-[#94A3B8]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#home" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
              Home
            </a>
            <a href="#doors" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
              Doors
            </a>
            <a href="#projects" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
              Projects
            </a>
            <a href="#skills" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
              Skills
            </a>
            <a href="#gallery" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
              Gallery
            </a>
            <a href="#my-story" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
              My Story
            </a>
          </div>

          <div className="font-mono-tabular text-xs">
            {PROFILE.name} · {PROFILE.availability} · © {new Date().getFullYear()}
          </div>
        </div>
      </div>
    </footer>
  );
}
