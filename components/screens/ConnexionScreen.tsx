'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/lib/i18n/routing';
import { Banner, Button, Icon, Input, SectionLabel } from '@/components/ui';
import { useAuth } from '@/components/providers/AuthProvider';

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function ConnexionScreen() {
  const t = useTranslations('auth');
  const params = useSearchParams();
  const router = useRouter();
  const { login, register, loginDemo } = useAuth();

  const initialMode = params.get('mode') === 'register' ? 'register' : 'login';
  const next = params.get('next') || '/espace';

  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState<{ name?: string; email?: string; password?: string }>({});

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((s) => ({ ...s, [k]: e.target.value }));

  const submit = () => {
    const next_err: typeof err = {};
    if (mode === 'register' && !form.name.trim()) next_err.name = t('errName');
    if (!EMAIL_RE.test(form.email)) next_err.email = t('errEmail');
    if (form.password.length < 6) next_err.password = t('errPassword');
    setErr(next_err);
    if (Object.keys(next_err).length > 0) return;
    if (mode === 'register') register(form.name, form.email, form.password);
    else login(form.email, form.password);
    router.push(next);
  };

  const goDemo = () => {
    loginDemo();
    router.push(next);
  };

  const isRegister = mode === 'register';

  return (
    <div style={{ paddingBottom: 40 }}>
      <div style={{ background: 'var(--grad-hero)', color: '#fff', padding: '24px 0 28px' }}>
        <div className="um-container-narrow">
          <SectionLabel style={{ color: 'rgba(255,255,255,0.8)' }}>UniMate</SectionLabel>
          <h1 style={{ fontSize: 'clamp(24px, 3.5vw, 32px)', fontWeight: 800, letterSpacing: '-0.02em', marginTop: 6 }}>
            {isRegister ? t('registerTitle') : t('loginTitle')}
          </h1>
          <p style={{ fontSize: 14.5, opacity: 0.9, marginTop: 8, lineHeight: 1.5, maxWidth: 460 }}>
            {isRegister ? t('registerSub') : t('loginSub')}
          </p>
        </div>
      </div>

      <div className="um-container-narrow" style={{ marginTop: -16, maxWidth: 480 }}>
        <div style={{ background: 'var(--surface-card)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-subtle)', padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {isRegister && (
            <Input label={t('name')} placeholder={t('namePlaceholder')} value={form.name} onChange={set('name')} error={err.name} />
          )}
          <Input label={t('email')} type="email" placeholder={t('emailPlaceholder')} value={form.email} onChange={set('email')} error={err.email} />
          <Input label={t('password')} type="password" placeholder={t('passwordPlaceholder')} value={form.password} onChange={set('password')} error={err.password} />

          <Banner tone="info">{t('demoHint')}</Banner>

          <Button variant="accent" size="lg" block iconRight={<Icon name="arrowR" size={19} color="#fff" />} onClick={submit}>
            {isRegister ? t('register') : t('login')}
          </Button>
          <Button variant="secondary" size="lg" block iconLeft={<Icon name="user" size={18} color="var(--brand)" />} onClick={goDemo}>
            {t('demo')}
          </Button>

          <div style={{ textAlign: 'center', fontSize: 13.5, color: 'var(--text-muted)' }}>
            {isRegister ? t('hasAccount') : t('noAccount')}{' '}
            <button
              type="button"
              onClick={() => {
                setErr({});
                setMode(isRegister ? 'login' : 'register');
              }}
              style={{ color: 'var(--brand)', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 13.5 }}
            >
              {isRegister ? t('switchLogin') : t('switchRegister')}
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', color: 'var(--text-faint)', fontSize: 12, fontWeight: 600 }}>
            <Icon name="lock" size={14} color="var(--text-faint)" />
            {t('secured')}
          </div>
        </div>
      </div>
    </div>
  );
}
