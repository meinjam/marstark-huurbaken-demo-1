import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { routing, type AppLocale } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/site-config';

interface ImprintRow {
  label: string;
  value: string;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const resolved: AppLocale = hasLocale(routing.locales, locale) ? locale : 'nl';
  const t = await getTranslations({ locale: resolved, namespace: 'Metadata' });

  return buildPageMetadata({
    locale: resolved,
    pathname: '/imprint',
    title: t('imprintTitle'),
    description: t('siteDescription'),
  });
}

export default async function ImprintPage() {
  const t = await getTranslations('Imprint');
  const rows = t.raw('rows') as ImprintRow[];

  return (
    <section className='bg-white py-14 sm:py-20'>
      <div className='mx-auto max-w-3xl px-5 sm:px-8'>
        <p className='text-xs font-semibold tracking-[0.06em] text-teal uppercase'>{t('eyebrow')}</p>
        <h1 className='mt-3 font-heading text-4xl font-bold text-ink sm:text-5xl'>{t('title')}</h1>
        <p className='mt-5 rounded-[10px] border border-hairline bg-stone p-4 text-base text-ink-muted'>{t('intro')}</p>

        <dl className='mt-10 divide-y divide-hairline border-y border-hairline'>
          {rows.map((row) => (
            <div key={row.label} className='grid grid-cols-1 gap-2 py-4 sm:grid-cols-3 sm:gap-6'>
              <dt className='text-sm font-semibold tracking-[0.04em] text-ink-muted uppercase'>{row.label}</dt>
              <dd className='text-base font-medium text-ink sm:col-span-2'>{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
