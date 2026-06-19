'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Icon } from '@/components/ui';
import { DRAWER_NAV } from './nav';

interface Props {
  open: boolean;
  onClose: () => void;
}

export function MenuDrawer({ open, onClose }: Props) {
  const t = useTranslations();
  return (
    <div
      className="um-only-mobile"
      style={{ position: 'fixed', inset: 0, zIndex: 80, pointerEvents: open ? 'auto' : 'none' }}
      aria-hidden={!open}
    >
      <button
        type="button"
        aria-label={t('common.close')}
        tabIndex={open ? 0 : -1}
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          border: 'none',
          cursor: 'pointer',
          background: 'rgba(10,15,26,0.45)',
          opacity: open ? 1 : 0,
          transition: 'opacity var(--dur-base) var(--ease-standard)',
        }}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t('common.menu')}
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          width: 290,
          maxWidth: '84%',
          background: 'var(--surface-card)',
          boxShadow: 'var(--shadow-xl)',
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform var(--dur-slow) var(--ease-standard)',
          display: 'flex',
          flexDirection: 'column',
          padding: 18,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <Image src="/assets/logo-unimate.png" alt="UniMate" width={108} height={24} style={{ height: 24, width: 'auto' }} />
          <button
            onClick={onClose}
            aria-label={t('common.close')}
            style={{ width: 38, height: 38, borderRadius: 'var(--radius-sm)', border: 'none', background: 'var(--surface-sunken)', cursor: 'pointer', display: 'grid', placeItems: 'center' }}
          >
            <Icon name="x" size={20} color="var(--text-strong)" />
          </button>
        </div>
        <div style={{ overflowY: 'auto', flex: 1, margin: '0 -8px', padding: '0 8px' }}>
          {DRAWER_NAV.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              onClick={onClose}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 8px',
                borderBottom: '1px solid var(--border-subtle)',
                fontSize: 16,
                fontWeight: 600,
                color: 'var(--text-strong)',
              }}
            >
              {t(`nav.${item.key}`)}
              <Icon name="chevR" size={18} color="var(--text-faint)" />
            </Link>
          ))}
        </div>
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 16 }}>
          <Link
            href="/connexion?mode=register"
            onClick={onClose}
            style={{ height: 48, borderRadius: 999, background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 15, display: 'grid', placeItems: 'center' }}
          >
            {t('common.signup')}
          </Link>
          <Link
            href="/connexion"
            onClick={onClose}
            style={{ height: 48, borderRadius: 999, border: '1.5px solid var(--border-strong)', background: 'var(--surface-card)', color: 'var(--text-strong)', fontWeight: 700, fontSize: 15, display: 'grid', placeItems: 'center' }}
          >
            {t('common.login')}
          </Link>
        </div>
      </div>
    </div>
  );
}
