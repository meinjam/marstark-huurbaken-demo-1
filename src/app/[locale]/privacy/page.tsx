import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { routing, type AppLocale } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/site-config';

interface LegalSection {
  heading: string;
  body: string;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const resolved: AppLocale = hasLocale(routing.locales, locale) ? locale : 'nl';
  const t = await getTranslations({ locale: resolved, namespace: 'Metadata' });

  return buildPageMetadata({
    locale: resolved,
    pathname: '/privacy',
    title: t('privacyTitle'),
    description: t('siteDescription'),
  });
}

export default async function PrivacyPage() {
  const t = await getTranslations('Privacy');
  const sections = t.raw('sections') as LegalSection[];

  return (
    <section className='bg-white py-14 sm:py-20'>
      <div className='mx-auto max-w-3xl px-5 sm:px-8'>
        <p className='text-xs font-semibold tracking-[0.06em] text-teal uppercase'>{t('eyebrow')}</p>
        <h1 className='mt-3 font-heading text-4xl font-bold text-ink sm:text-5xl'>{t('title')}</h1>
        <p className='mt-5 rounded-[10px] border border-hairline bg-stone p-4 text-base text-ink-muted'>{t('intro')}</p>

        <div className='mt-10 space-y-8 border-t border-hairline pt-8'>
          {sections.map((section) => (
            <div key={section.heading}>
              <h2 className='font-heading text-xl font-bold text-ink'>{section.heading}</h2>
              <p className='mt-2 text-base leading-relaxed text-ink-muted'>{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
