import { getTranslations } from 'next-intl/server';
import { FadeUp } from '@/components/common/motion-primitives';

interface ComparisonRow {
  factor: string;
  huurbaken: string;
  market: string;
}

export async function ComparisonTable() {
  const t = await getTranslations('Home');
  const cols = t.raw('comparisonCols') as { factor: string; huurbaken: string; market: string };
  const rows = t.raw('comparisonRows') as ComparisonRow[];

  return (
    <section className='bg-white py-16 sm:py-24'>
      <div className='mx-auto max-w-7xl px-5 sm:px-8'>
        <FadeUp>
          <div className='max-w-2xl'>
            <p className='text-xs font-semibold tracking-[0.06em] text-teal uppercase'>{t('comparisonEyebrow')}</p>
            <h2 className='mt-3 font-heading text-[clamp(1.875rem,3vw,2.75rem)] font-bold text-ink'>
              {t('comparisonTitle')}
            </h2>
            <p className='mt-4 text-base leading-relaxed text-ink-muted sm:text-lg'>{t('comparisonSubtitle')}</p>
          </div>
        </FadeUp>

        <FadeUp delay={0.08}>
          <div className='mt-10 overflow-x-auto rounded-xl border border-hairline'>
            <table className='w-full min-w-[600px] border-collapse text-left'>
              <thead>
                <tr className='border-b border-hairline bg-stone'>
                  <th className='px-6 py-4 text-xs font-semibold tracking-[0.06em] text-ink-muted uppercase'>
                    {cols.factor}
                  </th>
                  <th className='bg-teal px-6 py-4 text-xs font-semibold tracking-[0.06em] text-white uppercase'>
                    {cols.huurbaken}
                  </th>
                  <th className='px-6 py-4 text-xs font-semibold tracking-[0.06em] text-ink-muted uppercase'>
                    {cols.market}
                  </th>
                </tr>
              </thead>
              <tbody className='divide-y divide-hairline'>
                {rows.map((row) => (
                  <tr key={row.factor} className='bg-white'>
                    <td className='px-6 py-5 font-heading text-base font-semibold text-ink'>{row.factor}</td>
                    <td className='bg-stone/70 px-6 py-5 text-[15px] font-medium text-teal'>{row.huurbaken}</td>
                    <td className='px-6 py-5 text-[15px] text-ink-muted'>{row.market}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
