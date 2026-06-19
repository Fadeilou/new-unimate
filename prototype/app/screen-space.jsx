// UniMate — Espace étudiant: tableau de bord + documents
(function () {
  const Icon = window.UMIcon;
  const { useUM, SectionLabel, Photo, GlassChip } = window.UM;
  const { Timeline, Avatar, Badge, Banner, Button, TrustCallout } = window.UniMateDesignSystem_1d1df5;

  const STEPS = [
    { title: 'Paiement confirmé', caption: 'Réglé · reçu envoyé par WhatsApp', status: 'done', meta: '12 mai' },
    { title: 'École confirmée', caption: 'Accra Language Centre · inscription validée', status: 'done', meta: '14 mai' },
    { title: 'Logement réservé', caption: 'Chambre vérifiée · East Legon', status: 'active', meta: "Aujourd'hui" },
    { title: 'Arrivée & accueil', caption: 'Chauffeur dédié + Buddy à Accra', status: 'upcoming' },
  ];

  function StudentHeader({ go, title, sub }) {
    return React.createElement('div', { style: { padding: '14px 16px 12px', borderBottom: '1px solid var(--border-subtle)' } },
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
        React.createElement('button', { onClick: () => go('space'), 'aria-label': 'Retour', style: { width: 38, height: 38, borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border-default)', background: 'var(--surface-card)', cursor: 'pointer', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: 'chevL', size: 20, color: 'var(--text-strong)' })),
        React.createElement('div', null,
          React.createElement('div', { style: { fontSize: 18, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.01em' } }, title),
          sub && React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)' } }, sub))));
  }

  function SpaceScreen({ go }) {
    return (
      React.createElement('div', { style: { paddingBottom: 28 } },
        // hero
        React.createElement('div', { style: { background: 'var(--grad-hero)', color: '#fff', padding: '18px 20px 22px' } },
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
            React.createElement('div', { style: { fontSize: 12, opacity: 0.85, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' } }, 'Ton parcours'),
            React.createElement(Avatar, { name: 'Awa Diop', size: 'sm' })),
          React.createElement('h1', { style: { fontSize: 24, fontWeight: 800, letterSpacing: '-0.01em', marginTop: 6 } }, 'Tout avance bien.'),
          React.createElement('p', { style: { fontSize: 13.5, opacity: 0.88, marginTop: 4 } }, 'Accra Language Centre · départ dans 21 jours'),
          React.createElement('div', { style: { marginTop: 16 } },
            React.createElement('div', { style: { height: 7, borderRadius: 999, background: 'rgba(255,255,255,0.22)', overflow: 'hidden' } },
              React.createElement('div', { style: { width: '62%', height: '100%', background: 'var(--accent)', borderRadius: 999 } })),
            React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 11, fontWeight: 700, opacity: 0.85, marginTop: 6 } },
              React.createElement('span', null, 'Étape 3 sur 4'), React.createElement('span', null, '62 %')))),

        React.createElement('div', { style: { padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 18 } },
          React.createElement(Banner, { tone: 'success', title: 'Logement réservé' }, 'Chambre vérifiée à East Legon, à 8 min de ton école.'),

          React.createElement('div', null,
            React.createElement(SectionLabel, { style: { marginBottom: 12 } }, 'Suivi logistique'),
            React.createElement(Timeline, { steps: STEPS })),

          // documents preview
          React.createElement('div', null,
            React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 } },
              React.createElement(SectionLabel, null, 'Tes documents'),
              React.createElement('a', { onClick: () => go('docs'), style: { fontSize: 13, fontWeight: 700, color: 'var(--brand)', cursor: 'pointer' } }, 'Voir tout')),
            React.createElement('div', { style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' } },
              [['Lettre d\u2019admission', true], ['Reçu de paiement', true], ['Confirmation de visa', false]].map(([n, ready], i) => React.createElement('div', { key: n, style: { display: 'flex', alignItems: 'center', gap: 12, padding: '13px 14px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' } },
                React.createElement('span', { style: { width: 36, height: 36, borderRadius: 'var(--radius-sm)', background: ready ? 'var(--success-surface)' : 'var(--surface-sunken)', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: 'doc', size: 18, color: ready ? 'var(--success)' : 'var(--text-faint)' })),
                React.createElement('span', { style: { flex: 1, fontSize: 14.5, fontWeight: 600, color: ready ? 'var(--text-strong)' : 'var(--text-faint)' } }, n),
                ready ? React.createElement('button', { onClick: () => go('docs'), 'aria-label': 'Télécharger', style: { background: 'none', border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center' } }, React.createElement(Icon, { name: 'download', size: 20, color: 'var(--brand)' })) : React.createElement(Badge, { tone: 'neutral', size: 'sm' }, 'En attente')))) ),

          // accompagnement
          React.createElement('div', null,
            React.createElement(SectionLabel, { style: { marginBottom: 12 } }, 'Ton accompagnement à Accra'),
            React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
              React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 14 } },
                React.createElement(Avatar, { name: 'Kwame Boateng', size: 'lg', status: 'online', ring: true }),
                React.createElement('div', { style: { flex: 1, minWidth: 0 } },
                  React.createElement('div', { style: { fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' } }, 'Kwame · ton Buddy'),
                  React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'Bilingue FR/EN · répond en 5 min')),
                React.createElement(Button, { variant: 'secondary', size: 'sm', iconLeft: React.createElement(Icon, { name: 'chat', size: 16, color: 'var(--brand)' }), onClick: () => go('buddy') }, 'Écrire')),
              React.createElement('button', { onClick: () => go('pickup'), style: { display: 'flex', alignItems: 'center', gap: 12, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 14, cursor: 'pointer', textAlign: 'left', fontFamily: 'var(--font-sans)', width: '100%' } },
                React.createElement('span', { style: { width: 48, height: 48, borderRadius: 'var(--radius-md)', background: 'var(--brand-subtle)', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: 'plane', size: 22, color: 'var(--brand)' })),
                React.createElement('span', { style: { flex: 1, minWidth: 0 } },
                  React.createElement('span', { style: { display: 'block', fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' } }, 'Accueil à l\u2019aéroport'),
                  React.createElement('span', { style: { display: 'block', fontSize: 13, color: 'var(--text-muted)' } }, 'Chauffeur dédié · détails 48h avant')),
                React.createElement(Badge, { tone: 'trust', dot: true }, 'Inclus'),
                React.createElement(Icon, { name: 'chevR', size: 18, color: 'var(--text-faint)' }))))
        )
      )
    );
  }

  function DocsScreen({ go, empty }) {
    const docs = [
      { n: "Lettre d'admission", s: 'ready', meta: 'PDF · 240 Ko' },
      { n: 'Preuve de logement', s: 'ready', meta: 'PDF · 180 Ko' },
      { n: 'Reçu de paiement', s: 'ready', meta: 'PDF · 96 Ko' },
      { n: "Attestation d'inscription", s: 'ready', meta: 'PDF · 210 Ko' },
      { n: 'Confirmation de visa', s: 'pending', meta: 'En cours de traitement' },
    ];
    return (
      React.createElement('div', { style: { paddingBottom: 28 } },
        React.createElement(StudentHeader, { go, title: 'Tes documents', sub: empty ? null : '4 prêts · 1 en attente' }),
        empty
          ? React.createElement('div', { style: { textAlign: 'center', padding: '48px 24px' } },
              React.createElement('div', { style: { width: 68, height: 68, borderRadius: 999, margin: '0 auto', display: 'grid', placeItems: 'center', background: 'var(--brand-subtle)' } }, React.createElement(Icon, { name: 'doc', size: 30, color: 'var(--brand)' })),
              React.createElement('h3', { style: { fontSize: 19, fontWeight: 800, color: 'var(--text-strong)', marginTop: 18 } }, 'Tes documents arrivent'),
              React.createElement('p', { style: { fontSize: 14, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.55, maxWidth: 320, margin: '8px auto 0' } }, 'Dès que ton inscription est validée, ta lettre d\u2019admission et tes justificatifs apparaîtront ici.'),
              React.createElement('div', { style: { marginTop: 20 } }, React.createElement(Button, { variant: 'secondary', size: 'lg', onClick: () => go('space') }, 'Retour au suivi')))
          : React.createElement('div', { style: { padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 14 } },
              React.createElement(Banner, { tone: 'trust', title: 'Documents officiels' }, 'Téléchargeables à tout moment, valables pour ton dossier de visa.'),
              React.createElement('div', { style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' } },
                docs.map((d, i) => React.createElement('div', { key: d.n, style: { display: 'flex', alignItems: 'center', gap: 12, padding: '14px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' } },
                  React.createElement('span', { style: { width: 42, height: 42, borderRadius: 'var(--radius-sm)', background: d.s === 'ready' ? 'var(--success-surface)' : 'var(--surface-sunken)', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: 'doc', size: 20, color: d.s === 'ready' ? 'var(--success)' : 'var(--text-faint)' })),
                  React.createElement('div', { style: { flex: 1, minWidth: 0 } },
                    React.createElement('div', { style: { fontSize: 14.5, fontWeight: 700, color: d.s === 'ready' ? 'var(--text-strong)' : 'var(--text-faint)' } }, d.n),
                    React.createElement('div', { style: { fontSize: 12, color: 'var(--text-muted)' } }, d.meta)),
                  d.s === 'ready'
                    ? React.createElement('button', { 'aria-label': 'Télécharger', style: { width: 40, height: 40, borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border-default)', background: 'var(--surface-card)', cursor: 'pointer', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: 'download', size: 19, color: 'var(--brand)' }))
                    : React.createElement(Badge, { tone: 'warning', dot: true, size: 'sm' }, 'En attente'))))
            )
      )
    );
  }

  window.SpaceScreen = SpaceScreen;
  window.DocsScreen = DocsScreen;
})();
