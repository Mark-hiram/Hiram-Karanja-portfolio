import { RefObject, useEffect, useRef, useState } from 'react';
import { BarChart3, Code2, Layers, Sigma } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const SKILL_ICON_MAP = {
  'software-systems': Code2,
  'data-ml': BarChart3,
  'math-communication': Sigma,
} as const;

interface SkillIconBadgeProps {
  groupId: string;
  delayMs?: number;
  scrollContainerRef?: RefObject<HTMLElement | null>;
}

export function SkillIconBadge({
  groupId,
  delayMs = 0,
  scrollContainerRef,
}: SkillIconBadgeProps) {
  const prefersReduced = usePrefersReducedMotion();
  const badgeRef = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState<boolean>(prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setLit(true);
      return;
    }

    const el = badgeRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setLit(true);
      return;
    }

    let timeoutId: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !entry.isIntersecting) return;
        if (delayMs > 0) {
          timeoutId = window.setTimeout(() => setLit(true), delayMs);
        } else {
          setLit(true);
        }
        observer.disconnect();
      },
      {
        root: scrollContainerRef?.current ?? null,
        threshold: 0.2,
      }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [prefersReduced, delayMs, scrollContainerRef]);

  const Icon =
    SKILL_ICON_MAP[groupId as keyof typeof SKILL_ICON_MAP] ?? Layers;

  return (
    <div
      ref={badgeRef}
      aria-hidden="true"
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
        prefersReduced ? '' : 'transition-all duration-500 ease-out'
      } ${
        lit
          ? 'scale-100 border-[#1D4ED8]/45 bg-[#1D4ED8]/10 text-[#1D4ED8] shadow-[0_0_16px_rgba(29,78,216,0.22)] dark:border-[#4F83FF]/50 dark:bg-[#4F83FF]/15 dark:text-[#4F83FF] dark:shadow-[0_0_18px_rgba(79,131,255,0.26)]'
          : 'scale-95 border-[#D4DBE4] bg-[#F7F8FA] text-[#556070] dark:border-[#263042] dark:bg-[#141923] dark:text-[#94A3B8]'
      }`}
    >
      <Icon className="h-4 w-4" />
    </div>
  );
}
