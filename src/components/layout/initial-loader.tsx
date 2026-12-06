'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { BrandLogo } from '@/components/common/brand-logo';
import { useHeroReady } from '@/components/common/motion-primitives';
import { cn } from '@/lib/utils';

let hasShownInitialLoader = false;

/**
 * First-load brand splash using the reversed Huurbaken symbol and widening beam.
 * Runs once per full browser load; skipped on soft route transitions and locale switches.
 */
export function InitialLoader() {
  const t = useTranslations('Nav');
  const { signalHeroReady } = useHeroReady();
  const [mountedVisible, setMountedVisible] = useState(() => !hasShownInitialLoader);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!mountedVisible) {
      signalHeroReady();
      return;
    }
    hasShownInitialLoader = true;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minDuration = prefersReducedMotion ? 160 : 750;
    const fadeDuration = prefersReducedMotion ? 150 : 340;
    const mountedAt = performance.now();

    let exitTimer: number | undefined;
    let unmountTimer: number | undefined;
    let cancelled = false;

    const triggerExit = () => {
      if (cancelled) return;
      const elapsed = performance.now() - mountedAt;
      const waitMs = Math.max(0, minDuration - elapsed);

      exitTimer = window.setTimeout(() => {
        if (cancelled) return;
        setExiting(true);
        signalHeroReady();
        unmountTimer = window.setTimeout(() => {
          if (!cancelled) setMountedVisible(false);
        }, fadeDuration);
      }, waitMs);
    };

    if (document.readyState === 'complete') {
      triggerExit();
    } else {
      const onLoad = () => triggerExit();
      window.addEventListener('load', onLoad, { once: true });
      const fallbackTimer = window.setTimeout(triggerExit, 1300);

      return () => {
        cancelled = true;
        window.removeEventListener('load', onLoad);
        window.clearTimeout(fallbackTimer);
        if (exitTimer !== undefined) window.clearTimeout(exitTimer);
        if (unmountTimer !== undefined) window.clearTimeout(unmountTimer);
      };
    }

    return () => {
      cancelled = true;
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
      if (unmountTimer !== undefined) window.clearTimeout(unmountTimer);
    };
  }, [mountedVisible, signalHeroReady]);

  if (!mountedVisible) return null;

  return (
    <>
      <noscript>
        <style>{`[data-initial-loader]{display:none!important}`}</style>
      </noscript>
      <div
        data-initial-loader=''
        role='status'
        aria-live='polite'
        aria-label={t('loadingLabel')}
        className={cn(
          'fixed inset-0 z-50 flex flex-col items-center justify-center bg-teal px-6 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
          exiting ? 'pointer-events-none -translate-y-2 opacity-0' : 'translate-y-0 opacity-100'
        )}
      >
        <span className='sr-only'>{t('loadingLabel')}</span>
        <div className='flex flex-col items-center p-4'>
          <BrandLogo variant='symbol-white' priority alt='' className='w-16' />
          <div className='relative mt-7 flex w-44 items-center pl-4' aria-hidden='true'>
            <span className='absolute top-1/2 left-0 z-10 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-amber' />
            <div
              className='h-3.5 w-full overflow-hidden bg-white/15'
              style={{ clipPath: 'polygon(0% 38%, 100% 0%, 100% 100%, 0% 62%)' }}
            >
              <div className='animate-loader-beam h-full w-full origin-left bg-white' />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
