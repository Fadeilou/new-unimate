// UniMate Desktop — shared shell (top nav header + footer) and layout helpers
(function () {
  const Icon = window.UMIcon;
  const { useUM } = window.UM;

  function DTHeader({ active }) {
    const { lang, cur } = useUM();
    const nav = [['Accueil', 'home'], ['Comment ça marche', 'garanties'], ['Packs', 'packs'], ['Avis', 'avis'], ['Guides', 'contenu']];
    return React.createElement('header', { style: { height: 72, flex: 'none', display: 'flex', alignItems: 'center', gap: 28, padding: '0 48px', background: 'var(--surface-card)', borderBottom: '1px solid var(--border-subtle)' } },
      React.createElement('img', { src: 'assets/logo-unimate.png', alt: 'UniMate', style: { height: 30 } }),
      React.createElement('nav', { style: { display: 'flex', gap: 6, marginLeft: 12 } },
        nav.map(([label, key]) => React.createElement('span', { key, style: { padding: '8px 14px', borderRadius: 'var(--radius-sm)', fontSize: 14.5, fontWeight: active === key ? 700 : 600, color: active === key ? 'var(--brand)' : 'var(--text-body)', background: active === key ? 'var(--brand-subtle)' : 'transparent' } }, label))),
      React.createElement('div', { style: { flex: 1 } }),
      React.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 6, height: 40, padding: '0 12px', borderRadius: 999, border: '1.5px solid var(--border-default)', fontSize: 13.5, fontWeight: 700, color: 'var(--text-body)' } },
        React.createElement(Icon, { name: 'globe', size: 17, color: 'var(--text-muted)' }), lang.toUpperCase(), ' · ', cur, React.createElement(Icon, { name: 'chevD', size: 14, color: 'var(--text-faint)' })),
      React.createElement('span', { style: { fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)', cursor: 'pointer' } }, 'Se connecter'),
      React.createElement('span', { style: { height: 40, display: 'inline-flex', alignItems: 'center', padding: '0 18px', borderRadius: 999, background: 'var(--brand)', color: '#fff', fontSize: 14, fontWeight: 700 } }, 'Créer un compte'));
  }

  function DTFooter() {
    const cols = [
      ['UniMate', ['Comment ça marche', 'Packs École + Logement', 'Garanties', 'Témoignages']],
      ['Aide', ['Centre d\u2019aide', 'Nous contacter', 'WhatsApp 24/7', 'FAQ visa']],
      ['Légal', ['Conditions générales', 'Confidentialité', 'Caution & séquestre', 'Mentions légales']],
    ];
    return React.createElement('footer', { style: { flex: 'none', background: 'var(--surface-brand-deep)', color: '#fff', padding: '40px 48px 28px' } },
      React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr', gap: 40 } },
        React.createElement('div', null,
          React.createElement('img', { src: 'assets/logo-unimate.png', alt: 'UniMate', style: { height: 30, filter: 'brightness(0) invert(1)' } }),
          React.createElement('p', { style: { fontSize: 14, color: 'rgba(255,255,255,0.72)', marginTop: 14, lineHeight: 1.6, maxWidth: 280 } }, 'Étudie l\u2019anglais à Accra en toute sécurité. École certifiée, logement vérifié, accompagnement humain.'),
          React.createElement('div', { style: { display: 'flex', gap: 8, marginTop: 16 } }, ['chat', 'phone', 'globe'].map((ic) => React.createElement('span', { key: ic, style: { width: 38, height: 38, borderRadius: 999, background: 'rgba(255,255,255,0.12)', display: 'grid', placeItems: 'center' } }, React.createElement(Icon, { name: ic, size: 18, color: '#fff' }))))),
        cols.map(([h, links]) => React.createElement('div', { key: h },
          React.createElement('div', { style: { fontSize: 13, fontWeight: 800, letterSpacing: '0.04em', marginBottom: 12 } }, h),
          links.map((l) => React.createElement('div', { key: l, style: { fontSize: 13.5, color: 'rgba(255,255,255,0.72)', marginBottom: 10 } }, l))))),
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginTop: 28, paddingTop: 18, borderTop: '1px solid rgba(255,255,255,0.14)' } },
        React.createElement('span', { style: { fontSize: 12.5, color: 'rgba(255,255,255,0.6)', marginRight: 'auto' } }, 'TrustLink Limited · Accra, Ghana · © 2026 UniMate'),
        ['MTN MoMo', 'Telecel Cash', 'Wave', 'Visa', 'Mastercard', 'Paystack'].map((m) => React.createElement('span', { key: m, style: { fontSize: 11, fontWeight: 700, padding: '5px 9px', borderRadius: 6, background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.85)' } }, m))));
  }

  // Desktop page shell: header + (scroll-less) content + footer. Content sets its own padding.
  function DTShell({ active, children, footer = true }) {
    return React.createElement('div', { style: { width: '100%', minHeight: '100%', display: 'flex', flexDirection: 'column', background: 'var(--surface-page)' } },
      React.createElement(DTHeader, { active }),
      React.createElement('div', { style: { flex: 1 } }, children),
      footer && React.createElement(DTFooter));
  }

  // App shell: header + sidebar + content (for logged-in espace/profil)
  function DTAppShell({ active, sidebar, children }) {
    return React.createElement('div', { style: { width: '100%', minHeight: '100%', display: 'flex', flexDirection: 'column', background: 'var(--surface-page)' } },
      React.createElement(DTHeader, { active }),
      React.createElement('div', { style: { flex: 1, display: 'flex', alignItems: 'stretch' } },
        React.createElement('aside', { style: { width: 248, flex: 'none', background: 'var(--surface-card)', borderRight: '1px solid var(--border-subtle)', padding: '24px 16px' } }, sidebar),
        React.createElement('div', { style: { flex: 1, minWidth: 0 } }, children)));
  }

  function DTStudentNav({ active }) {
    const items = [['space', 'home', 'Tableau de bord'], ['docs', 'doc', 'Documents'], ['buddy', 'chat', 'Mon Buddy'], ['pickup', 'plane', 'Accueil aéroport'], ['profil', 'user', 'Profil']];
    return React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } },
      items.map(([key, ic, label]) => React.createElement('div', { key, style: { display: 'flex', alignItems: 'center', gap: 12, padding: '11px 12px', borderRadius: 'var(--radius-md)', background: active === key ? 'var(--brand-subtle)' : 'transparent', color: active === key ? 'var(--brand)' : 'var(--text-body)', fontWeight: active === key ? 700 : 600, fontSize: 14.5 } },
        React.createElement(Icon, { name: ic, size: 19, color: active === key ? 'var(--brand)' : 'var(--text-muted)' }), label)));
  }

  window.DT = { DTHeader, DTFooter, DTShell, DTAppShell, DTStudentNav };
})();
