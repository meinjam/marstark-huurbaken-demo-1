import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { ActionLink, UnderlinedLink } from '@/components/common/action-button';
import { HeroBeamReveal, HeroHeadlineReveal } from '@/components/common/motion-primitives';
import { HeroTeaser } from './hero-teaser';

export async function HeroSection() {
  const t = await getTranslations('Home');

  return (
    <section className='bg-white pt-3 pb-6 sm:pt-5 sm:pb-10'>
      <div className='mx-auto max-w-7xl px-4 sm:px-8'>
        <div className='clip-gable-hero bg-teal px-5 pt-14 pb-6 text-white sm:px-10 sm:pt-16 sm:pb-8 lg:px-14 lg:pt-16 lg:pb-10'>
          <div className='grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12'>
            <div className='lg:col-span-6'>
              <HeroHeadlineReveal delay={0.04}>
                <p className='text-xs font-semibold tracking-[0.06em] text-white/75 uppercase'>{t('heroEyebrow')}</p>
              </HeroHeadlineReveal>

              <HeroHeadlineReveal delay={0.1}>
                <h1 className='mt-3 font-heading text-[clamp(2.2rem,4vw,3.85rem)] leading-[1.06] font-bold tracking-[-0.02em] text-white'>
                  {t('heroTitle')}
                </h1>
              </HeroHeadlineReveal>

              <HeroHeadlineReveal delay={0.16}>
                <p className='mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg'>{t('heroSubtitle')}</p>
              </HeroHeadlineReveal>

              <HeroHeadlineReveal delay={0.22}>
                <div className='mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6'>
                  <ActionLink href='/contact' variant='primary' className='w-full shrink-0 whitespace-nowrap sm:w-auto'>
                    {t('heroPrimaryCta')}
                  </ActionLink>
                  <UnderlinedLink href='/how-it-works' onTeal className='shrink-0 whitespace-nowrap'>
                    {t('heroSecondaryCta')}
                  </UnderlinedLink>
                </div>
              </HeroHeadlineReveal>
            </div>

            {/* Right: Beacon lens dot + exact 15° half-angle beam mask */}
            <div className='relative lg:col-span-6'>
              <div className='relative flex items-center pl-4 sm:pl-6'>
                <span
                  aria-hidden='true'
                  className='absolute top-1/2 left-0 z-10 h-4 w-4 -translate-y-1/2 rounded-full bg-amber'
                />
                <HeroBeamReveal className='aspect-[4/3] w-full overflow-hidden bg-teal-deep'>
                  <Image
                    src='/images/row-houses.jpg'
                    alt={t('heroPhotoAlt')}
                    width={1600}
                    height={1200}
                    priority
                    sizes='(max-width: 1024px) 100vw, 48vw'
                    className='h-full w-full object-cover'
                  />
                </HeroBeamReveal>
              </div>
            </div>
          </div>

          <div className='mt-8 lg:mt-10'>
            <HeroTeaser />
          </div>
        </div>
      </div>
    </section>
  );
}
