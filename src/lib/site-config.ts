import type { Metadata } from 'next';
import { getPathname } from '@/i18n/navigation';
import type { AppLocale, AppPathname } from '@/i18n/routing';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://huurbaken.example';

export function buildPageMetadata({
  locale,
  pathname,
  title,
  description,
}: {
  locale: AppLocale;
  pathname: AppPathname;
  title: string;
  description: string;
}): Metadata {
  const nlPath = getPathname({ locale: 'nl', href: pathname });
  const enPath = getPathname({ locale: 'en', href: pathname });
  const currentPath = locale === 'nl' ? nlPath : enPath;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}${currentPath}`,
      languages: {
        nl: `${SITE_URL}${nlPath}`,
        en: `${SITE_URL}${enPath}`,
        'x-default': `${SITE_URL}${nlPath}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${currentPath}`,
      siteName: 'Huurbaken',
      locale: locale === 'nl' ? 'nl_NL' : 'en_GB',
      type: 'website',
      images: [
        {
          url: `${SITE_URL}/${locale}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: 'Huurbaken',
        },
      ],
    },
  };
}
