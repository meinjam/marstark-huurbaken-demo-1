'use client';

import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';

export function StickyMobileCta() {
  const pathname = usePathname();
  const t = useTranslations('Nav');
  const visible = pathname !== '/contact';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }}
          exit={{ opacity: 0, y: 20, transition: { duration: 0.16, ease: 'easeOut' } }}
          className='fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-white/95 px-4 py-3 md:hidden'
        >
          <Link
            href='/contact'
            className='group focus-ring-light flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-amber px-5 py-2.5 text-base font-semibold text-ink transition-colors duration-200 hover:bg-amber-hover'
          >
            <span>{t('cta')}</span>
            <ArrowRight
              className='h-4 w-4 transition-transform duration-200 group-hover:translate-x-1'
              aria-hidden='true'
            />
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
