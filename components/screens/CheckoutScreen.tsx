'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { useRouter } from '@/lib/i18n/routing';
import { Checkbox, Icon, Money, Button, type IconName } from '@/components/ui';
import { StepHeader } from '@/components/patterns/StepHeader';
import { getSchool, quoteRegistration, SCHOOLS } from '@/lib/catalog';

type Who = 'self' | 'sponsor';

export function CheckoutScreen() {
  const t = useTranslations('checkout');
  const tc = useTranslations('common');
  const router = useRouter();
  const params = useSearchParams();

  const ecole = params.get('ecole') ?? '';
  const months = Number(params.get('months')) || 3;
  const school = getSchool(ecole) ?? SCHOOLS[0]!;
  const quote = quoteRegistration(school, months);
  const total = quote.total;
  const qs = `ecole=${school.slug}&months=${months}`;

  const [who, setWho] = useState<Who>('self');
  const [cgu, setCgu] = useState(false);
  const [escrow, setEscrow] = useState(false);
  const ready = cgu && escrow;

  const Choice = ({ id, icon, title, sub }: { id: Who; icon: IconName; title: string; sub: string }) => {
    const on = who === id;
    return (
      <button
        type="button"
        onClick={() => setWho(id)}
        style={{ display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left', width: '100%', padding: 14, borderRadius: 'var(--radius-lg)', cursor: 'pointer', fontFamily: 'var(--font-sans)', border: on ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: on ? 'var(--brand-subtle)' : 'var(--surface-card)', boxShadow: on ? 'none' : 'var(--shadow-xs)' }}
      >
        <span style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', background: on ? 'var(--brand)' : 'var(--surface-sunken)', display: 'grid', placeItems: 'center', flex: 'none' }}>
          <Icon name={icon} size={22} color={on ? '#fff' : 'var(--brand)'} />
        </span>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' }}>{title}</span>
          <span style={{ display: 'block', fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>{sub}</span>
        </span>
        <span style={{ width: 22, height: 22, borderRadius: 999, border: on ? '6px solid var(--brand)' : '2px solid var(--border-strong)', flex: 'none' }} />
      </button>
    );
  };

  return (
    <div style={{ paddingBottom: 28 }}>
      <StepHeader back={`/identite?${qs}`} step={t('step')} title={t('title')} sub={t('sub')} />
      <div className="um-container-narrow" style={{ paddingTop: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Choice id="self" icon="card" title={t('selfTitle')} sub={t('selfSub')} />
        <Choice id="sponsor" icon="chat" title={t('sponsorTitle')} sub={t('sponsorSub')} />
        <div style={{ marginTop: 6, display: 'flex', flexDirection: 'column', gap: 12, padding: 14, borderRadius: 'var(--radius-lg)', background: 'var(--surface-sunken)' }}>
          <Checkbox checked={cgu} onChange={setCgu} label={t('cgu')} description={t('cguDesc')} />
          <Checkbox checked={escrow} onChange={setEscrow} label={t('escrowAck')} description={t('escrowAckDesc')} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 2px' }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)' }}>{tc('totalAllInclusive')}</span>
          <Money ghs={total} size={22} />
        </div>
        <Button
          variant="accent"
          size="lg"
          block
          disabled={!ready}
          iconRight={ready ? <Icon name="arrowR" size={19} color="#fff" /> : null}
          onClick={() => router.push(who === 'self' ? `/checkout/paiement?${qs}` : `/checkout/sponsor?${qs}`)}
        >
          {who === 'self' ? t('ctaSelf') : t('ctaSponsor')}
        </Button>
      </div>
    </div>
  );
}
