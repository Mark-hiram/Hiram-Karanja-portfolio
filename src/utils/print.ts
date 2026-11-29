import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Flush all GSAP timelines and ScrollTriggers before browser print/PDF export
 * so un-scrolled sections render at full opacity without transform offsets.
 */
export function prepareForPrint(): void {
  if (typeof window === 'undefined') return;

  try {
    gsap.globalTimeline.progress(1);
    ScrollTrigger.getAll().forEach((trigger) => {
      const animation = trigger.animation;
      if (animation) {
        animation.progress(1);
      }
    });
  } catch {
    // Fallback handled by @media print CSS opacity/transform overrides
  }
}

/**
 * Prepares the DOM for clean paper/PDF export and opens the browser print dialog.
 */
export function triggerPrint(): void {
  if (typeof window === 'undefined') return;
  prepareForPrint();
  window.requestAnimationFrame(() => {
    window.print();
  });
}
