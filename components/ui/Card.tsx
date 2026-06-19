'use client';

import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

export type CardVariant = 'plain' | 'raised' | 'flat' | 'brand';

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'style'> {
  children: ReactNode;
  variant?: CardVariant;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  interactive?: boolean;
  style?: CSSProperties;
}

const PADS = {
  none: 0,
  sm: 'var(--space-3)',
  md: 'var(--space-4)',
  lg: 'var(--space-6)',
} as const;

const VARIANTS: Record<CardVariant, CSSProperties> = {
  plain: { background: 'var(--surface-card)', border: '1px solid var(--border-default)', boxShadow: 'none', color: 'var(--text-body)' },
  raised: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-md)', color: 'var(--text-body)' },
  flat: { background: 'var(--surface-sunken)', border: '1px solid transparent', boxShadow: 'none', color: 'var(--text-body)' },
  brand: { background: 'var(--grad-hero)', border: '1px solid transparent', boxShadow: 'var(--shadow-brand)', color: '#fff' },
};

export function Card({
  children,
  variant = 'raised',
  padding = 'md',
  interactive = false,
  style = {},
  onClick,
  ...rest
}: CardProps) {
  const v = VARIANTS[variant];
  const clickable = Boolean(onClick);
  return (
    <div
      onClick={onClick}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      onKeyDown={
        clickable
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick?.(e as unknown as React.MouseEvent<HTMLDivElement>);
              }
            }
          : undefined
      }
      style={{
        borderRadius: 'var(--radius-lg)',
        padding: PADS[padding],
        cursor: interactive ? 'pointer' : 'default',
        transition: 'transform var(--dur-base) var(--ease-standard), box-shadow var(--dur-base)',
        ...v,
        ...style,
      }}
      onMouseEnter={
        interactive
          ? (e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
            }
          : undefined
      }
      onMouseLeave={
        interactive
          ? (e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = v.boxShadow as string;
            }
          : undefined
      }
      {...rest}
    >
      {children}
    </div>
  );
}
