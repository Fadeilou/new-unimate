'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { Link } from '@/lib/i18n/routing';
import { Button, Icon, Money, SectionLabel, Timeline, TrustCallout, type TimelineStep } from '@/components/ui';
import { getSchool, quoteRegistration, SCHOOLS } from '@/lib/catalog';
import { getEnrollment, setEnrollment } from '@/lib/enrollment';

export function ConfirmationScreen() {
  const t = useTranslations('success');
  const td = useTranslations('dashboard');
  const params = useSearchParams();

  const ecole = params.get('ecole') ?? '';
  const months = Number(params.get('months')) || 3;
  const school = getSchool(ecole) ?? SCHOOLS[0]!;
  const quote = quoteRegistration(school, months);

  useEffect(() => {
    setEnrollment({ paid: true });
  }, []);

  const reference = getEnrollment()?.reference ?? 'UM-2026-0481';

  const steps: TimelineStep[] = [
    { title: t('step1'), caption: t('step1Caption'), status: 'done', meta: t('step1Meta') },
    { title: t('step2'), caption: t('step2Caption'), status: 'active' },
    { title: t('step3'), caption: t('step3Caption'), status: 'upcoming' },
    { title: t('step4'), caption: t('step4Caption'), status: 'upcoming' },
  ];

  return (
    <div style={{ paddingBottom: 28 }}>
      <div style={{ background: 'var(--grad-hero)', color: '#fff', padding: '32px 20px 28px', textAlign: 'center' }}>
        <div style={{ width: 74, height: 74, borderRadius: 999, background: 'rgba(255,255,255,0.16)', display: 'grid', placeItems: 'center', margin: '0 auto 16px' }}>
          <span style={{ width: 54, height: 54, borderRadius: 999, background: 'var(--trust)', display: 'grid', placeItems: 'center' }}>
            <Icon name="check" size={30} color="#fff" stroke={2.6} />
          </span>
        </div>
        <h1 style={{ fontSize: 25, fontWeight: 800, letterSpacing: '-0.01em' }}>{t('title')}</h1>
        <p style={{ fontSize: 14, opacity: 0.9, marginTop: 6 }}>{t('sub')}</p>
      </div>

      <div className="um-container-narrow" style={{ paddingTop: 18, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-faint)', fontWeight: 700 }}>{t('reference')}</div>
              <div className="u-amount" style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' }}>{reference}</div>
            </div>
            <Money ghs={quote.total} size={22} />
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 8, paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
            {school.name} · {td('monthsValue', { count: months })}
          </div>
        </div>

        <div>
          <SectionLabel style={{ marginBottom: 12 }}>{t('next')}</SectionLabel>
          <Timeline steps={steps} />
        </div>

        <TrustCallout icon="lock" title={t('escrowTitle')}>{t('escrowBody')}</TrustCallout>

        <div style={{ display: 'flex', gap: 10 }}>
          <Link href="/espace/documents" style={{ flex: 1 }}>
            <Button variant="secondary" size="lg" block iconLeft={<Icon name="download" size={18} color="var(--brand)" />}>
              {t('receipt')}
            </Button>
          </Link>
          <Link href="/espace" style={{ flex: 1 }}>
            <Button variant="accent" size="lg" block iconRight={<Icon name="arrowR" size={18} color="#fff" />}>
              {t('tracking')}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
