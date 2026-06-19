'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Badge, GlassChip, Icon, Photo } from '@/components/ui';
import { BackHeader } from '@/components/patterns/BackHeader';
import { ARTICLES } from '@/lib/catalog';

export function GuidesScreen() {
  const t = useTranslations('guides');
  const [cat, setCat] = useState(0);
  const cats = [t('filterAll'), t('catVisa'), t('catBudget'), t('catHousing'), t('catLife')];

  const featured = ARTICLES[0]!;

  return (
    <div style={{ paddingBottom: 28 }}>
      <BackHeader back="/" title={t('title')} sub={t('sub')} />

      <div className="um-container" style={{ paddingTop: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="um-split" style={{ alignItems: 'start', gap: 24 }}>
          {/* featured */}
          <Link
            href={`/guides/${featured.slug}`}
            style={{ display: 'block', borderRadius: 'var(--radius-xl)', overflow: 'hidden', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-md)', color: 'inherit' }}
          >
            <Photo
              src={featured.photo}
              keyword={featured.title}
              h={220}
              tone={featured.tone}
              radius={0}
              overlay="linear-gradient(180deg, rgba(6,32,90,0) 42%, rgba(6,32,90,0.58) 100%)"
            >
              <GlassChip left={16} top={16} style={{ background: 'var(--accent)' }}>{t('featured')}</GlassChip>
            </Photo>
            <div style={{ padding: 20 }}>
              <div style={{ fontSize: 'clamp(17px, 2vw, 22px)', fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.01em', lineHeight: 1.25 }}>{featured.title}</div>
              <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.55 }}>{featured.excerpt}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 12, fontSize: 12, color: 'var(--text-faint)', fontWeight: 600 }}>
                <Icon name="clock" size={14} color="var(--text-faint)" />
                {featured.read}
              </div>
            </div>
          </Link>

          {/* category chips + list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="um-noscroll" style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
              {cats.map((c, i) => {
                const on = cat === i;
                return (
                  <button
                    key={c}
                    onClick={() => setCat(i)}
                    aria-pressed={on}
                    style={{ flex: 'none', height: 36, display: 'inline-flex', alignItems: 'center', padding: '0 14px', borderRadius: 999, fontSize: 12.5, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font-sans)', border: on ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: on ? 'var(--brand)' : 'var(--surface-card)', color: on ? '#fff' : 'var(--text-muted)' }}
                  >
                    {c}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {ARTICLES.map((a) => (
                <Link
                  key={a.slug}
                  href={`/guides/${a.slug}`}
                  style={{ display: 'flex', gap: 12, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 10, color: 'inherit' }}
                >
                  <Photo src={a.photo} keyword={a.title} h={80} tone={a.tone} style={{ width: 110, flex: 'none', borderRadius: 'var(--radius-md)' }} />
                  <div style={{ minWidth: 0, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <Badge tone="neutral" size="sm">{a.cat}</Badge>
                    <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)', marginTop: 6, lineHeight: 1.3 }}>{a.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 5 }}>
                      <Icon name="clock" size={13} color="var(--text-faint)" />
                      {a.read}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
