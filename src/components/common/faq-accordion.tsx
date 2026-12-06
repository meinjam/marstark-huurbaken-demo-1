'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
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
                className='focus-ring-light flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left font-heading text-lg font-bold text-ink transition-colors hover:text-teal'
              >
                <span>{item.q}</span>
                <span
                  aria-hidden='true'
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-hairline text-teal transition-colors',
                    isOpen && 'border-teal bg-teal text-white'
                  )}
                >
                  {isOpen ? <Minus className='h-4 w-4' /> : <Plus className='h-4 w-4' />}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role='region'
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className='pr-8 pb-6 text-[16px] leading-relaxed text-ink-muted'
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
