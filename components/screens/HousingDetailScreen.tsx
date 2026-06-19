'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Badge, Button, GlassChip, Icon, Money, Photo, SectionLabel, TrustCallout } from '@/components/ui';
import { Stars } from '@/components/patterns/Stars';
import { schoolsForHousing, type Housing } from '@/lib/catalog';

function Bullets({ items }: { items: string[] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {items.map((it) => (
        <div key={it} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <span style={{ flex: 'none', marginTop: 2 }}>
            <Icon name="checkCircle" size={17} color="var(--trust)" />
          </span>
          <span style={{ fontSize: 14, color: 'var(--text-body)', lineHeight: 1.45 }}>{it}</span>
        </div>
      ))}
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

export function HousingDetailScreen({ housing }: { housing: Housing }) {
  const t = useTranslations('housing');
  const tn = useTranslations('nav');
  const [active, setActive] = useState(0);

  const nearby = schoolsForHousing(housing);
  const nearestSlug = nearby[0]?.school.slug;
  const interestedHref = nearestSlug ? `/inscription?ecole=${nearestSlug}&housing=${housing.slug}` : '/ecoles';
  const cover = housing.gallery[active] ?? { src: housing.photo, keyword: housing.gallery[0]?.keyword };

  return (
    <div style={{ paddingBottom: 32 }}>
      {/* GALLERY */}
      <div style={{ background: 'var(--surface-card)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="um-container" style={{ paddingTop: 14, paddingBottom: 16 }}>
          <Link href="/logements" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 700, color: 'var(--brand)', marginBottom: 12 }}>
            <Icon name="chevL" size={16} color="var(--brand)" />
            {tn('housings')}
          </Link>
          <Photo src={cover.src} keyword={cover.keyword} h={300} tone={housing.tone} radius="var(--radius-xl)">
            <span style={{ position: 'absolute', left: 14, top: 14, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {housing.tags.map((tg) => (
                <Badge key={tg} tone="solid" size="sm">{tg}</Badge>
              ))}
            </span>
            <GlassChip left={14} bottom={14}>
              <Icon name="home" size={14} color="#fff" />
              {housing.type} · {housing.area}
            </GlassChip>
          </Photo>
          <div className="um-noscroll" style={{ display: 'flex', gap: 8, marginTop: 10, overflowX: 'auto' }}>
            {housing.gallery.map((g, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Photo ${i + 1}`}
                onClick={() => setActive(i)}
                style={{ flex: 'none', width: 88, height: 60, padding: 0, borderRadius: 'var(--radius-sm)', overflow: 'hidden', cursor: 'pointer', border: i === active ? '2px solid var(--brand)' : '2px solid transparent', background: 'none' }}
              >
                <Photo src={g.src} keyword={g.keyword} h={56} tone={housing.tone} radius={0} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="um-container um-split-detail" style={{ paddingTop: 18 }}>
        {/* MAIN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, minWidth: 0 }}>
          <div>
            <Badge tone="neutral" size="sm">{housing.type}</Badge>
            <h1 style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-strong)', marginTop: 8 }}>{housing.name}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 10, flexWrap: 'wrap' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--text-muted)', fontSize: 14 }}>
                <Icon name="pin" size={16} color="var(--text-muted)" />{housing.area}, {housing.city}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Stars n={Math.round(housing.rating)} size={15} />
                <span style={{ fontWeight: 800, color: 'var(--text-strong)', fontSize: 14 }}>{housing.rating}</span>
                <span style={{ fontSize: 12.5, color: 'var(--text-faint)' }}>· {t('reviewsCount', { count: housing.reviews })}</span>
              </span>
              <Badge tone={housing.furnished ? 'trust' : 'neutral'} dot size="sm">
                {housing.furnished ? t('furnished') : t('unfurnished')}
              </Badge>
            </div>
          </div>

          <Section title={t('overview')}>
            <p style={{ fontSize: 15, color: 'var(--text-body)', lineHeight: 1.6 }}>{housing.description}</p>
          </Section>

          <Section title={t('amenities')}>
            <Bullets items={housing.amenities} />
          </Section>

          <Section title={t('gallery')}>
            <div className="um-grid-3">
              {housing.gallery.slice(0, 6).map((g, i) => (
                <Photo key={i} src={g.src} keyword={g.keyword} h={120} tone={housing.tone} radius="var(--radius-md)">
                  {g.type === 'video' && (
                    <span style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
                      <Icon name="play" size={34} color="#fff" />
                    </span>
                  )}
                </Photo>
              ))}
            </div>
          </Section>

          <Section title={t('location')}>
            <Photo keyword={`Carte · ${housing.area}`} h={130} tone="slate" radius="var(--radius-md)">
              <span style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
                <Icon name="pin" size={30} color="var(--accent)" />
              </span>
              <GlassChip left={12} bottom={12}>
                <Icon name="map" size={13} color="#fff" />
                {housing.area}, {housing.city}
              </GlassChip>
            </Photo>
          </Section>

          {/* NEARBY SCHOOLS */}
          <Section title={t('nearbySchools')} sub={t('nearbySchoolsSub')}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {nearby.map(({ school, link }) => (
                <Link
                  key={school.id}
                  href={`/ecoles/${school.slug}`}
                  style={{ display: 'flex', gap: 12, alignItems: 'center', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 10, color: 'inherit' }}
                >
                  <Photo src={school.photo} keyword={school.gallery[0]?.keyword} h={64} tone={school.tone} style={{ width: 84, flex: 'none', borderRadius: 'var(--radius-md)' }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)' }}>{school.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4 }}>
                      <Icon name="walk" size={14} color="var(--text-muted)" />
                      {t('distanceTo', { dist: link.distanceLabel, school: school.area })}
                    </div>
                  </div>
                  <Icon name="chevR" size={18} color="var(--text-faint)" />
                </Link>
              ))}
            </div>
          </Section>
        </div>

        {/* RAIL */}
        <aside className="um-rail" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', padding: 18 }}>
            <SectionLabel>{t('rentLabel')}</SectionLabel>
            <div style={{ marginTop: 4 }}>
              <Money ghs={housing.monthlyRent} size={28} />
              <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}> {t('perMonth')}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
              <Spec label={t('typeLabel')} value={housing.type} />
              <Spec label={t('capacityLabel')} value={t('capacityValue', { count: housing.capacity })} />
              <Spec label={t('furnished')} value={housing.furnished ? t('furnished') : t('unfurnished')} />
            </div>
            <Link href={interestedHref} style={{ display: 'block', marginTop: 16 }}>
              <Button variant="accent" size="lg" block iconRight={<Icon name="arrowR" size={19} color="#fff" />}>
                {t('interested')}
              </Button>
            </Link>
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 10, lineHeight: 1.45 }}>{t('interestedHint')}</p>
          </div>
          <TrustCallout icon="check" title={t('verifiedTitle')} emphasis>{t('verifiedBody')}</TrustCallout>
          <TrustCallout icon="lock" title="Caution conservée en séquestre">Jamais versée directement au propriétaire.</TrustCallout>
        </aside>
      </div>
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
      <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{label}</span>
      <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-strong)' }}>{value}</span>
    </div>
  );
}
