'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Badge, GlassChip, Icon, Money, Photo } from '@/components/ui';
import type { Housing } from '@/lib/catalog';

export function HousingCard({ housing }: { housing: Housing }) {
  const t = useTranslations('housings');
  const [hover, setHover] = useState(false);

  return (
    <Link
      href={`/logements/${housing.slug}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--surface-card)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: hover ? 'var(--shadow-lg)' : 'var(--shadow-md)',
        border: '1px solid var(--border-subtle)',
        overflow: 'hidden',
        transform: hover ? 'translateY(-2px)' : 'none',
        transition: 'transform var(--dur-base) var(--ease-standard), box-shadow var(--dur-base)',
        color: 'inherit',
      }}
    >
      <Photo src={housing.photo} keyword={housing.gallery[0]?.keyword} h={150} tone={housing.tone} radius={0}>
        <span style={{ position: 'absolute', left: 10, top: 10, display: 'flex', gap: 6 }}>
          <Badge tone="neutral" size="sm">{housing.type}</Badge>
        </span>
        {housing.verified && (
          <GlassChip right={10} top={10}>
            <Icon name="shieldCheck" size={13} color="#fff" />
            {t('verified')}
          </GlassChip>
        )}
        <GlassChip left={10} bottom={10}>
          <Icon name="home" size={13} color="#fff" />
          {t('nearSchools', { count: housing.schools.length })}
        </GlassChip>
      </Photo>
      <div style={{ padding: 14, display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--text-strong)', letterSpacing: '-0.01em' }}>{housing.name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 4, color: 'var(--text-muted)', fontSize: 13 }}>
          <Icon name="pin" size={15} color="var(--text-muted)" />
          {housing.area}
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 12 }}>
          <div>
            <span className="u-amount" style={{ fontSize: 15, fontWeight: 800, color: 'var(--text-strong)' }}>
              <Money ghs={housing.monthlyRent} size={18} />
              <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}> {t('perMonth')}</span>
            </span>
          </div>
          <span style={{ display: 'flex', alignItems: 'center', gap: 3, color: 'var(--brand)', fontWeight: 700, fontSize: 13 }}>
            {t('viewHousing')}
            <Icon name="chevR" size={16} color="var(--brand)" />
          </span>
        </div>
      </div>
    </Link>
  );
}
