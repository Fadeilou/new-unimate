// UniMate — Public: Contenu (guides & conseils)
(function () {
  const Icon = window.UMIcon;
  const { useUM, Photo, GlassChip, SectionLabel } = window.UM;
  const { Badge, Button } = window.UniMateDesignSystem_1d1df5;

  const ARTICLES = [
    { cat: 'Visa', photo: 'guideVisa', title: 'Visa étudiant pour le Ghana : le guide 2026', read: '6 min' },
    { cat: 'Budget', photo: 'guideBudget', title: 'Combien coûte vraiment 3 mois à Accra ?', read: '5 min' },
    { cat: 'Logement', photo: 'guideHousing', title: 'East Legon, Osu, Madina : où se loger ?', read: '4 min' },
    { cat: 'Vie à Accra', photo: 'guideLife', title: 'Tro-tro, Yango, waakye : ton premier mois', read: '7 min' },
  ];

  function ContenuScreen({ go }) {
    const P = window.UMData.PHOTOS;
    const feat = P.guideVisa;
    return (
      React.createElement('div', { style: { paddingBottom: 28 } },
        React.createElement('div', { style: { padding: '14px 16px 12px', borderBottom: '1px solid var(--border-subtle)' } },
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
            React.createElement('button', { onClick: () => go('home'), 'aria-label': 'Retour', style: { width: 38, height: 38, borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border-default)', background: 'var(--surface-card)', cursor: 'pointer', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: 'chevL', size: 20, color: 'var(--text-strong)' })),
            React.createElement('div', null,
              React.createElement('div', { style: { fontSize: 18, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.01em' } }, 'Guides & conseils'),
              React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'Tout pour réussir ton départ à Accra')))),
        React.createElement('div', { style: { padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 16 } },
          // featured
          React.createElement('div', { style: { borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-md)', cursor: 'pointer' } },
            React.createElement(Photo, { src: feat.src, keyword: feat.keyword, h: 180, tone: 'blue', radius: 0, overlay: 'linear-gradient(180deg, rgba(6,32,90,0) 40%, rgba(6,32,90,0.55) 100%)' },
              React.createElement(GlassChip, { left: 12, top: 12, style: { background: 'var(--accent)' } }, 'À la une')),
            React.createElement('div', { style: { padding: 14 } },
              React.createElement('div', { style: { fontSize: 17, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.01em', lineHeight: 1.25 } }, 'Visa étudiant pour le Ghana : le guide 2026'),
              React.createElement('p', { style: { fontSize: 13.5, color: 'var(--text-muted)', marginTop: 6, lineHeight: 1.5 } }, 'Documents, délais, garantie remboursement : tout ce qu\u2019il faut savoir avant de déposer ta demande.'),
              React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginTop: 10, fontSize: 12, color: 'var(--text-faint)', fontWeight: 600 } }, React.createElement(Icon, { name: 'clock', size: 14, color: 'var(--text-faint)' }), '6 min de lecture'))),
          // categories
          React.createElement('div', { style: { display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none' } },
            ['Tous', 'Visa', 'Budget', 'Logement', 'Vie à Accra'].map((c, i) => React.createElement('span', { key: c, style: { flex: 'none', height: 34, display: 'inline-flex', alignItems: 'center', padding: '0 13px', borderRadius: 999, fontSize: 12.5, fontWeight: 700, border: i === 0 ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: i === 0 ? 'var(--brand)' : 'var(--surface-card)', color: i === 0 ? '#fff' : 'var(--text-muted)' } }, c))),
          // list
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
            ARTICLES.map((a) => React.createElement('div', { key: a.title, style: { display: 'flex', gap: 12, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 10, cursor: 'pointer' } },
              React.createElement(Photo, { src: P[a.photo].src, keyword: P[a.photo].keyword, h: 72, tone: 'slate', style: { width: 92, flex: 'none', borderRadius: 'var(--radius-md)' } }),
              React.createElement('div', { style: { minWidth: 0, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' } },
                React.createElement(Badge, { tone: 'neutral', size: 'sm' }, a.cat),
                React.createElement('div', { style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)', marginTop: 6, lineHeight: 1.3 } }, a.title),
                React.createElement('div', { style: { fontSize: 12, color: 'var(--text-faint)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 5 } }, React.createElement(Icon, { name: 'clock', size: 13, color: 'var(--text-faint)' }), a.read)))) )
        )
      )
    );
  }

  window.ContenuScreen = ContenuScreen;
  window.UM_ARTICLES = ARTICLES;
})();
