'use client';

import { useState, useTransition, type ReactNode } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, useRouter, usePathname, type Locale } from '@/lib/i18n/routing';
import { Avatar, Badge, Button, Icon, SectionLabel, Select, Switch, type IconName } from '@/components/ui';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { useAuth } from '@/components/providers/AuthProvider';
import { isCurrencyCode } from '@/lib/currency';

const CARD: React.CSSProperties = {
  background: 'var(--surface-card)',
  border: '1px solid var(--border-subtle)',
  borderRadius: 'var(--radius-lg)',
  boxShadow: 'var(--shadow-sm)',
};

function Row({ icon, label, value, href }: { icon: IconName; label: string; value?: ReactNode; href: string }) {
  return (
    <Link href={href} style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', padding: 14, borderBottom: '1px solid var(--border-subtle)' }}>
      <span style={{ width: 36, height: 36, borderRadius: 'var(--radius-sm)', background: 'var(--brand-subtle)', display: 'grid', placeItems: 'center', flex: 'none' }}>
        <Icon name={icon} size={18} color="var(--brand)" />
      </span>
      <span style={{ flex: 1, fontSize: 14.5, fontWeight: 600, color: 'var(--text-strong)' }}>{label}</span>
      {value && <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{value}</span>}
      <Icon name="chevR" size={18} color="var(--text-faint)" />
    </Link>
  );
}

export function ProfilScreen() {
  const t = useTranslations('profile');
  const tc = useTranslations('common');
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();
  const { currency, setCurrency } = useCurrency();
  const { user, logout } = useAuth();
  const [notif, setNotif] = useState(true);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const switchLocale = (next: string) => {
    startTransition(() => {
      router.replace(pathname, { locale: next as Locale });
    });
  };

  return (
    <div style={{ paddingBottom: 28 }}>
      <div style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="um-container" style={{ paddingTop: 14, paddingBottom: 12 }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.01em' }}>{t('title')}</div>
        </div>
      </div>

      <div className="um-container" style={{ paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* user card */}
        <div style={{ ...CARD, display: 'flex', alignItems: 'center', gap: 14, padding: 16 }}>
          <Avatar name={user?.name ?? t('name')} size="xl" ring />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--text-strong)' }}>{user?.name ?? t('name')}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{user?.email ?? t('email')}</div>
            <div style={{ marginTop: 6 }}>
              <Badge tone="success" dot size="sm">{t('identityVerified')}</Badge>
            </div>
          </div>
        </div>

        {/* preferences */}
        <div>
          <SectionLabel style={{ marginBottom: 10 }}>{t('preferences')}</SectionLabel>
          <div style={{ ...CARD, display: 'flex', flexDirection: 'column', gap: 12, padding: 16 }}>
            <Select
              label={t('language')}
              value={locale}
              onChange={(e) => switchLocale(e.target.value)}
              options={[
                { value: 'fr', label: 'Français' },
                { value: 'pt', label: 'Português' },
                { value: 'en', label: 'English' },
              ]}
            />
            <Select
              label={t('currency')}
              value={currency}
              onChange={(e) => {
                if (isCurrencyCode(e.target.value)) setCurrency(e.target.value);
              }}
              options={[
                { value: 'GHS', label: t('currencyGHS') },
                { value: 'FCFA', label: t('currencyFCFA') },
                { value: 'USD', label: t('currencyUSD') },
              ]}
            />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 4 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-strong)' }}>{t('notifTitle')}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t('notifBody')}</div>
              </div>
              <Switch checked={notif} onChange={setNotif} />
            </div>
          </div>
        </div>

        {/* account */}
        <div>
          <SectionLabel style={{ marginBottom: 10 }}>{t('account')}</SectionLabel>
          <div style={{ ...CARD, overflow: 'hidden' }}>
            <Row icon="doc" label={t('myDocuments')} value={t('documentsReady')} href="/espace/documents" />
            <Row icon="shield" label={t('security')} href="/profil" />
            <Row icon="card" label={t('paymentMethods')} href="/profil" />
            <Row icon="chat" label={t('helpContact')} href="/garanties" />
          </div>
        </div>

        <Button
          variant="secondary"
          size="lg"
          block
          onClick={handleLogout}
          iconLeft={<Icon name="arrowL" size={18} color="var(--danger)" />}
          style={{ color: 'var(--danger)', borderColor: 'var(--danger-border)' }}
        >
          {tc('logout')}
        </Button>
      </div>
    </div>
  );
}
