import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

interface AnimatedHeadingProps {
  as?: 'h1' | 'h2';
  text: string;
  subline?: string;
  sublineClassName?: string;
  className?: string;
}

export function AnimatedHeading({
  as = 'h2',
  text,
  subline,
  sublineClassName = '',
  className = '',
}: AnimatedHeadingProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [revealed, setRevealed] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return true;
    }
    return prefersReducedMotion;
  });

  useEffect(() => {
    if (prefersReducedMotion) {
      setRevealed(true);
      return;
    }
    if (revealed) return;

    const el = headingRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion, revealed]);

  const primaryWords = text.trim().split(/\s+/).filter(Boolean);
  const sublineWords = subline ? subline.trim().split(/\s+/).filter(Boolean) : [];
  const fullAccessibleText = subline ? `${text} ${subline}` : text;
  const Tag = as;

  const renderWords = (words: string[], offset: number) =>
    words.map((word, idx) => (
      <span key={`${offset}-${idx}-${word}`}>
        <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
          <span
            className={
              prefersReducedMotion
                ? 'inline-block'
                : 'inline-block transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform'
            }
            style={
              prefersReducedMotion
                ? undefined
                : {
                    transform: revealed ? 'translateY(0)' : 'translateY(108%)',
                    opacity: revealed ? 1 : 0,
                    transitionDelay: `${Math.min((offset + idx) * 55, 450)}ms`,
                  }
            }
          >
            {word}
          </span>
        </span>
        {idx < words.length - 1 ? ' ' : ''}
      </span>
    ));

  return (
    <Tag ref={headingRef} aria-label={fullAccessibleText} className={className}>
      <span aria-hidden="true">
        {renderWords(primaryWords, 0)}
        {sublineWords.length > 0 && (
          <span className={sublineClassName}>
            {renderWords(sublineWords, primaryWords.length)}
          </span>
        )}
      </span>
    </Tag>
  );
}
