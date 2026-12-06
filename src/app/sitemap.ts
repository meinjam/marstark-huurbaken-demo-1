import type { MetadataRoute } from 'next';
import { getPathname } from '@/i18n/navigation';
import type { AppPathname } from '@/i18n/routing';
import { SITE_URL } from '@/lib/site-config';

const PATHNAMES: AppPathname[] = [
  '/',
  '/how-it-works',
  '/what-we-buy',
  '/about',
  '/faq',
  '/contact',
  '/privacy',
  '/imprint',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHNAMES.flatMap((pathname) => {
    const nlUrl = `${SITE_URL}${getPathname({ locale: 'nl', href: pathname })}`;
    const enUrl = `${SITE_URL}${getPathname({ locale: 'en', href: pathname })}`;

    return [
      {
        url: nlUrl,
        lastModified: new Date(),
        alternates: {
          languages: { nl: nlUrl, en: enUrl },
        },
      },
      {
        url: enUrl,
        lastModified: new Date(),
        alternates: {
          languages: { nl: nlUrl, en: enUrl },
        },
      },
    ];
  });
}
