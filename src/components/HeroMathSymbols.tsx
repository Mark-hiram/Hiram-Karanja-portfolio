import { RefObject, useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

interface HeroMathSymbolsProps {
  containerRef: RefObject<HTMLElement | null>;
}

interface FloatingSymbol {
  char: string;
  positionClass: string;
  sizeClass: string;
  duration: string;
  delay: string;
  desktopOnly?: boolean;
}

const SYMBOLS: FloatingSymbol[] = [
  {
    char: '∑',
    positionClass: 'left-[5%] top-[14%]',
    sizeClass: 'text-3xl sm:text-4xl',
    duration: '8s',
    delay: '0s',
  },
  {
    char: 'π',
    positionClass: 'right-[7%] top-[16%]',
    sizeClass: 'text-3xl sm:text-4xl',
    duration: '9.5s',
    delay: '-2.5s',
  },
  {
    char: '∫',
    positionClass: 'left-[48%] bottom-[12%]',
    sizeClass: 'text-3xl sm:text-5xl',
    duration: '10.5s',
    delay: '-4s',
  },
  {
    char: '∑',
    positionClass: 'right-[12%] bottom-[14%]',
    sizeClass: 'text-3xl',
    duration: '11s',
    delay: '-1.5s',
    desktopOnly: true,
  },
  {
    char: 'π',
    positionClass: 'left-[38%] top-[10%]',
    sizeClass: 'text-2xl',
    duration: '9s',
    delay: '-3.2s',
    desktopOnly: true,
  },
  {
    char: '∫',
    positionClass: 'left-[6%] bottom-[16%]',
    sizeClass: 'text-4xl',
    duration: '10s',
    delay: '-5.5s',
    desktopOnly: true,
  },
];

export function HeroMathSymbols({ containerRef }: HeroMathSymbolsProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isVisible, setIsVisible] = useState(true);
  const [isTabHidden, setIsTabHidden] = useState(
    () => typeof document !== 'undefined' && document.hidden
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.01 }
    );
    observer.observe(el);

    const onVisibilityChange = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [containerRef]);

  const isRunning = !prefersReducedMotion && isVisible && !isTabHidden;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {SYMBOLS.map((sym, idx) => {
        const keyframeName = idx % 2 === 0 ? 'math-float' : 'math-float-alt';
        return (
          <span
            key={`${sym.char}-${idx}`}
            style={
              prefersReducedMotion
                ? undefined
                : {
                    animation: `${keyframeName} ${sym.duration} ease-in-out ${sym.delay} infinite`,
                    animationPlayState: isRunning ? 'running' : 'paused',
                    willChange: isRunning ? 'transform' : 'auto',
                  }
            }
            className={`hero-math-symbol font-display absolute font-semibold text-[#1D4ED8]/[0.09] dark:text-[#60A5FA]/[0.11] ${sym.positionClass} ${sym.sizeClass} ${
              sym.desktopOnly ? 'hidden sm:block' : 'block'
            }`}
          >
            {sym.char}
          </span>
        );
      })}
    </div>
  );
}
