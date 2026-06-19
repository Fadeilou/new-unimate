import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Icon } from '@/components/ui';

interface Props {
  back: string;
  title: ReactNode;
  sub?: ReactNode;
  right?: ReactNode;
  /** Bottom border (default) vs none. */
  bordered?: boolean;
}

// Plain white screen header: back button + title + optional sub / right slot.
export function BackHeader({ back, title, sub, right, bordered = true }: Props) {
  const t = useTranslations('common');
  return (
    <div style={{ borderBottom: bordered ? '1px solid var(--border-subtle)' : 'none' }}>
      <div className="um-container" style={{ display: 'flex', alignItems: 'center', gap: 12, paddingTop: 14, paddingBottom: 12 }}>
        <Link
          href={back}
          aria-label={t('back')}
          style={{ width: 38, height: 38, borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border-default)', background: 'var(--surface-card)', display: 'grid', placeItems: 'center', flex: 'none' }}
        >
          <Icon name="chevL" size={20} color="var(--text-strong)" />
        </Link>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.01em' }}>{title}</div>
          {sub && <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{sub}</div>}
        </div>
        {right}
      </div>
    </div>
  );
}
