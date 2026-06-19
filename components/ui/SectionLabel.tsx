import type { CSSProperties, ReactNode } from 'react';

export interface SectionLabelProps {
  children: ReactNode;
  style?: CSSProperties;
}

// Overline label — UPPERCASE, wide tracking (e.g. "ÉTAPE 2 SUR 4").
export function SectionLabel({ children, style }: SectionLabelProps) {
  return (
    <div
      style={{
        fontSize: 11,
        fontWeight: 800,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: 'var(--text-faint)',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
