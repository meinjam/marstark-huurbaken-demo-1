'use client';

import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';

export function StickyMobileCta() {
  const pathname = usePathname();
  const t = useTranslations('Nav');

  if (pathname === '/contact') {
    return null;
  }

  return (
    <div className='fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-white/95 px-4 py-3 lg:hidden'>
      <Link
        href='/contact'
        className='focus-ring-light flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-amber px-5 py-2.5 text-base font-semibold text-ink transition-colors hover:bg-amber-hover'
      >
        <span>{t('cta')}</span>
        <ArrowRight className='h-4 w-4' aria-hidden='true' />
      </Link>
    </div>
  );
}
