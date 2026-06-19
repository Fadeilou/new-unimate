import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Icon } from '@/components/ui';

interface Props {
  back?: string;
  step?: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
}

// Wizard brand banner (gradient) with optional back pill + overline step.
export function StepHeader({ back, step, title, sub }: Props) {
  const t = useTranslations('common');
  return (
    <div style={{ background: 'var(--grad-hero)', color: '#fff', padding: '18px 0 24px' }}>
      <div className="um-container-narrow">
        {back && (
          <Link
            href={back}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              background: 'rgba(255,255,255,0.14)',
              color: '#fff',
              borderRadius: 999,
              padding: '6px 12px 6px 8px',
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            <Icon name="chevL" size={16} color="#fff" />
            {t('back')}
          </Link>
        )}
        {step && (
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.8, marginTop: back ? 16 : 0 }}>
            {step}
          </div>
        )}
        <h1 style={{ fontSize: 25, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.15, marginTop: 6 }}>{title}</h1>
        {sub && <p style={{ fontSize: 14, opacity: 0.88, marginTop: 8, lineHeight: 1.5, maxWidth: 520 }}>{sub}</p>}
      </div>
    </div>
  );
}
