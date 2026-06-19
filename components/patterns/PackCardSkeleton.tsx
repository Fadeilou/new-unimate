import type { CSSProperties } from 'react';

const box = (s: CSSProperties): CSSProperties => ({
  background: 'linear-gradient(90deg,var(--ink-100),var(--ink-150),var(--ink-100))',
  backgroundSize: '200% 100%',
  animation: 'umshimmer 1.3s linear infinite',
  borderRadius: 8,
  ...s,
});

export function PackCardSkeleton() {
  return (
    <div style={{ background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
      <div style={box({ height: 152, borderRadius: 0 })} />
      <div style={{ padding: 14 }}>
        <div style={box({ height: 16, width: '70%' })} />
        <div style={box({ height: 12, width: '50%', marginTop: 10 })} />
        <div style={box({ height: 12, width: '40%', marginTop: 16 })} />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
          <div style={box({ height: 22, width: 90 })} />
          <div style={box({ height: 22, width: 50 })} />
        </div>
      </div>
    </div>
  );
}
