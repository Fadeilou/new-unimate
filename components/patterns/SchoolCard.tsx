'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Badge, GlassChip, Icon, Money, Photo } from '@/components/ui';
import { housingsForSchool, type School } from '@/lib/catalog';

export function SchoolCard({ school }: { school: School }) {
  const t = useTranslations('schools');
  const [hover, setHover] = useState(false);
  const nearby = housingsForSchool(school.id).length;

  return (
    <Link
      href={`/ecoles/${school.slug}`}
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
      <Photo src={school.photo} keyword={school.gallery[0]?.keyword} h={150} tone={school.tone} radius={0}>
        <span style={{ position: 'absolute', left: 10, top: 10, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {school.tags.slice(0, 2).map((tg) => (
            <Badge key={tg} tone="solid" size="sm">{tg}</Badge>
          ))}
        </span>
        <GlassChip right={10} top={10}>
          <Icon name="star" size={13} color="var(--orange-400)" />
          {school.rating}
        </GlassChip>
        <GlassChip left={10} bottom={10}>
          <Icon name="cap" size={13} color="#fff" />
          École
        </GlassChip>
      </Photo>
      <div style={{ padding: 14, display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-strong)', letterSpacing: '-0.01em' }}>{school.name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 4, color: 'var(--text-muted)', fontSize: 13 }}>
          <Icon name="pin" size={15} color="var(--text-muted)" />
          {school.area}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, color: 'var(--text-muted)', fontSize: 12.5 }}>
          <Icon name="home" size={15} color="var(--trust)" />
          {t('nearbyHousing', { count: nearby })}
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 12 }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-faint)', fontWeight: 700 }}>{t('tuitionFrom')}</div>
            <span className="u-amount" style={{ fontSize: 15, fontWeight: 800, color: 'var(--text-strong)' }}>
              <Money ghs={school.monthlyTuition} size={18} />
              <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}> {t('perMonth')}</span>
            </span>
          </div>
          <span style={{ display: 'flex', alignItems: 'center', gap: 3, color: 'var(--brand)', fontWeight: 700, fontSize: 13 }}>
            {t('viewSchool')}
            <Icon name="chevR" size={16} color="var(--brand)" />
          </span>
        </div>
      </div>
    </Link>
  );
}
