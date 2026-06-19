import type { CSSProperties, ReactNode } from 'react';

export type TimelineStatus = 'done' | 'active' | 'upcoming';

export interface TimelineStep {
  title: ReactNode;
  caption?: ReactNode;
  status?: TimelineStatus;
  meta?: ReactNode;
}

export interface TimelineProps {
  steps?: TimelineStep[];
  style?: CSSProperties;
}

export function Timeline({ steps = [], style = {} }: TimelineProps) {
  return (
    <div style={{ fontFamily: 'var(--font-sans)', ...style }}>
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        const status: TimelineStatus = s.status || 'upcoming';
        const color =
          status === 'done' ? 'var(--success)' : status === 'active' ? 'var(--accent)' : 'var(--ink-300)';
        return (
          <div key={i} style={{ display: 'flex', gap: 14, minHeight: last ? 'auto' : 64 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  flex: 'none',
                  background: status === 'upcoming' ? 'var(--surface-card)' : color,
                  border: status === 'upcoming' ? '2px solid var(--border-strong)' : `2px solid ${color}`,
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: status === 'active' ? '0 0 0 4px var(--orange-100)' : 'none',
                  transition: 'all var(--dur-base)',
                }}
              >
                {status === 'done' ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : status === 'active' ? (
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />
                ) : (
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-faint)' }}>{i + 1}</span>
                )}
              </span>
              {!last && (
                <span
                  style={{
                    width: 2,
                    flex: 1,
                    background: status === 'done' ? 'var(--success)' : 'var(--border-default)',
                    marginTop: 2,
                    marginBottom: 2,
                    borderRadius: 2,
                  }}
                />
              )}
            </div>
            <div style={{ paddingBottom: last ? 0 : 18, flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}>
                <span style={{ fontSize: 15, fontWeight: 700, color: status === 'upcoming' ? 'var(--text-muted)' : 'var(--text-strong)' }}>
                  {s.title}
                </span>
                {s.meta && (
                  <span style={{ fontSize: 12, color: status === 'active' ? 'var(--accent)' : 'var(--text-faint)', fontWeight: 600, flex: 'none' }}>
                    {s.meta}
                  </span>
                )}
              </div>
              {s.caption && <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2, lineHeight: 1.4 }}>{s.caption}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
