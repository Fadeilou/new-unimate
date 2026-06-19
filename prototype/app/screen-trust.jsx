// UniMate — Confiance & communauté: Garanties, Avis vérifiés, Parrainage
(function () {
  const Icon = window.UMIcon;
  const { useUM, Money, SectionLabel, Photo, GlassChip } = window.UM;
  const { Button, Badge, Banner, TrustCallout, Avatar, Input } = window.UniMateDesignSystem_1d1df5;

  function PlainHeader({ go, back, title, sub }) {
    return React.createElement('div', { style: { padding: '14px 16px 12px', borderBottom: '1px solid var(--border-subtle)' } },
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
        React.createElement('button', { onClick: () => go(back || 'home'), 'aria-label': 'Retour', style: { width: 38, height: 38, borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border-default)', background: 'var(--surface-card)', cursor: 'pointer', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: 'chevL', size: 20, color: 'var(--text-strong)' })),
        React.createElement('div', null,
          React.createElement('div', { style: { fontSize: 18, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.01em' } }, title),
          sub && React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)' } }, sub))));
  }

  /* ---------------- GARANTIES ---------------- */
  function GarantiesScreen({ go }) {
    const [open, setOpen] = React.useState(0);
    const faqs = [
      ['Que se passe-t-il si mon visa est refusé ?', 'Tu es remboursé à 100 %, sans condition. On te renvoie l\u2019intégralité de ce que tu as payé, dès réception de la preuve de refus.'],
      ['Qui détient ma caution ?', 'UniMate la conserve en séquestre sur un compte dédié. Elle n\u2019est jamais versée directement au propriétaire, et t\u2019est restituée à la fin de ton séjour.'],
      ['Comment suis-je remboursé ?', 'Par le même moyen que ton paiement (MoMo, Wave, carte…), sous 5 à 10 jours ouvrés.'],
      ['Et si le logement ne correspond pas ?', 'Chaque logement est visité physiquement par notre équipe. S\u2019il y a un écart, on te reloge ou on te rembourse.'],
    ];
    return (
      React.createElement('div', { style: { paddingBottom: 28 } },
        React.createElement('div', { style: { background: 'var(--grad-hero)', color: '#fff', padding: '22px 20px 26px' } },
          React.createElement('div', { style: { fontSize: 11, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.8 } }, 'Nos garanties'),
          React.createElement('h1', { style: { fontSize: 27, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.12, marginTop: 6, textWrap: 'balance' } }, 'Tu es protégé à chaque étape.'),
          React.createElement('p', { style: { fontSize: 14, opacity: 0.88, marginTop: 8, lineHeight: 1.5 } }, 'La sécurité d\u2019abord : avant, pendant et après ton arrivée à Accra.')),
        React.createElement('div', { style: { padding: '18px 16px 0', display: 'flex', flexDirection: 'column', gap: 16 } },
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
            React.createElement(TrustCallout, { icon: 'refund', title: 'Garantie remboursement visa 100 %', emphasis: true }, 'Refus de visa = remboursement intégral, sans condition.'),
            React.createElement(TrustCallout, { icon: 'lock', title: 'Caution conservée en séquestre' }, 'Bloquée par UniMate sur un compte dédié, jamais versée au propriétaire.'),
            React.createElement(TrustCallout, { icon: 'support', title: 'Équipe bilingue 24/7 à Accra' }, 'Une personne réelle te répond, en français comme en portugais.'),
            React.createElement(TrustCallout, { icon: 'plane', title: 'Accueil à l\u2019aéroport inclus' }, 'Un chauffeur dédié t\u2019attend à Kotoka, puis un Buddy local t\u2019accompagne.')),

          // escrow diagram
          React.createElement('div', null,
            React.createElement(SectionLabel, { style: { marginBottom: 10 } }, 'Le séquestre, simplement'),
            React.createElement('div', { style: { display: 'flex', alignItems: 'stretch', gap: 8, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: '16px 12px' } },
              [['user', 'Toi', 'Tu paies', 'var(--brand)'], ['lock', 'UniMate', 'Séquestre', 'var(--trust)'], ['home', 'Propriétaire', 'À la fin', 'var(--text-faint)']].map(([ic, t1, t2, col], i) => React.createElement(React.Fragment, { key: t1 },
                i > 0 && React.createElement('div', { style: { display: 'flex', alignItems: 'center', color: 'var(--border-strong)' } }, React.createElement(Icon, { name: 'chevR', size: 18, color: 'var(--border-strong)' })),
                React.createElement('div', { style: { flex: 1, textAlign: 'center' } },
                  React.createElement('span', { style: { width: 42, height: 42, borderRadius: 999, background: i === 1 ? 'var(--trust-surface)' : 'var(--surface-sunken)', display: 'grid', placeItems: 'center', margin: '0 auto' } }, React.createElement(Icon, { name: ic, size: 20, color: col })),
                  React.createElement('div', { style: { fontSize: 12.5, fontWeight: 700, color: 'var(--text-strong)', marginTop: 6 } }, t1),
                  React.createElement('div', { style: { fontSize: 11, color: 'var(--text-muted)', marginTop: 1 } }, t2)))))),

          // FAQ accordion
          React.createElement('div', null,
            React.createElement(SectionLabel, { style: { marginBottom: 10 } }, 'Questions fréquentes'),
            React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 8 } },
              faqs.map(([q, a], i) => React.createElement('div', { key: i, style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', overflow: 'hidden' } },
                React.createElement('button', { onClick: () => setOpen(open === i ? -1 : i), style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, width: '100%', padding: '14px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'var(--font-sans)' } },
                  React.createElement('span', { style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, q),
                  React.createElement('span', { style: { transform: open === i ? 'rotate(180deg)' : 'none', transition: 'transform var(--dur-base)', flex: 'none' } }, React.createElement(Icon, { name: 'chevD', size: 18, color: 'var(--text-muted)' }))),
                open === i && React.createElement('div', { style: { padding: '0 14px 14px', fontSize: 13.5, color: 'var(--text-body)', lineHeight: 1.55 } }, a)))) ),

          React.createElement(Button, { variant: 'accent', size: 'lg', block: true, iconRight: React.createElement(Icon, { name: 'arrowR', size: 19, color: '#fff' }), onClick: () => go('packs') }, 'Voir les packs')
        )
      )
    );
  }

  /* ---------------- AVIS VÉRIFIÉS ---------------- */
  const REVIEWS = [
    { name: 'Awa Diop', route: 'Dakar → Accra', months: '6 mois IELTS', rating: 5, text: 'Tout était prêt à mon arrivée : l\u2019école, ma chambre, et Kwame à l\u2019aéroport. Mes parents ont payé depuis Dakar, sans compte.', date: 'mai 2026', photo: 'parentStudent' },
    { name: 'João Mendes', route: 'Bissau → Accra', months: '3 mois anglais', rating: 5, text: 'A caução ficou em garantia, isso tranquilizou a minha família. O Buddy ajudou-me em tudo na primeira semana.', date: 'avr. 2026', photo: null },
    { name: 'Fatou Camara', route: 'Conakry → Accra', months: '6 mois TOEFL', rating: 4, text: 'Logement exactement comme sur la vidéo, à 5 min de l\u2019école. Le simulateur de budget m\u2019a évité les mauvaises surprises.', date: 'mars 2026', photo: null },
  ];
  function Stars({ n, size = 14 }) {
    return React.createElement('span', { style: { display: 'inline-flex', gap: 1 } }, [0, 1, 2, 3, 4].map((i) => React.createElement(Icon, { key: i, name: 'star', size, color: i < n ? 'var(--orange-400)' : 'var(--ink-200)' })));
  }
  function ReviewsScreen({ go }) {
    const dist = [[5, 78], [4, 16], [3, 4], [2, 1], [1, 1]];
    return (
      React.createElement('div', { style: { paddingBottom: 28 } },
        React.createElement(PlainHeader, { go, back: 'home', title: 'Avis vérifiés', sub: '312 étudiants accompagnés' }),
        React.createElement('div', { style: { padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 16 } },
          React.createElement('div', { style: { display: 'flex', gap: 16, alignItems: 'center', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 16 } },
            React.createElement('div', { style: { textAlign: 'center', flex: 'none' } },
              React.createElement('div', { className: 'u-amount', style: { fontSize: 38, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em', lineHeight: 1 } }, '4,8'),
              React.createElement(Stars, { n: 5, size: 13 }),
              React.createElement('div', { style: { fontSize: 11.5, color: 'var(--text-muted)', marginTop: 4 } }, '312 avis')),
            React.createElement('div', { style: { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 } },
              dist.map(([star, pct]) => React.createElement('div', { key: star, style: { display: 'flex', alignItems: 'center', gap: 8 } },
                React.createElement('span', { style: { fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', width: 10 } }, star),
                React.createElement('span', { style: { flex: 1, height: 6, borderRadius: 999, background: 'var(--surface-sunken)', overflow: 'hidden' } }, React.createElement('span', { style: { display: 'block', width: pct + '%', height: '100%', background: 'var(--orange-400)', borderRadius: 999 } })),
                React.createElement('span', { style: { fontSize: 11, color: 'var(--text-faint)', width: 28, textAlign: 'right' } }, pct + '%'))))),

          React.createElement('div', { style: { display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none' } },
            ['Tous', 'Francophones', 'Lusophones', 'Avec photo', '5 étoiles'].map((c, i) => React.createElement('span', { key: c, style: { flex: 'none', height: 34, display: 'inline-flex', alignItems: 'center', padding: '0 13px', borderRadius: 999, fontSize: 12.5, fontWeight: 700, border: i === 0 ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: i === 0 ? 'var(--brand)' : 'var(--surface-card)', color: i === 0 ? '#fff' : 'var(--text-muted)' } }, c))),

          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 14 } },
            REVIEWS.map((r, idx) => React.createElement('div', { key: idx, style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' } },
              r.photo && React.createElement(Photo, { src: window.UMData.PHOTOS[r.photo].src, keyword: window.UMData.PHOTOS[r.photo].keyword, h: 150, tone: 'warm', radius: 0 }),
              React.createElement('div', { style: { padding: 14 } },
                React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 } },
                  React.createElement(Avatar, { name: r.name, size: 'md' }),
                  React.createElement('div', { style: { flex: 1, minWidth: 0 } },
                    React.createElement('div', { style: { fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)' } }, r.name),
                    React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-muted)' } }, r.route, ' · ', r.months)),
                  React.createElement(Badge, { tone: 'success', dot: true, size: 'sm' }, 'Vérifié')),
                React.createElement(Stars, { n: r.rating }),
                React.createElement('p', { style: { fontSize: 14, color: 'var(--text-body)', lineHeight: 1.55, marginTop: 8 } }, '« ', r.text, ' »'),
                React.createElement('div', { style: { fontSize: 11.5, color: 'var(--text-faint)', marginTop: 8 } }, r.date))))),

          React.createElement(Button, { variant: 'secondary', size: 'lg', block: true, onClick: () => go('avis') }, 'Voir les 312 avis')
        )
      )
    );
  }

  /* ---------------- PARRAINAGE ---------------- */
  function ParrainageScreen({ go }) {
    const code = 'AWA-2026';
    const [copied, setCopied] = React.useState(false);
    const copy = () => { setCopied(true); setTimeout(() => setCopied(false), 1600); };
    const filleuls = [
      { name: 'Fatou', status: 'credited' },
      { name: 'Ousmane', status: 'pending' },
      { name: 'Mariam', status: 'credited' },
    ];
    return (
      React.createElement('div', { style: { paddingBottom: 28 } },
        React.createElement('div', { style: { background: 'var(--grad-u)', color: '#fff', padding: '22px 20px 26px' } },
          React.createElement('div', { style: { fontSize: 11, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.82 } }, 'Parrainage'),
          React.createElement('h1', { style: { fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.14, marginTop: 6 } }, 'Parraine un ami, gagnez tous les deux.'),
          React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 12 } },
            React.createElement(Money, { ghs: 250, size: 34, color: '#fff' }),
            React.createElement('span', { style: { fontSize: 14, opacity: 0.9 } }, 'pour toi et pour lui'))),
        React.createElement('div', { style: { padding: '18px 16px 0', display: 'flex', flexDirection: 'column', gap: 16 } },
          // code card
          React.createElement('div', { style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 16 } },
            React.createElement(SectionLabel, null, 'Ton code de parrainage'),
            React.createElement('div', { style: { display: 'flex', gap: 8, marginTop: 10 } },
              React.createElement('div', { style: { flex: 1, minWidth: 0, height: 50, borderRadius: 'var(--radius-md)', border: '1.5px dashed var(--border-strong)', background: 'var(--surface-sunken)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 800, letterSpacing: '0.08em', color: 'var(--brand)', fontFamily: 'var(--font-sans)' } }, code),
              React.createElement('button', { onClick: copy, style: { width: 50, flex: 'none', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--border-default)', background: 'var(--surface-card)', cursor: 'pointer', display: 'grid', placeItems: 'center' } }, React.createElement(Icon, { name: copied ? 'check' : 'doc', size: 20, color: copied ? 'var(--trust)' : 'var(--brand)' }))),
            React.createElement(Button, { variant: 'accent', size: 'lg', block: true, iconLeft: React.createElement(Icon, { name: 'chat', size: 18, color: '#fff' }), onClick: copy, style: { marginTop: 12 } }, 'Partager sur WhatsApp')),

          // how it works
          React.createElement('div', { style: { background: 'var(--surface-sunken)', borderRadius: 'var(--radius-lg)', padding: 16, display: 'flex', flexDirection: 'column', gap: 14 } },
            [['chat', 'Partage ton code', 'À un ami qui veut étudier à Accra.'], ['cap', 'Il réserve son pack', 'En utilisant ton code au paiement.'], ['wallet', 'Vous gagnez chacun 250 GHS', 'Crédités dès son arrivée confirmée.']].map(([ic, t1, t2]) => React.createElement('div', { key: t1, style: { display: 'flex', gap: 12, alignItems: 'flex-start' } },
              React.createElement('span', { style: { width: 36, height: 36, borderRadius: 999, background: 'var(--surface-card)', display: 'grid', placeItems: 'center', flex: 'none', boxShadow: 'var(--shadow-xs)' } }, React.createElement(Icon, { name: ic, size: 18, color: 'var(--brand)' })),
              React.createElement('div', null, React.createElement('div', { style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, t1), React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-muted)', marginTop: 1 } }, t2))))),

          // earnings + filleuls
          React.createElement('div', null,
            React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 } },
              React.createElement(SectionLabel, null, 'Tes filleuls'),
              React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 700, color: 'var(--trust-ink)' } }, 'Gagné : ', React.createElement(Money, { ghs: 500, size: 15, weight: 800, color: 'var(--trust-ink)' }))),
            React.createElement('div', { style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' } },
              filleuls.map((fl, i) => React.createElement('div', { key: fl.name, style: { display: 'flex', alignItems: 'center', gap: 12, padding: '13px 14px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' } },
                React.createElement(Avatar, { name: fl.name, size: 'sm' }),
                React.createElement('span', { style: { flex: 1, fontSize: 14.5, fontWeight: 600, color: 'var(--text-strong)' } }, fl.name),
                fl.status === 'credited' ? React.createElement(Badge, { tone: 'success', dot: true, size: 'sm' }, '+250 GHS') : React.createElement(Badge, { tone: 'warning', dot: true, size: 'sm' }, 'En attente')))))
        )
      )
    );
  }

  Object.assign(window, { GarantiesScreen, ReviewsScreen, ParrainageScreen });
})();
