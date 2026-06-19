'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Button, Icon, SectionLabel, TrustCallout, type IconName } from '@/components/ui';
import { GUARANTEE_FAQ } from '@/lib/data';

type Node = { icon: IconName; title: string; sub: string; color: string };

function EscrowDiagram({ nodes }: { nodes: Node[] }) {
  return (
    <div style={{ display: 'flex', alignItems: 'stretch', gap: 8, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: '20px 14px' }}>
      {nodes.map((n, i) => (
        <div key={n.title} style={{ display: 'contents' }}>
          {i > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', color: 'var(--border-strong)' }}>
              <Icon name={i === 1 ? 'chevR' : 'arrowR'} size={20} color="var(--border-strong)" />
            </div>
          )}
          <div style={{ flex: 1, textAlign: 'center' }}>
            <span style={{ width: 48, height: 48, borderRadius: 999, background: i === 1 ? 'var(--trust-surface)' : 'var(--surface-sunken)', display: 'grid', placeItems: 'center', margin: '0 auto' }}>
              <Icon name={n.icon} size={22} color={n.color} />
            </span>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-strong)', marginTop: 8 }}>{n.title}</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 1 }}>{n.sub}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function GarantiesScreen() {
  const t = useTranslations('guarantees');
  const [open, setOpen] = useState(0);

  const callouts: { icon: 'refund' | 'lock' | 'support' | 'plane'; title: string; body: string; emphasis?: boolean }[] = [
    { icon: 'refund', title: t('visaTitle'), body: t('visaBody'), emphasis: true },
    { icon: 'lock', title: t('escrowTitle'), body: t('escrowBody') },
    { icon: 'support', title: t('teamTitle'), body: t('teamBody') },
    { icon: 'plane', title: t('airportTitle'), body: t('airportBody') },
  ];

  const nodes: Node[] = [
    { icon: 'user', title: t('diagYou'), sub: t('diagYouSub'), color: 'var(--brand)' },
    { icon: 'lock', title: t('diagUni'), sub: t('diagUniSub'), color: 'var(--trust)' },
    { icon: 'home', title: t('diagOwner'), sub: t('diagOwnerSub'), color: 'var(--text-faint)' },
  ];

  return (
    <div style={{ paddingBottom: 28 }}>
      <div style={{ background: 'var(--grad-hero)', color: '#fff' }}>
        <div className="um-container" style={{ paddingTop: 28, paddingBottom: 32, textAlign: 'center' }}>
          <SectionLabel style={{ color: 'rgba(255,255,255,0.8)' }}>{t('overline')}</SectionLabel>
          <h1 style={{ fontSize: 'clamp(27px, 4vw, 42px)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.12, marginTop: 8, textWrap: 'balance' }}>{t('title')}</h1>
          <p style={{ fontSize: 'clamp(14px, 1.4vw, 17px)', opacity: 0.9, marginTop: 12, lineHeight: 1.5, maxWidth: 620, margin: '12px auto 0' }}>{t('sub')}</p>
        </div>
      </div>

      <div className="um-container" style={{ paddingTop: 24, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div className="um-grid-2">
          {callouts.map((c) => (
            <TrustCallout key={c.title} icon={c.icon} title={c.title} emphasis={c.emphasis}>
              {c.body}
            </TrustCallout>
          ))}
        </div>

        <div>
          <SectionLabel style={{ marginBottom: 10 }}>{t('escrowDiagram')}</SectionLabel>
          <EscrowDiagram nodes={nodes} />
        </div>

        <div>
          <SectionLabel style={{ marginBottom: 10 }}>{t('faqTitle')}</SectionLabel>
          <div className="um-grid-2" style={{ alignItems: 'start' }}>
            {GUARANTEE_FAQ.map((f, i) => (
              <div key={f.q} style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                <button
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={open === i}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, width: '100%', minHeight: 44, padding: 14, background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'var(--font-sans)' }}
                >
                  <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' }}>{f.q}</span>
                  <span style={{ transform: open === i ? 'rotate(180deg)' : 'none', transition: 'transform var(--dur-base)', flex: 'none' }}>
                    <Icon name="chevD" size={18} color="var(--text-muted)" />
                  </span>
                </button>
                {open === i && (
                  <div style={{ padding: '0 14px 14px', fontSize: 13.5, color: 'var(--text-body)', lineHeight: 1.55 }}>{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        <Link href="/packs" style={{ display: 'inline-flex' }}>
          <Button variant="accent" size="lg" block iconRight={<Icon name="arrowR" size={19} color="#fff" />}>
            {t('cta')}
          </Button>
        </Link>
      </div>
    </div>
  );
}
