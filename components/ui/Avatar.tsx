import Image from 'next/image';
import type { CSSProperties } from 'react';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';
export type AvatarStatus = 'online' | 'busy' | 'offline';

export interface AvatarProps {
  src?: string | null;
  name?: string;
  size?: AvatarSize;
  ring?: boolean;
  status?: AvatarStatus | null;
  style?: CSSProperties;
}

const SIZES: Record<AvatarSize, number> = { sm: 32, md: 40, lg: 56, xl: 72 };

const STATUS_COLORS: Record<AvatarStatus, string> = {
  online: 'var(--success)',
  busy: 'var(--warning)',
  offline: 'var(--ink-300)',
};

export function Avatar({ src = null, name = '', size = 'md', ring = false, status = null, style = {} }: AvatarProps) {
  const px = SIZES[size];
  const initials = (name || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  return (
    <span style={{ position: 'relative', display: 'inline-block', width: px, height: px, ...style }}>
      <span
        style={{
          width: px,
          height: px,
          borderRadius: '50%',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: src ? 'var(--ink-100)' : 'var(--grad-u)',
          color: '#fff',
          fontFamily: 'var(--font-sans)',
          fontWeight: 700,
          fontSize: px * 0.4,
          letterSpacing: '-0.01em',
          boxShadow: ring ? '0 0 0 2px var(--surface-card), 0 0 0 4px var(--accent)' : 'none',
        }}
      >
        {src ? (
          <Image src={src} alt={name} width={px} height={px} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          initials
        )}
      </span>
      {status && (
        <span
          style={{
            position: 'absolute',
            right: 0,
            bottom: 0,
            width: px * 0.3,
            height: px * 0.3,
            borderRadius: '50%',
            background: STATUS_COLORS[status],
            boxShadow: '0 0 0 2px var(--surface-card)',
          }}
        />
      )}
    </span>
  );
}
