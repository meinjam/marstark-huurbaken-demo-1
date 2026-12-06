import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { BrandLogo } from '@/components/common/brand-logo';
import { LanguageSwitcher } from './language-switcher';

export async function SiteFooter() {
  const tNav = await getTranslations('Nav');
  const tFooter = await getTranslations('Footer');
  const tContact = await getTranslations('Contact');

  return (
    <footer className='bg-teal pb-24 text-white lg:pb-12'>
      <div className='mx-auto max-w-7xl px-5 pt-14 sm:px-8'>
        <div className='grid grid-cols-1 gap-10 border-b border-white/15 pb-12 md:grid-cols-12'>
          <div className='md:col-span-5'>
            <Link href='/' aria-label='Huurbaken' className='focus-ring-teal inline-block rounded-md'>
              <BrandLogo variant='wordmark-white' className='w-[152px]' />
            </Link>
            <p className='mt-4 max-w-sm text-[15px] leading-relaxed text-white/80'>{tFooter('tagline')}</p>
            <div className='mt-6'>
              <LanguageSwitcher onTeal />
            </div>
          </div>

          <div className='md:col-span-2'>
            <h2 className='font-sans text-xs font-semibold tracking-[0.06em] text-white/65 uppercase'>
              {tFooter('colPages')}
            </h2>
            <ul className='mt-4 space-y-2.5 text-[15px]'>
              <li>
                <Link href='/how-it-works' className='focus-ring-teal hover:underline'>
                  {tNav('howItWorks')}
                </Link>
              </li>
              <li>
                <Link href='/what-we-buy' className='focus-ring-teal hover:underline'>
                  {tNav('whatWeBuy')}
                </Link>
              </li>
              <li>
                <Link href='/about' className='focus-ring-teal hover:underline'>
                  {tNav('about')}
                </Link>
              </li>
              <li>
                <Link href='/faq' className='focus-ring-teal hover:underline'>
                  {tNav('faq')}
                </Link>
              </li>
            </ul>
          </div>

          <div className='md:col-span-2'>
            <h2 className='font-sans text-xs font-semibold tracking-[0.06em] text-white/65 uppercase'>
              {tFooter('colLegal')}
            </h2>
            <ul className='mt-4 space-y-2.5 text-[15px]'>
              <li>
                <Link href='/contact' className='focus-ring-teal hover:underline'>
                  {tNav('contact')}
                </Link>
              </li>
              <li>
                <Link href='/privacy' className='focus-ring-teal hover:underline'>
                  Privacy
                </Link>
              </li>
              <li>
                <Link href='/imprint' className='focus-ring-teal hover:underline'>
                  Impressum
                </Link>
              </li>
            </ul>
          </div>

          <div className='md:col-span-3'>
            <h2 className='font-sans text-xs font-semibold tracking-[0.06em] text-white/65 uppercase'>
              {tFooter('colContact')}
            </h2>
            <div className='mt-4 space-y-2 text-[15px] text-white/85'>
              <p>{tContact('demoAddress')}</p>
              <p className='tabular-nums'>{tContact('demoPhone')}</p>
              <p>{tContact('demoEmail')}</p>
            </div>
          </div>
        </div>

        <div className='flex flex-col justify-between gap-4 pt-8 text-xs leading-relaxed text-white/70 sm:flex-row sm:items-center'>
          <p className='max-w-3xl'>{tFooter('demoDisclaimer')}</p>
          <p className='shrink-0 tabular-nums'>{tFooter('copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
