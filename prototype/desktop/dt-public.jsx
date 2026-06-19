// UniMate Desktop — Public pages (home, garanties, avis, parrainage, contenu)
(function () {
  const Icon = window.UMIcon;
  const { useUM, Money, SectionLabel, Photo, GlassChip } = window.UM;
  const { Button, Badge, TrustCallout, Avatar } = window.UniMateDesignSystem_1d1df5;
  const { DTShell } = window.DT;
  const noop = () => {};
  const Wrap = ({ children, style }) => React.createElement('div', { style: { maxWidth: 1140, margin: '0 auto', padding: '0 48px', ...style } }, children);

  /* ---------- HOME ---------- */
  function DT_Home() {
    const P = window.UMData.PHOTOS;
    const packs = window.UMData.PACKS.slice(0, 3);
    return React.createElement(DTShell, { active: 'home' },
      // hero
      React.createElement('div', { style: { background: 'var(--grad-hero)', color: '#fff' } },
        React.createElement(Wrap, { style: { display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 48, alignItems: 'center', padding: '56px 48px' } },
          React.createElement('div', null,
            React.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.16)', borderRadius: 999, padding: '7px 14px', fontSize: 13, fontWeight: 700, marginBottom: 18 } }, React.createElement(Icon, { name: 'badgeCheck', size: 16, color: 'var(--orange-300)' }), 'Service de confiance · Accra'),
            React.createElement('h1', { style: { fontSize: 50, fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.05, textWrap: 'balance' } }, 'Étudie l\u2019anglais à Accra, en toute sécurité.'),
            React.createElement('p', { style: { fontSize: 18, opacity: 0.9, marginTop: 18, lineHeight: 1.55, maxWidth: 480 } }, 'École certifiée + logement vérifié, dans ton budget. On s\u2019occupe de tout, de la simulation à l\u2019accueil à l\u2019aéroport.'),
            React.createElement('div', { style: { display: 'flex', gap: 14, marginTop: 28 } },
              React.createElement(Button, { variant: 'accent', size: 'lg', iconRight: React.createElement(Icon, { name: 'arrowR', size: 20, color: '#fff' }), onClick: noop }, 'Simule ton budget'),
              React.createElement(Button, { variant: 'secondary', size: 'lg', onClick: noop, style: { background: 'rgba(255,255,255,0.16)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.3)' } }, 'Voir les packs')),
            React.createElement('div', { style: { display: 'flex', gap: 22, marginTop: 32 } },
              [['1 200+', 'étudiants accueillis'], ['100 %', 'logements visités'], ['4,8/5', 'note moyenne']].map(([n, l]) => React.createElement('div', { key: l }, React.createElement('div', { className: 'u-amount', style: { fontSize: 26, fontWeight: 800 } }, n), React.createElement('div', { style: { fontSize: 13, opacity: 0.8, marginTop: 2 } }, l))))),
          React.createElement(Photo, { src: P.hero.src, keyword: P.hero.keyword, h: 420, tone: 'deep', radius: 'var(--radius-xl)', style: { boxShadow: 'var(--shadow-xl)' } }))),
      // trust strip
      React.createElement(Wrap, { style: { padding: '32px 48px' } },
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 } },
          [['refund', 'Garantie remboursement visa 100 %'], ['lock', 'Caution en séquestre'], ['chat', 'Équipe bilingue 24/7 à Accra']].map(([ic, tx]) => React.createElement('div', { key: tx, style: { display: 'flex', alignItems: 'center', gap: 12, padding: '16px 18px', borderRadius: 'var(--radius-lg)', background: 'var(--trust-surface)', border: '1px solid var(--success-border)' } }, React.createElement(Icon, { name: ic, size: 22, color: 'var(--trust)' }), React.createElement('span', { style: { fontSize: 14.5, fontWeight: 700, color: 'var(--trust-ink)' } }, tx))))),
      // how it works
      React.createElement(Wrap, { style: { padding: '24px 48px 8px' } },
        React.createElement('h2', { style: { fontSize: 30, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em', textAlign: 'center' } }, 'Comment ça marche'),
        React.createElement('p', { style: { fontSize: 16, color: 'var(--text-muted)', textAlign: 'center', marginTop: 8, marginBottom: 32 } }, 'Quatre étapes, zéro mauvaise surprise.'),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 } },
          [['wallet', '1', 'Simule ton budget', 'Des packs École + Logement qui rentrent dedans.'], ['shieldCheck', '2', 'Choisis un pack vérifié', 'Écoles GTEC, logements visités sur place.'], ['card', '3', 'Paie en sécurité', 'Toi ou un proche. Caution en séquestre.'], ['plane', '4', 'On t\u2019accueille', 'Chauffeur à Kotoka, puis un Buddy local.']].map(([ic, n, t1, t2]) => React.createElement('div', { key: n, style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 22 } },
            React.createElement('div', { style: { position: 'relative', width: 52, height: 52, borderRadius: 'var(--radius-md)', background: 'var(--brand-subtle)', display: 'grid', placeItems: 'center', marginBottom: 14 } }, React.createElement(Icon, { name: ic, size: 24, color: 'var(--brand)' }), React.createElement('span', { style: { position: 'absolute', top: -6, left: -6, width: 22, height: 22, borderRadius: 999, background: 'var(--accent)', color: '#fff', fontSize: 11, fontWeight: 800, display: 'grid', placeItems: 'center' } }, n)),
            React.createElement('div', { style: { fontSize: 16.5, fontWeight: 700, color: 'var(--text-strong)' } }, t1),
            React.createElement('div', { style: { fontSize: 14, color: 'var(--text-muted)', marginTop: 6, lineHeight: 1.5 } }, t2)))),
      // packs
      React.createElement(Wrap, { style: { padding: '36px 48px 8px' } },
        React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 20 } },
          React.createElement('h2', { style: { fontSize: 28, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em' } }, 'Packs populaires'),
          React.createElement('span', { style: { fontSize: 15, fontWeight: 700, color: 'var(--brand)' } }, 'Tout voir →')),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 } },
          packs.map((p) => React.createElement(window.UMPackCard, { key: p.id, pack: p, go: noop })))),
      // trust pillars
      React.createElement(Wrap, { style: { padding: '40px 48px' } },
        React.createElement('div', { style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-md)', padding: 32, display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 18, alignItems: 'stretch' } },
          React.createElement(TrustCallout, { icon: 'refund', title: 'Garantie visa 100 %', emphasis: true }, 'Refus de visa = remboursement intégral, sans condition.'),
          React.createElement(TrustCallout, { icon: 'lock', variant: 'tile', title: 'Caution en séquestre' }, 'Jamais versée au propriétaire.'),
          React.createElement(TrustCallout, { icon: 'support', variant: 'tile', title: 'Équipe 24/7' }, 'Bilingue, présente à Accra.'))),
      // testimonial
      React.createElement(Wrap, { style: { padding: '8px 48px 56px' } },
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 32, alignItems: 'center', background: 'var(--brand-subtle)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' } },
          React.createElement(Photo, { src: P.parentStudent.src, keyword: P.parentStudent.keyword, h: 300, tone: 'warm', radius: 0 }),
          React.createElement('div', { style: { padding: '32px 40px 32px 8px' } },
            React.createElement('div', { style: { display: 'flex', gap: 2, color: 'var(--orange-400)', marginBottom: 12 } }, [0, 1, 2, 3, 4].map((i) => React.createElement(Icon, { key: i, name: 'star', size: 18, color: 'var(--orange-400)' }))),
            React.createElement('p', { style: { fontSize: 22, fontWeight: 600, color: 'var(--text-strong)', lineHeight: 1.4, letterSpacing: '-0.01em' } }, '« Tout était prêt à mon arrivée : l\u2019école, ma chambre, et Kwame à l\u2019aéroport. Mes parents ont payé depuis Dakar, sans compte. »'),
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12, marginTop: 20 } }, React.createElement(Avatar, { name: 'Awa Diop', size: 'md' }), React.createElement('div', null, React.createElement('div', { style: { fontWeight: 700, color: 'var(--text-strong)' } }, 'Awa Diop'), React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'Dakar → Accra · 6 mois IELTS'))))))
    ));
  }

  window.DT_Home = DT_Home;
})();
