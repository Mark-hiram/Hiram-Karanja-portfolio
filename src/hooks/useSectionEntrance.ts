import { RefObject, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useSectionEntrance(
  sectionRef: RefObject<HTMLElement | null>,
  containerRef: RefObject<HTMLDivElement | null>
) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const triggerEl = sectionRef.current;
    const targetEl = containerRef.current;
    if (prefersReduced || !triggerEl || !targetEl) return;

    const ctx = gsap.context(() => {
      gsap.from(targetEl, {
        y: 32,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef, containerRef]);
}
