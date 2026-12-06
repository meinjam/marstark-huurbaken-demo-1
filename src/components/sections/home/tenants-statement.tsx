import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { FadeUp } from '@/components/common/motion-primitives';
import { UnderlinedLink } from '@/components/common/action-button';

export async function TenantsStatement() {
  const t = await getTranslations('Home');
  const tBuy = await getTranslations('WhatWeBuy');

  return (
    <section className='clip-beam-bottom bg-teal pt-16 pb-24 text-white sm:pt-24 sm:pb-28'>
      <div className='mx-auto max-w-7xl px-5 sm:px-8'>
        <div className='grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14'>
          <div className='lg:col-span-7'>
            <FadeUp>
              <p className='text-xs font-semibold tracking-[0.06em] text-white/75 uppercase'>{t('tenantsEyebrow')}</p>
              <h2 className='mt-3 font-heading text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.06] font-bold text-white'>
                {t('tenantsTitle')}
              </h2>
              <p className='mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg'>{t('tenantsBody')}</p>
              <div className='mt-7'>
                <UnderlinedLink href='/faq' onTeal>
                  {t('tenantsLink')}
                </UnderlinedLink>
              </div>
            </FadeUp>
          </div>

          <div className='lg:col-span-5'>
            <FadeUp delay={0.1}>
              <div className='clip-gable-top aspect-[4/3] overflow-hidden bg-teal-deep'>
                <Image
                  src='/images/townhouse.jpg'
                  alt={tBuy('photoAlt')}
                  width={1600}
                  height={1067}
                  sizes='(max-width: 1024px) 100vw, 40vw'
                  className='h-full w-full object-cover'
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
