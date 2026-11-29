import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../context/LanguageContext';

interface PullCordThemeSwitchProps {
  isDark: boolean;
  onToggle: () => void;
}

export function PullCordThemeSwitch({ isDark, onToggle }: PullCordThemeSwitchProps) {
  const { t } = useLanguage();
  const cordGroupRef = useRef<HTMLDivElement>(null);
  const cordLineRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLButtonElement>(null);
  const isPullingRef = useRef(false);
  const dragStartYRef = useRef<number | null>(null);
  const draggedEnoughRef = useRef(false);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const triggerPullAnimation = useCallback(
    (shouldToggle: boolean) => {
      if (isPullingRef.current) return;
      isPullingRef.current = true;

      if (prefersReducedMotion()) {
        if (shouldToggle) onToggle();
        isPullingRef.current = false;
        return;
      }

      const lineEl = cordLineRef.current;
      const handleEl = handleRef.current;
      if (!lineEl || !handleEl) {
        if (shouldToggle) onToggle();
        isPullingRef.current = false;
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          isPullingRef.current = false;
        },
      });

      tl.to(lineEl, {
        scaleY: 1.48,
        duration: 0.16,
        ease: 'power2.out',
        transformOrigin: 'top center',
      })
        .to(
          handleEl,
          {
            y: 28,
            duration: 0.16,
            ease: 'power2.out',
          },
          '<'
        )
        .add(() => {
          if (shouldToggle) onToggle();
        })
        .to(lineEl, {
          scaleY: 1,
          duration: 0.62,
          ease: 'elastic.out(1.15, 0.35)',
          transformOrigin: 'top center',
        })
        .to(
          handleEl,
          {
            y: 0,
            duration: 0.62,
            ease: 'elastic.out(1.15, 0.35)',
          },
          '<'
        );
    },
    [onToggle]
  );

  // Subtle entrance sway on mount
  useEffect(() => {
    if (prefersReducedMotion() || !cordGroupRef.current) return;
    gsap.fromTo(
      cordGroupRef.current,
      { rotate: -3 },
      {
        rotate: 0,
        duration: 1.4,
        ease: 'elastic.out(1, 0.4)',
        transformOrigin: 'top center',
      }
    );
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    dragStartYRef.current = e.clientY;
    draggedEnoughRef.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartYRef.current === null || prefersReducedMotion()) return;
    const delta = Math.max(0, Math.min(46, e.clientY - dragStartYRef.current));
    if (delta > 14) {
      draggedEnoughRef.current = true;
    }
    if (cordLineRef.current && handleRef.current) {
      gsap.set(cordLineRef.current, {
        scaleY: 1 + delta / 58,
        transformOrigin: 'top center',
      });
      gsap.set(handleRef.current, { y: delta });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartYRef.current === null) return;
    const delta = e.clientY - dragStartYRef.current;
    dragStartYRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (draggedEnoughRef.current || delta > 14) {
      // Snap back with elastic bounce and toggle theme
      onToggle();
      if (!prefersReducedMotion() && cordLineRef.current && handleRef.current) {
        gsap.to(cordLineRef.current, {
          scaleY: 1,
          duration: 0.65,
          ease: 'elastic.out(1.2, 0.35)',
          transformOrigin: 'top center',
        });
        gsap.to(handleRef.current, {
          y: 0,
          duration: 0.65,
          ease: 'elastic.out(1.2, 0.35)',
        });
      }
    } else {
      // Treat as a crisp click pull
      triggerPullAnimation(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault();
      triggerPullAnimation(true);
    }
  };

  return (
    <div
      ref={cordGroupRef}
      className="print:hidden fixed right-3 top-0 z-[55] flex flex-col items-center sm:right-6"
    >
      {/* Ceiling brass anchor */}
      <div
        aria-hidden="true"
        className="h-2 w-5 rounded-b-sm border-x border-b border-[#94A3B8]/50 bg-[#D97706] shadow-xs dark:border-[#475569] dark:bg-[#F59E0B]"
      />

      {/* Elastic cord shaft */}
      <div
        ref={cordLineRef}
        aria-hidden="true"
        className="h-14 w-[2.5px] bg-gradient-to-b from-[#475569] to-[#1E293B] sm:h-16 dark:from-[#CBD5E1] dark:to-[#94A3B8]"
      />

      {/* Tactile pull knob / lamp switch finial */}
      <button
        ref={handleRef}
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onKeyDown={handleKeyDown}
        aria-pressed={isDark}
        aria-label={isDark ? t.pullCord.toLight : t.pullCord.toDark}
        title={isDark ? t.pullCord.toLight : t.pullCord.toDark}
        className="group relative -mt-0.5 flex h-11 w-11 cursor-grab items-start justify-center pt-0.5 active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:focus-visible:outline-[#4F83FF]"
      >
        <span className="flex flex-col items-center transition-transform duration-150 group-hover:translate-y-0.5">
          {/* Brass collar */}
          <span className="h-1.5 w-3 rounded-t-sm bg-[#B45309] dark:bg-[#F59E0B]" />
          {/* Weighted acorn/cylinder toggle */}
          <span
            className={`flex h-7 w-5 items-center justify-center rounded-b-full border shadow-md transition-colors duration-200 ${
              isDark
                ? 'border-[#F59E0B]/60 bg-[#1B2230] text-[#F59E0B]'
                : 'border-[#B45309]/40 bg-white text-[#D97706]'
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full transition-colors ${
                isDark ? 'bg-[#F59E0B]' : 'bg-[#1D4ED8]'
              }`}
            />
          </span>
        </span>
      </button>
    </div>
  );
}
