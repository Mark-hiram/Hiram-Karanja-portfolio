import { MouseEvent, ReactNode, useEffect, useRef } from 'react';
import { useHasFinePointer, usePrefersReducedMotion } from '../hooks/useReducedMotion';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article';
  maxTilt?: number;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
}

export function TiltCard({
  children,
  className = '',
  as = 'div',
  maxTilt = 3,
  onClick,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement & HTMLElement>(null);
  const rafRef = useRef<number>(0);
  const hasFinePointer = useHasFinePointer();
  const prefersReducedMotion = usePrefersReducedMotion();

  const tiltEnabled = hasFinePointer && !prefersReducedMotion;

  useEffect(() => {
    const el = cardRef.current;
    if (!tiltEnabled && el) {
      el.style.transform = '';
      el.style.transition = '';
    }
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [tiltEnabled]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!tiltEnabled) return;
    const el = cardRef.current;
    if (!el) return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const normX = (clientX - rect.left) / rect.width - 0.5;
      const normY = (clientY - rect.top) / rect.height - 0.5;
      const rotateY = (normX * 2 * maxTilt).toFixed(2);
      const rotateX = (-normY * 2 * maxTilt).toFixed(2);

      el.style.transition = 'transform 120ms ease-out';
      el.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const el = cardRef.current;
    if (!el) return;
    el.style.transition = 'transform 260ms ease-out';
    el.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg)';
  };

  const Component = as;

  return (
    <Component
      ref={cardRef}
      onClick={onClick}
      onMouseMove={tiltEnabled ? handleMouseMove : undefined}
      onMouseLeave={tiltEnabled ? handleMouseLeave : undefined}
      className={className}
    >
      {children}
    </Component>
  );
}
