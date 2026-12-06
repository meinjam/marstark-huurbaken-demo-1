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

function TeamArchitecturalAvatar({ index }: { index: number }) {
  if (index === 0) {
    // Gabled beacon tower
    return (
      <svg viewBox='0 0 64 64' className='h-16 w-16 shrink-0' aria-hidden='true'>
        <path d='M8 26 L32 4 L56 26 V60 H8 Z' fill='#133C3B' />
        <circle cx='32' cy='23' r='6' fill='#D97724' />
        <path d='M22 60 L27 36 H37 L42 60 Z' fill='#F6F4EF' />
      </svg>
    );
  }
  if (index === 1) {
    // Stepped multi-unit terrace
    return (
      <svg viewBox='0 0 64 64' className='h-16 w-16 shrink-0' aria-hidden='true'>
        <rect x='8' y='12' width='48' height='48' fill='#133C3B' />
        <path d='M8 12 H30 L44 26 H8 Z' fill='#F6F4EF' />
        <circle cx='44' cy='20' r='5' fill='#D97724' />
        <rect x='16' y='36' width='12' height='14' fill='#F6F4EF' />
        <rect x='36' y='36' width='12' height='24' fill='#F6F4EF' />
      </svg>
    );
  }
  // Keystone threshold arch
  return (
    <svg viewBox='0 0 64 64' className='h-16 w-16 shrink-0' aria-hidden='true'>
      <path d='M8 8 H56 V60 H8 Z' fill='#133C3B' />
      <path d='M20 60 V34 A12 12 0 0 1 44 34 V60 Z' fill='#F6F4EF' />
      <polygon points='27,12 37,12 35,22 29,22' fill='#D97724' />
    </svg>
  );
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
              <h1 className='font-heading text-[clamp(2.25rem,4vw,3.75rem)] font-bold text-ink'>{t('title')}</h1>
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

      {/* Numbered editorial principle list — replaces uniform 3-up card boxes */}
      <section className='bg-stone py-16 sm:py-20'>
        <div className='mx-auto max-w-7xl px-5 sm:px-8'>
          <div className='grid grid-cols-1 gap-10 lg:grid-cols-12'>
            <div className='lg:col-span-4'>
              <h2 className='font-heading text-2xl font-bold text-ink sm:text-3xl'>{t('valuesTitle')}</h2>
            </div>

            <div className='divide-y divide-hairline border-y border-hairline bg-white lg:col-span-8'>
              {values.map((val, idx) => (
                <FadeUp key={val.title} delay={idx * 0.05}>
                  <article className='grid grid-cols-1 gap-3 px-6 py-7 sm:grid-cols-12 sm:items-baseline sm:px-8'>
                    <span className='font-heading text-sm font-bold text-teal tabular-nums sm:col-span-2'>
                      0{idx + 1}
                    </span>
                    <div className='sm:col-span-10'>
                      <h3 className='font-heading text-xl font-bold text-ink'>{val.title}</h3>
                      <p className='mt-2 text-base leading-relaxed text-ink-muted'>{val.body}</p>
                    </div>
                  </article>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className='bg-white py-16 sm:py-20'>
        <div className='mx-auto max-w-7xl px-5 sm:px-8'>
          <h2 className='font-heading text-2xl font-bold text-ink sm:text-3xl'>{t('teamTitle')}</h2>
          <div className='mt-8 divide-y divide-hairline border-y border-hairline'>
            {team.map((member, idx) => (
              <article
                key={member.name}
                className='grid grid-cols-1 gap-5 py-7 sm:grid-cols-12 sm:items-center sm:gap-8'
              >
                <div className='flex items-center gap-4 sm:col-span-5'>
                  <TeamArchitecturalAvatar index={idx} />
                  <div>
                    <h3 className='font-heading text-lg font-bold text-ink'>{member.name}</h3>
                    <p className='text-sm font-semibold text-teal'>{member.role}</p>
                  </div>
                </div>
                <p className='text-base leading-relaxed text-ink-muted sm:col-span-7'>{member.bio}</p>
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
