import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

interface BackToTopButtonProps {
  onVisibilityChange?: (visible: boolean) => void;
}

export function BackToTopButton({ onVisibilityChange }: BackToTopButtonProps) {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const heroEl = document.getElementById('home');
    if (!heroEl) return;

    const trigger = ScrollTrigger.create({
      trigger: heroEl,
      start: 'bottom top',
      onEnter: () => setVisible(true),
      onLeaveBack: () => setVisible(false),
    });

    // Sync initial position in case the page loads scrolled past the hero
    setVisible(heroEl.getBoundingClientRect().bottom <= 0);

    return () => {
      trigger.kill();
    };
  }, []);

  useEffect(() => {
    onVisibilityChange?.(visible);
  }, [onVisibilityChange, visible]);

  useEffect(() => {
    const btn = buttonRef.current;
    if (!btn) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      gsap.set(btn, {
        opacity: visible ? 1 : 0,
        y: 0,
        pointerEvents: visible ? 'auto' : 'none',
      });
      return;
    }

    gsap.to(btn, {
      opacity: visible ? 1 : 0,
      y: visible ? 0 : 12,
      duration: 0.22,
      ease: 'power2.out',
      pointerEvents: visible ? 'auto' : 'none',
    });
  }, [visible]);

  const handleScrollToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleScrollToTop}
      aria-label={t.backToTop}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      style={{
        right: 'calc(env(safe-area-inset-right, 0px) + 1.25rem)',
        bottom: 'calc(env(safe-area-inset-bottom, 0px) + 1.25rem)',
      }}
      className="print:hidden fixed z-40 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#D4DBE4] bg-white/95 px-4 py-2 text-xs font-semibold text-[#12161F] opacity-0 shadow-md backdrop-blur-md transition-colors duration-200 hover:border-[#1D4ED8] hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-[#263042] dark:bg-[#141923]/95 dark:text-[#F1F4F9] dark:hover:border-[#4F83FF] dark:hover:text-[#4F83FF] dark:focus-visible:outline-[#4F83FF]"
    >
      <ArrowUp aria-hidden="true" className="h-4 w-4" />
      <span>{t.backToTop}</span>
    </button>
  );
}
