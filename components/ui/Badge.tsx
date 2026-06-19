import type { CSSProperties, ReactNode } from 'react';

export type BadgeTone =
  | 'neutral'
  | 'brand'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger'
  | 'trust'
  | 'solid';

export interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  size?: 'sm' | 'md';
  dot?: boolean;
  icon?: ReactNode;
  style?: CSSProperties;
}

const TONES: Record<BadgeTone, { bg: string; fg: string; dot: string }> = {
  neutral: { bg: 'var(--ink-100)', fg: 'var(--ink-700)', dot: 'var(--ink-400)' },
  brand: { bg: 'var(--blue-50)', fg: 'var(--blue-700)', dot: 'var(--blue-500)' },
  accent: { bg: 'var(--orange-50)', fg: 'var(--orange-700)', dot: 'var(--orange-500)' },
  success: { bg: 'var(--success-surface)', fg: 'var(--green-600)', dot: 'var(--success)' },
  warning: { bg: 'var(--warning-surface)', fg: 'var(--amber-600)', dot: 'var(--warning)' },
  danger: { bg: 'var(--danger-surface)', fg: 'var(--red-600)', dot: 'var(--danger)' },
  trust: { bg: 'var(--trust-surface)', fg: 'var(--trust-ink)', dot: 'var(--trust)' },
  solid: { bg: 'var(--brand)', fg: '#fff', dot: '#fff' },
};

export function Badge({ children, tone = 'neutral', size = 'md', dot = false, icon = null, style = {} }: BadgeProps) {
  const t = TONES[tone];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: size === 'sm' ? '3px 8px' : '5px 11px',
        fontFamily: 'var(--font-sans)',
        fontWeight: 700,
        fontSize: size === 'sm' ? 11 : 12.5,
        lineHeight: 1,
        letterSpacing: '0.01em',
        color: t.fg,
        background: t.bg,
        borderRadius: 'var(--radius-pill)',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: t.dot }} />}
      {icon}
      {children}
    </span>
  );
}
