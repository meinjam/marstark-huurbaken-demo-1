import { z } from 'zod';

export const PROPERTY_TYPES = ['apartment', 'house', 'multiUnit', 'mixedUse'] as const;
export const RENTED_STATUSES = ['yes', 'partly', 'no'] as const;
export const PREFERRED_TIMES = ['morning', 'afternoon', 'evening'] as const;

export type PropertyType = (typeof PROPERTY_TYPES)[number];
export type RentedStatus = (typeof RENTED_STATUSES)[number];
export type PreferredTime = (typeof PREFERRED_TIMES)[number];

/** Accepts German (5-digit) and Dutch (4 digits + 2 letters) postcodes. */
export const POSTCODE_REGEX = /^(\d{5}|[1-9]\d{3}\s?[A-Za-z]{2})$/;

/** Tolerant international/NL/DE phone check (at least 7 digits). */
export function isValidPhone(value: string): boolean {
  const cleaned = value.trim();
  if (!/^[+\d\s().-]+$/.test(cleaned)) {
    return false;
  }
  const digits = cleaned.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 16;
}

export const leadFormSchema = z.object({
  propertyType: z.enum(PROPERTY_TYPES),
  units: z
    .string()
    .trim()
    .refine((val) => /^\d+$/.test(val) && Number(val) >= 1 && Number(val) <= 500, {
      message: 'units',
    }),
  rented: z.enum(RENTED_STATUSES),
  street: z.string().trim().min(3, 'street').max(140, 'street'),
  postcode: z
    .string()
    .trim()
    .refine((val) => POSTCODE_REGEX.test(val), { message: 'postcode' }),
  city: z.string().trim().min(2, 'city').max(80, 'city'),
  expectedValue: z.string().trim().max(40),
  name: z.string().trim().min(2, 'name').max(100, 'name'),
  email: z.string().trim().email('email').max(120, 'email'),
  phone: z
    .string()
    .trim()
    .refine((val) => isValidPhone(val), { message: 'phone' }),
  preferredTime: z.enum(PREFERRED_TIMES),
  message: z.string().trim().max(1200),
  consent: z.boolean().refine((val) => val === true, { message: 'consent' }),
  locale: z.enum(['nl', 'en']),
  website: z.string().max(200), // honeypot
});

export type LeadFormInput = z.infer<typeof leadFormSchema>;

export const heroTeaserSchema = z.object({
  postcode: z
    .string()
    .trim()
    .refine((val) => POSTCODE_REGEX.test(val), { message: 'postcode' }),
  email: z.string().trim().email('email').max(120, 'email'),
});

export type HeroTeaserInput = z.infer<typeof heroTeaserSchema>;
