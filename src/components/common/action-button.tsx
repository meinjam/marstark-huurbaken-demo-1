import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { AppPathname } from '@/i18n/routing';
import { cn } from '@/lib/utils';

export function ActionLink({
  href,
  children,
  variant = 'primary',
  className,
}: {
  href: AppPathname;
  children: ReactNode;
  variant?: 'primary' | 'secondary-light' | 'secondary-teal';
  className?: string;
}) {
  const styles =
    variant === 'primary'
      ? 'bg-amber text-ink hover:bg-amber-hover focus-ring-light'
      : variant === 'secondary-teal'
        ? 'border border-white/60 text-white hover:border-white hover:bg-white/10 focus-ring-teal'
        : 'btn-beam-teal border border-teal text-teal hover:bg-teal/5 focus-ring-light';

  return (
    <Link
      href={href}
      className={cn(
        'btn-beam group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-[10px] px-6 py-3 text-base font-semibold',
        styles,
        className
      )}
    >
      <span>{children}</span>
      <ArrowRight aria-hidden='true' className='h-4 w-4 transition-transform duration-200 group-hover:translate-x-1' />
    </Link>
  );
}

export function UnderlinedLink({
  href,
  children,
  onTeal = false,
  className,
}: {
  href: AppPathname;
  children: ReactNode;
  onTeal?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex min-h-[44px] items-center gap-1.5 font-semibold underline decoration-amber decoration-2 underline-offset-4 transition-[opacity,text-underline-offset] duration-200 hover:underline-offset-[6px] hover:opacity-85',
        onTeal ? 'focus-ring-teal text-white' : 'focus-ring-light text-teal',
        className
      )}
    >
      {children}
    </Link>
  );
}
