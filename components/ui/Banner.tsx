'use client';

import type { CSSProperties, ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

export type BannerTone = 'info' | 'success' | 'warning' | 'danger' | 'trust';

export interface BannerProps {
  tone?: BannerTone;
  title?: ReactNode;
  children?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  onClose?: (() => void) | null;
  style?: CSSProperties;
}

const TONES: Record<BannerTone, { bg: string; bd: string; fg: string; ico: string; name: IconName }> = {
  info: { bg: 'var(--info-surface)', bd: 'var(--border-brand)', fg: 'var(--blue-700)', ico: 'var(--info)', name: 'info' },
  success: { bg: 'var(--success-surface)', bd: 'var(--success-border)', fg: 'var(--green-600)', ico: 'var(--success)', name: 'checkCircle' },
  warning: { bg: 'var(--warning-surface)', bd: 'var(--warning-border)', fg: 'var(--amber-600)', ico: 'var(--warning)', name: 'alertCircle' },
  danger: { bg: 'var(--danger-surface)', bd: 'var(--danger-border)', fg: 'var(--red-600)', ico: 'var(--danger)', name: 'alertCircle' },
  trust: { bg: 'var(--trust-surface)', bd: 'var(--success-border)', fg: 'var(--trust-ink)', ico: 'var(--trust)', name: 'checkCircle' },
};

export function Banner({ tone = 'info', title, children, icon = null, action = null, onClose = null, style = {} }: BannerProps) {
  const t = TONES[tone];
  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
        padding: 'var(--space-4)',
        background: t.bg,
        border: `1px solid ${t.bd}`,
        borderRadius: 'var(--radius-md)',
        fontFamily: 'var(--font-sans)',
        ...style,
      }}
    >
      <span style={{ color: t.ico, flex: 'none', display: 'flex', marginTop: 1 }}>
        {icon || <Icon name={t.name} size={20} color={t.ico} />}
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && (
          <div style={{ fontSize: 14.5, fontWeight: 700, color: t.fg, marginBottom: children ? 3 : 0 }}>{title}</div>
        )}
        {children && (
          <div style={{ fontSize: 13.5, color: 'var(--text-body)', lineHeight: 1.45 }}>{children}</div>
        )}
        {action && <div style={{ marginTop: 10 }}>{action}</div>}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Fermer"
          style={{
            flex: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-muted)',
            padding: 2,
            lineHeight: 0,
          }}
        >
          <Icon name="x" size={16} color="var(--text-muted)" stroke={2.4} />
        </button>
      )}
    </div>
  );
}
