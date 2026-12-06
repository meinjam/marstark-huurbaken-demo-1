import { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { routing, type AppLocale } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/site-config';
import { ContactLeadFormClient } from '@/components/forms/contact-lead-form-client';
import { LeadForm } from '@/components/forms/lead-form';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const resolved: AppLocale = hasLocale(routing.locales, locale) ? locale : 'nl';
  const t = await getTranslations({ locale: resolved, namespace: 'Metadata' });

  return buildPageMetadata({
    locale: resolved,
    pathname: '/contact',
    title: t('contactTitle'),
    description: t('siteDescription'),
  });
}

export default async function ContactPage() {
  const t = await getTranslations('Contact');

  return (
    <section className='bg-white py-12 sm:py-20'>
      <div className='mx-auto max-w-7xl px-5 sm:px-8'>
        <div className='grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14'>
          <div className='lg:col-span-5'>
            <p className='text-xs font-semibold tracking-[0.06em] text-teal uppercase'>{t('eyebrow')}</p>
            <h1 className='mt-3 font-heading text-[clamp(2.25rem,4vw,3.5rem)] font-bold text-ink'>{t('title')}</h1>
            <p className='mt-4 text-lg leading-relaxed text-ink-muted'>{t('subtitle')}</p>

            <div className='clip-gable-top mt-8 aspect-[4/3] overflow-hidden bg-stone'>
              <Image
                src='/images/door-key.jpg'
                alt={t('photoAlt')}
                width={1400}
                height={1050}
                sizes='(max-width: 1024px) 100vw, 38vw'
                className='h-full w-full object-cover'
              />
            </div>

            <aside className='mt-8 rounded-xl border border-hairline bg-stone p-6'>
              <h2 className='font-heading text-lg font-bold text-teal'>{t('demoDetailsTitle')}</h2>
              <dl className='mt-4 space-y-2.5 text-[15px] text-ink'>
                <div>
                  <dd>{t('demoAddress')}</dd>
                </div>
                <div>
                  <dd className='font-semibold tabular-nums'>{t('demoPhone')}</dd>
                </div>
                <div>
                  <dd>{t('demoEmail')}</dd>
                </div>
                <div>
                  <dd className='text-ink-muted'>{t('demoHours')}</dd>
                </div>
              </dl>
              <p className='mt-4 border-t border-hairline pt-3 text-xs text-ink-muted'>{t('demoNote')}</p>
            </aside>
          </div>

          <div className='lg:col-span-7'>
            <Suspense fallback={<LeadForm />}>
              <ContactLeadFormClient />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
