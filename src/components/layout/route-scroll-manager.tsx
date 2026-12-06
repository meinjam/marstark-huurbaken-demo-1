'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from '@/i18n/intl-navigation';
import { consumePendingSmoothScroll, smoothScrollToTop } from '@/lib/route-scroll';

/** Runs a smooth scroll-to-top after a link-triggered route transition commits to the DOM. */
export function RouteScrollManager() {
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    if (!consumePendingSmoothScroll() || window.location.hash) return;

    const frameId = window.requestAnimationFrame(() => {
      smoothScrollToTop();
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [pathname]);

  return null;
}
