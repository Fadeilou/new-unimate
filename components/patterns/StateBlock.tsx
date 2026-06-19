import type { ReactNode } from 'react';
import { Button, Icon, type IconName } from '@/components/ui';

interface Props {
  icon: IconName;
  tone: { bg: string; fg: string };
  title: ReactNode;
  sub: ReactNode;
  cta?: string;
  onCta?: () => void;
  secondary?: ReactNode;
}

// Empty / error / not-found state — centred icon, title, sub, optional CTA.
export function StateBlock({ icon, tone, title, sub, cta, onCta, secondary }: Props) {
  return (
    <div style={{ textAlign: 'center', padding: '48px 24px' }}>
      <div style={{ width: 68, height: 68, borderRadius: 999, margin: '0 auto', display: 'grid', placeItems: 'center', background: tone.bg, color: tone.fg }}>
        <Icon name={icon} size={30} color={tone.fg} />
      </div>
      <h3 style={{ fontSize: 19, fontWeight: 800, color: 'var(--text-strong)', marginTop: 18, letterSpacing: '-0.01em' }}>{title}</h3>
      <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.55, maxWidth: 320, marginLeft: 'auto', marginRight: 'auto' }}>{sub}</p>
      {cta && (
        <div style={{ marginTop: 20, display: 'inline-flex' }}>
          <Button variant="primary" size="lg" onClick={onCta}>
            {cta}
          </Button>
        </div>
      )}
      {secondary}
    </div>
  );
}
