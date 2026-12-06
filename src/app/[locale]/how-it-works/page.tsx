import type { Metadata } from 'next';
import Image from 'next/image';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { routing, type AppLocale } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/site-config';
import { ActionLink } from '@/components/common/action-button';
import { ProcessGableGlyph } from '@/components/common/gable-illustrations';
import { FadeUp, SkylineRise } from '@/components/common/motion-primitives';

interface StepDetail {
  number: string;
  title: string;
  timing: string;
  body: string;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const resolved: AppLocale = hasLocale(routing.locales, locale) ? locale : 'nl';
  const t = await getTranslations({ locale: resolved, namespace: 'Metadata' });

  return buildPageMetadata({
    locale: resolved,
    pathname: '/how-it-works',
    title: t('howTitle'),
    description: t('siteDescription'),
  });
}

export default async function HowItWorksPage() {
  const t = await getTranslations('HowItWorks');
  const steps = t.raw('steps') as StepDetail[];
  const docsList = t.raw('docsList') as string[];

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
                  src='/images/hero-homes.jpg'
                  alt={t('photoAlt')}
                  width={1600}
                  height={1200}
                  priority
                  sizes='(max-width: 1024px) 100vw, 40vw'
                  className='h-full w-full object-cover'
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial timeline layout — avoids equal-card 2x2 grid */}
      <section className='bg-stone py-16 sm:py-20'>
        <div className='mx-auto max-w-7xl px-5 sm:px-8'>
          <div className='divide-y divide-hairline border-y border-hairline bg-white'>
            {steps.map((step, idx) => (
              <SkylineRise key={step.number} delay={idx * 0.05}>
                <article className='grid grid-cols-1 gap-6 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-12 lg:items-start lg:gap-10'>
                  <div className='flex items-center justify-between lg:col-span-4 lg:flex-col lg:items-start lg:gap-4'>
                    <div className='flex items-center gap-4'>
                      <span className='font-heading text-2xl font-bold text-teal tabular-nums'>{step.number}</span>
                      <span className='text-teal'>
                        <ProcessGableGlyph index={idx} />
                      </span>
                    </div>
                    <p className='text-xs font-semibold tracking-[0.06em] text-teal uppercase'>{step.timing}</p>
                  </div>

                  <div className='lg:col-span-8'>
                    <h2 className='font-heading text-2xl font-bold text-ink'>{step.title}</h2>
                    <p className='mt-3 max-w-2xl text-base leading-relaxed text-ink-muted'>{step.body}</p>
                  </div>
                </article>
              </SkylineRise>
            ))}
          </div>
        </div>
      </section>

      <section className='bg-white py-16 sm:py-20'>
        <div className='mx-auto max-w-7xl px-5 sm:px-8'>
          <FadeUp>
            <div className='grid grid-cols-1 gap-10 lg:grid-cols-12'>
              <div className='lg:col-span-5'>
                <h2 className='font-heading text-2xl font-bold text-ink sm:text-3xl'>{t('docsTitle')}</h2>
                <p className='mt-3 text-base leading-relaxed text-ink-muted'>{t('docsSubtitle')}</p>
              </div>
              <div className='lg:col-span-7'>
                <ul className='divide-y divide-hairline border-y border-hairline'>
                  {docsList.map((doc) => (
                    <li key={doc} className='flex items-start gap-3 py-4 text-base text-ink'>
                      <span aria-hidden='true' className='mt-2 h-2 w-2 shrink-0 bg-amber' />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className='bg-stone py-14'>
        <div className='mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8'>
          <h2 className='font-heading text-2xl font-bold text-ink sm:text-3xl'>{t('ctaTitle')}</h2>
          <ActionLink href='/contact' variant='primary'>
            {t('ctaButton')}
          </ActionLink>
        </div>
      </section>
    </>
  );
}
