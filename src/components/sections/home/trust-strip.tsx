import { getTranslations } from 'next-intl/server';
import { FadeUp } from '@/components/common/motion-primitives';

interface TrustItem {
  value: string;
  label: string;
}

export async function TrustStrip() {
  const t = await getTranslations('Home');
  const items = t.raw('trustItems') as TrustItem[];

  return (
    <section aria-label={t('trustLabel')} className='border-b border-hairline bg-white py-10 sm:py-12'>
      <div className='mx-auto max-w-7xl px-5 sm:px-8'>
        <FadeUp>
          <div className='grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-hairline'>
            {items.map((item) => (
              <div key={item.label} className='lg:px-8 first:lg:pl-0 last:lg:pr-0'>
                <p className='font-heading text-3xl font-bold text-teal tabular-nums sm:text-4xl'>{item.value}</p>
                <p className='mt-2 text-sm leading-relaxed text-ink-muted'>{item.label}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
