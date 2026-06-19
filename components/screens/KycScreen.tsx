'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { useRouter } from '@/lib/i18n/routing';
import { Badge, Banner, Button, Icon, TrustCallout } from '@/components/ui';
import { StepHeader } from '@/components/patterns/StepHeader';

type State = 'empty' | 'verifying' | 'verified';

export function KycScreen() {
  const t = useTranslations('kyc');
  const router = useRouter();
  const params = useSearchParams();
  const ecole = params.get('ecole') ?? '';
  const months = Number(params.get('months')) || 3;
  const qs = `ecole=${ecole}&months=${months}`;
  const [state, setState] = useState<State>('empty');

  useEffect(() => {
    if (state === 'verifying') {
      const id = setTimeout(() => setState('verified'), 1700);
      return () => clearTimeout(id);
    }
  }, [state]);

  const fileChip = (label: string, status: ReactNode) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
      <span style={{ width: 42, height: 42, borderRadius: 'var(--radius-sm)', background: 'var(--brand-subtle)', display: 'grid', placeItems: 'center', flex: 'none' }}>
        <Icon name="doc" size={20} color="var(--brand)" />
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' }}>{label}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>CNI_recto.jpg · 1,8 Mo</div>
      </div>
      {status}
    </div>
  );

  return (
    <div style={{ paddingBottom: 28 }}>
      <StepHeader back={`/inscription?ecole=${ecole}`} step={t('step')} title={t('title')} sub={t('sub')} />
      <div className="um-container-narrow" style={{ paddingTop: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {state === 'empty' && (
          <>
            <Banner tone="warning" title={t('required')}>{t('requiredBody')}</Banner>
            <button
              type="button"
              onClick={() => setState('verifying')}
              style={{ width: '100%', border: '1.5px dashed var(--border-strong)', borderRadius: 'var(--radius-lg)', background: 'var(--surface-sunken)', padding: '30px 20px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, fontFamily: 'var(--font-sans)' }}
            >
              <span style={{ width: 52, height: 52, borderRadius: 999, background: 'var(--brand-subtle)', display: 'grid', placeItems: 'center' }}>
                <Icon name="upload" size={24} color="var(--brand)" />
              </span>
              <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' }}>{t('dropTitle')}</span>
              <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{t('dropSub')}</span>
            </button>
          </>
        )}

        {state === 'verifying' && fileChip(
          t('verifying'),
          <span className="um-spin" style={{ width: 20, height: 20, borderRadius: 999, border: '2.5px solid var(--border-default)', borderTopColor: 'var(--brand)', flex: 'none' }} />,
        )}

        {state === 'verified' && (
          <>
            {fileChip(t('verified'), <Badge tone="success" dot size="sm">{t('validated')}</Badge>)}
            <Banner tone="success" title={t('confirmedTitle')}>{t('confirmedBody')}</Banner>
          </>
        )}

        <TrustCallout icon="lock" title={t('encryptedTitle')}>{t('encryptedBody')}</TrustCallout>

        <Button
          variant={state === 'verified' ? 'accent' : 'secondary'}
          size="lg"
          block
          disabled={state !== 'verified'}
          iconRight={state === 'verified' ? <Icon name="arrowR" size={19} color="#fff" /> : null}
          onClick={() => router.push(`/checkout?${qs}`)}
        >
          {state === 'verified' ? t('continue') : t('uploadToContinue')}
        </Button>
      </div>
    </div>
  );
}
