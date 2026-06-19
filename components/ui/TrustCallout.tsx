import type { CSSProperties, ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

export type TrustIcon = 'shield' | 'lock' | 'refund' | 'support' | 'plane' | 'check';

export interface TrustCalloutProps {
  icon?: TrustIcon;
  title: ReactNode;
  children?: ReactNode;
  variant?: 'row' | 'tile';
  emphasis?: boolean;
  style?: CSSProperties;
}

// Signature trust/safety promise block — refund, escrow, 24/7, airport.
const ICONS: Record<TrustIcon, IconName> = {
  shield: 'shieldCheck',
  lock: 'lock',
  refund: 'refund',
  support: 'chat',
  plane: 'plane',
  check: 'checkCircle',
};

export function TrustCallout({ icon = 'shield', title, children, variant = 'row', emphasis = false, style = {} }: TrustCalloutProps) {
  const isTile = variant === 'tile';
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: isTile ? 'column' : 'row',
        alignItems: isTile ? 'flex-start' : 'center',
        gap: isTile ? 12 : 14,
        padding: isTile ? 'var(--space-5)' : 'var(--space-4)',
        background: emphasis ? 'var(--trust-surface)' : 'var(--surface-card)',
        border: `1px solid ${emphasis ? 'var(--success-border)' : 'var(--border-subtle)'}`,
        borderRadius: 'var(--radius-lg)',
        boxShadow: emphasis ? 'none' : 'var(--shadow-sm)',
        fontFamily: 'var(--font-sans)',
        ...style,
      }}
    >
      <span
        style={{
          flex: 'none',
          width: 44,
          height: 44,
          borderRadius: 'var(--radius-md)',
          background: 'var(--trust-surface)',
          color: 'var(--trust)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name={ICONS[icon]} size={22} color="var(--trust)" />
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 3 }}>{title}</div>
        {children && <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.45 }}>{children}</div>}
      </div>
    </div>
  );
}
