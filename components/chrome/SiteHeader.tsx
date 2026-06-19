'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/lib/i18n/routing';
import { Avatar, Icon } from '@/components/ui';
import { useAuth } from '@/components/providers/AuthProvider';
import { LangCurrencyMenu } from './LangCurrencyMenu';
import { MenuDrawer } from './MenuDrawer';
import { PRIMARY_NAV } from './nav';

export function SiteHeader() {
  const t = useTranslations();
  const pathname = usePathname();
  const { user } = useAuth();
  const [pop, setPop] = useState(false);
  const [drawer, setDrawer] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(255,255,255,0.88)',
        backdropFilter: 'saturate(180%) blur(12px)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div
        className="um-container"
        style={{ display: 'flex', alignItems: 'center', gap: 14, minHeight: 'var(--header-h)' }}
      >
        <Link href="/" aria-label="UniMate" style={{ display: 'flex', alignItems: 'center', padding: 0 }}>
          <Image src="/assets/logo-unimate.png" alt="UniMate" width={108} height={24} style={{ height: 24, width: 'auto' }} priority />
        </Link>

        {/* Desktop horizontal nav */}
        <nav className="um-flex-desktop" style={{ gap: 4, marginLeft: 12 }} aria-label="Navigation principale">
          {PRIMARY_NAV.map((item) => {
            const on = isActive(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={on ? 'page' : undefined}
                style={{
                  padding: '8px 14px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: 14.5,
                  fontWeight: on ? 700 : 600,
                  color: on ? 'var(--brand)' : 'var(--text-body)',
                  background: on ? 'var(--brand-subtle)' : 'transparent',
                }}
              >
                {t(`nav.${item.key}`)}
              </Link>
            );
          })}
        </nav>

        <div style={{ flex: 1 }} />

        <LangCurrencyMenu open={pop} onToggle={() => setPop((o) => !o)} onClose={() => setPop(false)} />

        {/* Desktop auth */}
        <div className="um-flex-desktop" style={{ alignItems: 'center', gap: 14 }}>
          {user ? (
            <Link href="/espace" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)' }}>
              <Avatar name={user.name} size="sm" />
              {t('nav.space')}
            </Link>
          ) : (
            <>
              <Link href="/connexion" style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)' }}>
                {t('common.login')}
              </Link>
              <Link
                href="/connexion?mode=register"
                style={{
                  height: 40,
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '0 18px',
                  borderRadius: 999,
                  background: 'var(--brand)',
                  color: '#fff',
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                {t('common.signup')}
              </Link>
            </>
          )}
        </div>

        {/* Mobile burger */}
        <button
          className="um-iflex-mobile"
          onClick={() => setDrawer(true)}
          aria-label={t('common.menu')}
          style={{
            width: 38,
            height: 38,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 'var(--radius-sm)',
            border: '1.5px solid var(--border-default)',
            background: 'var(--surface-card)',
            cursor: 'pointer',
          }}
        >
          <Icon name="menu" size={20} color="var(--text-strong)" />
        </button>
      </div>

      {/* Popover click-away */}
      {pop && <button aria-hidden tabIndex={-1} onClick={() => setPop(false)} style={{ position: 'fixed', inset: 0, zIndex: 55, border: 'none', background: 'transparent', cursor: 'default' }} />}

      <MenuDrawer open={drawer} onClose={() => setDrawer(false)} />
    </header>
  );
}
