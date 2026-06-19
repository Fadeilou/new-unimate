'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { BackHeader } from '@/components/patterns/BackHeader';
import { Avatar, Icon } from '@/components/ui';
import { BUDDY_SEED, type BuddyMessage } from '@/lib/data';

export function BuddyScreen() {
  const t = useTranslations('buddy');
  const [msgs, setMsgs] = useState<BuddyMessage[]>(BUDDY_SEED);
  const [draft, setDraft] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [msgs]);

  const send = (text: string) => {
    const v = text.trim();
    if (!v) return;
    setMsgs((m) => [...m, { from: 'me', text: v }]);
  };

  const submit = () => {
    send(draft);
    setDraft('');
  };

  const quick = [t('quick1'), t('quick2'), t('quick3')];

  return (
    <div style={{ paddingBottom: 12 }}>
      <BackHeader
        back="/espace"
        title={t('name')}
        sub={t('meta')}
        right={<Avatar name="Kwame Boateng" size="md" status="online" />}
      />

      <div className="um-container" style={{ paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ textAlign: 'center', fontSize: 11.5, color: 'var(--text-faint)', fontWeight: 600 }}>{t('today')}</div>
        {msgs.map((m, i) => {
          const me = m.from === 'me';
          return (
            <div key={i} style={{ display: 'flex', justifyContent: me ? 'flex-end' : 'flex-start', gap: 8, alignItems: 'flex-end' }}>
              {!me && <Avatar name="Kwame Boateng" size="sm" />}
              <div
                style={{
                  maxWidth: '76%',
                  padding: '10px 13px',
                  borderRadius: me ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  background: me ? 'var(--brand)' : 'var(--surface-card)',
                  color: me ? '#fff' : 'var(--text-body)',
                  border: me ? 'none' : '1px solid var(--border-subtle)',
                  boxShadow: 'var(--shadow-xs)',
                  fontSize: 14,
                  lineHeight: 1.4,
                }}
              >
                {m.text}
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {/* quick replies */}
      <div className="um-container um-noscroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingTop: 12, paddingBottom: 8 }}>
        {quick.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => send(q)}
            style={{ flex: 'none', height: 36, padding: '0 13px', borderRadius: 999, border: '1.5px solid var(--border-default)', background: 'var(--surface-card)', color: 'var(--brand)', fontSize: 12.5, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font-sans)', whiteSpace: 'nowrap' }}
          >
            {q}
          </button>
        ))}
      </div>

      {/* composer */}
      <div className="um-container" style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 8 }}>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') submit();
          }}
          placeholder={t('placeholder')}
          style={{ flex: 1, minWidth: 0, height: 44, borderRadius: 999, border: '1.5px solid var(--border-default)', background: 'var(--surface-page)', padding: '0 16px', fontSize: 14.5, fontFamily: 'var(--font-sans)', color: 'var(--text-strong)', outline: 'none' }}
        />
        <button
          type="button"
          onClick={submit}
          aria-label={t('send')}
          style={{ width: 44, height: 44, borderRadius: 999, border: 'none', background: 'var(--accent)', cursor: 'pointer', display: 'grid', placeItems: 'center', flex: 'none' }}
        >
          <Icon name="arrowR" size={20} color="#fff" />
        </button>
      </div>
    </div>
  );
}
