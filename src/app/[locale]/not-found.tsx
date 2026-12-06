import { useTranslations } from 'next-intl';
import { ActionLink, UnderlinedLink } from '@/components/common/action-button';
import { BrandLogo } from '@/components/common/brand-logo';

export default function NotFoundPage() {
  const t = useTranslations('NotFound');

  return (
    <section className='bg-white py-16 sm:py-24'>
      <div className='mx-auto max-w-3xl px-5 sm:px-8'>
        <div className='relative overflow-hidden rounded-xl border border-hairline bg-stone px-6 py-12 sm:px-12 sm:py-16'>
          {/* Beam motif pointing toward the 404 heading */}
          <div className='mb-8 flex items-center gap-4'>
            <BrandLogo variant='stacked-color' className='w-24 shrink-0' />
            <div className='relative flex flex-1 items-center pl-4'>
              <span aria-hidden='true' className='h-3.5 w-3.5 shrink-0 rounded-full bg-amber' />
              <div
                aria-hidden='true'
                className='h-7 flex-1 bg-teal/15'
                style={{ clipPath: 'polygon(0% 38%, 100% 0%, 100% 100%, 0% 62%)' }}
              />
            </div>
            <span className='font-heading text-3xl font-bold text-teal tabular-nums sm:text-4xl'>{t('code')}</span>
          </div>

          <h1 className='font-heading text-3xl font-bold text-ink sm:text-4xl'>{t('title')}</h1>
          <p className='mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg'>{t('body')}</p>

          <div className='mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6'>
            <ActionLink href='/' variant='primary'>
              {t('homeButton')}
            </ActionLink>
            <UnderlinedLink href='/contact'>{t('contactButton')}</UnderlinedLink>
          </div>
        </div>
      </div>
    </section>
  );
}
