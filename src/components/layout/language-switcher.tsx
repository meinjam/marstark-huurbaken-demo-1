'use client';

import { useId } from 'react';
import { motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import { cn } from '@/lib/utils';

export function LanguageSwitcher({ onTeal = false, onSelect }: { onTeal?: boolean; onSelect?: () => void }) {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const t = useTranslations('Nav');
  const switcherId = useId();

  return (
    <nav aria-label={t('languageLabel')} className='inline-flex items-center gap-1 text-sm font-semibold'>
      {(['nl', 'en'] as const).map((targetLocale, idx) => {
        const active = locale === targetLocale;
        return (
          <span key={targetLocale} className='inline-flex items-center'>
            {idx > 0 && (
              <span aria-hidden='true' className={cn('mx-1 select-none', onTeal ? 'text-white/40' : 'text-teal/30')}>
                |
              </span>
            )}
            <Link
              href={pathname}
              locale={targetLocale}
              onClick={onSelect}
              aria-current={active ? 'true' : undefined}
              className={cn(
                'relative inline-flex min-h-[44px] min-w-[36px] items-center justify-center rounded-md px-2 tracking-[0.06em] uppercase transition-colors duration-200',
                onTeal
                  ? active
                    ? 'focus-ring-teal text-white'
                    : 'focus-ring-teal text-white/70 hover:text-white'
                  : active
                    ? 'focus-ring-light text-teal'
                    : 'focus-ring-light text-ink-muted hover:text-teal'
              )}
            >
              <span>{targetLocale}</span>
              {active && (
                <motion.span
                  layoutId={`lang-underline-${switcherId}`}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  aria-hidden='true'
                  className='absolute right-2 bottom-2 left-2 h-[2px] bg-amber'
                />
              )}
            </Link>
          </span>
        );
      })}
    </nav>
  );
}
