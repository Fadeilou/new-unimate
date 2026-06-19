'use client';

import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'ghost' | 'success' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'style'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
  loading?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  style?: CSSProperties;
}

const SIZES: Record<ButtonSize, { h: number; px: number; fs: number; gap: number; r: string }> = {
  sm: { h: 38, px: 14, fs: 14, gap: 6, r: 'var(--radius-sm)' },
  md: { h: 48, px: 18, fs: 15, gap: 8, r: 'var(--radius-md)' },
  lg: { h: 56, px: 22, fs: 16, gap: 10, r: 'var(--radius-md)' },
};

const VARIANTS: Record<ButtonVariant, { background: string; color: string; border: string; shadow: string }> = {
  primary: { background: 'var(--brand)', color: 'var(--text-on-brand)', border: '1px solid transparent', shadow: 'var(--shadow-sm)' },
  accent: { background: 'var(--accent)', color: '#fff', border: '1px solid transparent', shadow: 'var(--shadow-accent)' },
  secondary: { background: 'var(--surface-card)', color: 'var(--text-brand)', border: '1.5px solid var(--border-strong)', shadow: 'none' },
  ghost: { background: 'transparent', color: 'var(--text-brand)', border: '1px solid transparent', shadow: 'none' },
  success: { background: 'var(--success)', color: '#fff', border: '1px solid transparent', shadow: 'var(--shadow-sm)' },
  danger: { background: 'var(--danger)', color: '#fff', border: '1px solid transparent', shadow: 'none' },
};

function Spinner() {
  return (
    <span
      style={{
        width: 16,
        height: 16,
        borderRadius: '50%',
        border: '2px solid rgba(255,255,255,0.4)',
        borderTopColor: '#fff',
        display: 'inline-block',
        animation: 'umspin 0.7s linear infinite',
      }}
    />
  );
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  block = false,
  disabled = false,
  loading = false,
  iconLeft = null,
  iconRight = null,
  type = 'button',
  onClick,
  style = {},
  ...rest
}: ButtonProps) {
  const s = SIZES[size];
  const v = VARIANTS[variant];
  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      style={{
        display: block ? 'flex' : 'inline-flex',
        width: block ? '100%' : 'auto',
        alignItems: 'center',
        justifyContent: 'center',
        gap: s.gap,
        height: s.h,
        padding: `0 ${s.px}px`,
        fontFamily: 'var(--font-sans)',
        fontWeight: 700,
        fontSize: s.fs,
        lineHeight: 1,
        letterSpacing: '-0.01em',
        color: v.color,
        background: v.background,
        border: v.border,
        borderRadius: s.r,
        boxShadow: disabled ? 'none' : v.shadow,
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition:
          'transform var(--dur-fast) var(--ease-standard), filter var(--dur-fast) var(--ease-standard), background var(--dur-fast)',
        WebkitTapHighlightColor: 'transparent',
        ...style,
      }}
      onMouseDown={(e) => {
        if (!disabled && !loading) e.currentTarget.style.transform = 'scale(0.97)';
      }}
      onMouseUp={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
      }}
      {...rest}
    >
      {loading ? <Spinner /> : iconLeft}
      {children}
      {!loading && iconRight}
    </button>
  );
}
