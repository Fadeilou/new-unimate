'use client';

import Image from 'next/image';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { Icon } from './Icon';

export type PhotoTone = 'blue' | 'warm' | 'slate' | 'green' | 'deep';

export interface PhotoProps {
  src?: string;
  alt?: string;
  /** Shown in the annotated fallback when no image / load error. */
  keyword?: string;
  h?: number;
  tone?: PhotoTone;
  radius?: number | string;
  /** CSS background applied as an overlay above the image. */
  overlay?: string;
  children?: ReactNode;
  style?: CSSProperties;
  imgStyle?: CSSProperties;
  priority?: boolean;
}

const TONES: Record<PhotoTone, string> = {
  blue: 'linear-gradient(135deg,#dbe6ff,#c3d2f8)',
  warm: 'linear-gradient(135deg,#ffe7d1,#fdcba3)',
  slate: 'linear-gradient(135deg,#e9edf3,#d7deea)',
  green: 'linear-gradient(135deg,#dcf3e7,#bfe9d2)',
  deep: 'linear-gradient(150deg,#0C388D,#0E3C9E 55%,#1A4FBF)',
};

// Real stock photo via next/image with a graceful annotated fallback.
export function Photo({
  src,
  alt = '',
  keyword,
  h = 180,
  tone = 'blue',
  radius = 'var(--radius-lg)',
  overlay,
  children,
  style,
  imgStyle,
  priority = false,
}: PhotoProps) {
  const [failed, setFailed] = useState(!src);
  return (
    <div
      style={{
        position: 'relative',
        height: h,
        borderRadius: radius,
        overflow: 'hidden',
        background: TONES[tone],
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      {!failed && src && (
        <Image
          src={src}
          alt={alt || keyword || ''}
          fill
          sizes="(max-width: 1024px) 100vw, 1140px"
          priority={priority}
          onError={() => setFailed(true)}
          style={{ objectFit: 'cover', ...imgStyle }}
        />
      )}
      {failed && (
        <div style={{ textAlign: 'center', color: 'rgba(14,60,158,0.55)', padding: 16 }}>
          <Icon name="image" size={30} color="rgba(14,60,158,0.45)" style={{ margin: '0 auto' }} />
          {keyword && (
            <div style={{ fontSize: 11, fontWeight: 700, marginTop: 8, color: 'rgba(14,60,158,0.6)', letterSpacing: '0.01em' }}>
              Photo : {keyword}
            </div>
          )}
        </div>
      )}
      {overlay && <div style={{ position: 'absolute', inset: 0, background: overlay }} />}
      {children}
    </div>
  );
}
