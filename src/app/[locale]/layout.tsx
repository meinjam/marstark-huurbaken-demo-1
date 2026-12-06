import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { routing, type AppLocale } from '@/i18n/routing';
import { SITE_URL } from '@/lib/site-config';
import { MotionProvider } from '@/components/common/motion-primitives';
import { SiteHeader } from '@/components/layout/site-header';
// import { InitialLoader } from '@/components/layout/initial-loader';
import { RouteScrollManager } from '@/components/layout/route-scroll-manager';
import { SiteFooter } from '@/components/layout/site-footer';
import { StickyMobileCta } from '@/components/layout/sticky-mobile-cta';
import '../globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#133C3B',
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: AppLocale = hasLocale(routing.locales, locale) ? locale : 'nl';
  const t = await getTranslations({ locale: resolvedLocale, namespace: 'Metadata' });

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t('siteTitle'),
      template: '%s | Huurbaken',
    },
    description: t('siteDescription'),
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48' },
        { url: '/favicon.svg', type: 'image/svg+xml' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
    },
    manifest: '/site.webmanifest',
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages({ locale });

  const organizationLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Huurbaken (Demo)',
    url: SITE_URL,
    logo: `${SITE_URL}/brand/horizontal/huurbaken-horizontal-color.png`,
    email: 'aankoop@huurbaken.example',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Königsallee 92a (demo)',
      addressLocality: 'Düsseldorf',
      postalCode: '40212',
      addressCountry: 'DE',
    },
  };

  return (
    <html lang={locale} data-scroll-behavior='smooth' className={`${plusJakarta.variable} ${inter.variable} h-full`}>
      <body className='flex min-h-full flex-col bg-white text-ink'>
        <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }} />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <RouteScrollManager />
          <MotionProvider>
            {/* <InitialLoader /> */}
            <SiteHeader />
            <main id='main-content' className='flex-1'>
              {children}
            </main>
            <SiteFooter />
            <StickyMobileCta />
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
