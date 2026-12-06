let pendingSmoothScroll = false;
let cancelActiveScroll: (() => void) | null = null;

/** Marks that the next route change should smoothly scroll to the very top of the page. */
export function markPendingSmoothScroll(): void {
  pendingSmoothScroll = true;
}

/** Reads and resets the pending smooth-scroll flag. */
export function consumePendingSmoothScroll(): boolean {
  const pending = pendingSmoothScroll;
  pendingSmoothScroll = false;
  return pending;
}

/**
 * Smoothly scrolls to `y = 0` using `requestAnimationFrame` so layout-height shrinks
 * during Next.js route streaming never abort the scroll before reaching `0`.
 */
export function smoothScrollToTop(durationMs = 360): void {
  if (typeof window === 'undefined') return;

  cancelActiveScroll?.();
  cancelActiveScroll = null;

  if (window.scrollY <= 0) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  let rafId = 0;
  let startTime: number | null = null;
  let startY = window.scrollY;
  let lastWrittenY = startY;
  let stopped = false;

  const stop = () => {
    if (stopped) return;
    stopped = true;
    window.cancelAnimationFrame(rafId);
    window.removeEventListener('wheel', stop);
    window.removeEventListener('touchstart', stop);
    window.removeEventListener('keydown', onKeyDown);
    if (cancelActiveScroll === stop) {
      cancelActiveScroll = null;
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
      stop();
    }
  };

  cancelActiveScroll = stop;
  window.addEventListener('wheel', stop, { passive: true });
  window.addEventListener('touchstart', stop, { passive: true });
  window.addEventListener('keydown', onKeyDown);

  const step = (now: number) => {
    if (stopped) return;
    if (startTime === null) startTime = now;

    // If document height shrank mid-transition and clamped scrollY lower, rebase cleanly.
    const currentY = window.scrollY;
    if (currentY < lastWrittenY - 2) {
      startY = currentY;
      startTime = now;
    }

    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / durationMs);
    const eased = 1 - Math.pow(1 - progress, 3);
    const targetY = Math.round(startY * (1 - eased));

    window.scrollTo({ top: targetY, behavior: 'instant' });
    lastWrittenY = window.scrollY;

    if (progress < 1 && window.scrollY > 0) {
      rafId = window.requestAnimationFrame(step);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
      stop();
    }
  };

  rafId = window.requestAnimationFrame(step);
}
