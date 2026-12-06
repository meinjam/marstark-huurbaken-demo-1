'use client';

import { useSearchParams } from 'next/navigation';
import { LeadForm } from './lead-form';

export function ContactLeadFormClient() {
  const searchParams = useSearchParams();
  const initialPostcode = searchParams.get('postcode') ?? '';
  const initialEmail = searchParams.get('email') ?? '';

  return <LeadForm initialPostcode={initialPostcode} initialEmail={initialEmail} />;
}
