// UniMate — responsive website chrome: SiteHeader (logo/nav/lang+currency/auth) + SiteFooter
(function () {
  const Icon = window.UMIcon;
  const { useUM } = window.UM;

  function LangCurrency({ open, setOpen }) {
    const { lang, setLang, cur, setCur } = useUM();
    const langs = [['fr', 'Français'], ['pt', 'Português'], ['en', 'English']];
    const curs = ['GHS', 'FCFA', 'USD'];
    return (
      React.createElement('div', { style: { position: 'relative' } },
        React.createElement('button', {
          onClick: () => setOpen(open === 'lang' ? null : 'lang'),
          'aria-label': 'Langue et devise',
          style: { display: 'inline-flex', alignItems: 'center', gap: 6, height: 38, padding: '0 10px', borderRadius: 999, border: '1.5px solid var(--border-default)', background: 'var(--surface-card)', color: 'var(--text-body)', cursor: 'pointer', fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-sans)' },
        },
          React.createElement(Icon, { name: 'globe', size: 17, color: 'var(--text-muted)' }),
          lang.toUpperCase(),
          React.createElement('span', { style: { color: 'var(--border-strong)' } }, '·'),
          cur,
          React.createElement(Icon, { name: 'chevD', size: 14, color: 'var(--text-faint)' })
        ),
        open === 'lang' && React.createElement('div', {
          style: { position: 'absolute', right: 0, top: 46, width: 220, background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-subtle)', padding: 8, zIndex: 60 },
        },
          React.createElement('div', { style: { fontSize: 10.5, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-faint)', padding: '6px 8px 4px' } }, 'Langue'),
          langs.map(([code, label]) => React.createElement('button', {
            key: code, onClick: () => setLang(code),
            style: { display: 'flex', width: '100%', alignItems: 'center', justifyContent: 'space-between', padding: '9px 10px', borderRadius: 'var(--radius-sm)', border: 'none', cursor: 'pointer', background: lang === code ? 'var(--brand-subtle)' : 'transparent', color: lang === code ? 'var(--brand)' : 'var(--text-body)', fontSize: 14, fontWeight: lang === code ? 700 : 500, fontFamily: 'var(--font-sans)' },
          }, label, lang === code && React.createElement(Icon, { name: 'check', size: 16, color: 'var(--brand)' }))),
          React.createElement('div', { style: { height: 1, background: 'var(--border-subtle)', margin: '6px 4px' } }),
          React.createElement('div', { style: { fontSize: 10.5, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-faint)', padding: '4px 8px' } }, 'Devise'),
          React.createElement('div', { style: { display: 'flex', gap: 6, padding: '2px 6px 6px' } },
            curs.map((c) => React.createElement('button', {
              key: c, onClick: () => setCur(c),
              style: { flex: 1, height: 38, borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-sans)', border: cur === c ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: cur === c ? 'var(--brand-subtle)' : 'var(--surface-card)', color: cur === c ? 'var(--brand)' : 'var(--text-muted)' },
            }, c))
          )
        )
      )
    );
  }

  function SiteHeader({ go, onMenu }) {
    const { t } = useUM();
    const [pop, setPop] = React.useState(null);
    return (
      React.createElement('header', {
        style: { position: 'sticky', top: 0, zIndex: 50, background: 'rgba(255,255,255,0.88)', backdropFilter: 'saturate(180%) blur(12px)', borderBottom: '1px solid var(--border-subtle)' },
      },
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 10, height: 56, padding: '0 14px' } },
          React.createElement('button', { onClick: () => go('home'), 'aria-label': 'UniMate', style: { display: 'flex', alignItems: 'center', border: 'none', background: 'none', cursor: 'pointer', padding: 0 } },
            React.createElement('img', { src: 'assets/logo-unimate.png', alt: 'UniMate', style: { height: 24 } })
          ),
          React.createElement('div', { style: { flex: 1 } }),
          React.createElement(LangCurrency, { open: pop, setOpen: setPop }),
          React.createElement('button', {
            onClick: onMenu, 'aria-label': t('menu'),
            style: { display: 'inline-flex', width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border-default)', background: 'var(--surface-card)', cursor: 'pointer' },
          }, React.createElement(Icon, { name: 'menu', size: 20, color: 'var(--text-strong)' }))
        ),
        pop && React.createElement('div', { onClick: () => setPop(null), style: { position: 'fixed', inset: 0, zIndex: 55 } })
      )
    );
  }

  function MenuDrawer({ open, onClose, go }) {
    const { t } = useUM();
    const items = [['Accueil', 'home'], ['Simulateur de budget', 'simulateur'], ['Packs', 'packs'], ['Garanties', 'garanties'], ['Avis vérifiés', 'avis'], ['Parrainage', 'parrainage'], ['Guides & conseils', 'contenu'], ['Mon espace', 'space'], ['Profil', 'profil']];
    return (
      React.createElement('div', {
        style: { position: 'absolute', inset: 0, zIndex: 80, pointerEvents: open ? 'auto' : 'none' },
      },
        React.createElement('div', { onClick: onClose, style: { position: 'absolute', inset: 0, background: 'rgba(10,15,26,0.45)', opacity: open ? 1 : 0, transition: 'opacity var(--dur-base) var(--ease-standard)' } }),
        React.createElement('div', {
          style: { position: 'absolute', top: 0, right: 0, bottom: 0, width: 290, maxWidth: '84%', background: 'var(--surface-card)', boxShadow: 'var(--shadow-xl)', transform: open ? 'translateX(0)' : 'translateX(100%)', transition: 'transform var(--dur-slow) var(--ease-standard)', display: 'flex', flexDirection: 'column', padding: 18 },
        },
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 } },
            React.createElement('img', { src: 'assets/logo-unimate.png', alt: 'UniMate', style: { height: 24 } }),
            React.createElement('button', { onClick: onClose, 'aria-label': 'Fermer', style: { width: 38, height: 38, borderRadius: 'var(--radius-sm)', border: 'none', background: 'var(--surface-sunken)', cursor: 'pointer', display: 'grid', placeItems: 'center' } }, React.createElement(Icon, { name: 'x', size: 20, color: 'var(--text-strong)' }))
          ),
          items.map(([label, dest], i) => React.createElement('button', {
            key: i, onClick: () => { onClose(); go(dest); },
            style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 8px', border: 'none', borderBottom: '1px solid var(--border-subtle)', background: 'none', cursor: 'pointer', fontSize: 16, fontWeight: 600, color: 'var(--text-strong)', fontFamily: 'var(--font-sans)' },
          }, label, React.createElement(Icon, { name: 'chevR', size: 18, color: 'var(--text-faint)' }))),
          React.createElement('div', { style: { marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 16 } },
            React.createElement('button', { onClick: () => { onClose(); go('how'); }, style: { height: 48, borderRadius: 999, border: 'none', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 15, cursor: 'pointer', fontFamily: 'var(--font-sans)' } }, t('signup')),
            React.createElement('button', { onClick: onClose, style: { height: 48, borderRadius: 999, border: '1.5px solid var(--border-strong)', background: 'var(--surface-card)', color: 'var(--text-strong)', fontWeight: 700, fontSize: 15, cursor: 'pointer', fontFamily: 'var(--font-sans)' } }, t('login'))
          )
        )
      )
    );
  }

  function SiteFooter({ go }) {
    const { t } = useUM();
    const cols = [
      ['UniMate', ['Comment ça marche', 'Packs École + Logement', 'Garanties', 'Témoignages']],
      ['Aide', ['Centre d\u2019aide', 'Nous contacter', 'WhatsApp 24/7', 'FAQ visa']],
      ['Légal', ['Conditions générales', 'Confidentialité', 'Caution & séquestre', 'Mentions légales']],
    ];
    return (
      React.createElement('footer', { style: { background: 'var(--surface-brand-deep)', color: '#fff', padding: '28px 16px 20px', marginTop: 8 } },
        React.createElement('div', { style: { background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 'var(--radius-lg)', padding: 16 } },
          React.createElement('div', { style: { fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em' } }, t('foot_news')),
          React.createElement('div', { style: { display: 'flex', gap: 8, marginTop: 12 } },
            React.createElement('input', { placeholder: t('foot_email'), style: { flex: 1, minWidth: 0, height: 46, borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.1)', color: '#fff', padding: '0 14px', fontSize: 14, fontFamily: 'var(--font-sans)' } }),
            React.createElement('button', { style: { height: 46, padding: '0 16px', borderRadius: 'var(--radius-md)', border: 'none', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: 'var(--font-sans)' } }, t('foot_sub'))
          )
        ),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px 16px', marginTop: 24 } },
          cols.map(([h, links]) => React.createElement('div', { key: h },
            React.createElement('div', { style: { fontSize: 12, fontWeight: 800, letterSpacing: '0.04em', opacity: 0.95, marginBottom: 10 } }, h),
            links.map((l) => React.createElement('a', { key: l, onClick: () => go && go('home'), style: { display: 'block', fontSize: 13, color: 'rgba(255,255,255,0.72)', marginBottom: 9, textDecoration: 'none', cursor: 'pointer' } }, l))
          )),
          React.createElement('div', { key: 'pay' },
            React.createElement('div', { style: { fontSize: 12, fontWeight: 800, letterSpacing: '0.04em', opacity: 0.95, marginBottom: 10 } }, 'Paiement sécurisé'),
            React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 6 } },
              ['MTN MoMo', 'Telecel Cash', 'Wave', 'Visa', 'Mastercard', 'Paystack'].map((m) => React.createElement('span', { key: m, style: { fontSize: 10.5, fontWeight: 700, padding: '4px 8px', borderRadius: 6, background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.85)' } }, m))
            )
          )
        ),
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginTop: 24 } },
          React.createElement('img', { src: 'assets/logo-u-mark.png', alt: '', style: { height: 24 } }),
          React.createElement('div', { style: { fontWeight: 800, fontSize: 15 } }, 'UniMate'),
          React.createElement('div', { style: { flex: 1 } }),
          ['chat', 'phone', 'globe'].map((ic) => React.createElement('span', { key: ic, style: { width: 34, height: 34, borderRadius: 999, background: 'rgba(255,255,255,0.12)', display: 'grid', placeItems: 'center' } }, React.createElement(Icon, { name: ic, size: 17, color: '#fff' })))
        ),
        React.createElement('div', { style: { borderTop: '1px solid rgba(255,255,255,0.14)', marginTop: 18, paddingTop: 14, fontSize: 11, lineHeight: 1.6, color: 'rgba(255,255,255,0.6)' } },
          'TrustLink Limited · Accra, Ghana · Étudie l\u2019anglais à Accra en toute sécurité.', React.createElement('br'),
          '© 2026 UniMate. Caution conservée en séquestre · Garantie remboursement visa 100 %.'
        )
      )
    );
  }

  window.UMChrome = { SiteHeader, MenuDrawer, SiteFooter };
})();
