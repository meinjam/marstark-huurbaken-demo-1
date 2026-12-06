import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { routing, type AppLocale } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/site-config';
import { HeroSection } from '@/components/sections/home/hero-section';
import { TrustStrip } from '@/components/sections/home/trust-strip';
import { SkylineProcess } from '@/components/sections/home/skyline-process';
import { WhatWeBuySection } from '@/components/sections/home/what-we-buy-section';
import { TenantsStatement } from '@/components/sections/home/tenants-statement';
import { ComparisonTable } from '@/components/sections/home/comparison-table';
import { HomeFaqSection } from '@/components/sections/home/home-faq-section';
import { FinalCtaSection } from '@/components/sections/home/final-cta-section';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const resolved: AppLocale = hasLocale(routing.locales, locale) ? locale : 'nl';
  const t = await getTranslations({ locale: resolved, namespace: 'Metadata' });

  return buildPageMetadata({
    locale: resolved,
    pathname: '/',
    title: t('homeTitle'),
    description: t('siteDescription'),
  });
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <SkylineProcess />
      <WhatWeBuySection />
      <TenantsStatement />
      <ComparisonTable />
      <HomeFaqSection />
      <FinalCtaSection />
    </>
  );
}
