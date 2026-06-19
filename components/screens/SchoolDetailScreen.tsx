'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Badge, Banner, Button, GlassChip, Icon, Money, Photo, SectionLabel, TrustCallout } from '@/components/ui';
import { Stars } from '@/components/patterns/Stars';
import { PriceRow } from '@/components/patterns/PriceSummary';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { housingsForSchool, quoteRegistration, type School } from '@/lib/catalog';

function Bullets({ items, icon = 'check' as const }: { items: string[]; icon?: 'check' | 'star' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {items.map((it) => (
        <div key={it} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <span style={{ flex: 'none', marginTop: 2 }}>
            <Icon name={icon === 'star' ? 'star' : 'checkCircle'} size={17} color="var(--trust)" />
          </span>
          <span style={{ fontSize: 14, color: 'var(--text-body)', lineHeight: 1.45 }}>{it}</span>
        </div>
      ))}
    </div>
  );
}

export function SchoolDetailScreen({ school }: { school: School }) {
  const t = useTranslations('school');
  const tn = useTranslations('nav');
  const { convert } = useCurrency();
  const params = useSearchParams();
  const [active, setActive] = useState(0);

  const budget = Number(params.get('budget')) || 0;
  const months = Number(params.get('months')) || 3;
  const sim = budget > 0;

  const nearby = housingsForSchool(school.id);
  const quote = quoteRegistration(school, months);
  const schoolCost = quote.tuitionEstimate + quote.total;
  const remaining = budget - schoolCost;
  const ranked = nearby
    .map((n) => ({ ...n, totalRent: n.housing.monthlyRent * months, fits: n.housing.monthlyRent * months <= remaining }))
    .sort((a, b) => Number(b.fits) - Number(a.fits) || a.link.distanceMin - b.link.distanceMin);
  const affordableCount = ranked.filter((r) => r.fits).length;

  const enrollHref = `/inscription?ecole=${school.slug}${sim ? `&months=${months}` : ''}`;
  const cover = school.gallery[active] ?? { src: school.photo, keyword: school.gallery[0]?.keyword };

  return (
    <div style={{ paddingBottom: 32 }}>
      {/* GALLERY */}
      <div style={{ background: 'var(--surface-card)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="um-container" style={{ paddingTop: 14, paddingBottom: 16 }}>
          <Link href="/ecoles" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 700, color: 'var(--brand)', marginBottom: 12 }}>
            <Icon name="chevL" size={16} color="var(--brand)" />
            {tn('schools')}
          </Link>
          <Photo src={cover.src} keyword={cover.keyword} h={300} tone={school.tone} radius="var(--radius-xl)">
            <span style={{ position: 'absolute', left: 14, top: 14, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {school.tags.map((tg) => (
                <Badge key={tg} tone="solid" size="sm">{tg}</Badge>
              ))}
            </span>
            <GlassChip left={14} bottom={14}>
              <Icon name="cap" size={14} color="#fff" />
              École de langue · {school.area}
            </GlassChip>
          </Photo>
          <div className="um-noscroll" style={{ display: 'flex', gap: 8, marginTop: 10, overflowX: 'auto' }}>
            {school.gallery.map((g, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Photo ${i + 1}`}
                onClick={() => setActive(i)}
                style={{ flex: 'none', width: 88, height: 60, padding: 0, borderRadius: 'var(--radius-sm)', overflow: 'hidden', cursor: 'pointer', border: i === active ? '2px solid var(--brand)' : '2px solid transparent', background: 'none' }}
              >
                <Photo src={g.src} keyword={g.keyword} h={56} tone={school.tone} radius={0} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="um-container um-split-detail" style={{ paddingTop: 18 }}>
        {/* MAIN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, minWidth: 0 }}>
          <div>
            <h1 style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-strong)' }}>{school.name}</h1>
            <p style={{ fontSize: 15, color: 'var(--text-muted)', marginTop: 6, fontStyle: 'italic' }}>{school.tagline}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 10, flexWrap: 'wrap' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--text-muted)', fontSize: 14 }}>
                <Icon name="pin" size={16} color="var(--text-muted)" />{school.area}, {school.city}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Stars n={Math.round(school.rating)} size={15} />
                <span style={{ fontWeight: 800, color: 'var(--text-strong)', fontSize: 14 }}>{school.rating}</span>
                <span style={{ fontSize: 12.5, color: 'var(--text-faint)' }}>· {t('reviewsCount', { count: school.reviews })}</span>
              </span>
              {school.established && <Badge tone="neutral" size="sm">{t('established', { year: school.established })}</Badge>}
            </div>
          </div>

          {sim && (
            <div>
              <Banner tone="trust" title={t('simBanner')}>
                {t('simBannerBody', { budget: `${convert(budget).value} ${convert(budget).code}`, months })}
              </Banner>
              <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: '8px 14px', marginTop: 12 }}>
                <SectionLabel style={{ margin: '8px 0 2px' }}>{t('simBreakdown')}</SectionLabel>
                <PriceRow k={t('simSchoolCost', { months })} v={schoolCost} />
                <PriceRow k={t('simRemaining')} v={Math.max(0, remaining)} strong />
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 0 6px', color: affordableCount ? 'var(--trust-ink)' : 'var(--amber-600)', fontSize: 13.5, fontWeight: 700 }}>
                  <Icon name={affordableCount ? 'checkCircle' : 'info'} size={17} color={affordableCount ? 'var(--trust)' : 'var(--warning)'} />
                  {t('simHousingCount', { count: affordableCount })}
                </div>
              </div>
            </div>
          )}

          <Section title={t('overview')}>
            <p style={{ fontSize: 15, color: 'var(--text-body)', lineHeight: 1.6 }}>{school.description}</p>
            <div style={{ marginTop: 14 }}><Bullets items={school.highlights} icon="star" /></div>
          </Section>

          <Section title={t('programs')}>
            <div className="um-grid-2">
              {school.programs.map((p) => (
                <div key={p.name} style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', padding: 14 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)' }}>{p.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 3 }}>{p.focus}</div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 8, fontSize: 12, color: 'var(--text-faint)', fontWeight: 600 }}>
                    <Icon name="clock" size={13} color="var(--text-faint)" />{p.duration}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section title={t('pedagogy')}>
            <p style={{ fontSize: 14.5, color: 'var(--text-body)', lineHeight: 1.6 }}>{school.pedagogy}</p>
          </Section>

          <div className="um-grid-2">
            <Section title={t('values')}><Bullets items={school.values} /></Section>
            <Section title={t('activities')}><Bullets items={school.activities} /></Section>
          </div>

          <Section title={t('gallery')}>
            <div className="um-grid-3">
              {school.gallery.slice(0, 6).map((g, i) => (
                <Photo key={i} src={g.src} keyword={g.keyword} h={120} tone={school.tone} radius="var(--radius-md)">
                  {g.type === 'video' && (
                    <span style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
                      <Icon name="play" size={34} color="#fff" />
                    </span>
                  )}
                </Photo>
              ))}
            </div>
          </Section>

          {/* NEARBY HOUSING */}
          <Section title={t('nearbyHousing')} sub={t('nearbyHousingSub')}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {ranked.map(({ housing, link, fits }) => (
                <Link
                  key={housing.id}
                  href={`/logements/${housing.slug}`}
                  style={{ display: 'flex', gap: 12, alignItems: 'center', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 10, color: 'inherit' }}
                >
                  <Photo src={housing.photo} keyword={housing.gallery[0]?.keyword} h={64} tone={housing.tone} style={{ width: 84, flex: 'none', borderRadius: 'var(--radius-md)' }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)' }}>{housing.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>
                      <Icon name="walk" size={14} color="var(--text-muted)" />{link.distanceLabel}
                    </div>
                    <div style={{ marginTop: 4 }}>
                      <Money ghs={housing.monthlyRent} size={15} weight={700} />
                      <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}> {t('perMonth')}</span>
                    </div>
                  </div>
                  {sim && (
                    <Badge tone={fits ? 'trust' : 'neutral'} dot size="sm">
                      {fits ? t('withinBudget') : t('outsideBudget')}
                    </Badge>
                  )}
                  <Icon name="chevR" size={18} color="var(--text-faint)" />
                </Link>
              ))}
            </div>
            <div style={{ marginTop: 12 }}>
              <Link href="/logements" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--brand)', fontWeight: 700, fontSize: 14 }}>
                {t('allHousing')}<Icon name="chevR" size={16} color="var(--brand)" />
              </Link>
            </div>
          </Section>
        </div>

        {/* RAIL */}
        <aside className="um-rail" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', padding: 18 }}>
            <PriceRow k={t('tuitionLabel')} v={school.monthlyTuition} />
            <div style={{ marginTop: -6, marginBottom: 4, fontSize: 11.5, color: 'var(--text-faint)', textAlign: 'right' }}>{t('perMonth')}</div>
            <PriceRow k={t('registrationLabel')} v={school.registrationFee} />
            <Link href={enrollHref} style={{ display: 'block', marginTop: 14 }}>
              <Button variant="accent" size="lg" block iconRight={<Icon name="arrowR" size={19} color="#fff" />}>
                {t('enroll')}
              </Button>
            </Link>
          </div>
          <TrustCallout icon="lock" title="Caution conservée en séquestre">Jamais versée directement au propriétaire.</TrustCallout>
          <TrustCallout icon="refund" title="Garantie visa 100 %" emphasis>Refus de visa = remboursement intégral.</TrustCallout>
        </aside>
      </div>
    </div>
  );
}

function Section({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section>
      <SectionLabel style={{ marginBottom: sub ? 4 : 12 }}>{title}</SectionLabel>
      {sub && <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>{sub}</p>}
      {children}
    </section>
  );
}
