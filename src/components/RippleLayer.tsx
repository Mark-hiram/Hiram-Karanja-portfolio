import { useCallback, useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

export interface RippleItem {
  id: number;
  x: number;
  y: number;
  size: number;
}

export function useRipple() {
  const prefersReduced = usePrefersReducedMotion();
  const [ripples, setRipples] = useState<RippleItem[]>([]);
  const nextIdRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
      timersRef.current = [];
    };
  }, []);

  const spawnRipple = useCallback(
    (el: HTMLElement, clientX?: number, clientY?: number) => {
      if (prefersReduced) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const hasCoords =
        typeof clientX === 'number' &&
        typeof clientY === 'number' &&
        (clientX !== 0 || clientY !== 0);

      const x = hasCoords ? clientX - rect.left : rect.width / 2;
      const y = hasCoords ? clientY - rect.top : rect.height / 2;
      const size = Math.max(rect.width, rect.height) * 2.1;
      const id = ++nextIdRef.current;

      setRipples((prev) => [...prev.slice(-3), { id, x, y, size }]);

      const timerId = window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 540);
      timersRef.current.push(timerId);
    },
    [prefersReduced]
  );

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      spawnRipple(e.currentTarget, e.clientX, e.clientY);
    },
    [spawnRipple]
  );

  const onKeyboardClick = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (e.detail === 0) {
        spawnRipple(e.currentTarget);
      }
    },
    [spawnRipple]
  );

  return { ripples, onPointerDown, onKeyboardClick };
}

export function RippleLayer({ ripples }: { ripples: RippleItem[] }) {
  if (ripples.length === 0) return null;

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
    >
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          style={{
            left: `${ripple.x}px`,
            top: `${ripple.y}px`,
            width: `${ripple.size}px`,
            height: `${ripple.size}px`,
            animation:
              'button-ripple 520ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
          }}
          className="absolute rounded-full bg-current"
        />
      ))}
    </span>
  );
}
