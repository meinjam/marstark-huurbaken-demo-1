import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['nl', 'en'],
  defaultLocale: 'nl',
  localePrefix: 'always',
  localeDetection: false,
  pathnames: {
    '/': '/',
    '/how-it-works': {
      nl: '/hoe-het-werkt',
      en: '/how-it-works',
    },
    '/what-we-buy': {
      nl: '/wat-wij-kopen',
      en: '/what-we-buy',
    },
    '/about': {
      nl: '/over-ons',
      en: '/about',
    },
    '/faq': {
      nl: '/veelgestelde-vragen',
      en: '/faq',
    },
    '/contact': '/contact',
    '/privacy': '/privacy',
    '/imprint': {
      nl: '/impressum',
      en: '/imprint',
    },
  },
});

export type AppLocale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
