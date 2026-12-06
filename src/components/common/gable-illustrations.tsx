import type { PropertyType } from '@/lib/lead-schema';

/** Minimal flat gabled house silhouettes built from the symbol's 45° roof geometry. */
export function PropertyGableIcon({ type, active = false }: { type: PropertyType; active?: boolean }) {
  const mainFill = active ? '#133C3B' : '#133C3B';
  const accentFill = '#D97724';

  if (type === 'apartment') {
    return (
      <svg viewBox='0 0 48 48' className='h-10 w-10' aria-hidden='true'>
        <path d='M10 18 L24 6 L38 18 V42 H10 Z' fill={mainFill} opacity='0.14' />
        <path d='M10 18 L24 6 L38 18 V42 H10 Z' fill='none' stroke={mainFill} strokeWidth='2' />
        <rect x='17' y='21' width='6' height='6' fill={accentFill} />
        <rect x='26' y='21' width='6' height='6' fill={mainFill} />
        <rect x='17' y='31' width='6' height='6' fill={mainFill} />
        <rect x='26' y='31' width='6' height='6' fill={mainFill} />
      </svg>
    );
  }

  if (type === 'house') {
    return (
      <svg viewBox='0 0 48 48' className='h-10 w-10' aria-hidden='true'>
        <path d='M8 24 L24 8 L40 24 V42 H8 Z' fill={mainFill} opacity='0.14' />
        <path d='M8 24 L24 8 L40 24 V42 H8 Z' fill='none' stroke={mainFill} strokeWidth='2' />
        <path d='M20 42 L22 28 H26 L28 42 Z' fill={mainFill} />
        <circle cx='24' cy='19' r='3' fill={accentFill} />
      </svg>
    );
  }

  if (type === 'multiUnit') {
    return (
      <svg viewBox='0 0 48 48' className='h-10 w-10' aria-hidden='true'>
        <path d='M6 20 L18 8 L30 20 V42 H6 Z' fill={mainFill} opacity='0.14' />
        <path d='M24 14 L33 6 L42 14 V42 H24 Z' fill={mainFill} opacity='0.22' />
        <path d='M6 20 L18 8 L24 14 L33 6 L42 14 V42 H6 Z' fill='none' stroke={mainFill} strokeWidth='2' />
        <circle cx='33' cy='17' r='2.5' fill={accentFill} />
        <rect x='14' y='25' width='5' height='6' fill={mainFill} />
        <rect x='30' y='25' width='5' height='6' fill={mainFill} />
      </svg>
    );
  }

  return (
    <svg viewBox='0 0 48 48' className='h-10 w-10' aria-hidden='true'>
      <path d='M8 18 L24 6 L40 18 V42 H8 Z' fill={mainFill} opacity='0.14' />
      <path d='M8 18 L24 6 L40 18 V42 H8 Z' fill='none' stroke={mainFill} strokeWidth='2' />
      <rect x='13' y='30' width='22' height='12' fill={mainFill} opacity='0.28' />
      <line x1='8' y1='30' x2='40' y2='30' stroke={mainFill} strokeWidth='2' />
      <circle cx='24' cy='18' r='3' fill={accentFill} />
    </svg>
  );
}

/** Architectural step glyph derived from the symbol gable & rising floors. */
export function ProcessGableGlyph({ index }: { index: number }) {
  return (
    <svg viewBox='0 0 40 40' className='h-8 w-8' aria-hidden='true'>
      <path d='M6 18 L20 6 L34 18 V34 H6 Z' fill='none' stroke='currentColor' strokeWidth='2' />
      <circle cx='20' cy='17' r='2.5' fill='#D97724' />
      {index >= 1 && <line x1='12' y1='24' x2='28' y2='24' stroke='currentColor' strokeWidth='2' />}
      {index >= 2 && <line x1='12' y1='29' x2='28' y2='29' stroke='currentColor' strokeWidth='2' />}
      {index >= 3 && <path d='M16 34 L18 24 H22 L24 34 Z' fill='#D97724' />}
    </svg>
  );
}
