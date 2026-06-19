'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { useRouter } from '@/lib/i18n/routing';
import { Banner, Button, Icon, Money, SectionLabel, TrustCallout } from '@/components/ui';
import { BackHeader } from '@/components/patterns/BackHeader';
import { PAYMENT_METHODS } from '@/lib/data';
import { getSchool, quoteRegistration, SCHOOLS } from '@/lib/catalog';
import { setEnrollment } from '@/lib/enrollment';
import { processPayment } from '@/lib/api';

type Phase = 'idle' | 'processing' | 'error';

export function PaymentScreen() {
  const t = useTranslations('payment');
  const params = useSearchParams();
  const router = useRouter();

  const ecole = params.get('ecole') ?? '';
  const months = Number(params.get('months')) || 3;
  const demo = params.get('demo') === 'error';
  const school = getSchool(ecole) ?? SCHOOLS[0]!;
  const quote = quoteRegistration(school, months);
  const total = quote.total;
  const qs = `ecole=${school.slug}&months=${months}`;

  const [method, setMethod] = useState('momo');
  const [phase, setPhase] = useState<Phase>(demo ? 'error' : 'idle');

  const pay = async () => {
    setPhase('processing');
    const res = await processPayment({ forceError: demo });
    if (res.ok) {
      setEnrollment({ paid: true, reference: res.reference });
      router.push(`/checkout/confirmation?${qs}`);
    } else {
      setPhase('error');
    }
  };

  return (
    <div style={{ paddingBottom: 28, position: 'relative' }}>
      <BackHeader back={`/checkout?${qs}`} title={t('title')} sub={school.name} />
      <div className="um-container-narrow" style={{ paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ textAlign: 'center', padding: '8px 0 4px' }}>
          <SectionLabel>{t('amount')}</SectionLabel>
          <div style={{ marginTop: 6 }}>
            <Money ghs={total} size={40} />
          </div>
        </div>

        {phase === 'error' && (
          <Banner tone="danger" title={t('declinedTitle')}>{t('declinedBody')}</Banner>
        )}

        <div>
          <SectionLabel style={{ marginBottom: 10 }}>{t('methodLabel')}</SectionLabel>
          <div className="um-grid-2">
            {PAYMENT_METHODS.map((m) => {
              const on = method === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMethod(m.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 12, borderRadius: 'var(--radius-md)', cursor: 'pointer', fontFamily: 'var(--font-sans)', border: on ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: on ? 'var(--brand-subtle)' : 'var(--surface-card)' }}
                >
                  <span style={{ width: 34, height: 34, borderRadius: 8, background: m.color, color: m.ink, display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 800, flex: 'none' }}>{m.tag}</span>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-strong)', lineHeight: 1.2 }}>{m.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', color: 'var(--text-muted)', fontSize: 12, fontWeight: 600 }}>
          <Icon name="lock" size={15} color="var(--trust)" />
          {t('securedBy')}
        </div>

        <TrustCallout icon="lock" title={t('escrowTitle')}>{t('escrowBody')}</TrustCallout>

        <Button
          variant="accent"
          size="lg"
          block
          loading={phase === 'processing'}
          iconRight={phase !== 'processing' ? <Icon name="lock" size={18} color="#fff" /> : null}
          onClick={pay}
        >
          {phase === 'error' ? t('retry') : t('pay')}
        </Button>
      </div>

      {phase === 'processing' && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(247,249,252,0.92)', backdropFilter: 'blur(3px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, zIndex: 20 }}>
          <span className="um-spin" style={{ width: 44, height: 44, borderRadius: 999, border: '4px solid var(--border-default)', borderTopColor: 'var(--accent)' }} />
          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' }}>{t('processing')}</div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{t('dontClose')}</div>
        </div>
      )}
    </div>
  );
}
