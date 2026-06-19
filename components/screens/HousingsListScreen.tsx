'use client';

import { useTranslations } from 'next-intl';
import { SectionLabel } from '@/components/ui';
import { HousingCard } from '@/components/patterns/HousingCard';
import { HOUSINGS } from '@/lib/catalog';

export function HousingsListScreen() {
  const t = useTranslations('housings');

  return (
    <div style={{ paddingBottom: 32 }}>
      <div style={{ background: 'var(--grad-hero)', color: '#fff' }}>
        <div className="um-container" style={{ paddingTop: 28, paddingBottom: 30 }}>
          <h1 style={{ fontSize: 'clamp(24px, 3.4vw, 38px)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.14, textWrap: 'balance' }}>{t('title')}</h1>
          <p style={{ fontSize: 'clamp(14px, 1.4vw, 17px)', opacity: 0.9, marginTop: 10, lineHeight: 1.5, maxWidth: 600 }}>{t('sub')}</p>
        </div>
      </div>

      <div className="um-container" style={{ paddingTop: 18 }}>
        <SectionLabel style={{ marginBottom: 12 }}>{t('count', { count: HOUSINGS.length })}</SectionLabel>
        <div className="um-grid-3">
          {HOUSINGS.map((housing) => (
            <HousingCard key={housing.id} housing={housing} />
          ))}
        </div>
      </div>
    </div>
  );
}
