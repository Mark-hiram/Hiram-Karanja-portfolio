import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

interface SkillBarItem {
  id: string;
  label: string;
  rank: number; // 1..5
  heightPct: number;
}

const BARS: SkillBarItem[] = [
  { id: 'design', label: 'Design', rank: 1, heightPct: 44 },
  { id: 'iot', label: 'IoT', rank: 2, heightPct: 58 },
  { id: 'data', label: 'Data', rank: 3, heightPct: 72 },
  { id: 'code', label: 'Code', rank: 4, heightPct: 86 },
  { id: 'math', label: 'Math', rank: 5, heightPct: 100 },
];

// Initial unsorted slot indices for each bar id (slot 0..4)
const INITIAL_ORDER = ['data', 'design', 'math', 'iot', 'code'];
const SORTED_ORDER = ['design', 'iot', 'data', 'code', 'math'];

interface SortStep {
  order: string[];
  activeIds: [string, string] | null;
}

function buildSortSteps(): SortStep[] {
  const arr = [...INITIAL_ORDER];
  const steps: SortStep[] = [{ order: [...arr], activeIds: null }];
  const rankMap = new Map(BARS.map((b) => [b.id, b.rank]));

  for (let i = 0; i < arr.length - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < arr.length; j++) {
      if ((rankMap.get(arr[j]) ?? 0) < (rankMap.get(arr[minIdx]) ?? 0)) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      const a = arr[i];
      const b = arr[minIdx];
      steps.push({ order: [...arr], activeIds: [a, b] });
      arr[i] = b;
      arr[minIdx] = a;
      steps.push({ order: [...arr], activeIds: [a, b] });
    }
  }
  steps.push({ order: [...arr], activeIds: null });
  return steps;
}

interface SkillSortingBarsProps {
  label: string;
  doneLabel: string;
  replayLabel: string;
}

export function SkillSortingBars({
  label,
  doneLabel,
  replayLabel,
}: SkillSortingBarsProps) {
  const prefersReduced = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const steps = useMemo(() => buildSortSteps(), []);
  const finalStepIndex = steps.length - 1;

  const [stepIndex, setStepIndex] = useState<number>(() =>
    prefersReduced ? finalStepIndex : 0
  );
  const [hasTriggeredOnce, setHasTriggeredOnce] = useState<boolean>(prefersReduced);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isInView, setIsInView] = useState<boolean>(false);
  const [isDocHidden, setIsDocHidden] = useState<boolean>(false);

  // If reduced motion turns on, immediately show sorted state
  useEffect(() => {
    if (prefersReduced) {
      setStepIndex(finalStepIndex);
      setIsPlaying(false);
      setHasTriggeredOnce(true);
    }
  }, [prefersReduced, finalStepIndex]);

  // Observe visibility to trigger once & pause animation while off-screen
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleVis = () => setIsDocHidden(document.hidden);
    handleVis();
    document.addEventListener('visibilitychange', handleVis);

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      if (!prefersReduced && !hasTriggeredOnce) {
        setHasTriggeredOnce(true);
        setIsPlaying(true);
      }
      return () => document.removeEventListener('visibilitychange', handleVis);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting && !hasTriggeredOnce && !prefersReduced) {
          setHasTriggeredOnce(true);
          setStepIndex(0);
          setIsPlaying(true);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVis);
    };
  }, [hasTriggeredOnce, prefersReduced]);

  // Step timer — pauses automatically when off-screen or tab is hidden
  useEffect(() => {
    if (!isPlaying || prefersReduced || !isInView || isDocHidden) return;
    if (stepIndex >= finalStepIndex) {
      setIsPlaying(false);
      return;
    }

    const currentStep = steps[stepIndex];
    const delay = stepIndex === 0 ? 220 : currentStep?.activeIds ? 320 : 240;

    const timer = window.setTimeout(() => {
      setStepIndex((prev) => Math.min(prev + 1, finalStepIndex));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isPlaying, prefersReduced, isInView, isDocHidden, stepIndex, finalStepIndex, steps]);

  const handleReplay = useCallback(() => {
    if (prefersReduced) {
      setStepIndex(finalStepIndex);
      setIsPlaying(false);
      return;
    }
    setHasTriggeredOnce(true);
    setStepIndex(0);
    setIsPlaying(true);
  }, [prefersReduced, finalStepIndex]);

  const currentStep = steps[stepIndex] ?? {
    order: SORTED_ORDER,
    activeIds: null,
  };
  const isSorted = stepIndex === finalStepIndex;

  return (
    <div
      ref={containerRef}
      className="mb-8 rounded-2xl border border-[#D4DBE4] bg-white/80 px-4 py-3.5 sm:px-5 dark:border-[#263042] dark:bg-[#0B0E14]/80"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="font-mono-tabular text-[11px] font-medium text-[#556070] dark:text-[#94A3B8]">
            {label}
          </span>
          {isSorted && (
            <span className="font-mono-tabular text-[11px] font-medium text-[#1D4ED8] dark:text-[#4F83FF]">
              · {doneLabel}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleReplay}
          aria-label={replayLabel}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4DBE4] bg-[#EEF1F5] px-2.5 py-1 text-xs font-medium text-[#12161F] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:border-[#263042] dark:bg-[#141923] dark:text-[#F1F4F9] dark:hover:border-[#4F83FF] dark:hover:text-[#4F83FF]"
        >
          <RotateCw
            aria-hidden="true"
            className={`h-3 w-3 ${isPlaying ? 'animate-spin' : ''}`}
          />
          <span>{replayLabel}</span>
        </button>
      </div>

      {/* Fixed-height bar stage so swaps never shift surrounding layout */}
      <div
        className="relative mt-3 h-16 w-full"
        role="img"
        aria-label={`${label}: ${currentStep.order.join(', ')}`}
      >
        {BARS.map((bar) => {
          const slotIndex = currentStep.order.indexOf(bar.id);
          const isActive =
            currentStep.activeIds?.includes(bar.id) ?? false;

          return (
            <div
              key={bar.id}
              style={{
                width: `${100 / BARS.length}%`,
                transform: `translate3d(${slotIndex * 100}%, 0, 0)`,
              }}
              className={`absolute bottom-0 left-0 flex h-full flex-col items-center justify-end px-1.5 sm:px-2.5 ${
                prefersReduced
                  ? ''
                  : 'transition-transform duration-300 ease-out'
              }`}
            >
              <div className="flex h-10 w-full items-end justify-center">
                <div
                  style={{ height: `${bar.heightPct}%` }}
                  className={`w-full max-w-[3.25rem] rounded-t-md transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#1D4ED8] dark:bg-[#4F83FF]'
                      : isSorted
                        ? 'bg-[#1D4ED8]/75 dark:bg-[#4F83FF]/75'
                        : 'bg-[#94A3B8]/55 dark:bg-[#475569]/70'
                  }`}
                />
              </div>
              <span
                className={`font-mono-tabular mt-1.5 text-[10px] leading-none transition-colors duration-200 sm:text-[11px] ${
                  isActive
                    ? 'font-semibold text-[#1D4ED8] dark:text-[#4F83FF]'
                    : 'text-[#556070] dark:text-[#94A3B8]'
                }`}
              >
                {bar.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
