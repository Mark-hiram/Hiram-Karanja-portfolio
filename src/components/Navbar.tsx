import { useEffect, useState } from 'react';
import { Calendar, Menu, Printer, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/portfolioData';
import { triggerPrint } from '../utils/print';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenProjects: () => void;
}

export function Navbar({ onOpenBooking, onOpenProjects }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();
  const [now, setNow] = useState<Date>(() => new Date());
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.projects, href: '#projects', isProjects: true },
    { label: t.nav.skills, href: '#skills' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.myStory, href: '#my-story' },
    { label: t.nav.whyBookMe, href: '#why-book-me' },
    { label: t.nav.contact, href: '#contact' },
  ];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const locale = lang === 'sw' ? 'sw-KE' : undefined;

  const formattedTime = now.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const formattedDate = now.toLocaleDateString(locale, {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="print:hidden sticky top-0 z-40 w-full border-b border-[#D4DBE4] bg-[#F7F8FA]/90 backdrop-blur-md transition-colors duration-300 dark:border-[#263042] dark:bg-[#0B0E14]/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 pr-14 sm:gap-4 sm:px-6 sm:pr-20 lg:gap-6">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          className="font-display min-w-0 truncate text-sm font-bold tracking-tight text-[#12161F] transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] sm:text-base sm:shrink-0 dark:text-[#F1F4F9] dark:hover:text-[#4F83FF] dark:focus-visible:outline-[#4F83FF]"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-3.5 lg:flex xl:gap-5"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={
                link.isProjects
                  ? (e) => {
                      e.preventDefault();
                      onOpenProjects();
                    }
                  : undefined
              }
              className="relative py-1 text-sm font-medium text-[#556070] transition-colors duration-200 hover:text-[#12161F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#1D4ED8] after:transition-all after:duration-200 hover:after:w-full dark:text-[#94A3B8] dark:hover:text-[#F1F4F9] dark:after:bg-[#4F83FF] dark:focus-visible:outline-[#4F83FF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Live local time and date + Mobile menu trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <time
            dateTime={now.toISOString()}
            aria-label="Current local date and time"
            className="font-mono-tabular hidden text-xs text-[#556070] xl:inline-flex xl:items-center xl:gap-2 whitespace-nowrap shrink-0 dark:text-[#94A3B8]"
          >
            <span className="font-medium text-[#12161F] dark:text-[#F1F4F9]">
              {formattedTime}
            </span>
            <span aria-hidden="true">·</span>
            <span>{formattedDate}</span>
          </time>

          <time
            dateTime={now.toISOString()}
            className="font-mono-tabular hidden text-xs font-medium text-[#12161F] sm:inline-block xl:hidden whitespace-nowrap shrink-0 dark:text-[#F1F4F9]"
          >
            {formattedTime}
          </time>

          {/* Segmented EN | SW Language Switcher */}
          <div
            role="group"
            aria-label={t.nav.langSwitchLabel}
            className="flex items-center rounded-lg border border-[#D4DBE4] bg-[#EEF1F5] p-0.5 shrink-0 dark:border-[#263042] dark:bg-[#141923]"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[30px] cursor-pointer rounded-md px-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1D4ED8] ${
                lang === 'en'
                  ? 'bg-white text-[#12161F] shadow-xs dark:bg-[#1B2230] dark:text-[#F1F4F9]'
                  : 'text-[#556070] hover:text-[#12161F] dark:text-[#94A3B8] dark:hover:text-[#F1F4F9]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('sw')}
              aria-pressed={lang === 'sw'}
              className={`min-h-[30px] cursor-pointer rounded-md px-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1D4ED8] ${
                lang === 'sw'
                  ? 'bg-white text-[#12161F] shadow-xs dark:bg-[#1B2230] dark:text-[#F1F4F9]'
                  : 'text-[#556070] hover:text-[#12161F] dark:text-[#94A3B8] dark:hover:text-[#F1F4F9]'
              }`}
            >
              SW
            </button>
          </div>

          <button
            type="button"
            onClick={triggerPrint}
            title={t.nav.printPortfolio}
            aria-label={t.nav.printPortfolio}
            className="hidden min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4DBE4] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 md:inline-flex dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:hover:bg-[#1B2230]"
          >
            <Printer aria-hidden="true" className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">{t.nav.printPortfolio}</span>
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 sm:inline-flex dark:bg-[#4F83FF] dark:text-[#0B0E14] dark:hover:bg-[#3B71F7]"
          >
            <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
            {t.nav.bookMe}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4DBE4] bg-white text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] lg:hidden dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:hover:bg-[#1B2230]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#D4DBE4] bg-[#F7F8FA] px-4 py-4 lg:hidden dark:border-[#263042] dark:bg-[#0B0E14]"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
              {formattedDate} · {formattedTime}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  triggerPrint();
                }}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4DBE4] bg-white px-3 py-1.5 text-xs font-semibold text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-[#1D4ED8] dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9]"
              >
                <Printer aria-hidden="true" className="h-3.5 w-3.5" />
                {t.nav.printPortfolio}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-[#1D4ED8] sm:hidden dark:bg-[#4F83FF] dark:text-[#0B0E14]"
              >
                <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
                {t.nav.bookMe}
              </button>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    if (link.isProjects) {
                      e.preventDefault();
                      onOpenProjects();
                    }
                    handleNavClick();
                  }}
                  className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-[#1D4ED8] dark:text-[#F1F4F9] dark:hover:bg-[#141923]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
