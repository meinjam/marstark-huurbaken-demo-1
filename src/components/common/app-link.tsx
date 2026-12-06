'use client';

import type { ComponentProps, MouseEvent } from 'react';
import { useLocale } from 'next-intl';
import { IntlLink, usePathname } from '@/i18n/intl-navigation';
import { markPendingSmoothScroll, smoothScrollToTop } from '@/lib/route-scroll';

type IntlLinkProps = ComponentProps<typeof IntlLink>;

function hrefHasHash(href: IntlLinkProps['href']): boolean {
  if (typeof href === 'string') return href.includes('#');
  if (typeof href === 'object' && href !== null && 'hash' in href) {
    return Boolean(href.hash);
  }
  return false;
}

function resolveTargetPathname(href: IntlLinkProps['href']): string | null {
  if (typeof href === 'string') {
    return href.split('#')[0]?.split('?')[0] ?? null;
  }
  if (typeof href === 'object' && href !== null && 'pathname' in href && typeof href.pathname === 'string') {
    return href.pathname;
  }
  return null;
}

/**
 * Localized link that preserves smooth scroll-to-top transitions across route changes
 * while avoiding Next.js segment scroll clamping below the sticky header.
 */
export function AppLink({ href, locale, scroll, onClick, target, ...props }: IntlLinkProps) {
  const currentLocale = useLocale();
  const currentPathname = usePathname();
  const isLanguageSwitch = Boolean(locale && locale !== currentLocale);
  const hasHash = hrefHasHash(href);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      target === '_blank' ||
      isLanguageSwitch ||
      hasHash
    ) {
      return;
    }

    const targetPathname = resolveTargetPathname(href);
    if (targetPathname === currentPathname) {
      smoothScrollToTop();
    } else {
      markPendingSmoothScroll();
    }
  }

  const resolvedScroll = scroll !== undefined ? scroll : isLanguageSwitch ? false : hasHash ? true : false;

  return (
    <IntlLink href={href} locale={locale} scroll={resolvedScroll} target={target} onClick={handleClick} {...props} />
  );
}
