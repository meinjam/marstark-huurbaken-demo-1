'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

export interface FaqItem {
  q: string;
  a: string;
}

export function FaqAccordion({ items, idPrefix = 'faq' }: { items: FaqItem[]; idPrefix?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className='divide-y divide-hairline border-y border-hairline'>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${idPrefix}-panel-${idx}`;
        const buttonId = `${idPrefix}-button-${idx}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                id={buttonId}
                type='button'
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className='group focus-ring-light flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left font-heading text-lg font-bold text-ink transition-colors duration-200 hover:text-teal'
              >
                <span>{item.q}</span>
                <span
                  aria-hidden='true'
                  className={cn(
                    'relative flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-hairline text-teal transition-colors duration-200 group-hover:border-teal/40',
                    isOpen && 'border-teal bg-teal text-white'
                  )}
                >
                  {/* Animated plus-to-minus morph */}
                  <span className='block h-[2px] w-3.5 bg-current' />
                  <span
                    className={cn(
                      'absolute block h-3.5 w-[2px] bg-current transition-transform duration-200 ease-out',
                      isOpen ? 'scale-y-0 rotate-90' : 'scale-y-100 rotate-0'
                    )}
                  />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role='region'
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              )}
            >
              <div className='overflow-hidden'>
                <p className='pr-8 pb-6 text-[16px] leading-relaxed text-ink-muted'>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
