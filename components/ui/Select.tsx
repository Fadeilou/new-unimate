'use client';

import { useId, type CSSProperties, type ReactNode, type SelectHTMLAttributes } from 'react';

export type SelectOption = string | { value: string; label: string };

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size' | 'style'> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  options?: SelectOption[];
  placeholder?: string;
  size?: 'sm' | 'md' | 'lg';
  style?: CSSProperties;
}

export function Select({
  label,
  hint,
  error,
  options = [],
  placeholder = 'Choisir…',
  size = 'md',
  disabled = false,
  id,
  value,
  onChange,
  style = {},
  ...rest
}: SelectProps) {
  const reactId = useId();
  const selectId = id || reactId;
  const h = size === 'lg' ? 56 : size === 'sm' ? 40 : 48;
  const borderColor = error ? 'var(--danger)' : 'var(--border-strong)';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: 'var(--font-sans)', ...style }}>
      {label && (
        <label htmlFor={selectId} style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-body)' }}>
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        <select
          id={selectId}
          disabled={disabled}
          value={value}
          onChange={onChange}
          style={{
            width: '100%',
            height: h,
            padding: '0 40px 0 14px',
            appearance: 'none',
            WebkitAppearance: 'none',
            background: disabled ? 'var(--surface-sunken)' : 'var(--surface-card)',
            border: `1.5px solid ${borderColor}`,
            borderRadius: 'var(--radius-md)',
            fontSize: 15,
            color: value ? 'var(--text-strong)' : 'var(--text-faint)',
            fontFamily: 'var(--font-sans)',
            cursor: disabled ? 'not-allowed' : 'pointer',
          }}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => {
            const opt = typeof o === 'string' ? { value: o, label: o } : o;
            return (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            );
          })}
        </select>
        <svg
          style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--text-muted)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
      {(hint || error) && (
        <span style={{ fontSize: 12, color: error ? 'var(--danger)' : 'var(--text-muted)' }}>{error || hint}</span>
      )}
    </div>
  );
}
