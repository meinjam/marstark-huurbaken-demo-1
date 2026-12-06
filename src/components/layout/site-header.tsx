import { ArrowRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { AppPathname } from '@/i18n/routing';
import { BrandLogo } from '@/components/common/brand-logo';
import { LanguageSwitcher } from './language-switcher';
import { MobileMenu } from './mobile-menu';

export async function SiteHeader() {
  const t = await getTranslations('Nav');

  const navItems: { href: AppPathname; label: string }[] = [
    { href: '/how-it-works', label: t('howItWorks') },
    { href: '/what-we-buy', label: t('whatWeBuy') },
    { href: '/about', label: t('about') },
    { href: '/faq', label: t('faq') },
  ];

  return (
    <header className='sticky top-0 z-30 border-b border-hairline bg-white'>
      <a
        href='#main-content'
        className='sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[10px] focus:bg-amber focus:px-4 focus:py-2 focus:font-semibold focus:text-ink'
      >
        {t('skipToContent')}
      </a>

      <div className='mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8'>
        {/* Horizontal lockup kept >= 110px wide per brand guidelines */}
        <Link href='/' aria-label='Huurbaken' className='focus-ring-light shrink-0 rounded-md py-1'>
          <BrandLogo variant='horizontal-color' priority className='w-[128px] sm:w-[136px] xl:w-[158px]' />
        </Link>

        <nav aria-label='Main' className='hidden items-center gap-4 lg:flex xl:gap-7'>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className='focus-ring-light inline-flex min-h-[44px] items-center text-sm font-medium whitespace-nowrap text-ink transition-colors hover:text-teal xl:text-[15px]'
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className='hidden items-center gap-3 lg:flex xl:gap-4'>
          <LanguageSwitcher />
          <Link
            href='/contact'
            className='group focus-ring-light inline-flex min-h-[46px] items-center gap-2 rounded-[10px] bg-amber px-4 py-2 text-sm font-semibold whitespace-nowrap text-ink transition-colors hover:bg-amber-hover xl:min-h-[48px] xl:px-5 xl:py-2.5 xl:text-[15px]'
          >
            <span>{t('cta')}</span>
            <ArrowRight
              aria-hidden='true'
              className='h-4 w-4 transition-transform duration-200 group-hover:translate-x-1'
            />
          </Link>
        </div>

        <div className='flex items-center gap-2 lg:hidden'>
          <LanguageSwitcher />
          <MobileMenu items={[...navItems, { href: '/contact', label: t('contact') }]} />
        </div>
      </div>
    </header>
  );
}
