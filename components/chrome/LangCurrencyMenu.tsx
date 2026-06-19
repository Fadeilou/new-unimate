'use client';

import { useState, useTransition } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Icon } from '@/components/ui';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { CURRENCY_CODES, type CurrencyCode } from '@/lib/currency';
import { localeNames, locales, useRouter, usePathname, type Locale } from '@/lib/i18n/routing';

interface Props {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  /** Desktop variant: plain inline trigger; mobile: bordered button. */
  variant?: 'default' | 'plain';
}

export function LangCurrencyMenu({ open, onToggle, onClose, variant = 'default' }: Props) {
  const t = useTranslations('header');
  const locale = useLocale() as Locale;
  const { currency, setCurrency } = useCurrency();
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();

  const switchLocale = (next: Locale) => {
    startTransition(() => {
      // Locale persists via cookie (next-intl) — same path, new locale.
      router.replace(pathname, { locale: next });
    });
    onClose();
  };

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={onToggle}
        aria-label={t('langCurrency')}
        aria-haspopup="menu"
        aria-expanded={open}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          height: variant === 'plain' ? 40 : 38,
          padding: '0 12px',
          borderRadius: 999,
          border: '1.5px solid var(--border-default)',
          background: 'var(--surface-card)',
          color: 'var(--text-body)',
          cursor: 'pointer',
          fontSize: 13,
          fontWeight: 700,
          fontFamily: 'var(--font-sans)',
        }}
      >
        <Icon name="globe" size={17} color="var(--text-muted)" />
        {locale.toUpperCase()}
        <span style={{ color: 'var(--border-strong)' }}>·</span>
        {currency}
        <Icon name="chevD" size={14} color="var(--text-faint)" />
      </button>
      {open && (
        <div
          role="menu"
          style={{
            position: 'absolute',
            right: 0,
            top: 46,
            width: 220,
            background: 'var(--surface-card)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-lg)',
            border: '1px solid var(--border-subtle)',
            padding: 8,
            zIndex: 60,
          }}
        >
          <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-faint)', padding: '6px 8px 4px' }}>
            {t('language')}
          </div>
          {locales.map((code) => {
            const on = locale === code;
            return (
              <button
                key={code}
                role="menuitemradio"
                aria-checked={on}
                onClick={() => switchLocale(code)}
                style={{
                  display: 'flex',
                  width: '100%',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '9px 10px',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  cursor: 'pointer',
                  background: on ? 'var(--brand-subtle)' : 'transparent',
                  color: on ? 'var(--brand)' : 'var(--text-body)',
                  fontSize: 14,
                  fontWeight: on ? 700 : 500,
                  fontFamily: 'var(--font-sans)',
                }}
              >
                {localeNames[code]}
                {on && <Icon name="check" size={16} color="var(--brand)" />}
              </button>
            );
          })}
          <div style={{ height: 1, background: 'var(--border-subtle)', margin: '6px 4px' }} />
          <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-faint)', padding: '4px 8px' }}>
            {t('currency')}
          </div>
          <div style={{ display: 'flex', gap: 6, padding: '2px 6px 6px' }}>
            {CURRENCY_CODES.map((c: CurrencyCode) => {
              const on = currency === c;
              return (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  style={{
                    flex: 1,
                    height: 38,
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    fontSize: 13,
                    fontWeight: 700,
                    fontFamily: 'var(--font-sans)',
                    border: on ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)',
                    background: on ? 'var(--brand-subtle)' : 'var(--surface-card)',
                    color: on ? 'var(--brand)' : 'var(--text-muted)',
                  }}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
