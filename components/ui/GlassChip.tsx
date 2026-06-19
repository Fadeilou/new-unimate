import type { CSSProperties, ReactNode } from 'react';

export interface GlassChipProps {
  children: ReactNode;
  left?: number | string;
  right?: number | string;
  top?: number | string;
  bottom?: number | string;
  style?: CSSProperties;
}

// Frosted pill overlaid on an image (rating, duration, "À la une"…).
export function GlassChip({ children, left, right, top, bottom, style }: GlassChipProps) {
  return (
    <span
      style={{
        position: 'absolute',
        left,
        right,
        top,
        bottom,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        background: 'rgba(14,23,38,0.58)',
        backdropFilter: 'blur(6px)',
        color: '#fff',
        padding: '5px 10px',
        borderRadius: 999,
        fontSize: 11.5,
        fontWeight: 700,
        ...style,
      }}
    >
      {children}
    </span>
  );
}
