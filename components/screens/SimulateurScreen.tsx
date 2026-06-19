'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/lib/i18n/routing';
import { Banner, Button, Icon, Money, SectionLabel, Select, type IconName } from '@/components/ui';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { countViablePairings } from '@/lib/simulator';

const MIN = 1200;
const MAX = 6000;

export function SimulateurScreen() {
  const t = useTranslations('simulator');
  const tt = useTranslations('trust');
  const tc = useTranslations('common');
  const { convert, currency } = useCurrency();
  const router = useRouter();

  const [budget, setBudget] = useState(2400);
  const [months, setMonths] = useState(3);
  const [city, setCity] = useState('accra');

  const fits = countViablePairings({ budget, months });

  const reassure: [IconName, string][] = [
    ['shieldCheck', tt('visa')],
    ['lock', tt('escrow')],
  ];

  return (
    <div style={{ paddingBottom: 24 }}>
      {/* brand hero */}
      <div style={{ background: 'var(--grad-hero)', color: '#fff', padding: '20px 0 26px' }}>
        <div className="um-container-narrow">
          <SectionLabel style={{ color: 'rgba(255,255,255,0.8)' }}>{t('step')}</SectionLabel>
          <h1 style={{ fontSize: 'clamp(26px, 4vw, 34px)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.15, marginTop: 6 }}>{t('title')}</h1>
          <p style={{ fontSize: 'clamp(14px, 1.4vw, 16px)', opacity: 0.88, marginTop: 8, lineHeight: 1.5, maxWidth: 520 }}>{t('sub')}</p>
        </div>
      </div>

      <div className="um-container-narrow" style={{ marginTop: -16 }}>
        <div style={{ background: 'var(--surface-card)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-subtle)', padding: 24 }}>
          <SectionLabel>{t('amount')}</SectionLabel>
          <div style={{ marginTop: 10 }}>
            <Money ghs={budget} size={44} />
          </div>
          <input
            type="range"
            min={MIN}
            max={MAX}
            step={50}
            value={budget}
            aria-label={t('amount')}
            onChange={(e) => setBudget(Number(e.target.value))}
            style={{ width: '100%', marginTop: 16, accentColor: 'var(--accent)' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-faint)', fontWeight: 700 }}>
            <span>{convert(MIN).value}</span>
            <span>{convert(MAX).value} {currency}</span>
          </div>

          <SectionLabel style={{ marginTop: 22 }}>{t('duration')}</SectionLabel>
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            {[3, 6, 12].map((m) => {
              const on = months === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMonths(m)}
                  aria-pressed={on}
                  style={{
                    flex: 1,
                    minHeight: 48,
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    fontWeight: 700,
                    fontSize: 14,
                    fontFamily: 'var(--font-sans)',
                    border: on ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)',
                    background: on ? 'var(--brand-subtle)' : 'var(--surface-card)',
                    color: on ? 'var(--brand)' : 'var(--text-muted)',
                  }}
                >
                  {m} {tc('months')}
                </button>
              );
            })}
          </div>

          <div style={{ marginTop: 20 }}>
            <Select
              label={t('city')}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              options={[
                { value: 'accra', label: t('cityAccra') },
                { value: 'tema', label: t('cityTema') },
              ]}
            />
          </div>

          {/* live preview */}
          <div style={{ marginTop: 18 }}>
            <Banner tone={fits ? 'success' : 'warning'}>{t('fitsPairs', { count: fits })}</Banner>
          </div>

          <div style={{ marginTop: 18 }}>
            <Button
              variant="accent"
              size="lg"
              block
              iconRight={<Icon name="arrowR" size={20} color="#fff" />}
              onClick={() => router.push(`/resultats?budget=${budget}&months=${months}`)}
            >
              {t('ctaResults')}
            </Button>
          </div>
        </div>

        {/* reassurance tiles */}
        <div style={{ display: 'flex', gap: 8, margin: '16px 0 4px' }}>
          {reassure.map(([ic, tx]) => (
            <div
              key={tx}
              style={{ flex: 1, display: 'flex', gap: 8, padding: 12, borderRadius: 'var(--radius-md)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-xs)' }}
            >
              <Icon name={ic} size={18} color="var(--trust)" style={{ marginTop: 1 }} />
              <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-body)', lineHeight: 1.35 }}>{tx}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
