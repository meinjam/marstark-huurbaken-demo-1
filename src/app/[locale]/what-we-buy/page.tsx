import type { Metadata } from 'next';
import Image from 'next/image';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { routing, type AppLocale } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/site-config';
import { ActionLink } from '@/components/common/action-button';
import { FadeUp } from '@/components/common/motion-primitives';

interface CriteriaCard {
  title: string;
  body: string;
}

interface ChecklistRow {
  label: string;
  status: string;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const resolved: AppLocale = hasLocale(routing.locales, locale) ? locale : 'nl';
  const t = await getTranslations({ locale: resolved, namespace: 'Metadata' });

  return buildPageMetadata({
    locale: resolved,
    pathname: '/what-we-buy',
    title: t('buyTitle'),
    description: t('siteDescription'),
  });
}

export default async function WhatWeBuyPage() {
  const t = await getTranslations('WhatWeBuy');
  const cards = t.raw('criteriaCards') as CriteriaCard[];
  const checklist = t.raw('checklist') as ChecklistRow[];
  const [leadCriterion, ...otherCriteria] = cards;

  return (
    <>
      <section className='bg-white py-14 sm:py-20'>
        <div className='mx-auto max-w-7xl px-5 sm:px-8'>
          <div className='grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14'>
            <div className='lg:col-span-7'>
              <h1 className='font-heading text-[clamp(2.25rem,4vw,3.75rem)] font-bold text-ink'>{t('title')}</h1>
              <p className='mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted'>{t('subtitle')}</p>
            </div>
            <div className='lg:col-span-5'>
              <div className='clip-gable-top aspect-[4/3] overflow-hidden bg-stone'>
                <Image
                  src='/images/townhouse.jpg'
                  alt={t('photoAlt')}
                  width={1600}
                  height={1067}
                  priority
                  sizes='(max-width: 1024px) 100vw, 40vw'
                  className='h-full w-full object-cover'
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric monolith + stacked specification layout (no 3-up uniform grid) */}
      <section className='bg-stone py-16 sm:py-20'>
        <div className='mx-auto max-w-7xl px-5 sm:px-8'>
          <div className='grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch'>
            {leadCriterion && (
              <FadeUp className='lg:col-span-5'>
                <article className='clip-gable-top flex h-full flex-col justify-between bg-teal px-7 pt-16 pb-9 text-white sm:px-9'>
                  <div>
                    <span aria-hidden='true' className='block h-3 w-3 rounded-full bg-amber' />
                    <h2 className='mt-5 font-heading text-2xl font-bold text-white'>{leadCriterion.title}</h2>
                    <p className='mt-4 text-base leading-relaxed text-white/85'>{leadCriterion.body}</p>
                  </div>
                </article>
              </FadeUp>
            )}

            <div className='divide-y divide-hairline border-y border-hairline bg-white lg:col-span-7'>
              {otherCriteria.map((item, idx) => (
                <FadeUp key={item.title} delay={(idx + 1) * 0.06}>
                  <article className='px-7 py-8 sm:px-9'>
                    <h2 className='font-heading text-xl font-bold text-ink'>{item.title}</h2>
                    <p className='mt-3 text-base leading-relaxed text-ink-muted'>{item.body}</p>
                  </article>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className='bg-white py-16 sm:py-20'>
        <div className='mx-auto max-w-7xl px-5 sm:px-8'>
          <h2 className='font-heading text-2xl font-bold text-ink sm:text-3xl'>{t('checklistTitle')}</h2>
          <div className='mt-8 divide-y divide-hairline border-y border-hairline'>
            {checklist.map((row) => (
              <div key={row.label} className='flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center'>
                <span className='text-base font-medium text-ink'>{row.label}</span>
                <span className='font-heading text-sm font-bold text-teal'>{row.status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='bg-teal py-14 text-white'>
        <div className='mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8'>
          <div>
            <h2 className='font-heading text-2xl font-bold sm:text-3xl'>{t('ctaTitle')}</h2>
            <p className='mt-2 text-base text-white/85'>{t('ctaBody')}</p>
          </div>
          <ActionLink href='/contact' variant='primary' className='shrink-0'>
            {t('ctaButton')}
          </ActionLink>
        </div>
      </section>
    </>
  );
}
