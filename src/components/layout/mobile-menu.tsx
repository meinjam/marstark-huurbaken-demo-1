'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { AppPathname } from '@/i18n/routing';
import { BrandLogo } from '@/components/common/brand-logo';
import { LanguageSwitcher } from './language-switcher';

interface NavItem {
  href: AppPathname;
  label: string;
}

export function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const t = useTranslations('Nav');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div className='lg:hidden'>
      <button
        type='button'
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls='mobile-nav-drawer'
        aria-label={t('menuOpen')}
        className='focus-ring-light inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-hairline text-teal transition-colors hover:bg-stone'
      >
        <Menu className='h-5 w-5' aria-hidden='true' />
      </button>

      {open && (
        <div
          id='mobile-nav-drawer'
          role='dialog'
          aria-modal='true'
          className='fixed inset-0 z-50 flex flex-col justify-between bg-teal px-6 py-6 text-white'
        >
          <div className='flex items-center justify-between'>
            <Link href='/' onClick={() => setOpen(false)} className='focus-ring-teal rounded-md p-1'>
              <BrandLogo variant='horizontal-white' className='w-[140px]' />
            </Link>
            <button
              type='button'
              onClick={() => setOpen(false)}
              aria-label={t('menuClose')}
              className='focus-ring-teal inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/25 text-white hover:bg-white/10'
            >
              <X className='h-5 w-5' aria-hidden='true' />
            </button>
          </div>

          <nav aria-label='Mobile' className='flex flex-col gap-2 py-8'>
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className='focus-ring-teal border-b border-white/15 py-4 font-heading text-2xl font-bold text-white transition-opacity hover:opacity-80'
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className='flex flex-col gap-5 border-t border-white/20 pt-6'>
            <div className='flex items-center justify-between'>
              <span className='text-sm text-white/75'>{t('languageLabel')}</span>
              <LanguageSwitcher onTeal onSelect={() => setOpen(false)} />
            </div>
            <Link
              href='/contact'
              onClick={() => setOpen(false)}
              className='focus-ring-teal inline-flex min-h-[52px] items-center justify-center rounded-[10px] bg-amber px-6 py-3 text-base font-semibold text-ink hover:bg-amber-hover'
            >
              {t('cta')}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
