import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { routing, type AppLocale } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/site-config';
import { ActionLink } from '@/components/common/action-button';
import { BrandLogo } from '@/components/common/brand-logo';
import { FadeUp } from '@/components/common/motion-primitives';

interface ValueItem {
  title: string;
  body: string;
}

interface TeamMember {
  initials: string;
  name: string;
  role: string;
  bio: string;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const resolved: AppLocale = hasLocale(routing.locales, locale) ? locale : 'nl';
  const t = await getTranslations({ locale: resolved, namespace: 'Metadata' });

  return buildPageMetadata({
    locale: resolved,
    pathname: '/about',
    title: t('aboutTitle'),
    description: t('siteDescription'),
  });
}

export default async function AboutPage() {
  const t = await getTranslations('About');
  const values = t.raw('values') as ValueItem[];
  const team = t.raw('teamMembers') as TeamMember[];

  return (
    <>
      <section className='bg-white py-14 sm:py-20'>
        <div className='mx-auto max-w-7xl px-5 sm:px-8'>
          <div className='grid grid-cols-1 items-center gap-12 lg:grid-cols-12'>
            <div className='lg:col-span-7'>
              <p className='text-xs font-semibold tracking-[0.06em] text-teal uppercase'>{t('eyebrow')}</p>
              <h1 className='mt-3 font-heading text-[clamp(2.25rem,4vw,3.75rem)] font-bold text-ink'>{t('title')}</h1>
              <p className='mt-6 text-lg leading-relaxed text-ink-muted'>{t('storyP1')}</p>
              <p className='mt-4 text-lg leading-relaxed text-ink-muted'>{t('storyP2')}</p>
              <p className='mt-6 rounded-[10px] border border-hairline bg-stone px-4 py-3 text-sm text-ink-muted'>
                {t('demoBanner')}
              </p>
            </div>

            <div className='lg:col-span-5'>
              <div className='clip-gable-top flex flex-col items-center justify-center bg-stone px-8 pt-16 pb-12'>
                <BrandLogo variant='stacked-color' className='w-56' />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='bg-stone py-16 sm:py-20'>
        <div className='mx-auto max-w-7xl px-5 sm:px-8'>
          <h2 className='font-heading text-2xl font-bold text-ink sm:text-3xl'>{t('valuesTitle')}</h2>
          <div className='mt-8 grid grid-cols-1 gap-6 md:grid-cols-3'>
            {values.map((val, idx) => (
              <FadeUp key={val.title} delay={idx * 0.06}>
                <article className='h-full rounded-xl border border-hairline bg-white p-7'>
                  <span aria-hidden='true' className='block h-1.5 w-8 bg-amber' />
                  <h3 className='mt-5 font-heading text-xl font-bold text-ink'>{val.title}</h3>
                  <p className='mt-3 text-base leading-relaxed text-ink-muted'>{val.body}</p>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className='bg-white py-16 sm:py-20'>
        <div className='mx-auto max-w-7xl px-5 sm:px-8'>
          <h2 className='font-heading text-2xl font-bold text-ink sm:text-3xl'>{t('teamTitle')}</h2>
          <div className='mt-8 grid grid-cols-1 gap-6 md:grid-cols-3'>
            {team.map((member) => (
              <article key={member.name} className='rounded-xl border border-hairline bg-stone p-7'>
                {/* Flat illustrated architectural avatar — no stock faces */}
                <div className='flex items-center gap-4'>
                  <svg viewBox='0 0 64 64' className='h-16 w-16 shrink-0' aria-hidden='true'>
                    <path d='M6 26 L32 4 L58 26 V60 H6 Z' fill='#133C3B' />
                    <circle cx='32' cy='23' r='6' fill='#D97724' />
                    <path d='M21 60 L26 36 H38 L43 60 Z' fill='#F6F4EF' />
                  </svg>
                  <div>
                    <h3 className='font-heading text-lg font-bold text-ink'>{member.name}</h3>
                    <p className='text-sm font-semibold text-teal'>{member.role}</p>
                  </div>
                </div>
                <p className='mt-4 text-[15px] leading-relaxed text-ink-muted'>{member.bio}</p>
              </article>
            ))}
          </div>

          <div className='mt-12 flex flex-col items-start justify-between gap-6 rounded-xl bg-teal px-7 py-10 text-white sm:flex-row sm:items-center sm:px-10'>
            <h2 className='font-heading text-2xl font-bold'>{t('ctaTitle')}</h2>
            <ActionLink href='/contact' variant='primary' className='shrink-0'>
              {t('ctaButton')}
            </ActionLink>
          </div>
        </div>
      </section>
    </>
  );
}
