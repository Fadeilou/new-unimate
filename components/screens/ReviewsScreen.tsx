'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Avatar, Badge, Button, Photo } from '@/components/ui';
import { BackHeader } from '@/components/patterns/BackHeader';
import { Stars } from '@/components/patterns/Stars';
import { PHOTOS, RATING_DISTRIBUTION, REVIEWS } from '@/lib/data';

export function ReviewsScreen() {
  const t = useTranslations('reviews');
  const [filter, setFilter] = useState(0);
  const filters = [t('filterAll'), t('filterFr'), t('filterPt'), t('filterPhoto'), t('filter5')];

  return (
    <div style={{ paddingBottom: 28 }}>
      <BackHeader back="/" title={t('title')} sub={t('sub')} />

      <div className="um-container" style={{ paddingTop: 20, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* rating summary */}
        <div style={{ display: 'flex', gap: 20, alignItems: 'center', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 20 }}>
          <div style={{ textAlign: 'center', flex: 'none' }}>
            <div className="u-amount" style={{ fontSize: 44, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em', lineHeight: 1 }}>4,8</div>
            <div style={{ marginTop: 6 }}><Stars n={5} size={14} /></div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 5 }}>{t('reviewsCount')}</div>
          </div>
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {RATING_DISTRIBUTION.map(([star, pct]) => (
              <div key={star} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', width: 12 }}>{star}</span>
                <span style={{ flex: 1, height: 7, borderRadius: 999, background: 'var(--surface-sunken)', overflow: 'hidden' }}>
                  <span style={{ display: 'block', width: `${pct}%`, height: '100%', background: 'var(--orange-400)', borderRadius: 999 }} />
                </span>
                <span style={{ fontSize: 12, color: 'var(--text-faint)', width: 32, textAlign: 'right' }}>{pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* filter chips */}
        <div className="um-noscroll" style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
          {filters.map((c, i) => {
            const on = filter === i;
            return (
              <button
                key={c}
                onClick={() => setFilter(i)}
                aria-pressed={on}
                style={{ flex: 'none', height: 36, display: 'inline-flex', alignItems: 'center', padding: '0 14px', borderRadius: 999, fontSize: 12.5, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font-sans)', border: on ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: on ? 'var(--brand)' : 'var(--surface-card)', color: on ? '#fff' : 'var(--text-muted)' }}
              >
                {c}
              </button>
            );
          })}
        </div>

        {/* review grid */}
        <div className="um-grid-3">
          {REVIEWS.map((r) => (
            <div key={r.name} style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
              {r.photo && <Photo src={PHOTOS[r.photo].src} keyword={PHOTOS[r.photo].keyword} h={150} tone="warm" radius={0} />}
              <div style={{ padding: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <Avatar name={r.name} size="md" />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)' }}>{r.name}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{r.route} · {r.months}</div>
                  </div>
                  <Badge tone="success" dot size="sm">{t('verified')}</Badge>
                </div>
                <Stars n={r.rating} />
                <p style={{ fontSize: 14, color: 'var(--text-body)', lineHeight: 1.55, marginTop: 8 }}>« {r.text} »</p>
                <div style={{ fontSize: 11.5, color: 'var(--text-faint)', marginTop: 8 }}>{r.date}</div>
              </div>
            </div>
          ))}
        </div>

        <Button variant="accent" size="lg" block>{t('seeAll')}</Button>
      </div>
    </div>
  );
}
