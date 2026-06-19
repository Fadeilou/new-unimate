'use client';

import { useTranslations } from 'next-intl';
import { BackHeader } from '@/components/patterns/BackHeader';
import { Link } from '@/lib/i18n/routing';
import { Avatar, Badge, Banner, Button, GlassChip, Icon, Input, Photo, SectionLabel, Timeline, type TimelineStep } from '@/components/ui';
import { PHOTOS } from '@/lib/data';

const CARD: React.CSSProperties = {
  background: 'var(--surface-card)',
  border: '1px solid var(--border-subtle)',
  borderRadius: 'var(--radius-lg)',
  boxShadow: 'var(--shadow-sm)',
};

export function PickupScreen() {
  const t = useTranslations('pickup');

  const days: TimelineStep[] = [
    { title: t('day1'), caption: t('day1Caption'), status: 'upcoming' },
    { title: t('day2'), caption: t('day2Caption'), status: 'upcoming' },
    { title: t('day3'), caption: t('day3Caption'), status: 'upcoming' },
    { title: t('day4'), caption: t('day4Caption'), status: 'upcoming' },
  ];

  return (
    <div style={{ paddingBottom: 28 }}>
      <BackHeader back="/espace" title={t('title')} sub={t('sub')} />

      <div className="um-container" style={{ paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Photo
          src={PHOTOS.airport.src}
          keyword={PHOTOS.airport.keyword}
          h={180}
          tone="blue"
          overlay="linear-gradient(180deg, rgba(6,32,90,0) 30%, rgba(6,32,90,0.7) 100%)"
        >
          <GlassChip left={14} bottom={14} style={{ padding: '7px 13px', fontSize: 12.5 }}>
            <Icon name="plane" size={15} color="#fff" />
            {t('terminal')}
          </GlassChip>
        </Photo>

        <Banner tone="trust" title={t('includedTitle')}>{t('includedBody')}</Banner>

        <div className="um-grid-2" style={{ alignItems: 'start' }}>
          {/* flight */}
          <div>
            <SectionLabel style={{ marginBottom: 8 }}>{t('flightLabel')}</SectionLabel>
            <div style={{ display: 'flex', gap: 10 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <Input label={t('flightNo')} placeholder={t('flightNoPlaceholder')} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <Input label={t('arrival')} placeholder={t('arrivalPlaceholder')} />
              </div>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>{t('flightHint')}</div>
          </div>

          {/* driver */}
          <div>
            <SectionLabel style={{ marginBottom: 8 }}>{t('driverLabel')}</SectionLabel>
            <div style={{ ...CARD, display: 'flex', alignItems: 'center', gap: 12, padding: 14 }}>
              <Avatar name="Kofi Mensah" size="lg" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' }}>{t('driverName')}</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{t('driverCar')}</div>
              </div>
              <Badge tone="neutral" size="sm">{t('driverEta')}</Badge>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Icon name="lock" size={13} color="var(--text-faint)" />
              {t('driverHint')}
            </div>
          </div>
        </div>

        {/* meeting point */}
        <div>
          <SectionLabel style={{ marginBottom: 8 }}>{t('meetingLabel')}</SectionLabel>
          <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-sm)' }}>
            <Photo keyword="plan aéroport Kotoka, sortie arrivées" h={120} tone="slate" radius={0}>
              <span style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 38, height: 38, borderRadius: 999, background: 'var(--accent)', display: 'grid', placeItems: 'center', boxShadow: 'var(--shadow-md)' }}>
                <Icon name="pin" size={18} color="#fff" />
              </span>
              <GlassChip bottom={10} style={{ left: '50%', transform: 'translateX(-50%)' }}>{t('meetingPoint')}</GlassChip>
            </Photo>
          </div>
        </div>

        {/* the day */}
        <div>
          <SectionLabel style={{ marginBottom: 12 }}>{t('dayLabel')}</SectionLabel>
          <Timeline steps={days} />
        </div>

        <Link href="/espace/buddy" style={{ display: 'block' }}>
          <Button variant="secondary" size="lg" block iconLeft={<Icon name="chat" size={18} color="var(--brand)" />}>
            {t('askBuddy')}
          </Button>
        </Link>
      </div>
    </div>
  );
}
