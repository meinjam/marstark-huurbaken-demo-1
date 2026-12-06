import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { routing, type AppLocale } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/site-config';
import { ActionLink } from '@/components/common/action-button';
import { FaqAccordion, type FaqItem } from '@/components/common/faq-accordion';

interface FaqGroup {
  title: string;
  items: FaqItem[];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const resolved: AppLocale = hasLocale(routing.locales, locale) ? locale : 'nl';
  const t = await getTranslations({ locale: resolved, namespace: 'Metadata' });

  return buildPageMetadata({
    locale: resolved,
    pathname: '/faq',
    title: t('faqTitle'),
    description: t('siteDescription'),
  });
}

export default async function FaqPage() {
  const t = await getTranslations('FaqPage');
  const groups = t.raw('groups') as FaqGroup[];

  return (
    <>
      <section className='bg-white py-14 sm:py-20'>
        <div className='mx-auto max-w-4xl px-5 sm:px-8'>
          <p className='text-xs font-semibold tracking-[0.06em] text-teal uppercase'>{t('eyebrow')}</p>
          <h1 className='mt-3 font-heading text-[clamp(2.25rem,4vw,3.5rem)] font-bold text-ink'>{t('title')}</h1>
          <p className='mt-4 text-lg leading-relaxed text-ink-muted'>{t('subtitle')}</p>
        </div>
      </section>

      <section className='bg-stone py-12 sm:py-16'>
        <div className='mx-auto max-w-4xl space-y-12 px-5 sm:px-8'>
          {groups.map((group, idx) => (
            <div key={group.title} className='rounded-xl bg-white px-6 py-6 sm:px-8'>
              <h2 className='mb-4 font-heading text-xl font-bold text-teal'>{group.title}</h2>
              <FaqAccordion items={group.items} idPrefix={`faq-group-${idx}`} />
            </div>
          ))}
        </div>
      </section>

      <section className='bg-white py-14'>
        <div className='mx-auto flex max-w-4xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8'>
          <h2 className='font-heading text-2xl font-bold text-ink'>{t('ctaTitle')}</h2>
          <ActionLink href='/contact' variant='primary'>
            {t('ctaButton')}
          </ActionLink>
        </div>
      </section>
    </>
  );
}
