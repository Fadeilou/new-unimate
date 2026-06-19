'use client';

import type { CSSProperties, ReactNode } from 'react';

export interface SwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: ReactNode;
  style?: CSSProperties;
}

export function Switch({ checked = false, onChange, disabled = false, label = null, style = {} }: SwitchProps) {
  return (
    <label
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        fontFamily: 'var(--font-sans)',
        ...style,
      }}
    >
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="u-visually-hidden"
      />
      <span
        aria-hidden
        style={{
          width: 46,
          height: 28,
          borderRadius: 'var(--radius-pill)',
          flex: 'none',
          background: checked ? 'var(--brand)' : 'var(--ink-300)',
          position: 'relative',
          transition: 'background var(--dur-base) var(--ease-standard)',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: 3,
            left: checked ? 21 : 3,
            width: 22,
            height: 22,
            borderRadius: '50%',
            background: '#fff',
            boxShadow: 'var(--shadow-sm)',
            transition: 'left var(--dur-base) var(--ease-emphasized)',
          }}
        />
      </span>
      {label && <span style={{ fontSize: 15, color: 'var(--text-body)' }}>{label}</span>}
    </label>
  );
}
