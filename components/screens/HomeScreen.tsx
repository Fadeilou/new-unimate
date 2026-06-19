'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Avatar, Badge, Button, GlassChip, Icon, Money, Photo, SectionLabel, TrustCallout, type IconName } from '@/components/ui';
import { SchoolCard } from '@/components/patterns/SchoolCard';
import { Stars } from '@/components/patterns/Stars';
import { SCHOOLS } from '@/lib/catalog';
import { PHOTOS } from '@/lib/data';

function Step({ n, icon, title, body }: { n: number; icon: IconName; title: string; body: string }) {
  return (
    <div style={{ display: 'flex', gap: 14, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 18 }}>
      <div style={{ position: 'relative', flex: 'none' }}>
        <div style={{ width: 46, height: 46, borderRadius: 'var(--radius-md)', background: 'var(--brand-subtle)', display: 'grid', placeItems: 'center' }}>
          <Icon name={icon} size={22} color="var(--brand)" />
        </div>
        <span style={{ position: 'absolute', top: -6, left: -6, width: 22, height: 22, borderRadius: 999, background: 'var(--accent)', color: '#fff', fontSize: 11, fontWeight: 800, display: 'grid', placeItems: 'center' }}>{n}</span>
      </div>
      <div style={{ paddingTop: 2 }}>
        <div style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--text-strong)' }}>{title}</div>
        <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 3, lineHeight: 1.5 }}>{body}</div>
      </div>
    </div>
  );
}

export function HomeScreen() {
  const t = useTranslations('home');
  const tt = useTranslations('trust');
  const tc = useTranslations('common');
  const schools = SCHOOLS.slice(0, 3);
  const steps: { icon: IconName; title: string; body: string }[] = [
    { icon: 'wallet', title: t('step1Title'), body: t('step1Body') },
    { icon: 'shieldCheck', title: t('step2Title'), body: t('step2Body') },
    { icon: 'card', title: t('step3Title'), body: t('step3Body') },
    { icon: 'plane', title: t('step4Title'), body: t('step4Body') },
  ];
  const stats: [string, string][] = [
    ['1 200+', t('stat1')],
    ['100 %', t('stat2')],
    ['4,8/5', t('stat3')],
  ];

  return (
    <div style={{ paddingBottom: 8 }}>
      {/* HERO */}
      <div style={{ background: 'var(--grad-hero)', color: '#fff' }}>
        <div className="um-container um-split" style={{ paddingTop: 36, paddingBottom: 40 }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.16)', borderRadius: 999, padding: '7px 14px', fontSize: 12.5, fontWeight: 700, marginBottom: 16 }}>
              <Icon name="badgeCheck" size={15} color="var(--orange-300)" />
              {t('heroBadge')}
            </div>
            <h1 style={{ fontSize: 'clamp(30px, 5vw, 50px)', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.08, textWrap: 'balance' }}>{t('heroTitle')}</h1>
            <p style={{ fontSize: 'clamp(14.5px, 1.4vw, 18px)', opacity: 0.9, marginTop: 16, lineHeight: 1.55, maxWidth: 480 }}>{t('heroSub')}</p>
            <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
              <Link href="/simulateur">
                <Button variant="accent" size="lg" iconRight={<Icon name="arrowR" size={19} color="#fff" />}>
                  {t('ctaSimulate')}
                </Button>
              </Link>
              <Link href="/ecoles">
                <Button variant="secondary" size="lg" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.3)' }}>
                  {t('ctaPacks')}
                </Button>
              </Link>
            </div>
            <div style={{ display: 'flex', gap: 24, marginTop: 28, flexWrap: 'wrap' }}>
              {stats.map(([n, l]) => (
                <div key={l}>
                  <div className="u-amount" style={{ fontSize: 24, fontWeight: 800 }}>{n}</div>
                  <div style={{ fontSize: 13, opacity: 0.8, marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <Photo src={PHOTOS.hero.src} keyword={PHOTOS.hero.keyword} h={420} tone="deep" radius="var(--radius-xl)" priority style={{ boxShadow: 'var(--shadow-xl)' }} />
        </div>
      </div>

      {/* TRUST STRIP */}
      <div className="um-container" style={{ paddingTop: 24, paddingBottom: 8 }}>
        <div className="um-grid-3">
          {([['refund', tt('visa')], ['lock', tt('escrow')], ['chat', tt('team')]] as [IconName, string][]).map(([ic, tx]) => (
            <div key={tx} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderRadius: 'var(--radius-lg)', background: 'var(--trust-surface)', border: '1px solid var(--success-border)' }}>
              <Icon name={ic} size={21} color="var(--trust)" />
              <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--trust-ink)', lineHeight: 1.3 }}>{tx}</span>
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="um-container" style={{ paddingTop: 24 }}>
        <h2 style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em' }}>{t('howTitle')}</h2>
        <p style={{ fontSize: 15, color: 'var(--text-muted)', marginTop: 6, marginBottom: 20 }}>{t('howSub')}</p>
        <div className="um-grid-4">
          {steps.map((s, i) => (
            <Step key={s.title} n={i + 1} icon={s.icon} title={s.title} body={s.body} />
          ))}
        </div>
      </div>

      {/* SIMULATOR TEASER */}
      <div className="um-container" style={{ paddingTop: 28 }}>
        <div style={{ background: 'var(--grad-u)', borderRadius: 'var(--radius-xl)', padding: 24, color: '#fff', position: 'relative', overflow: 'hidden' }}>
          <SectionLabel style={{ color: 'rgba(255,255,255,0.75)' }}>{t('teaserFrom')}</SectionLabel>
          <div style={{ marginTop: 6 }}>
            <Money ghs={1980} size={40} color="#fff" />
          </div>
          <div style={{ fontSize: 14.5, opacity: 0.9, marginTop: 6, lineHeight: 1.5, maxWidth: 520 }}>{t('teaserBody')}</div>
          <Link href="/simulateur" style={{ display: 'inline-flex', marginTop: 16 }}>
            <Button variant="accent" size="lg" iconRight={<Icon name="arrowR" size={19} color="#fff" />}>
              {t('ctaSimulate')}
            </Button>
          </Link>
        </div>
      </div>

      {/* FEATURED SCHOOLS */}
      <div className="um-container" style={{ paddingTop: 28 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 16 }}>
          <h2 style={{ fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em' }}>{t('popularPacks')}</h2>
          <Link href="/ecoles" style={{ color: 'var(--brand)', fontWeight: 700, fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 2 }}>
            {tc('seeAll')}
            <Icon name="chevR" size={15} color="var(--brand)" />
          </Link>
        </div>
        <div className="um-grid-3">
          {schools.map((s) => (
            <SchoolCard key={s.id} school={s} />
          ))}
        </div>
      </div>

      {/* TRUST PILLARS */}
      <div className="um-container" style={{ paddingTop: 28 }}>
        <SectionLabel style={{ marginBottom: 12 }}>{t('whyTitle')}</SectionLabel>
        <div className="um-grid" style={{ gridTemplateColumns: '1fr' }}>
          <TrustCallout icon="refund" title={t('visaGuarantee')} emphasis>
            {t('visaGuaranteeBody')}
          </TrustCallout>
          <div className="um-grid-2">
            <TrustCallout icon="lock" variant="tile" title={t('escrowTile')}>
              {t('escrowTileBody')}
            </TrustCallout>
            <TrustCallout icon="support" variant="tile" title={t('teamTile')}>
              {t('teamTileBody')}
            </TrustCallout>
          </div>
        </div>
      </div>

      {/* TESTIMONIAL */}
      <div className="um-container" style={{ paddingTop: 28, paddingBottom: 16 }}>
        <div className="um-split" style={{ background: 'var(--brand-subtle)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', gap: 0, alignItems: 'stretch' }}>
          <Photo src={PHOTOS.parentStudent.src} keyword={PHOTOS.parentStudent.keyword} h={280} tone="warm" radius={0}>
            <GlassChip left={12} bottom={12}>
              <Icon name="play" size={13} color="#fff" />
              {t('testimonialTag')}
            </GlassChip>
          </Photo>
          <div style={{ padding: 28 }}>
            <Stars n={5} size={18} />
            <p style={{ fontSize: 'clamp(16px, 2vw, 22px)', fontWeight: 600, color: 'var(--text-strong)', lineHeight: 1.4, letterSpacing: '-0.01em', marginTop: 12 }}>« {t('testimonialQuote')} »</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 18 }}>
              <Avatar name={t('testimonialAuthor')} size="md" />
              <div>
                <div style={{ fontWeight: 700, color: 'var(--text-strong)' }}>{t('testimonialAuthor')}</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{t('testimonialRoute')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CERTIFIED + STATS */}
      <div className="um-container" style={{ paddingTop: 8, paddingBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
          <Badge tone="brand" dot>{tt('certified')}</Badge>
          <Badge tone="success" dot>{tt('verifiedHousing')}</Badge>
        </div>
        <div className="um-grid-3">
          {stats.map(([n, l]) => (
            <div key={l} style={{ textAlign: 'center', padding: '16px 8px', borderRadius: 'var(--radius-md)', background: 'var(--surface-sunken)' }}>
              <div className="u-amount" style={{ fontSize: 22, fontWeight: 800, color: 'var(--brand)', letterSpacing: '-0.02em' }}>{n}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3, fontWeight: 600 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
