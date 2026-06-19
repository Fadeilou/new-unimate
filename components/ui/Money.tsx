'use client';

import type { CSSProperties } from 'react';
import { useCurrency } from '@/components/providers/CurrencyProvider';

export interface MoneyProps {
  /** Amount in the base currency (GHS). */
  ghs: number;
  size?: number;
  weight?: number;
  color?: string;
  curStyle?: CSSProperties;
}

// Tabular figures, thin-space grouping, currency code always shown.
export function Money({ ghs, size = 28, weight = 800, color = 'var(--text-strong)', curStyle }: MoneyProps) {
  const { convert } = useCurrency();
  const { value, code } = convert(ghs);
  return (
    <span
      className="u-amount"
      style={{ fontWeight: weight, fontSize: size, letterSpacing: '-0.02em', color, whiteSpace: 'nowrap' }}
    >
      {value}
      <span style={{ fontSize: size * 0.46, fontWeight: 700, marginLeft: 4, color: 'var(--text-muted)', ...curStyle }}>
        {code}
      </span>
    </span>
  );
}
