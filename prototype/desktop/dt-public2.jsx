// UniMate Desktop — Public pages 2 (garanties, avis, parrainage, contenu)
(function () {
  const Icon = window.UMIcon;
  const { useUM, Money, SectionLabel, Photo, GlassChip } = window.UM;
  const { Button, Badge, TrustCallout, Avatar } = window.UniMateDesignSystem_1d1df5;
  const { DTShell } = window.DT;
  const noop = () => {};
  const Wrap = ({ children, style }) => React.createElement('div', { style: { maxWidth: 1140, margin: '0 auto', padding: '0 48px', ...style } }, children);

  /* ---------- GARANTIES ---------- */
  function DT_Garanties() {
    const faqs = [
      ['Que se passe-t-il si mon visa est refusé ?', 'Tu es remboursé à 100 %, sans condition, dès réception de la preuve de refus.'],
      ['Qui détient ma caution ?', 'UniMate la conserve en séquestre sur un compte dédié, jamais le propriétaire.'],
      ['Comment suis-je remboursé ?', 'Par le même moyen que ton paiement, sous 5 à 10 jours ouvrés.'],
      ['Et si le logement ne correspond pas ?', 'On te reloge ou on te rembourse. Chaque logement est visité sur place.'],
    ];
    return React.createElement(DTShell, { active: 'garanties' },
      React.createElement('div', { style: { background: 'var(--grad-hero)', color: '#fff' } },
        React.createElement(Wrap, { style: { padding: '52px 48px', textAlign: 'center' } },
          React.createElement('div', { style: { fontSize: 12, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.8 } }, 'Nos garanties'),
          React.createElement('h1', { style: { fontSize: 42, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 8 } }, 'Tu es protégé à chaque étape.'),
          React.createElement('p', { style: { fontSize: 17, opacity: 0.9, marginTop: 12, maxWidth: 620, margin: '12px auto 0' } }, 'La sécurité d\u2019abord : avant, pendant et après ton arrivée à Accra.'))),
      React.createElement(Wrap, { style: { padding: '40px 48px' } },
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 } },
          React.createElement(TrustCallout, { icon: 'refund', title: 'Garantie remboursement visa 100 %', emphasis: true }, 'Refus de visa = remboursement intégral, sans condition.'),
          React.createElement(TrustCallout, { icon: 'lock', title: 'Caution conservée en séquestre' }, 'Bloquée par UniMate sur un compte dédié, jamais versée au propriétaire.'),
          React.createElement(TrustCallout, { icon: 'support', title: 'Équipe bilingue 24/7 à Accra' }, 'Une personne réelle te répond, en français comme en portugais.'),
          React.createElement(TrustCallout, { icon: 'plane', title: 'Accueil à l\u2019aéroport inclus' }, 'Un chauffeur dédié t\u2019attend à Kotoka, puis un Buddy local.')),
        // escrow diagram
        React.createElement('div', { style: { marginTop: 24, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-sm)', padding: 28 } },
          React.createElement('div', { style: { fontSize: 18, fontWeight: 800, color: 'var(--text-strong)', marginBottom: 18, textAlign: 'center' } }, 'Le séquestre, simplement'),
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 } },
            [['user', 'Toi', 'Tu paies', 'var(--brand)'], ['lock', 'UniMate', 'Conserve en séquestre', 'var(--trust)'], ['home', 'Propriétaire', 'Versé à la fin du séjour', 'var(--text-faint)']].map(([ic, t1, t2, col], i) => React.createElement(React.Fragment, { key: t1 },
              i > 0 && React.createElement(Icon, { name: 'arrowR', size: 26, color: 'var(--border-strong)' }),
              React.createElement('div', { style: { textAlign: 'center', width: 200 } },
                React.createElement('span', { style: { width: 60, height: 60, borderRadius: 999, background: i === 1 ? 'var(--trust-surface)' : 'var(--surface-sunken)', display: 'grid', placeItems: 'center', margin: '0 auto' } }, React.createElement(Icon, { name: ic, size: 28, color: col })),
                React.createElement('div', { style: { fontSize: 15, fontWeight: 700, color: 'var(--text-strong)', marginTop: 10 } }, t1),
                React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)', marginTop: 2 } }, t2)))))),
        // FAQ
        React.createElement('div', { style: { marginTop: 28 } },
          React.createElement('div', { style: { fontSize: 22, fontWeight: 800, color: 'var(--text-strong)', marginBottom: 16 } }, 'Questions fréquentes'),
          React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 } },
            faqs.map(([q, a]) => React.createElement('div', { key: q, style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 18 } },
              React.createElement('div', { style: { fontSize: 15.5, fontWeight: 700, color: 'var(--text-strong)' } }, q),
              React.createElement('div', { style: { fontSize: 14, color: 'var(--text-body)', marginTop: 8, lineHeight: 1.55 } }, a)))))));
  }

  /* ---------- AVIS ---------- */
  const REVIEWS = [
    { name: 'Awa Diop', route: 'Dakar → Accra', months: '6 mois IELTS', rating: 5, text: 'Tout était prêt à mon arrivée : l\u2019école, ma chambre, et Kwame à l\u2019aéroport. Mes parents ont payé depuis Dakar, sans compte.', date: 'mai 2026', photo: 'parentStudent' },
    { name: 'João Mendes', route: 'Bissau → Accra', months: '3 mois anglais', rating: 5, text: 'A caução ficou em garantia, isso tranquilizou a minha família. O Buddy ajudou-me em tudo na primeira semana.', date: 'avr. 2026' },
    { name: 'Fatou Camara', route: 'Conakry → Accra', months: '6 mois TOEFL', rating: 4, text: 'Logement exactement comme sur la vidéo, à 5 min de l\u2019école. Le simulateur m\u2019a évité les mauvaises surprises.', date: 'mars 2026' },
    { name: 'Ousmane Bâ', route: 'Bamako → Accra', months: '3 mois IELTS', rating: 5, text: 'Le paiement par mon oncle via WhatsApp a tout simplifié. Service sérieux et humain.', date: 'févr. 2026' },
    { name: 'Adama Traoré', route: 'Abidjan → Accra', months: '6 mois anglais', rating: 5, text: 'East Legon est calme et proche de l\u2019école. Kwame m\u2019a aidée à ouvrir un compte MoMo.', date: 'janv. 2026' },
    { name: 'Mariam Sow', route: 'Dakar → Accra', months: '3 mois TOEFL', rating: 4, text: 'Très bon accompagnement. J\u2019aurais aimé plus de photos du quartier, mais tout était conforme.', date: 'janv. 2026' },
  ];
  const Stars = ({ n }) => React.createElement('span', { style: { display: 'inline-flex', gap: 1 } }, [0, 1, 2, 3, 4].map((i) => React.createElement(Icon, { key: i, name: 'star', size: 15, color: i < n ? 'var(--orange-400)' : 'var(--ink-200)' })));
  function DT_Avis() {
    const dist = [[5, 78], [4, 16], [3, 4], [2, 1], [1, 1]];
    return React.createElement(DTShell, { active: 'avis' },
      React.createElement(Wrap, { style: { padding: '40px 48px 8px' } },
        React.createElement('h1', { style: { fontSize: 34, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em' } }, 'Avis vérifiés'),
        React.createElement('p', { style: { fontSize: 16, color: 'var(--text-muted)', marginTop: 6 } }, '312 étudiants francophones et lusophones accompagnés à Accra.'),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '320px 1fr', gap: 24, alignItems: 'center', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-sm)', padding: 28, marginTop: 24 } },
          React.createElement('div', { style: { textAlign: 'center', borderRight: '1px solid var(--border-subtle)' } },
            React.createElement('div', { className: 'u-amount', style: { fontSize: 56, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.03em', lineHeight: 1 } }, '4,8'),
            React.createElement('div', { style: { marginTop: 8 } }, React.createElement(Stars, { n: 5 })),
            React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)', marginTop: 6 } }, '312 avis')),
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, paddingLeft: 8 } },
            dist.map(([s, pct]) => React.createElement('div', { key: s, style: { display: 'flex', alignItems: 'center', gap: 12 } },
              React.createElement('span', { style: { fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', width: 14 } }, s),
              React.createElement('span', { style: { flex: 1, height: 8, borderRadius: 999, background: 'var(--surface-sunken)', overflow: 'hidden' } }, React.createElement('span', { style: { display: 'block', width: pct + '%', height: '100%', background: 'var(--orange-400)' } })),
              React.createElement('span', { style: { fontSize: 13, color: 'var(--text-faint)', width: 36, textAlign: 'right' } }, pct + '%'))))),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, margin: '28px 0 48px' } },
          REVIEWS.map((r, i) => React.createElement('div', { key: i, style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden', display: 'flex', flexDirection: 'column' } },
            r.photo && React.createElement(Photo, { src: window.UMData.PHOTOS[r.photo].src, keyword: window.UMData.PHOTOS[r.photo].keyword, h: 150, tone: 'warm', radius: 0 }),
            React.createElement('div', { style: { padding: 18 } },
              React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 } }, React.createElement(Avatar, { name: r.name, size: 'md' }),
                React.createElement('div', { style: { flex: 1, minWidth: 0 } }, React.createElement('div', { style: { fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)' } }, r.name), React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-muted)' } }, r.route, ' · ', r.months)),
                React.createElement(Badge, { tone: 'success', dot: true, size: 'sm' }, 'Vérifié')),
              React.createElement(Stars, { n: r.rating }),
              React.createElement('p', { style: { fontSize: 14, color: 'var(--text-body)', lineHeight: 1.55, marginTop: 8 } }, '« ', r.text, ' »'),
              React.createElement('div', { style: { fontSize: 12, color: 'var(--text-faint)', marginTop: 8 } }, r.date)))))));
  }

  /* ---------- PARRAINAGE ---------- */
  function DT_Parrainage() {
    const filleuls = [['Fatou', 'credited'], ['Ousmane', 'pending'], ['Mariam', 'credited'], ['Adama', 'credited']];
    return React.createElement(DTShell, { active: null },
      React.createElement('div', { style: { background: 'var(--grad-u)', color: '#fff' } },
        React.createElement(Wrap, { style: { display: 'grid', gridTemplateColumns: '1fr 420px', gap: 40, alignItems: 'center', padding: '52px 48px' } },
          React.createElement('div', null,
            React.createElement('div', { style: { fontSize: 12, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.82 } }, 'Parrainage'),
            React.createElement('h1', { style: { fontSize: 42, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.08, marginTop: 8 } }, 'Parraine un ami, gagnez tous les deux.'),
            React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 16 } }, React.createElement(Money, { ghs: 250, size: 44, color: '#fff' }), React.createElement('span', { style: { fontSize: 16, opacity: 0.9 } }, 'pour toi et pour lui'))),
          React.createElement('div', { style: { background: 'var(--surface-card)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', padding: 24 } },
            React.createElement(SectionLabel, null, 'Ton code de parrainage'),
            React.createElement('div', { style: { height: 56, borderRadius: 'var(--radius-md)', border: '1.5px dashed var(--border-strong)', background: 'var(--surface-sunken)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 800, letterSpacing: '0.08em', color: 'var(--brand)', marginTop: 10 } }, 'AWA-2026'),
            React.createElement(Button, { variant: 'accent', size: 'lg', block: true, iconLeft: React.createElement(Icon, { name: 'chat', size: 18, color: '#fff' }), onClick: noop, style: { marginTop: 14 } }, 'Partager sur WhatsApp')))),
      React.createElement(Wrap, { style: { padding: '40px 48px' } },
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 } },
          [['chat', 'Partage ton code', 'À un ami qui veut étudier à Accra.'], ['cap', 'Il réserve son pack', 'En utilisant ton code au paiement.'], ['wallet', 'Vous gagnez chacun 250 GHS', 'Crédités dès son arrivée confirmée.']].map(([ic, t1, t2]) => React.createElement('div', { key: t1, style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 22 } },
            React.createElement('span', { style: { width: 48, height: 48, borderRadius: 'var(--radius-md)', background: 'var(--brand-subtle)', display: 'grid', placeItems: 'center' } }, React.createElement(Icon, { name: ic, size: 22, color: 'var(--brand)' })),
            React.createElement('div', { style: { fontSize: 16, fontWeight: 700, color: 'var(--text-strong)', marginTop: 14 } }, t1),
            React.createElement('div', { style: { fontSize: 14, color: 'var(--text-muted)', marginTop: 6, lineHeight: 1.5 } }, t2)))),
        React.createElement('div', { style: { marginTop: 28 } },
          React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 } },
            React.createElement('div', { style: { fontSize: 20, fontWeight: 800, color: 'var(--text-strong)' } }, 'Tes filleuls'),
            React.createElement('div', { style: { fontSize: 14, fontWeight: 700, color: 'var(--trust-ink)', display: 'flex', gap: 6, alignItems: 'center' } }, 'Gagné : ', React.createElement(Money, { ghs: 750, size: 16, weight: 800, color: 'var(--trust-ink)' }))),
          React.createElement('div', { style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' } },
            filleuls.map(([n, st], i) => React.createElement('div', { key: n, style: { display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' } },
              React.createElement(Avatar, { name: n, size: 'sm' }), React.createElement('span', { style: { flex: 1, fontSize: 14.5, fontWeight: 600, color: 'var(--text-strong)' } }, n),
              st === 'credited' ? React.createElement(Badge, { tone: 'success', dot: true, size: 'sm' }, '+250 GHS') : React.createElement(Badge, { tone: 'warning', dot: true, size: 'sm' }, 'En attente')))))));
  }

  /* ---------- CONTENU ---------- */
  function DT_Contenu() {
    const P = window.UMData.PHOTOS;
    const arts = window.UM_ARTICLES || [];
    return React.createElement(DTShell, { active: 'contenu' },
      React.createElement(Wrap, { style: { padding: '40px 48px 48px' } },
        React.createElement('h1', { style: { fontSize: 34, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em' } }, 'Guides & conseils'),
        React.createElement('p', { style: { fontSize: 16, color: 'var(--text-muted)', marginTop: 6, marginBottom: 24 } }, 'Tout pour réussir ton départ et ton installation à Accra.'),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 24 } },
          React.createElement('div', { style: { borderRadius: 'var(--radius-xl)', overflow: 'hidden', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-md)' } },
            React.createElement(Photo, { src: P.guideVisa.src, keyword: P.guideVisa.keyword, h: 280, tone: 'blue', radius: 0, overlay: 'linear-gradient(180deg, rgba(6,32,90,0) 45%, rgba(6,32,90,0.6) 100%)' }, React.createElement(GlassChip, { left: 16, top: 16, style: { background: 'var(--accent)' } }, 'À la une')),
            React.createElement('div', { style: { padding: 22 } }, React.createElement('div', { style: { fontSize: 22, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.01em' } }, 'Visa étudiant pour le Ghana : le guide 2026'), React.createElement('p', { style: { fontSize: 15, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.55 } }, 'Documents, délais, garantie remboursement : tout ce qu\u2019il faut avant de déposer ta demande.'))),
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 14 } },
            arts.slice(1).map((a) => React.createElement('div', { key: a.title, style: { display: 'flex', gap: 14, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 12 } },
              React.createElement(Photo, { src: P[a.photo].src, keyword: P[a.photo].keyword, h: 84, tone: 'slate', style: { width: 120, flex: 'none', borderRadius: 'var(--radius-md)' } }),
              React.createElement('div', { style: { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' } },
                React.createElement(Badge, { tone: 'neutral', size: 'sm' }, a.cat),
                React.createElement('div', { style: { fontSize: 15.5, fontWeight: 700, color: 'var(--text-strong)', marginTop: 6, lineHeight: 1.3 } }, a.title),
                React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-faint)', marginTop: 4 } }, a.read, ' de lecture'))))))));
  }

  Object.assign(window, { DT_Garanties, DT_Avis, DT_Parrainage, DT_Contenu });
})();
