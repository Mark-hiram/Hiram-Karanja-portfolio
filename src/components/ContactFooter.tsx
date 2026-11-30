import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/portfolioData';
import { validText } from '../utils/placeholders';

interface ContactFooterProps {
  onOpenProjects: () => void;
}

export function ContactFooter({ onOpenProjects }: ContactFooterProps) {
  const { t } = useLanguage();
  const availability = validText(PROFILE.availability);

  return (
    <footer className="bg-[#F7F8FA] pb-28 pt-10 text-[#12161F] sm:pb-24 dark:bg-[#0B0E14] dark:text-[#F1F4F9]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Bottom Footer Row: Site Links & Copyright */}
        <div className="flex flex-col justify-between gap-6 text-sm text-[#556070] sm:flex-row sm:items-center dark:text-[#94A3B8]">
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
            <a href="#services" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
              {t.contact.footerLinks.services}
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
            <a href="#faq" className="hover:text-[#12161F] dark:hover:text-[#F1F4F9]">
              {t.contact.footerLinks.faq}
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
