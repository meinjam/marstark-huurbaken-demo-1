import { getTranslations } from 'next-intl/server';
import { FaqAccordion, type FaqItem } from '@/components/common/faq-accordion';
import { UnderlinedLink } from '@/components/common/action-button';
import { FadeUp } from '@/components/common/motion-primitives';

interface FaqGroup {
  title: string;
  items: FaqItem[];
}

export async function HomeFaqSection() {
  const tHome = await getTranslations('Home');
  const tFaq = await getTranslations('FaqPage');
  const groups = tFaq.raw('groups') as FaqGroup[];
  const featured = groups.flatMap((g) => g.items).slice(0, 4);

  return (
    <section className='bg-stone py-16 sm:py-24'>
      <div className='mx-auto max-w-7xl px-5 sm:px-8'>
        <div className='grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14'>
          <div className='lg:col-span-4'>
            <FadeUp>
              <p className='text-xs font-semibold tracking-[0.06em] text-teal uppercase'>{tHome('faqEyebrow')}</p>
              <h2 className='mt-3 font-heading text-[clamp(1.875rem,3vw,2.75rem)] font-bold text-ink'>
                {tHome('faqTitle')}
              </h2>
              <div className='mt-6'>
                <UnderlinedLink href='/faq'>{tHome('faqLink')}</UnderlinedLink>
              </div>
            </FadeUp>
          </div>

          <div className='lg:col-span-8'>
            <FadeUp delay={0.08}>
              <div className='rounded-xl bg-white px-6 py-2 sm:px-8'>
                <FaqAccordion items={featured} idPrefix='home-faq' />
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
