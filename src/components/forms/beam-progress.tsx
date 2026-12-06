'use client';

import { motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

const STEP_CLIPS: Record<1 | 2 | 3, { width: string; clipPath: string }> = {
  1: {
    width: '33.333%',
    clipPath: 'polygon(0% 38%, 100% 24%, 100% 76%, 0% 62%)',
  },
  2: {
    width: '66.666%',
    clipPath: 'polygon(0% 38%, 100% 12%, 100% 88%, 0% 62%)',
  },
  3: {
    width: '100%',
    clipPath: 'polygon(0% 38%, 100% 0%, 100% 100%, 0% 62%)',
  },
};

export function BeamProgress({ step }: { step: 1 | 2 | 3 }) {
  const t = useTranslations('LeadForm');
  const labels = t.raw('stepLabels') as [string, string, string];
  const currentShape = STEP_CLIPS[step];

  return (
    <div className='mb-8'>
      <div className='flex items-center justify-between gap-4'>
        <p className='text-xs font-semibold tracking-[0.06em] text-teal uppercase tabular-nums'>
          {t('stepOf', { current: step, total: 3 })}
        </p>
      </div>

      {/* Beam track with amber lens origin dot */}
      <div className='relative mt-3 flex items-center pl-4' aria-hidden='true'>
        <span className='absolute top-1/2 left-0 z-10 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-amber' />
        <div className='relative h-7 w-full overflow-hidden bg-white'>
          <div
            className='absolute inset-0 bg-teal/10'
            style={{ clipPath: 'polygon(0% 38%, 100% 0%, 100% 100%, 0% 62%)' }}
          />
          <motion.div
            initial={false}
            animate={{ width: currentShape.width, clipPath: currentShape.clipPath }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className='h-full bg-teal'
          />
        </div>
      </div>

      <ol className='mt-3 grid grid-cols-3 gap-2'>
        {labels.map((label, idx) => {
          const stepNumber = (idx + 1) as 1 | 2 | 3;
          const isCurrent = step === stepNumber;
          const isCompleted = step > stepNumber;
          return (
            <li
              key={label}
              aria-current={isCurrent ? 'step' : undefined}
              className={cn(
                'flex items-center gap-1.5 text-xs font-semibold sm:text-sm',
                isCurrent ? 'text-ink' : isCompleted ? 'text-teal' : 'text-ink-muted'
              )}
            >
              <span
                className={cn(
                  'inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] tabular-nums transition-colors duration-200',
                  isCurrent
                    ? 'bg-amber text-ink'
                    : isCompleted
                      ? 'bg-teal text-white'
                      : 'border border-hairline text-ink-muted'
                )}
              >
                {stepNumber}
              </span>
              <span className='truncate'>{label}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
