'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';

export function HeroTeaser() {
  const t = useTranslations('Home');
  const router = useRouter();
  const [postcode, setPostcode] = useState('');
  const [email, setEmail] = useState('');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (postcode.trim()) params.set('postcode', postcode.trim());
    if (email.trim()) params.set('email', email.trim());
    const query = params.toString();
    router.push((query ? `/contact?${query}` : '/contact') as '/contact');
  }

  return (
    <div className='rounded-xl border border-hairline bg-stone p-5 text-ink sm:p-6'>
      <div className='flex flex-col gap-4 xl:flex-row xl:items-end xl:gap-6'>
        <div className='xl:w-52 xl:shrink-0'>
          <p className='font-heading text-base font-bold text-teal'>{t('teaserHeading')}</p>
          <p className='mt-1 text-xs leading-snug text-ink-muted'>{t('teaserNote')}</p>
        </div>

        <form onSubmit={handleSubmit} className='grid flex-1 grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end'>
          <div className='sm:col-span-4'>
            <label
              htmlFor='hero-postcode'
              className='mb-1.5 block text-xs font-semibold tracking-[0.06em] text-ink uppercase'
            >
              {t('teaserPostcodeLabel')}
            </label>
            <input
              id='hero-postcode'
              name='postcode'
              type='text'
              autoComplete='postal-code'
              value={postcode}
              onChange={(e) => setPostcode(e.target.value)}
              placeholder={t('teaserPostcodePlaceholder')}
              className='focus-ring-light min-h-[48px] w-full rounded-[10px] border border-hairline bg-white px-3.5 text-base text-ink placeholder:text-ink-muted/70'
            />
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
              name='email'
              type='email'
              autoComplete='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('teaserEmailPlaceholder')}
              className='focus-ring-light min-h-[48px] w-full rounded-[10px] border border-hairline bg-white px-3.5 text-base text-ink placeholder:text-ink-muted/70'
            />
          </div>

          <div className='sm:col-span-4'>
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
