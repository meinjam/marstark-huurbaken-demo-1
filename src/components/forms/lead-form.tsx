'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight, Check, Loader2, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useForm, useWatch } from 'react-hook-form';
import { Link } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import {
  leadFormSchema,
  PREFERRED_TIMES,
  PROPERTY_TYPES,
  RENTED_STATUSES,
  type LeadFormInput,
} from '@/lib/lead-schema';
import { BrandLogo } from '@/components/common/brand-logo';
import { PropertyGableIcon } from '@/components/common/gable-illustrations';
import { cn } from '@/lib/utils';
import { BeamProgress } from './beam-progress';

const STEP_FIELDS: Record<1 | 2 | 3, (keyof LeadFormInput)[]> = {
  1: ['propertyType', 'units', 'rented'],
  2: ['street', 'postcode', 'city', 'expectedValue'],
  3: ['name', 'email', 'phone', 'preferredTime', 'message', 'consent'],
};

interface SubmitResult {
  referenceId: string;
  mode: 'supabase' | 'demo';
}

export function LeadForm({
  initialPostcode = '',
  initialEmail = '',
}: {
  initialPostcode?: string;
  initialEmail?: string;
}) {
  const t = useTranslations('LeadForm');
  const locale = useLocale() as AppLocale;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [serverError, setServerError] = useState(false);
  const [success, setSuccess] = useState<SubmitResult | null>(null);

  const {
    control,
    register,
    handleSubmit,
    trigger,
    setError,
    setFocus,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormInput>({
    resolver: zodResolver(leadFormSchema),
    shouldUnregister: false,
    defaultValues: {
      propertyType: 'multiUnit',
      units: '3',
      rented: 'yes',
      street: '',
      postcode: initialPostcode,
      city: '',
      expectedValue: '',
      name: '',
      email: initialEmail,
      phone: '',
      preferredTime: 'afternoon',
      message: '',
      consent: false,
      locale,
      website: '',
    },
  });

  const selectedType = useWatch({ control, name: 'propertyType' });
  const selectedRented = useWatch({ control, name: 'rented' });
  const selectedTime = useWatch({ control, name: 'preferredTime' });
  const watchedUnits = useWatch({ control, name: 'units' });
  const watchedStreet = useWatch({ control, name: 'street' });
  const watchedPostcode = useWatch({ control, name: 'postcode' });
  const watchedCity = useWatch({ control, name: 'city' });

  function getErrorMessage(field: keyof LeadFormInput): string | undefined {
    const err = errors[field];
    if (!err) return undefined;
    const key = typeof err.message === 'string' ? err.message : field;
    const knownKeys = [
      'propertyType',
      'units',
      'rented',
      'street',
      'postcode',
      'city',
      'name',
      'email',
      'phone',
      'preferredTime',
      'consent',
    ] as const;
    if (knownKeys.includes(key as (typeof knownKeys)[number])) {
      return t(`errors.${key as (typeof knownKeys)[number]}`);
    }
    return t('errorSummary');
  }

  async function handleNext() {
    const fields = STEP_FIELDS[step];
    const valid = await trigger(fields, { shouldFocus: true });
    if (valid && step < 3) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3);
    }
  }

  function handleBack() {
    if (step > 1) {
      setStep((prev) => (prev - 1) as 1 | 2 | 3);
    }
  }

  async function onSubmit(data: LeadFormInput) {
    setServerError(false);
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, locale }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
        issues?: Record<string, string[] | undefined>;
        referenceId?: string;
        mode?: 'supabase' | 'demo';
      };

      if (response.status === 400 && payload.error === 'validation_failed' && payload.issues) {
        let firstField: keyof LeadFormInput | null = null;
        for (const [key, messages] of Object.entries(payload.issues)) {
          if (messages && messages.length > 0) {
            const fieldKey = key as keyof LeadFormInput;
            setError(fieldKey, { type: 'server', message: messages[0] ?? key });
            if (!firstField) firstField = fieldKey;
          }
        }
        if (firstField) {
          for (const stepNum of [1, 2, 3] as const) {
            if (STEP_FIELDS[stepNum].includes(firstField)) {
              setStep(stepNum);
              const focusTarget = firstField;
              setTimeout(() => setFocus(focusTarget), 40);
              break;
            }
          }
        }
        return;
      }

      if (!response.ok || !payload.ok || !payload.referenceId) {
        setServerError(true);
        return;
      }

      setSuccess({
        referenceId: payload.referenceId,
        mode: payload.mode === 'supabase' ? 'supabase' : 'demo',
      });
    } catch {
      setServerError(true);
    }
  }

  function onInvalid() {
    for (const stepNum of [1, 2, 3] as const) {
      const firstInvalid = STEP_FIELDS[stepNum].find((f) => Boolean(errors[f]));
      if (firstInvalid) {
        setStep(stepNum);
        setTimeout(() => setFocus(firstInvalid), 40);
        break;
      }
    }
  }

  if (success) {
    const nextSteps = t.raw('successNextSteps') as string[];
    return (
      <div className='rounded-xl border border-hairline bg-stone p-6 sm:p-10'>
        <div className='flex items-center gap-4'>
          <BrandLogo variant='symbol-color' className='w-12 shrink-0' />
          <div>
            <p className='text-xs font-semibold tracking-[0.06em] text-teal uppercase'>
              {t('successReference')}: <span className='tabular-nums'>{success.referenceId}</span>
            </p>
            <h2 className='mt-1 font-heading text-2xl font-bold text-ink sm:text-3xl'>{t('successTitle')}</h2>
          </div>
        </div>

        <p className='mt-5 rounded-[10px] border border-hairline bg-white px-4 py-3 text-sm text-ink-muted'>
          {success.mode === 'supabase' ? t('successModeLive') : t('successModeDemo')}
        </p>

        <div className='mt-7 border-t border-hairline pt-6'>
          <h3 className='font-heading text-lg font-bold text-ink'>{t('successNextHeading')}</h3>
          <ol className='mt-4 space-y-3'>
            {nextSteps.map((line, idx) => (
              <li key={line} className='flex items-start gap-3 text-[15px] text-ink'>
                <span className='mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal text-xs font-bold text-white tabular-nums'>
                  {idx + 1}
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ol>
        </div>

        <button
          type='button'
          onClick={() => {
            setSuccess(null);
            setStep(1);
            reset({
              propertyType: 'multiUnit',
              units: '3',
              rented: 'yes',
              street: '',
              postcode: '',
              city: '',
              expectedValue: '',
              name: '',
              email: '',
              phone: '',
              preferredTime: 'afternoon',
              message: '',
              consent: false,
              locale,
              website: '',
            });
          }}
          className='btn-beam btn-beam-teal group focus-ring-light mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-[10px] border border-teal px-5 py-2.5 text-sm font-semibold text-teal hover:bg-teal/5'
        >
          <RotateCcw className='h-4 w-4 transition-transform duration-300 group-hover:-rotate-45' aria-hidden='true' />
          <span>{t('newRequestButton')}</span>
        </button>
      </div>
    );
  }

  return (
    <div className='rounded-xl border border-hairline bg-stone p-6 sm:p-8 lg:p-10'>
      <BeamProgress step={step} />

      <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate>
        {/* Honeypot anti-spam field */}
        <div className='sr-only' aria-hidden='true'>
          <label htmlFor='hb-website'>Website</label>
          <input id='hb-website' type='text' tabIndex={-1} autoComplete='off' {...register('website')} />
        </div>

        <AnimatePresence mode='wait'>
          {step === 1 && (
            <motion.div
              key='step-1'
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className='space-y-6'
            >
              <fieldset>
                <legend className='mb-3 block font-heading text-lg font-bold text-ink'>{t('propertyTypeLabel')}</legend>
                <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
                  {PROPERTY_TYPES.map((typeKey) => {
                    const checked = selectedType === typeKey;
                    return (
                      <label
                        key={typeKey}
                        className={cn(
                          'flex cursor-pointer items-center gap-3.5 rounded-[10px] border bg-white p-4 transition-all duration-200 focus-within:ring-2 focus-within:ring-amber',
                          checked ? 'border-teal ring-1 ring-teal' : 'border-hairline hover:border-teal/50'
                        )}
                      >
                        <input type='radio' value={typeKey} {...register('propertyType')} className='sr-only' />
                        <PropertyGableIcon type={typeKey} active={checked} />
                        <span className='font-semibold text-ink'>{t(`propertyTypes.${typeKey}`)}</span>
                      </label>
                    );
                  })}
                </div>
                {getErrorMessage('propertyType') && (
                  <p role='alert' className='mt-2 text-sm font-medium text-danger'>
                    {getErrorMessage('propertyType')}
                  </p>
                )}
              </fieldset>

              <div>
                <label htmlFor='hb-units' className='mb-1.5 block text-sm font-semibold text-ink'>
                  {t('unitsLabel')}
                </label>
                <input
                  id='hb-units'
                  type='text'
                  inputMode='numeric'
                  placeholder={t('unitsPlaceholder')}
                  aria-invalid={Boolean(errors.units)}
                  aria-describedby={errors.units ? 'hb-units-error' : undefined}
                  {...register('units')}
                  className='focus-ring-light min-h-[48px] w-full max-w-[200px] rounded-[10px] border border-hairline bg-white px-4 text-base text-ink tabular-nums'
                />
                {getErrorMessage('units') && (
                  <p id='hb-units-error' role='alert' className='mt-2 text-sm font-medium text-danger'>
                    {getErrorMessage('units')}
                  </p>
                )}
              </div>

              <fieldset>
                <legend className='mb-2.5 block text-sm font-semibold text-ink'>{t('rentedLabel')}</legend>
                <div className='grid grid-cols-1 gap-2.5 sm:grid-cols-3'>
                  {RENTED_STATUSES.map((statusKey) => {
                    const checked = selectedRented === statusKey;
                    return (
                      <label
                        key={statusKey}
                        className={cn(
                          'flex min-h-[48px] cursor-pointer items-center justify-center rounded-[10px] border bg-white px-3.5 py-2.5 text-center text-sm font-semibold transition-all duration-200 focus-within:ring-2 focus-within:ring-amber',
                          checked
                            ? 'border-teal text-teal ring-1 ring-teal'
                            : 'border-hairline text-ink hover:border-teal/50'
                        )}
                      >
                        <input type='radio' value={statusKey} {...register('rented')} className='sr-only' />
                        <span>{t(`rentedOptions.${statusKey}`)}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key='step-2'
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className='space-y-5'
            >
              <div>
                <label htmlFor='hb-street' className='mb-1.5 block text-sm font-semibold text-ink'>
                  {t('streetLabel')}
                </label>
                <input
                  id='hb-street'
                  type='text'
                  autoComplete='street-address'
                  placeholder={t('streetPlaceholder')}
                  aria-invalid={Boolean(errors.street)}
                  aria-describedby={errors.street ? 'hb-street-error' : undefined}
                  {...register('street')}
                  className='focus-ring-light min-h-[48px] w-full rounded-[10px] border border-hairline bg-white px-4 text-base text-ink'
                />
                {getErrorMessage('street') && (
                  <p id='hb-street-error' role='alert' className='mt-1.5 text-sm font-medium text-danger'>
                    {getErrorMessage('street')}
                  </p>
                )}
              </div>

              <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                <div>
                  <label htmlFor='hb-postcode' className='mb-1.5 block text-sm font-semibold text-ink'>
                    {t('postcodeLabel')}
                  </label>
                  <input
                    id='hb-postcode'
                    type='text'
                    autoComplete='postal-code'
                    placeholder={t('postcodePlaceholder')}
                    aria-invalid={Boolean(errors.postcode)}
                    aria-describedby={errors.postcode ? 'hb-postcode-error' : undefined}
                    {...register('postcode')}
                    className='focus-ring-light min-h-[48px] w-full rounded-[10px] border border-hairline bg-white px-4 text-base text-ink'
                  />
                  {getErrorMessage('postcode') && (
                    <p id='hb-postcode-error' role='alert' className='mt-1.5 text-sm font-medium text-danger'>
                      {getErrorMessage('postcode')}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor='hb-city' className='mb-1.5 block text-sm font-semibold text-ink'>
                    {t('cityLabel')}
                  </label>
                  <input
                    id='hb-city'
                    type='text'
                    autoComplete='address-level2'
                    placeholder={t('cityPlaceholder')}
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? 'hb-city-error' : undefined}
                    {...register('city')}
                    className='focus-ring-light min-h-[48px] w-full rounded-[10px] border border-hairline bg-white px-4 text-base text-ink'
                  />
                  {getErrorMessage('city') && (
                    <p id='hb-city-error' role='alert' className='mt-1.5 text-sm font-medium text-danger'>
                      {getErrorMessage('city')}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor='hb-value' className='mb-1.5 block text-sm font-semibold text-ink'>
                  {t('expectedValueLabel')}
                </label>
                <input
                  id='hb-value'
                  type='text'
                  placeholder={t('expectedValuePlaceholder')}
                  {...register('expectedValue')}
                  className='focus-ring-light min-h-[48px] w-full rounded-[10px] border border-hairline bg-white px-4 text-base text-ink'
                />
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key='step-3'
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className='space-y-5'
            >
              <div className='flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-hairline bg-white px-4 py-3 text-sm'>
                <p className='font-medium text-ink'>
                  {t(`propertyTypes.${selectedType}`)} ·{' '}
                  <span className='tabular-nums'>{t('summaryUnits', { count: watchedUnits || '1' })}</span> ·{' '}
                  {watchedStreet}, {watchedPostcode} {watchedCity}
                </p>
                <button
                  type='button'
                  onClick={() => setStep(1)}
                  className='focus-ring-light font-semibold text-teal underline decoration-amber decoration-2 underline-offset-4'
                >
                  {t('summaryEdit')}
                </button>
              </div>

              <div>
                <label htmlFor='hb-name' className='mb-1.5 block text-sm font-semibold text-ink'>
                  {t('nameLabel')}
                </label>
                <input
                  id='hb-name'
                  type='text'
                  autoComplete='name'
                  placeholder={t('namePlaceholder')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'hb-name-error' : undefined}
                  {...register('name')}
                  className='focus-ring-light min-h-[48px] w-full rounded-[10px] border border-hairline bg-white px-4 text-base text-ink'
                />
                {getErrorMessage('name') && (
                  <p id='hb-name-error' role='alert' className='mt-1.5 text-sm font-medium text-danger'>
                    {getErrorMessage('name')}
                  </p>
                )}
              </div>

              <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                <div>
                  <label htmlFor='hb-email' className='mb-1.5 block text-sm font-semibold text-ink'>
                    {t('emailLabel')}
                  </label>
                  <input
                    id='hb-email'
                    type='email'
                    autoComplete='email'
                    placeholder={t('emailPlaceholder')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'hb-email-error' : undefined}
                    {...register('email')}
                    className='focus-ring-light min-h-[48px] w-full rounded-[10px] border border-hairline bg-white px-4 text-base text-ink'
                  />
                  {getErrorMessage('email') && (
                    <p id='hb-email-error' role='alert' className='mt-1.5 text-sm font-medium text-danger'>
                      {getErrorMessage('email')}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor='hb-phone' className='mb-1.5 block text-sm font-semibold text-ink'>
                    {t('phoneLabel')}
                  </label>
                  <input
                    id='hb-phone'
                    type='tel'
                    autoComplete='tel'
                    placeholder={t('phonePlaceholder')}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'hb-phone-error' : undefined}
                    {...register('phone')}
                    className='focus-ring-light min-h-[48px] w-full rounded-[10px] border border-hairline bg-white px-4 text-base text-ink'
                  />
                  {getErrorMessage('phone') && (
                    <p id='hb-phone-error' role='alert' className='mt-1.5 text-sm font-medium text-danger'>
                      {getErrorMessage('phone')}
                    </p>
                  )}
                </div>
              </div>

              <fieldset>
                <legend className='mb-2 block text-sm font-semibold text-ink'>{t('preferredTimeLabel')}</legend>
                <div className='grid grid-cols-1 gap-2.5 sm:grid-cols-3'>
                  {PREFERRED_TIMES.map((timeKey) => {
                    const checked = selectedTime === timeKey;
                    return (
                      <label
                        key={timeKey}
                        className={cn(
                          'flex min-h-[48px] cursor-pointer items-center justify-center rounded-[10px] border bg-white px-3 py-2.5 text-center text-sm font-semibold transition-all duration-200 focus-within:ring-2 focus-within:ring-amber',
                          checked
                            ? 'border-teal text-teal ring-1 ring-teal'
                            : 'border-hairline text-ink hover:border-teal/50'
                        )}
                      >
                        <input type='radio' value={timeKey} {...register('preferredTime')} className='sr-only' />
                        <span>{t(`preferredTimes.${timeKey}`)}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label htmlFor='hb-message' className='mb-1.5 block text-sm font-semibold text-ink'>
                  {t('messageLabel')}
                </label>
                <textarea
                  id='hb-message'
                  rows={3}
                  placeholder={t('messagePlaceholder')}
                  {...register('message')}
                  className='focus-ring-light w-full rounded-[10px] border border-hairline bg-white px-4 py-3 text-base text-ink'
                />
              </div>

              <div>
                <label className='flex cursor-pointer items-start gap-3'>
                  <span className='relative mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center'>
                    <input
                      type='checkbox'
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? 'hb-consent-error' : undefined}
                      {...register('consent')}
                      className='peer focus-ring-light h-5 w-5 appearance-none rounded border border-teal bg-white transition-colors duration-150 checked:border-teal checked:bg-teal'
                    />
                    <Check
                      aria-hidden='true'
                      className='pointer-events-none absolute h-3.5 w-3.5 scale-75 text-white opacity-0 transition-all duration-150 peer-checked:scale-100 peer-checked:opacity-100'
                    />
                  </span>
                  <span className='text-sm leading-relaxed text-ink'>
                    {t('consentPrefix')}
                    <Link
                      href='/privacy'
                      className='font-semibold text-teal underline decoration-amber decoration-2 underline-offset-4'
                    >
                      {t('consentLink')}
                    </Link>
                    {t('consentSuffix')}
                  </span>
                </label>
                {getErrorMessage('consent') && (
                  <p id='hb-consent-error' role='alert' className='mt-1.5 text-sm font-medium text-danger'>
                    {getErrorMessage('consent')}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {serverError && (
          <div role='alert' className='mt-6 rounded-[10px] border border-danger/30 bg-white p-4'>
            <p className='font-heading text-base font-bold text-danger'>{t('serverErrorTitle')}</p>
            <p className='mt-1 text-sm text-ink-muted'>{t('serverErrorBody')}</p>
            <button
              type='submit'
              className='btn-beam btn-beam-teal focus-ring-light mt-3 inline-flex min-h-[44px] items-center rounded-[10px] border border-teal px-4 py-2 text-sm font-semibold text-teal hover:bg-teal/5'
            >
              {t('retryButton')}
            </button>
          </div>
        )}

        <div className='mt-8 flex flex-col-reverse gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between'>
          {step > 1 ? (
            <button
              type='button'
              onClick={handleBack}
              className='btn-beam btn-beam-teal group focus-ring-light inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[10px] border border-teal px-5 py-3 text-base font-semibold text-teal hover:bg-teal/5'
            >
              <ArrowLeft
                className='h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1'
                aria-hidden='true'
              />
              <span>{t('backButton')}</span>
            </button>
          ) : (
            <span />
          )}

          {step < 3 ? (
            <button
              type='button'
              onClick={handleNext}
              className='btn-beam group focus-ring-light inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[10px] bg-amber px-6 py-3 text-base font-semibold text-ink hover:bg-amber-hover'
            >
              <span>{t('nextButton')}</span>
              <ArrowRight
                aria-hidden='true'
                className='h-4 w-4 transition-transform duration-200 group-hover:translate-x-1'
              />
            </button>
          ) : (
            <button
              type='submit'
              disabled={isSubmitting}
              className='btn-beam group focus-ring-light inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[10px] bg-amber px-6 py-3 text-base font-semibold text-ink hover:bg-amber-hover disabled:opacity-65'
            >
              {isSubmitting ? (
                <>
                  <Loader2 className='h-4 w-4 animate-spin' aria-hidden='true' />
                  <span>{t('submitting')}</span>
                </>
              ) : (
                <>
                  <span>{t('submitButton')}</span>
                  <ArrowRight
                    aria-hidden='true'
                    className='h-4 w-4 transition-transform duration-200 group-hover:translate-x-1'
                  />
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
