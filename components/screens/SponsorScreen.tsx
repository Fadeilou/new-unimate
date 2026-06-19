'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { Link } from '@/lib/i18n/routing';
import { Button, Icon, Input, Money, type IconName } from '@/components/ui';
import { StepHeader } from '@/components/patterns/StepHeader';
import { BackHeader } from '@/components/patterns/BackHeader';
import { getSchool, quoteRegistration, SCHOOLS } from '@/lib/catalog';
import { sendSponsorLink } from '@/lib/api';

export function SponsorScreen() {
  const t = useTranslations('sponsor');
  const params = useSearchParams();
  const ecole = params.get('ecole') ?? '';
  const months = Number(params.get('months')) || 3;
  const school = getSchool(ecole) ?? SCHOOLS[0]!;
  const quote = quoteRegistration(school, months);
  const qs = `ecole=${school.slug}&months=${months}`;
  const [nom, setNom] = useState('');
  const [tel, setTel] = useState('');
  const [sent, setSent] = useState(false);
  const can = nom.trim() !== '' && tel.trim() !== '';

  const steps: [IconName, string, string][] = [
    ['chat', t('step1Title'), t('step1Body')],
    ['card', t('step2Title'), t('step2Body')],
    ['lock', t('step3Title'), t('step3Body')],
  ];

  const send = () => {
    void sendSponsorLink({ name: nom, phone: tel });
    setSent(true);
  };

  if (sent) {
    return (
      <div style={{ paddingBottom: 28 }}>
        <BackHeader back={`/checkout?${qs}`} title={t('sentTitle')} />
        <div className="um-container-narrow" style={{ padding: '28px 0', textAlign: 'center' }}>
          <div style={{ width: 68, height: 68, borderRadius: 999, background: 'var(--trust-surface)', display: 'grid', placeItems: 'center', margin: '0 auto 16px' }}>
            <Icon name="chat" size={30} color="var(--trust)" />
          </div>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-strong)' }}>
            {t('sentTo', { name: nom || t('yourRelative') })}
          </h2>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.55, maxWidth: 320, margin: '8px auto 0' }}>
            {t('sentBody')}
          </p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 18, padding: '10px 14px', borderRadius: 999, background: 'var(--warning-surface)', border: '1px solid var(--warning-border)', color: 'var(--amber-600)', fontSize: 13, fontWeight: 700 }}>
            <span className="um-spin" style={{ width: 16, height: 16, borderRadius: 999, border: '2px solid var(--amber-100)', borderTopColor: 'var(--warning)' }} />
            {t('waiting')}
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
            <Button variant="secondary" size="lg" block onClick={() => setSent(false)} style={{ flex: 1 }}>
              {t('resend')}
            </Button>
            <Link href="/" style={{ flex: 1 }}>
              <Button variant="accent" size="lg" block>{t('homeBtn')}</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: 28 }}>
      <StepHeader back={`/checkout?${qs}`} step={t('step')} title={t('title')} sub={t('sub')} />
      <div className="um-container-narrow" style={{ paddingTop: 18, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Input label={t('name')} placeholder={t('namePlaceholder')} value={nom} onChange={(e) => setNom(e.target.value)} />
          <Input label={t('phone')} type="tel" placeholder="+221 77 123 45 67" value={tel} onChange={(e) => setTel(e.target.value)} hint={t('phoneHint')} />
        </div>
        <div style={{ background: 'var(--surface-sunken)', borderRadius: 'var(--radius-lg)', padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {steps.map(([ic, t1, t2]) => (
            <div key={t1} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <span style={{ width: 36, height: 36, borderRadius: 999, background: 'var(--surface-card)', display: 'grid', placeItems: 'center', flex: 'none', boxShadow: 'var(--shadow-xs)' }}>
                <Icon name={ic} size={18} color="var(--brand)" />
              </span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' }}>{t1}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 1 }}>{t2}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 2px' }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)' }}>{t('amountLabel')}</span>
          <Money ghs={quote.total} size={22} />
        </div>
        <Button variant="accent" size="lg" block disabled={!can} iconLeft={<Icon name="chat" size={18} color="#fff" />} onClick={send}>
          {t('send')}
        </Button>
      </div>
    </div>
  );
}
