import type { ReactNode } from 'react';
import { Money } from '@/components/ui';
import type { Pack } from '@/lib/data';

export function PriceRow({ k, v, strong }: { k: ReactNode; v: number | string; strong?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', fontSize: 14, color: strong ? 'var(--text-strong)' : 'var(--text-body)' }}>
      <span style={{ fontWeight: strong ? 700 : 500 }}>{k}</span>
      {typeof v === 'number' ? (
        <Money ghs={v} size={strong ? 22 : 15} weight={strong ? 800 : 600} color={strong ? 'var(--text-strong)' : 'var(--text-body)'} />
      ) : (
        <span style={{ fontWeight: 600 }}>{v}</span>
      )}
    </div>
  );
}

interface PriceCardProps {
  pack: Pack;
  labels: { tuition: string; housing: string; welcome: string; total: string };
}

// Price breakdown card — tuition + housing + welcome, then all-inclusive total.
export function PriceCard({ pack, labels }: PriceCardProps) {
  return (
    <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: '8px 14px' }}>
      <PriceRow k={labels.tuition} v={pack.tuition} />
      <PriceRow k={labels.housing} v={pack.rent} />
      <PriceRow k={labels.welcome} v={pack.welcome} />
      <div style={{ borderTop: '1px solid var(--border-default)', marginTop: 6, paddingTop: 4 }}>
        <PriceRow k={labels.total} v={pack.total} strong />
      </div>
    </div>
  );
}
