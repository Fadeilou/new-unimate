'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { SectionLabel } from '@/components/ui';
import { SchoolCard } from '@/components/patterns/SchoolCard';
import { SCHOOLS } from '@/lib/catalog';

export function SchoolsListScreen() {
  const t = useTranslations('schools');
  const [active, setActive] = useState(0);

  const areas = Array.from(new Set(SCHOOLS.map((s) => s.area)));
  const chips = [t('filterAll'), ...areas.slice(0, 4)];
  const filtered = active === 0 ? SCHOOLS : SCHOOLS.filter((s) => s.area === chips[active]);

  return (
    <div style={{ paddingBottom: 32 }}>
      <div style={{ background: 'var(--grad-hero)', color: '#fff' }}>
        <div className="um-container" style={{ paddingTop: 28, paddingBottom: 30 }}>
          <h1 style={{ fontSize: 'clamp(24px, 3.4vw, 38px)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.14, textWrap: 'balance' }}>{t('title')}</h1>
          <p style={{ fontSize: 'clamp(14px, 1.4vw, 17px)', opacity: 0.9, marginTop: 10, lineHeight: 1.5, maxWidth: 600 }}>{t('sub')}</p>
        </div>
      </div>

      <div className="um-container" style={{ paddingTop: 18 }}>
        <SectionLabel style={{ marginBottom: 12 }}>{t('count', { count: SCHOOLS.length })}</SectionLabel>

        <div className="um-noscroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 16 }}>
          {chips.map((c, i) => {
            const on = active === i;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={on}
                style={{ flex: 'none', height: 36, display: 'inline-flex', alignItems: 'center', padding: '0 14px', borderRadius: 999, fontSize: 12.5, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font-sans)', border: on ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: on ? 'var(--brand)' : 'var(--surface-card)', color: on ? '#fff' : 'var(--text-muted)' }}
              >
                {c}
              </button>
            );
          })}
        </div>

        <div className="um-grid-3">
          {filtered.map((school) => (
            <SchoolCard key={school.id} school={school} />
          ))}
        </div>
      </div>
    </div>
  );
}
