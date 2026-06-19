'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/lib/i18n/routing';
import { Icon } from '@/components/ui';
import { APP_NAV } from './nav';

export function AppSidebar() {
  const t = useTranslations('appNav');
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === '/espace' ? pathname === '/espace' : pathname.startsWith(href);

  return (
    <>
      {/* Desktop: vertical sidebar */}
      <aside
        className="um-only-desktop"
        aria-label="Espace étudiant"
        style={{
          width: 248,
          flex: 'none',
          alignSelf: 'flex-start',
          position: 'sticky',
          top: 'calc(var(--header-h) + 1px)',
          background: 'var(--surface-card)',
          borderRight: '1px solid var(--border-subtle)',
          padding: '24px 16px',
          minHeight: 'calc(100vh - var(--header-h))',
        }}
      >
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {APP_NAV.map((item) => {
            const on = isActive(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={on ? 'page' : undefined}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '11px 12px',
                  borderRadius: 'var(--radius-md)',
                  background: on ? 'var(--brand-subtle)' : 'transparent',
                  color: on ? 'var(--brand)' : 'var(--text-body)',
                  fontWeight: on ? 700 : 600,
                  fontSize: 14.5,
                }}
              >
                <Icon name={item.icon} size={19} color={on ? 'var(--brand)' : 'var(--text-muted)'} />
                {t(item.labelKey)}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile: horizontal scroller pinned under the header */}
      <nav
        className="um-flex-mobile um-noscroll"
        aria-label="Espace étudiant"
        style={{
          position: 'sticky',
          top: 'var(--header-h)',
          zIndex: 30,
          gap: 8,
          overflowX: 'auto',
          padding: '10px 16px',
          background: 'var(--surface-card)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        {APP_NAV.map((item) => {
          const on = isActive(item.href);
          return (
            <Link
              key={item.key}
              href={item.href}
              aria-current={on ? 'page' : undefined}
              style={{
                flex: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                height: 36,
                padding: '0 13px',
                borderRadius: 999,
                whiteSpace: 'nowrap',
                border: on ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)',
                background: on ? 'var(--brand)' : 'var(--surface-card)',
                color: on ? '#fff' : 'var(--text-muted)',
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              <Icon name={item.icon} size={16} color={on ? '#fff' : 'var(--text-muted)'} />
              {t(item.labelKey)}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
