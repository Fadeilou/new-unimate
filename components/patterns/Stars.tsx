import { Icon } from '@/components/ui';

export function Stars({ n, size = 14 }: { n: number; size?: number }) {
  return (
    <span style={{ display: 'inline-flex', gap: 1 }} aria-label={`${n} / 5`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Icon key={i} name="star" size={size} color={i < n ? 'var(--orange-400)' : 'var(--ink-200)'} />
      ))}
    </span>
  );
}
