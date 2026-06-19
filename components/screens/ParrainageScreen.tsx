'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Avatar, Badge, Button, Icon, Money, SectionLabel, type IconName } from '@/components/ui';
import { REFERRALS } from '@/lib/data';

const CODE = 'AWA-2026';

export function ParrainageScreen() {
  const t = useTranslations('referral');
  const [copied, setCopied] = useState(false);
  const copy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const steps: { icon: IconName; title: string; body: string }[] = [
    { icon: 'chat', title: t('step1Title'), body: t('step1Body') },
    { icon: 'cap', title: t('step2Title'), body: t('step2Body') },
    { icon: 'wallet', title: t('step3Title'), body: t('step3Body') },
  ];

  return (
    <div style={{ paddingBottom: 28 }}>
      {/* hero + code card */}
      <div style={{ background: 'var(--grad-u)', color: '#fff' }}>
        <div className="um-container um-split" style={{ paddingTop: 28, paddingBottom: 32, alignItems: 'center' }}>
          <div>
            <SectionLabel style={{ color: 'rgba(255,255,255,0.82)' }}>{t('overline')}</SectionLabel>
            <h1 style={{ fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, marginTop: 8, textWrap: 'balance' }}>{t('title')}</h1>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 16 }}>
              <Money ghs={250} size={40} color="#fff" />
              <span style={{ fontSize: 15, opacity: 0.9 }}>{t('amountSuffix')}</span>
            </div>
          </div>

          <div style={{ background: 'var(--surface-card)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', padding: 22 }}>
            <SectionLabel>{t('codeLabel')}</SectionLabel>
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <div style={{ flex: 1, minWidth: 0, height: 52, borderRadius: 'var(--radius-md)', border: '1.5px dashed var(--border-strong)', background: 'var(--surface-sunken)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 800, letterSpacing: '0.08em', color: 'var(--brand)' }}>{CODE}</div>
              <button
                onClick={copy}
                aria-label={t('codeLabel')}
                style={{ width: 52, height: 52, flex: 'none', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--border-default)', background: 'var(--surface-card)', cursor: 'pointer', display: 'grid', placeItems: 'center' }}
              >
                <Icon name={copied ? 'check' : 'doc'} size={20} color={copied ? 'var(--trust)' : 'var(--brand)'} />
              </button>
            </div>
            <Button variant="accent" size="lg" block onClick={copy} iconLeft={<Icon name="chat" size={18} color="#fff" />} style={{ marginTop: 12 }}>
              {t('share')}
            </Button>
          </div>
        </div>
      </div>

      <div className="um-container" style={{ paddingTop: 24, display: 'flex', flexDirection: 'column', gap: 28 }}>
        {/* how it works */}
        <div className="um-grid-3">
          {steps.map((s) => (
            <div key={s.title} style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 20 }}>
              <span style={{ width: 46, height: 46, borderRadius: 'var(--radius-md)', background: 'var(--brand-subtle)', display: 'grid', placeItems: 'center' }}>
                <Icon name={s.icon} size={22} color="var(--brand)" />
              </span>
              <div style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--text-strong)', marginTop: 14 }}>{s.title}</div>
              <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 5, lineHeight: 1.5 }}>{s.body}</div>
            </div>
          ))}
        </div>

        {/* referrals */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <SectionLabel>{t('yourReferrals')}</SectionLabel>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: 'var(--trust-ink)' }}>
              {t('earned')} <Money ghs={500} size={16} weight={800} color="var(--trust-ink)" />
            </div>
          </div>
          <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
            {REFERRALS.map((fl, i) => (
              <div key={fl.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 16px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
                <Avatar name={fl.name} size="sm" />
                <span style={{ flex: 1, fontSize: 14.5, fontWeight: 600, color: 'var(--text-strong)' }}>{fl.name}</span>
                {fl.status === 'credited' ? (
                  <Badge tone="success" dot size="sm">{t('credited')}</Badge>
                ) : (
                  <Badge tone="warning" dot size="sm">{t('pending')}</Badge>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
