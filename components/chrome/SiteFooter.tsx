'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Icon } from '@/components/ui';

const PAYMENTS = ['MTN MoMo', 'Telecel Cash', 'Wave', 'Visa', 'Mastercard', 'Paystack'];

export function SiteFooter() {
  const t = useTranslations('footer');
  const tm = useTranslations('meta');

  const cols: { heading: string; links: { label: string; href: string }[] }[] = [
    {
      heading: 'UniMate',
      links: [
        { label: t('links.how'), href: '/garanties' },
        { label: t('links.packs'), href: '/ecoles' },
        { label: t('links.guarantees'), href: '/garanties' },
        { label: t('links.testimonials'), href: '/avis' },
      ],
    },
    {
      heading: t('colHelp'),
      links: [
        { label: t('links.help'), href: '/guides' },
        { label: t('links.contact'), href: '/garanties' },
        { label: t('links.whatsapp'), href: '/garanties' },
        { label: t('links.faqVisa'), href: '/garanties' },
      ],
    },
    {
      heading: t('colLegal'),
      links: [
        { label: t('links.terms'), href: '/garanties' },
        { label: t('links.privacy'), href: '/garanties' },
        { label: t('links.escrow'), href: '/garanties' },
        { label: t('links.legal'), href: '/garanties' },
      ],
    },
  ];

  return (
    <footer style={{ background: 'var(--surface-brand-deep)', color: '#fff', marginTop: 8 }}>
      <div className="um-container" style={{ paddingTop: 32, paddingBottom: 24 }}>
        {/* Newsletter */}
        <div style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 'var(--radius-lg)', padding: 18 }}>
          <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: '-0.01em' }}>{t('newsletter')}</div>
          <form
            onSubmit={(e) => e.preventDefault()}
            style={{ display: 'flex', gap: 8, marginTop: 12, maxWidth: 520 }}
          >
            <input
              type="email"
              aria-label={t('emailPlaceholder')}
              placeholder={t('emailPlaceholder')}
              style={{
                flex: 1,
                minWidth: 0,
                height: 46,
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.1)',
                color: '#fff',
                padding: '0 14px',
                fontSize: 14,
                fontFamily: 'var(--font-sans)',
              }}
            />
            <button
              type="submit"
              style={{ height: 46, padding: '0 16px', borderRadius: 'var(--radius-md)', border: 'none', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: 'var(--font-sans)' }}
            >
              {t('subscribe')}
            </button>
          </form>
        </div>

        {/* Link columns + payment */}
        <div className="um-grid-4" style={{ marginTop: 28, gap: '24px 20px' }}>
          {cols.map((col) => (
            <div key={col.heading}>
              <div style={{ fontSize: 12.5, fontWeight: 800, letterSpacing: '0.04em', marginBottom: 12 }}>{col.heading}</div>
              {col.links.map((l) => (
                <Link key={l.label} href={l.href} style={{ display: 'block', fontSize: 13.5, color: 'rgba(255,255,255,0.72)', marginBottom: 10 }}>
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 800, letterSpacing: '0.04em', marginBottom: 12 }}>{t('paymentSecure')}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {PAYMENTS.map((m) => (
                <span key={m} style={{ fontSize: 10.5, fontWeight: 700, padding: '4px 8px', borderRadius: 6, background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.85)' }}>
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Brand + social */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 28, flexWrap: 'wrap' }}>
          <Image src="/assets/logo-u-mark.png" alt="" width={24} height={24} style={{ height: 24, width: 'auto' }} />
          <div style={{ fontWeight: 800, fontSize: 15 }}>UniMate</div>
          <div style={{ flex: 1 }} />
          {(['chat', 'phone', 'globe'] as const).map((ic) => (
            <span key={ic} style={{ width: 34, height: 34, borderRadius: 999, background: 'rgba(255,255,255,0.12)', display: 'grid', placeItems: 'center' }}>
              <Icon name={ic} size={17} color="#fff" />
            </span>
          ))}
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.14)', marginTop: 18, paddingTop: 14, fontSize: 11, lineHeight: 1.6, color: 'rgba(255,255,255,0.6)' }}>
          {tm('publisher')} · {tm('tagline')}
          <br />
          {t('rights')}
        </div>
      </div>
    </footer>
  );
}
