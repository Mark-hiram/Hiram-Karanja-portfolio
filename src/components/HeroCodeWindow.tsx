import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const CODE_LINES = [
  "const focus = ['Web Apps', 'Data', 'Math'];",
  'const solve = (need: string) => build(need);',
  '// Nyeri, Kenya · BSc Math & CS',
];

const FULL_CODE = CODE_LINES.join('\n');

export function HeroCodeWindow() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const windowRef = useRef<HTMLDivElement>(null);
  const [charCount, setCharCount] = useState<number>(() =>
    prefersReducedMotion ? FULL_CODE.length : 0
  );
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = windowRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCharCount(FULL_CODE.length);
      return;
    }
    if (!isVisible) return;

    let timeoutId = 0;

    const step = () => {
      if (document.hidden) return;
      setCharCount((prev) => {
        if (prev < FULL_CODE.length) {
          const next = prev + 1;
          const nextChar = FULL_CODE[prev];
          const delay = nextChar === '\n' ? 220 : 32;
          timeoutId = window.setTimeout(step, delay);
          return next;
        }
        timeoutId = window.setTimeout(() => {
          setCharCount(0);
          timeoutId = window.setTimeout(step, 420);
        }, 3800);
        return prev;
      });
    };

    timeoutId = window.setTimeout(step, charCount === 0 ? 350 : 40);

    const onVisibilityChange = () => {
      if (document.hidden) {
        window.clearTimeout(timeoutId);
      } else {
        window.clearTimeout(timeoutId);
        timeoutId = window.setTimeout(step, 80);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.clearTimeout(timeoutId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [isVisible, prefersReducedMotion]);

  const typedText = prefersReducedMotion
    ? FULL_CODE
    : FULL_CODE.slice(0, charCount);
  const isComplete = typedText.length >= FULL_CODE.length;

  return (
    <div
      ref={windowRef}
      aria-label="Code preview window"
      className="mt-6 max-w-md overflow-hidden rounded-xl border border-[#D4DBE4] bg-white/95 shadow-xs backdrop-blur-xs dark:border-[#263042] dark:bg-[#141923]/95"
    >
      {/* Compact window title bar */}
      <div className="flex items-center justify-between border-b border-[#EEF1F5] bg-[#EEF1F5]/70 px-3.5 py-2 dark:border-[#263042] dark:bg-[#0B0E14]/70">
        <div aria-hidden="true" className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
          <span className="h-2 w-2 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
          <span className="h-2 w-2 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
        </div>
        <span className="font-mono-tabular text-[11px] font-medium text-[#556070] dark:text-[#94A3B8]">
          portfolio.ts
        </span>
      </div>

      {/* Zero-layout-shift grid: invisible full text reserves exact space */}
      <div className="grid px-3.5 py-3 text-xs leading-relaxed">
        <pre
          aria-hidden="true"
          className="font-mono-tabular invisible col-start-1 row-start-1 m-0 whitespace-pre-wrap break-words select-none"
        >
          {FULL_CODE}
        </pre>
        <pre className="font-mono-tabular col-start-1 row-start-1 m-0 whitespace-pre-wrap break-words text-[#12161F] dark:text-[#F1F4F9]">
          <code>{typedText}</code>
          {!prefersReducedMotion && (
            <span
              aria-hidden="true"
              className={`ml-0.5 inline-block h-[1.05em] w-[2px] align-[-0.15em] bg-[#1D4ED8] dark:bg-[#4F83FF] ${
                isComplete ? 'animate-pulse' : ''
              }`}
            />
          )}
        </pre>
      </div>
    </div>
  );
}
