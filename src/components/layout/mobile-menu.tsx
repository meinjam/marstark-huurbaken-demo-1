'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { AppPathname } from '@/i18n/routing';
import { BrandLogo } from '@/components/common/brand-logo';
import { LanguageSwitcher } from './language-switcher';

interface NavItem {
  href: AppPathname;
  label: string;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const t = useTranslations('Nav');
  const prefersReduced = useReducedMotion();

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
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls='mobile-nav-drawer'
        aria-label={open ? t('menuClose') : t('menuOpen')}
        className='focus-ring-light inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-hairline text-teal transition-all duration-200 hover:bg-stone active:scale-95'
      >
        <Menu className='h-5 w-5 transition-transform duration-200' aria-hidden='true' />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id='mobile-nav-drawer'
            role='dialog'
            aria-modal='true'
            initial={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            animate={
              prefersReduced
                ? { opacity: 1, transition: { duration: 0.14 } }
                : { x: 0, transition: { duration: 0.28, ease: EASE_OUT } }
            }
            exit={
              prefersReduced
                ? { opacity: 0, transition: { duration: 0.12 } }
                : { x: '100%', transition: { duration: 0.2, ease: 'easeOut' } }
            }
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
                className='focus-ring-teal inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/25 text-white transition-all duration-200 hover:bg-white/10 active:scale-95'
              >
                <X className='h-5 w-5' aria-hidden='true' />
              </button>
            </div>

            <nav aria-label='Mobile' className='flex flex-col gap-1 py-8'>
              {items.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                  animate={
                    prefersReduced
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          x: 0,
                          transition: { duration: 0.26, delay: 0.04 + idx * 0.035, ease: EASE_OUT },
                        }
                  }
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className='focus-ring-teal block border-b border-white/15 py-4 font-heading text-2xl font-bold text-white transition-all duration-200 hover:translate-x-1 hover:text-white/85'
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, transition: { duration: 0.24, delay: 0.14, ease: EASE_OUT } }
              }
              className='flex flex-col gap-5 border-t border-white/20 pt-6'
            >
              <div className='flex items-center justify-between'>
                <span className='text-sm text-white/75'>{t('languageLabel')}</span>
                <LanguageSwitcher onTeal onSelect={() => setOpen(false)} />
              </div>
              <Link
                href='/contact'
                onClick={() => setOpen(false)}
                className='focus-ring-teal inline-flex min-h-[52px] items-center justify-center rounded-[10px] bg-amber px-6 py-3 text-base font-semibold text-ink transition-colors duration-200 hover:bg-amber-hover'
              >
                {t('cta')}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
