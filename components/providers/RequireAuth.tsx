'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useAuth } from './AuthProvider';
import { useRouter, usePathname } from '@/lib/i18n/routing';
import { Icon } from '@/components/ui';

// Client-side guard for the connected area. Redirects to /connexion when
// signed out (with a ?next= return path). Shows a light placeholder while
// auth hydrates so protected content never flashes.
export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, ready } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations('auth');

  useEffect(() => {
    if (ready && !user) {
      router.replace(`/connexion?next=${encodeURIComponent(pathname)}`);
    }
  }, [ready, user, router, pathname]);

  if (!ready || !user) {
    return (
      <div
        style={{
          minHeight: '50vh',
          display: 'grid',
          placeItems: 'center',
          color: 'var(--text-muted)',
          gap: 12,
        }}
      >
        <span
          className="um-spin"
          style={{
            width: 28,
            height: 28,
            borderRadius: 999,
            border: '3px solid var(--border-default)',
            borderTopColor: 'var(--brand)',
            animation: 'umspin 0.7s linear infinite',
          }}
        />
        <span style={{ fontSize: 13, fontWeight: 600 }}>{t('checking')}</span>
      </div>
    );
  }

  return <>{children}</>;
}
