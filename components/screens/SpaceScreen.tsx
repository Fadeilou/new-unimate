'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Avatar, Badge, Button, Icon, Money, Photo, SectionLabel, Timeline, type TimelineStep } from '@/components/ui';
import { useAuth } from '@/components/providers/AuthProvider';
import { getEnrollment } from '@/lib/enrollment';
import { SCHOOLS, getSchool, getHousing, housingsForSchool, type Housing } from '@/lib/catalog';
import { DASHBOARD_STEPS } from '@/lib/data';

const CARD: React.CSSProperties = {
  background: 'var(--surface-card)',
  border: '1px solid var(--border-subtle)',
  borderRadius: 'var(--radius-lg)',
  boxShadow: 'var(--shadow-sm)',
};

export function SpaceScreen() {
  const t = useTranslations('space');
  const td = useTranslations('dashboard');
  const { user } = useAuth();

  const enrollment = getEnrollment();
  const school = getSchool(enrollment?.schoolSlug ?? '') ?? SCHOOLS[0]!;
  const months = enrollment?.months ?? 3;
  const paid = enrollment?.paid ?? true;
  const studentName = user?.name ?? 'Awa Diop';

  const fromSlugs = (enrollment?.housingSlugs ?? [])
    .map((s) => getHousing(s))
    .filter((h): h is Housing => Boolean(h));
  const housings: Housing[] = fromSlugs.length
    ? fromSlugs
    : housingsForSchool(school.id).slice(0, 2).map((x) => x.housing);

  const steps: TimelineStep[] = [
    { title: t('step1'), caption: t('step1Caption'), status: DASHBOARD_STEPS[0]!.status, meta: t('step1Meta') },
    { title: t('step2'), caption: t('step2Caption'), status: DASHBOARD_STEPS[1]!.status, meta: t('step2Meta') },
    { title: t('step3'), caption: t('step3Caption'), status: DASHBOARD_STEPS[2]!.status, meta: t('step3Meta') },
    { title: t('step4'), caption: t('step4Caption'), status: DASHBOARD_STEPS[3]!.status },
  ];

  return (
    <div style={{ paddingBottom: 28 }}>
      {/* HERO */}
      <div style={{ background: 'var(--grad-hero)', color: '#fff' }}>
        <div className="um-container" style={{ paddingTop: 22, paddingBottom: 26 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div style={{ minWidth: 0 }}>
              <SectionLabel style={{ color: 'rgba(255,255,255,0.85)' }}>{t('overline')}</SectionLabel>
              <h1 style={{ fontSize: 'clamp(24px, 3vw, 32px)', fontWeight: 800, letterSpacing: '-0.01em', marginTop: 8 }}>{t('title')}</h1>
              <p style={{ fontSize: 14.5, opacity: 0.9, marginTop: 4 }}>
                {school.name} · {td('monthsValue', { count: months })}
              </p>
            </div>
            <Avatar name={studentName} size="lg" ring />
          </div>
          <div style={{ marginTop: 18, maxWidth: 560 }}>
            <div style={{ height: 8, borderRadius: 999, background: 'rgba(255,255,255,0.22)', overflow: 'hidden' }}>
              <div style={{ width: '62%', height: '100%', background: 'var(--accent)', borderRadius: 999 }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, fontWeight: 700, opacity: 0.85, marginTop: 6 }}>
              <span>{t('progressStep')}</span>
              <span>62 %</span>
            </div>
          </div>
        </div>
      </div>

      {/* BODY */}
      <div className="um-container" style={{ paddingTop: 20 }}>
        <div className="um-grid-2" style={{ alignItems: 'start' }}>
          {/* LEFT — enrollment + logistics */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <SectionLabel style={{ marginBottom: 12 }}>{td('yourEnrollment')}</SectionLabel>
              <div style={{ ...CARD, padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Photo src={school.photo} keyword={school.gallery[0]?.keyword} h={64} tone={school.tone} style={{ width: 84, flex: 'none', borderRadius: 'var(--radius-md)' }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--text-strong)' }}>{school.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 2, color: 'var(--text-muted)', fontSize: 13 }}>
                      <Icon name="pin" size={15} color="var(--text-muted)" />
                      {school.area}
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-faint)', fontWeight: 700, marginTop: 2 }}>
                      {td('duration')} · {td('monthsValue', { count: months })}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <Badge tone={paid ? 'success' : 'neutral'} dot size="sm">
                    {paid ? td('statusPaid') : td('statusPending')}
                  </Badge>
                  <Link href={`/ecoles/${school.slug}`} style={{ fontSize: 13, fontWeight: 700, color: 'var(--brand)', display: 'inline-flex', alignItems: 'center', gap: 2 }}>
                    {td('changeSchool')}
                    <Icon name="chevR" size={15} color="var(--brand)" />
                  </Link>
                </div>
              </div>
            </div>

            <div>
              <SectionLabel style={{ marginBottom: 12 }}>{t('logistics')}</SectionLabel>
              <div style={{ ...CARD, padding: 18 }}>
                <Timeline steps={steps} />
              </div>
            </div>
          </div>

          {/* RIGHT — housings + support + documents */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <SectionLabel style={{ marginBottom: 4 }}>{td('yourHousing')}</SectionLabel>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>{td('yourHousingSub')}</p>
              {housings.length ? (
                <div style={{ ...CARD, overflow: 'hidden' }}>
                  {housings.map((h, i) => (
                    <Link
                      key={h.id}
                      href={`/logements/${h.slug}`}
                      style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, borderTop: i ? '1px solid var(--border-subtle)' : 'none', color: 'inherit' }}
                    >
                      <Photo src={h.photo} keyword={h.gallery[0]?.keyword} h={56} tone={h.tone} style={{ width: 72, flex: 'none', borderRadius: 'var(--radius-md)' }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)' }}>{h.name}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-muted)', fontSize: 12.5, marginTop: 1 }}>
                          <Icon name="pin" size={13} color="var(--text-muted)" />
                          {h.area}
                        </div>
                        <div style={{ marginTop: 5 }}>
                          <Badge tone="trust" dot size="sm">{td('checking')}</Badge>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', flex: 'none' }}>
                        <Money ghs={h.monthlyRent} size={16} />
                        <Icon name="chevR" size={16} color="var(--text-faint)" style={{ marginLeft: 'auto', marginTop: 4 }} />
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div style={{ ...CARD, padding: 18, textAlign: 'center' }}>
                  <Icon name="home" size={26} color="var(--text-faint)" style={{ margin: '0 auto' }} />
                  <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)', marginTop: 8 }}>{td('noHousingTitle')}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>{td('noHousingBody')}</div>
                  <Link href="/logements" style={{ display: 'inline-flex', marginTop: 12 }}>
                    <Button variant="secondary" size="sm" iconRight={<Icon name="chevR" size={16} color="var(--brand)" />}>{td('browseHousing')}</Button>
                  </Link>
                </div>
              )}
            </div>

            {/* support */}
            <div>
              <SectionLabel style={{ marginBottom: 12 }}>{t('support')}</SectionLabel>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ ...CARD, display: 'flex', alignItems: 'center', gap: 12, padding: 14 }}>
                  <Avatar name="Kwame Boateng" size="lg" status="online" ring />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' }}>{t('buddyName')}</div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{t('buddyMeta')}</div>
                  </div>
                  <Link href="/espace/buddy">
                    <Button variant="secondary" size="sm" iconLeft={<Icon name="chat" size={16} color="var(--brand)" />}>{t('write')}</Button>
                  </Link>
                </div>
                <Link href="/espace/accueil-aeroport" style={{ ...CARD, display: 'flex', alignItems: 'center', gap: 12, padding: 14 }}>
                  <span style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', background: 'var(--brand-subtle)', display: 'grid', placeItems: 'center', flex: 'none' }}>
                    <Icon name="plane" size={22} color="var(--brand)" />
                  </span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ display: 'block', fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' }}>{t('pickupTitle')}</span>
                    <span style={{ display: 'block', fontSize: 13, color: 'var(--text-muted)' }}>{t('pickupBody')}</span>
                  </span>
                  <Badge tone="trust" dot>{t('included')}</Badge>
                  <Icon name="chevR" size={18} color="var(--text-faint)" />
                </Link>
              </div>
            </div>

            {/* documents preview */}
            <Link href="/espace/documents" style={{ ...CARD, display: 'flex', alignItems: 'center', gap: 12, padding: 14 }}>
              <span style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', background: 'var(--success-surface)', display: 'grid', placeItems: 'center', flex: 'none' }}>
                <Icon name="doc" size={22} color="var(--success)" />
              </span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' }}>{t('yourDocuments')}</span>
                <span style={{ display: 'block', fontSize: 13, color: 'var(--text-muted)' }}>{t('seeAll')}</span>
              </span>
              <Icon name="chevR" size={18} color="var(--text-faint)" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
