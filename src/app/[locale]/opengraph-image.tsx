import { ImageResponse } from 'next/og';
import { hasLocale } from 'next-intl';
import { routing } from '@/i18n/routing';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isNl = hasLocale(routing.locales, locale) ? locale === 'nl' : true;

  const headline = isNl
    ? 'Verkoop uw verhuurde pand. Wij regelen de rest.'
    : 'Sell your rented property. We handle the rest.';
  const subtitle = isNl
    ? 'Directe aankoop van verhuurde woningen en woongebouwen'
    : 'Direct acquisition of rented homes and residential buildings';

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#133C3B',
        color: '#FFFFFF',
        padding: '56px 72px',
        position: 'relative',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: 140,
          backgroundColor: '#D97724',
        }}
      />

      {/* Outlined white stacked lockup (no text element) */}
      <svg width='210' height='160' viewBox='0 0 420 320'>
        <g fill='#FFFFFF' transform='translate(122.96,22) scale(0.68)'>
          <path
            fillRule='evenodd'
            d='M 128 24 L 224 120 V 232 H 174 L 144 120 H 112 L 82 232 H 32 V 120 Z M 128 58 A 20 20 0 1 0 128 98 A 20 20 0 1 0 128 58 Z'
          />
        </g>
        <g fill='#FFFFFF' fillRule='evenodd' transform='translate(28.56,180) scale(0.56)'>
          <path d='M 0 78 H 16 V 121 H 56 V 78 H 72 V 178 H 56 V 135 H 16 V 178 H 0 Z' />
          <path d='M 88 104 H 104 V 150 C 104 159.5 109.8 166 117 166 C 124.2 166 130 159.5 130 150 V 104 H 146 V 178 H 131 V 168 C 126 175.5 119.5 180 111 180 C 97 180 88 169 88 151 Z' />
          <path d='M 162 104 H 178 V 150 C 178 159.5 183.8 166 191 166 C 198.2 166 204 159.5 204 150 V 104 H 220 V 178 H 205 V 168 C 200 175.5 193.5 180 185 180 C 171 180 162 169 162 151 Z' />
          <path d='M 236 104 H 251 V 114 C 254.5 106.5 260.8 102 270 102 C 273 102 275.5 102.5 278 103.5 V 118 C 275.5 117 272.5 116.5 269 116.5 C 258.5 116.5 252 124 252 136 V 178 H 236 Z' />
          <path d='M 288 78 H 304 V 114 C 308.5 106.5 315.5 102 324 102 C 339.5 102 350 116 350 141 C 350 166 339.5 180 324 180 C 315.5 180 308.5 175.5 303.5 168.5 V 178 H 288 Z M 304 141 C 304 156 310.5 166 320.5 166 C 329 166 334 156 334 141 C 334 126 329 116 320.5 116 C 310.5 116 304 126 304 141 Z' />
          <path d='M 366 121 C 369 109 379 102 393 102 C 410 102 420 111 420 128 V 178 H 405 V 169 C 400 176 392 180 383 180 C 369 180 361 170 361 158 C 361 144 372 136 390 134 L 404 132 V 128 C 404 119 399 115 391 115 C 384 115 379.5 118 377.5 123.5 Z M 404 143.5 L 391 145 C 381 146.5 376.5 150.5 376.5 157.5 C 376.5 163.5 381 167.5 387.5 167.5 C 397 167.5 404 161 404 151 Z' />
          <path d='M 436 78 H 452 V 133 L 481 104 H 500 L 467 137 L 508 178 H 489 L 458 147 L 452 153 V 178 H 436 Z' />
          <path d='M 576 145 H 534 C 534.5 159 540.5 167 550 167 C 557 167 562.5 164 565.5 159 L 575.5 166 C 570.5 175 561 180 549 180 C 530 180 518 165 518 141 C 518 117 530 102 548 102 C 566 102 576 117 576 139 Z M 534 134 H 561 C 560.5 121 555.5 114 548 114 C 540 114 535 121 534 134 Z' />
          <path d='M 590 104 H 605 V 114 C 610 106 617.5 102 626 102 C 640 102 648 112 648 129 V 178 H 632 V 131 C 632 120.5 627.5 115.5 620 115.5 C 611.5 115.5 606 122 606 133 V 178 H 590 Z' />
        </g>
      </svg>

      <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 880, gap: 16 }}>
        <div style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.08 }}>{headline}</div>
        <div style={{ fontSize: 24, color: '#F6F4EF' }}>{subtitle}</div>
      </div>
    </div>,
    { ...size }
  );
}
