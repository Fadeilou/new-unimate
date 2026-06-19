'use client';

import type { CSSProperties, ReactNode } from 'react';

export interface CheckboxProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: ReactNode;
  description?: ReactNode;
  style?: CSSProperties;
}

export function Checkbox({ checked = false, onChange, disabled = false, label = null, description = null, style = {} }: CheckboxProps) {
  return (
    <label
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        fontFamily: 'var(--font-sans)',
        ...style,
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="u-visually-hidden"
      />
      <span
        aria-hidden
        style={{
          width: 24,
          height: 24,
          flex: 'none',
          marginTop: 1,
          borderRadius: 'var(--radius-xs)',
          border: checked ? '1.5px solid var(--brand)' : '1.5px solid var(--border-strong)',
          background: checked ? 'var(--brand)' : 'var(--surface-card)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all var(--dur-fast) var(--ease-standard)',
        }}
      >
        {checked && (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </span>
      {(label || description) && (
        <span>
          {label && <span style={{ display: 'block', fontSize: 15, fontWeight: 500, color: 'var(--text-strong)' }}>{label}</span>}
          {description && <span style={{ display: 'block', fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{description}</span>}
        </span>
      )}
    </label>
  );
}
