'use client';

import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { BackHeader } from '@/components/patterns/BackHeader';
import { Link } from '@/lib/i18n/routing';
import { Badge, Banner, Button, Icon } from '@/components/ui';
import { DOCUMENTS } from '@/lib/data';

export function DocumentsScreen() {
  const t = useTranslations('documents');
  const params = useSearchParams();
  const empty = params.get('demo') === 'empty';

  if (empty) {
    return (
      <div style={{ paddingBottom: 28 }}>
        <BackHeader back="/espace" title={t('title')} />
        <div className="um-container" style={{ textAlign: 'center', paddingTop: 48, paddingBottom: 48 }}>
          <div style={{ width: 68, height: 68, borderRadius: 999, margin: '0 auto', display: 'grid', placeItems: 'center', background: 'var(--brand-subtle)' }}>
            <Icon name="doc" size={30} color="var(--brand)" />
          </div>
          <h2 style={{ fontSize: 19, fontWeight: 800, color: 'var(--text-strong)', marginTop: 18 }}>{t('emptyTitle')}</h2>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.55, maxWidth: 320, marginLeft: 'auto', marginRight: 'auto' }}>{t('emptyBody')}</p>
          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'center' }}>
            <Link href="/espace">
              <Button variant="secondary" size="lg">{t('emptyCta')}</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: 28 }}>
      <BackHeader back="/espace" title={t('title')} sub={t('sub')} />
      <div className="um-container" style={{ paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Banner tone="trust" title={t('officialTitle')}>{t('officialBody')}</Banner>
        <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
          {DOCUMENTS.map((d, i) => {
            const ready = d.s === 'ready';
            return (
              <div key={d.n} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14, borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
                <span style={{ width: 42, height: 42, borderRadius: 'var(--radius-sm)', background: ready ? 'var(--success-surface)' : 'var(--surface-sunken)', display: 'grid', placeItems: 'center', flex: 'none' }}>
                  <Icon name="doc" size={20} color={ready ? 'var(--success)' : 'var(--text-faint)'} />
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 700, color: ready ? 'var(--text-strong)' : 'var(--text-faint)' }}>{d.n}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{d.meta}</div>
                </div>
                {ready ? (
                  <button
                    type="button"
                    aria-label={t('download')}
                    style={{ width: 44, height: 44, borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border-default)', background: 'var(--surface-card)', cursor: 'pointer', display: 'grid', placeItems: 'center', flex: 'none' }}
                  >
                    <Icon name="download" size={19} color="var(--brand)" />
                  </button>
                ) : (
                  <Badge tone="warning" dot size="sm">{t('pending')}</Badge>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
