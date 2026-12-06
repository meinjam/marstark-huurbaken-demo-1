import { getTranslations } from 'next-intl/server';
import { SkylineRise } from '@/components/common/motion-primitives';
import { ProcessGableGlyph } from '@/components/common/gable-illustrations';
import { cn } from '@/lib/utils';

interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
}

const DESKTOP_HEIGHTS = ['lg:min-h-[268px]', 'lg:min-h-[312px]', 'lg:min-h-[356px]', 'lg:min-h-[400px]'];

const MOBILE_WIDTHS = ['w-[88%]', 'w-[92%]', 'w-[96%]', 'w-full'];

export async function SkylineProcess() {
  const t = await getTranslations('Home');
  const steps = t.raw('processSteps') as ProcessStep[];

  return (
    <section className='bg-stone py-16 sm:py-24'>
      <div className='mx-auto max-w-7xl px-5 sm:px-8'>
        <div className='max-w-2xl'>
          <p className='text-xs font-semibold tracking-[0.06em] text-teal uppercase'>{t('processEyebrow')}</p>
          <h2 className='mt-3 font-heading text-[clamp(1.875rem,3vw,2.75rem)] font-bold text-ink'>
            {t('processTitle')}
          </h2>
          <p className='mt-4 text-base leading-relaxed text-ink-muted sm:text-lg'>{t('processSubtitle')}</p>
        </div>

        <div className='mt-12 grid grid-cols-1 gap-5 lg:grid-cols-4 lg:items-end lg:gap-6'>
          {steps.map((item, idx) => {
            const isTeal = idx === 3;
            return (
              <SkylineRise key={item.step} delay={idx * 0.06} className={cn(MOBILE_WIDTHS[idx], 'lg:w-full')}>
                <article
                  className={cn(
                    'clip-gable-top flex flex-col justify-between px-6 pt-14 pb-7',
                    DESKTOP_HEIGHTS[idx],
                    isTeal ? 'bg-teal text-white' : 'border-b border-hairline bg-white text-ink'
                  )}
                >
                  <div>
                    <div className='flex items-center justify-between'>
                      <span
                        className={cn(
                          'font-heading text-sm font-bold tracking-[0.06em] tabular-nums',
                          isTeal ? 'text-white/80' : 'text-teal'
                        )}
                      >
                        {item.step}
                      </span>
                      <span className={isTeal ? 'text-white' : 'text-teal'}>
                        <ProcessGableGlyph index={idx} />
                      </span>
                    </div>

                    <h3 className='mt-5 font-heading text-xl font-bold'>{item.title}</h3>
                    <p className={cn('mt-3 text-[15px] leading-relaxed', isTeal ? 'text-white/85' : 'text-ink-muted')}>
                      {item.description}
                    </p>
                  </div>

                  <p
                    className={cn(
                      'mt-6 border-t pt-3 text-xs font-semibold tracking-[0.06em] uppercase',
                      isTeal ? 'border-white/20 text-white/90' : 'border-hairline text-teal'
                    )}
                  >
                    {item.duration}
                  </p>
                </article>
              </SkylineRise>
            );
          })}
        </div>
      </div>
    </section>
  );
}
