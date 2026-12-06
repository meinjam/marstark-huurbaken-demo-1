'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { useRouter } from '@/i18n/navigation';
import { heroTeaserSchema, type HeroTeaserInput } from '@/lib/lead-schema';
import { markPendingSmoothScroll } from '@/lib/route-scroll';

export function HeroTeaser() {
  const t = useTranslations('Home');
  const tErrors = useTranslations('LeadForm.errors');
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<HeroTeaserInput>({
    resolver: zodResolver(heroTeaserSchema),
    defaultValues: {
      postcode: '',
      email: '',
    },
  });

  function onSubmit(data: HeroTeaserInput) {
    const params = new URLSearchParams();
    if (data.postcode) params.set('postcode', data.postcode);
    if (data.email) params.set('email', data.email);
    const query = params.toString();
    markPendingSmoothScroll();
    router.push((query ? `/contact?${query}` : '/contact') as '/contact', { scroll: false });
  }

  return (
    <div className='rounded-xl border border-hairline bg-stone p-5 text-ink sm:p-6'>
      <div className='flex flex-col gap-4 xl:flex-row xl:items-start xl:gap-6'>
        <div className='xl:w-52 xl:shrink-0 xl:pt-2'>
          <p className='font-heading text-base font-bold text-teal'>{t('teaserHeading')}</p>
          <p className='mt-1 text-xs leading-snug text-ink-muted'>{t('teaserNote')}</p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className='grid flex-1 grid-cols-1 gap-3 sm:grid-cols-12 sm:items-start'
        >
          <div className='sm:col-span-4'>
            <label
              htmlFor='hero-postcode'
              className='mb-1.5 block text-xs font-semibold tracking-[0.06em] text-ink uppercase'
            >
              {t('teaserPostcodeLabel')}
            </label>
            <input
              id='hero-postcode'
              type='text'
              required
              autoComplete='postal-code'
              aria-invalid={Boolean(errors.postcode)}
              aria-describedby={errors.postcode ? 'hero-postcode-error' : undefined}
              placeholder={t('teaserPostcodePlaceholder')}
              {...register('postcode')}
              className='focus-ring-light min-h-[48px] w-full rounded-[10px] border border-hairline bg-white px-3.5 text-base text-ink placeholder:text-ink-muted'
            />
            {errors.postcode && (
              <p id='hero-postcode-error' role='alert' className='mt-1.5 text-xs font-medium text-danger'>
                {tErrors('postcode')}
              </p>
            )}
          </div>

          <div className='sm:col-span-4'>
            <label
              htmlFor='hero-email'
              className='mb-1.5 block text-xs font-semibold tracking-[0.06em] text-ink uppercase'
            >
              {t('teaserEmailLabel')}
            </label>
            <input
              id='hero-email'
              type='email'
              required
              autoComplete='email'
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'hero-email-error' : undefined}
              placeholder={t('teaserEmailPlaceholder')}
              {...register('email')}
              className='focus-ring-light min-h-[48px] w-full rounded-[10px] border border-hairline bg-white px-3.5 text-base text-ink placeholder:text-ink-muted'
            />
            {errors.email && (
              <p id='hero-email-error' role='alert' className='mt-1.5 text-xs font-medium text-danger'>
                {tErrors('email')}
              </p>
            )}
          </div>

          <div className='sm:col-span-4 sm:pt-[22px]'>
            <button
              type='submit'
              className='group focus-ring-light inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[10px] bg-amber px-4 py-3 text-[15px] font-semibold whitespace-nowrap text-ink transition-colors hover:bg-amber-hover xl:px-5 xl:text-base'
            >
              <span>{t('teaserButton')}</span>
              <ArrowRight
                aria-hidden='true'
                className='h-4 w-4 transition-transform duration-200 group-hover:translate-x-1'
              />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
