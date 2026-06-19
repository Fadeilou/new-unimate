// ============================================================
// UniMate — currency conversion & formatting.
// Base currency is GHS (Ghanaian cedi). Edit the `rate` values
// below to update exchange rates — this is the single source.
// ============================================================

export type CurrencyCode = 'GHS' | 'FCFA' | 'USD';

export interface CurrencyDef {
  /** Multiplier applied to a GHS amount to get this currency. */
  rate: number;
  code: CurrencyCode;
  /** Decimal places to display (all integer-only for these markets). */
  dec: number;
}

// >>> EDIT EXCHANGE RATES HERE <<<
export const CURRENCIES: Record<CurrencyCode, CurrencyDef> = {
  GHS: { rate: 1, code: 'GHS', dec: 0 },
  FCFA: { rate: 56, code: 'FCFA', dec: 0 },
  USD: { rate: 0.065, code: 'USD', dec: 0 },
};

export const CURRENCY_CODES = Object.keys(CURRENCIES) as CurrencyCode[];
export const DEFAULT_CURRENCY: CurrencyCode = 'GHS';

/** Insert a thin space (U+2009) as the thousands separator: 2 400. */
export function groupThousands(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export interface FormattedAmount {
  /** Grouped numeric value, e.g. "2 400". */
  value: string;
  /** Currency code, always shown alongside the value. */
  code: CurrencyCode;
}

/** Convert a GHS amount into the target currency and format it. */
export function convert(ghs: number, cur: CurrencyCode = DEFAULT_CURRENCY): FormattedAmount {
  const c = CURRENCIES[cur] ?? CURRENCIES.GHS;
  const v = Math.round(ghs * c.rate);
  return { value: groupThousands(v), code: c.code };
}

export function isCurrencyCode(value: string | null | undefined): value is CurrencyCode {
  return value === 'GHS' || value === 'FCFA' || value === 'USD';
}
