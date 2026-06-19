'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/lib/i18n/routing';
import { Badge, Button, GlassChip, Icon, Photo, SectionLabel } from '@/components/ui';
import { Stars } from '@/components/patterns/Stars';
import { StateBlock } from '@/components/patterns/StateBlock';
import { PackCardSkeleton } from '@/components/patterns/PackCardSkeleton';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { runSimulation, type SimResult } from '@/lib/simulator';

function SimCard({ result, budget, months }: { result: SimResult; budget: number; months: number }) {
  const t = useTranslations('results');
  const { school, housings } = result;
  const shown = housings.slice(0, 4);
  const extra = housings.length - shown.length;

  return (
    <Link
      href={`/ecoles/${school.slug}?budget=${budget}&months=${months}`}
      style={{ display: 'flex', flexDirection: 'column', background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-subtle)', overflow: 'hidden', color: 'inherit' }}
    >
      <Photo src={school.photo} keyword={school.gallery[0]?.keyword} h={150} tone={school.tone} radius={0}>
        <span style={{ position: 'absolute', left: 10, top: 10, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {school.tags.slice(0, 2).map((tg) => <Badge key={tg} tone="solid" size="sm">{tg}</Badge>)}
        </span>
        <GlassChip right={10} top={10}><Icon name="star" size={13} color="var(--orange-400)" />{school.rating}</GlassChip>
        <GlassChip left={10} bottom={10}><Icon name="cap" size={13} color="#fff" />École de langue</GlassChip>
      </Photo>
      <div style={{ padding: 14 }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-strong)', letterSpacing: '-0.01em' }}>{school.name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 4, color: 'var(--text-muted)', fontSize: 13 }}>
          <Icon name="pin" size={15} color="var(--text-muted)" />{school.area}
          <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Stars n={Math.round(school.rating)} size={12} />
          </span>
        </div>

        {/* Housing pairings — schools paired with the housings that fit */}
        <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>{t('housingLabel')}</span>
            <Badge tone="trust" dot size="sm">{t('housingCount', { count: housings.length })}</Badge>
          </div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            {shown.map((h) => (
              <span key={h.housing.id} style={{ width: 48, height: 40, borderRadius: 'var(--radius-sm)', overflow: 'hidden', flex: 'none' }}>
                <Photo src={h.housing.photo} keyword={h.housing.gallery[0]?.keyword} h={40} tone={h.housing.tone} radius={0} />
              </span>
            ))}
            {extra > 0 && (
              <span style={{ width: 48, height: 40, borderRadius: 'var(--radius-sm)', flex: 'none', background: 'var(--surface-sunken)', display: 'grid', placeItems: 'center', fontSize: 13, fontWeight: 800, color: 'var(--brand)' }}>
                {t('moreHousing', { count: extra })}
              </span>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', marginTop: 12, color: 'var(--brand)', fontWeight: 700, fontSize: 13.5 }}>
          {t('viewDetails')}<Icon name="chevR" size={16} color="var(--brand)" />
        </div>
      </div>
    </Link>
  );
}

export function ResultsScreen() {
  const t = useTranslations('results');
  const params = useSearchParams();
  const router = useRouter();
  const { convert } = useCurrency();

  const budget = Number(params.get('budget')) || 2400;
  const months = Number(params.get('months')) || 3;

  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState<SimResult[]>([]);

  useEffect(() => {
    setLoading(true);
    const id = setTimeout(() => {
      setResults(runSimulation({ budget, months }));
      setLoading(false);
    }, 700);
    return () => clearTimeout(id);
  }, [budget, months]);

  const b = convert(budget);

  return (
    <div style={{ paddingBottom: 32 }}>
      <div style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="um-container" style={{ display: 'flex', alignItems: 'center', gap: 12, paddingTop: 14, paddingBottom: 12 }}>
          <Link href="/simulateur" aria-label={t('adjust')} style={{ width: 38, height: 38, borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border-default)', background: 'var(--surface-card)', display: 'grid', placeItems: 'center', flex: 'none' }}>
            <Icon name="chevL" size={20} color="var(--text-strong)" />
          </Link>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.01em' }}>{t('title')}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{t('sub', { budget: `${b.value} ${b.code}`, months })}</div>
          </div>
          <Link href="/simulateur" className="um-only-desktop">
            <Button variant="secondary" size="sm" iconLeft={<Icon name="sliders" size={16} color="var(--brand)" />}>{t('adjust')}</Button>
          </Link>
        </div>
      </div>

      <div className="um-container" style={{ paddingTop: 16 }}>
        {loading ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, color: 'var(--text-muted)', fontSize: 13.5, fontWeight: 600 }}>
              <span style={{ width: 18, height: 18, borderRadius: 999, border: '2.5px solid var(--border-default)', borderTopColor: 'var(--brand)', display: 'block', animation: 'umspin 0.7s linear infinite' }} />
              {t('loading')}
            </div>
            <div className="um-grid-3">{[0, 1, 2].map((i) => <PackCardSkeleton key={i} />)}</div>
          </>
        ) : results.length === 0 ? (
          <StateBlock icon="search" tone={{ bg: 'var(--brand-subtle)', fg: 'var(--brand)' }} title={t('emptyTitle')} sub={t('emptySub')} cta={t('emptyCta')} onCta={() => router.push('/simulateur')} />
        ) : (
          <>
            <SectionLabel style={{ marginBottom: 12 }}>{t('found', { count: results.length })}</SectionLabel>
            <div className="um-grid-3">
              {results.map((r) => <SimCard key={r.school.id} result={r} budget={budget} months={months} />)}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', marginTop: 18, color: 'var(--trust-ink)', fontSize: 12.5, fontWeight: 700 }}>
              <Icon name="shieldCheck" size={16} color="var(--trust)" />{t('allVerified')}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
