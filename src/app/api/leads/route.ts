import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { leadFormSchema } from '@/lib/lead-schema';

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;
const rateLimiter = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimiter.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimiter.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimiter.set(ip, timestamps);
  return false;
}

function generateReferenceId(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `HB-${new Date().getFullYear()}-${randomDigits}`;
}

export async function POST(request: Request) {
  const forwarded = request.headers.get('x-forwarded-for');
  const clientIp = forwarded?.split(',')[0]?.trim() || 'local';

  if (isRateLimited(clientIp)) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 });
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  const parsed = leadFormSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'validation_failed', issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const referenceId = generateReferenceId();

  // Honeypot triggered: pretend success without storing
  if (data.website.trim().length > 0) {
    return NextResponse.json({ ok: true, referenceId, mode: 'demo' });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  let storageMode: 'supabase' | 'demo' = 'demo';

  if (supabaseUrl && supabaseKey) {
    try {
      const supabase = createClient(supabaseUrl, supabaseKey, {
        auth: { persistSession: false },
      });
      const { error } = await supabase.from('leads').insert({
        reference_id: referenceId,
        locale: data.locale,
        property_type: data.propertyType,
        units: Number(data.units),
        rented_status: data.rented,
        street: data.street,
        postcode: data.postcode,
        city: data.city,
        expected_value: data.expectedValue || null,
        name: data.name,
        email: data.email,
        phone: data.phone,
        preferred_time: data.preferredTime,
        message: data.message || null,
        consent: data.consent,
      });
      if (error) {
        console.error('[huurbaken/leads] Supabase insert error:', error.message);
        return NextResponse.json({ ok: false, error: 'storage_failed' }, { status: 500 });
      }
      storageMode = 'supabase';
    } catch (err) {
      console.error('[huurbaken/leads] Supabase exception:', err);
      return NextResponse.json({ ok: false, error: 'storage_failed' }, { status: 500 });
    }
  } else {
    console.info('[huurbaken/leads] DEMO MODE lead received:', {
      referenceId,
      locale: data.locale,
      propertyType: data.propertyType,
      units: data.units,
      rented: data.rented,
      city: data.city,
      postcode: data.postcode,
    });
  }

  const resendKey = process.env.RESEND_API_KEY;
  const notifyTo = process.env.LEAD_NOTIFICATION_EMAIL;
  if (resendKey && notifyTo) {
    try {
      const resend = new Resend(resendKey);
      await resend.emails.send({
        from: 'Huurbaken Demo <onboarding@resend.dev>',
        to: [notifyTo],
        subject: `[${referenceId}] Nieuwe waarderingsaanvraag (${data.city})`,
        text: `Referentie: ${referenceId}\nNaam: ${data.name}\nE-mail: ${data.email}\nTelefoon: ${data.phone}\nAdres: ${data.street}, ${data.postcode} ${data.city}\nType: ${data.propertyType} (${data.units} units, verhuurd: ${data.rented})`,
      });
    } catch (err) {
      console.warn('[huurbaken/leads] Optional Resend notification skipped:', err);
    }
  }

  return NextResponse.json({ ok: true, referenceId, mode: storageMode });
}
