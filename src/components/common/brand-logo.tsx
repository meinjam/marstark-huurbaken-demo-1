import Image from 'next/image';
import { cn } from '@/lib/utils';

type LogoVariant =
  | 'horizontal-color'
  | 'horizontal-white'
  | 'stacked-color'
  | 'stacked-white'
  | 'symbol-color'
  | 'symbol-white'
  | 'wordmark-white';

const LOGO_MAP: Record<LogoVariant, { src: string; width: number; height: number }> = {
  'horizontal-color': {
    src: '/brand/horizontal/huurbaken-horizontal-color.svg',
    width: 916,
    height: 256,
  },
  'horizontal-white': {
    src: '/brand/horizontal/huurbaken-horizontal-white.svg',
    width: 916,
    height: 256,
  },
  'stacked-color': {
    src: '/brand/stacked/huurbaken-stacked-color.svg',
    width: 420,
    height: 320,
  },
  'stacked-white': {
    src: '/brand/stacked/huurbaken-stacked-white.svg',
    width: 420,
    height: 320,
  },
  'symbol-color': {
    src: '/brand/symbol/huurbaken-symbol-color.svg',
    width: 256,
    height: 256,
  },
  'symbol-white': {
    src: '/brand/symbol/huurbaken-symbol-white.svg',
    width: 256,
    height: 256,
  },
  'wordmark-white': {
    src: '/brand/wordmark/huurbaken-wordmark-white.svg',
    width: 668,
    height: 256,
  },
};

export function BrandLogo({
  variant,
  alt = 'Huurbaken',
  className,
  priority = false,
}: {
  variant: LogoVariant;
  alt?: string;
  className?: string;
  priority?: boolean;
}) {
  const asset = LOGO_MAP[variant];
  return (
    <Image
      src={asset.src}
      alt={alt}
      width={asset.width}
      height={asset.height}
      priority={priority}
      unoptimized
      className={cn('block h-auto select-none', className)}
    />
  );
}
