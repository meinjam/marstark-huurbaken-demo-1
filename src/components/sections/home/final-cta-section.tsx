import { getTranslations } from 'next-intl/server';
import { ActionLink } from '@/components/common/action-button';
import { FadeUp } from '@/components/common/motion-primitives';

export async function FinalCtaSection() {
  const t = await getTranslations('Home');

  return (
    <section className='bg-white py-16 sm:py-24'>
      <div className='mx-auto max-w-7xl px-5 sm:px-8'>
        <FadeUp>
          <div className='relative overflow-hidden rounded-xl bg-teal px-6 py-12 text-white sm:px-12 sm:py-16'>
            {/* Flat amber wedge cutting into teal panel */}
            <div
              aria-hidden='true'
              className='clip-amber-wedge pointer-events-none absolute inset-y-0 right-0 hidden w-44 bg-amber sm:block lg:w-64'
            />
            <div className='relative z-10 max-w-2xl'>
              <h2 className='font-heading text-[clamp(1.75rem,3.2vw,2.75rem)] font-bold text-white'>
                {t('finalCtaTitle')}
              </h2>
              <p className='mt-4 text-base leading-relaxed text-white/85 sm:text-lg'>{t('finalCtaBody')}</p>
              <div className='mt-8'>
                <ActionLink href='/contact' variant='primary'>
                  {t('finalCtaButton')}
                </ActionLink>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
