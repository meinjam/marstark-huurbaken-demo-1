import { getTranslations } from 'next-intl/server';
import { FadeUp } from '@/components/common/motion-primitives';
import { UnderlinedLink } from '@/components/common/action-button';
import { PropertyGableIcon } from '@/components/common/gable-illustrations';
import type { PropertyType } from '@/lib/lead-schema';

interface BuyType {
  type: string;
  detail: string;
  units: string;
}

const PROPERTY_ORDER: PropertyType[] = ['apartment', 'house', 'multiUnit', 'mixedUse'];

export async function WhatWeBuySection() {
  const t = await getTranslations('Home');
  const buyTypes = t.raw('buyTypes') as BuyType[];
  const buyNotItems = t.raw('buyNotItems') as string[];

  return (
    <section className='bg-white py-16 sm:py-24'>
      <div className='mx-auto max-w-7xl px-5 sm:px-8'>
        <div className='grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14'>
          <div className='lg:col-span-7'>
            <FadeUp>
              <p className='text-xs font-semibold tracking-[0.06em] text-teal uppercase'>{t('buyEyebrow')}</p>
              <h2 className='mt-3 font-heading text-[clamp(1.875rem,3vw,2.75rem)] font-bold text-ink'>
                {t('buyTitle')}
              </h2>
              <p className='mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg'>{t('buySubtitle')}</p>
            </FadeUp>

            <div className='mt-8 divide-y divide-hairline border-y border-hairline'>
              {buyTypes.map((item, idx) => (
                <div
                  key={item.type}
                  className='flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6'
                >
                  <div className='flex items-start gap-4'>
                    <div className='shrink-0 pt-0.5'>
                      <PropertyGableIcon type={PROPERTY_ORDER[idx] ?? 'house'} />
                    </div>
                    <div>
                      <h3 className='font-heading text-lg font-bold text-ink'>{item.type}</h3>
                      <p className='mt-1 text-[15px] leading-relaxed text-ink-muted'>{item.detail}</p>
                    </div>
                  </div>
                  <span className='shrink-0 text-sm font-semibold text-teal tabular-nums sm:text-right'>
                    {item.units}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className='lg:col-span-5 lg:self-end'>
            <FadeUp delay={0.1}>
              <aside className='clip-gable-top bg-stone px-7 pt-16 pb-8 sm:px-9'>
                <h3 className='font-heading text-xl font-bold text-ink'>{t('buyNotTitle')}</h3>
                <ul className='mt-5 space-y-4 border-t border-hairline pt-5'>
                  {buyNotItems.map((line) => (
                    <li key={line} className='flex items-start gap-3 text-[15px] leading-relaxed text-ink-muted'>
                      <span aria-hidden='true' className='mt-2 h-2 w-2 shrink-0 bg-amber' />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <div className='mt-8'>
                  <UnderlinedLink href='/what-we-buy'>{t('buyLink')}</UnderlinedLink>
                </div>
              </aside>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
