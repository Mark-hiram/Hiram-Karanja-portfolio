import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'My Story', href: '#my-story' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const formattedTime = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const formattedDate = now.toLocaleDateString([], {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#D4DBE4] bg-[#F7F8FA]/90 backdrop-blur-md transition-colors duration-300 dark:border-[#263042] dark:bg-[#0B0E14]/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 pr-16 sm:px-6 sm:pr-20 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          className="font-display text-base font-bold tracking-tight text-[#12161F] transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:text-[#F1F4F9] dark:hover:text-[#4F83FF] dark:focus-visible:outline-[#4F83FF]"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#556070] transition-colors duration-200 hover:text-[#12161F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#1D4ED8] after:transition-all after:duration-200 hover:after:w-full dark:text-[#94A3B8] dark:hover:text-[#F1F4F9] dark:after:bg-[#4F83FF] dark:focus-visible:outline-[#4F83FF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Live local time and date + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <time
            dateTime={now.toISOString()}
            aria-label="Current local date and time"
            className="font-mono-tabular hidden text-xs text-[#556070] sm:inline-flex sm:items-center sm:gap-2 whitespace-nowrap shrink-0 dark:text-[#94A3B8]"
          >
            <span className="font-medium text-[#12161F] dark:text-[#F1F4F9]">
              {formattedTime}
            </span>
            <span aria-hidden="true">·</span>
            <span>{formattedDate}</span>
          </time>

          <time
            dateTime={now.toISOString()}
            className="font-mono-tabular text-xs font-medium text-[#12161F] sm:hidden whitespace-nowrap shrink-0 dark:text-[#F1F4F9]"
          >
            {formattedTime}
          </time>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4DBE4] bg-white text-[#12161F] transition-colors hover:bg-[#EEF1F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] md:hidden dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:hover:bg-[#1B2230]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#D4DBE4] bg-[#F7F8FA] px-4 py-4 md:hidden dark:border-[#263042] dark:bg-[#0B0E14]"
        >
          <div className="mb-3 font-mono-tabular text-xs text-[#556070] dark:text-[#94A3B8]">
            {formattedDate} · {formattedTime}
          </div>
          <ul className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleNavClick}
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
