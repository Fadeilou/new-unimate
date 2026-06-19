// UniMate Desktop — Offres (simulateur, packs + états, detail)
(function () {
  const Icon = window.UMIcon;
  const { useUM, Money, SectionLabel, Photo, GlassChip } = window.UM;
  const { Button, Badge, TrustCallout, Select } = window.UniMateDesignSystem_1d1df5;
  const { DTShell } = window.DT;
  const noop = () => {};
  const Wrap = ({ children, style }) => React.createElement('div', { style: { maxWidth: 1140, margin: '0 auto', padding: '0 48px', ...style } }, children);

  /* ---------- SIMULATEUR ---------- */
  function DT_Simulateur() {
    const { convert } = useUM();
    return React.createElement(DTShell, { active: 'home' },
      React.createElement(Wrap, { style: { padding: '40px 48px 56px' } },
        React.createElement('div', { style: { fontSize: 12, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-faint)' } }, 'Étape 1 sur 4'),
        React.createElement('h1', { style: { fontSize: 34, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em', marginTop: 6 } }, 'Simule ton budget'),
        React.createElement('p', { style: { fontSize: 16, color: 'var(--text-muted)', marginTop: 8, marginBottom: 28 } }, 'On te propose des packs École + Logement qui rentrent exactement dedans.'),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 24, alignItems: 'start' } },
          React.createElement('div', { style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-md)', padding: 28 } },
            React.createElement(SectionLabel, null, 'Ton budget total'),
            React.createElement('div', { style: { marginTop: 10 } }, React.createElement(Money, { ghs: 2400, size: 48 })),
            React.createElement('input', { type: 'range', min: 1200, max: 6000, step: 50, defaultValue: 2400, style: { width: '100%', marginTop: 16, accentColor: 'var(--accent)' } }),
            React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-faint)', fontWeight: 700 } }, React.createElement('span', null, convert(1200).value), React.createElement('span', null, convert(6000).value)),
            React.createElement(SectionLabel, { style: { marginTop: 24 } }, 'Durée du séjour'),
            React.createElement('div', { style: { display: 'flex', gap: 10, marginTop: 10 } }, [3, 6, 12].map((m) => React.createElement('button', { key: m, style: { flex: 1, height: 50, borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: 15, fontFamily: 'var(--font-sans)', cursor: 'pointer', border: m === 3 ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: m === 3 ? 'var(--brand-subtle)' : 'var(--surface-card)', color: m === 3 ? 'var(--brand)' : 'var(--text-muted)' } }, m, ' mois'))),
            React.createElement('div', { style: { marginTop: 22 } }, React.createElement(Select, { label: 'Ville d\u2019étude', options: ['Accra (East Legon, Osu, Cantonments…)', 'Tema'] })),
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12, marginTop: 20, padding: '14px 16px', borderRadius: 'var(--radius-md)', background: 'var(--success-surface)', border: '1px solid var(--success-border)' } }, React.createElement(Icon, { name: 'checkCircle', size: 22, color: 'var(--success)' }), React.createElement('span', { style: { fontSize: 14.5, color: 'var(--text-body)' } }, React.createElement('b', { style: { color: 'var(--text-strong)' } }, '4 packs'), ' rentrent dans ton budget.')),
            React.createElement('div', { style: { marginTop: 20 } }, React.createElement(Button, { variant: 'accent', size: 'lg', block: true, iconRight: React.createElement(Icon, { name: 'arrowR', size: 20, color: '#fff' }), onClick: noop }, 'Voir les packs dans mon budget'))),
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 16 } },
            React.createElement('div', { style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 20 } },
              React.createElement('div', { style: { fontSize: 15, fontWeight: 800, color: 'var(--text-strong)', marginBottom: 12 } }, 'Toujours inclus'),
              [['cap', 'Frais de scolarité'], ['home', 'Logement vérifié'], ['plane', 'Accueil aéroport + Buddy'], ['lock', 'Caution en séquestre']].map(([ic, t]) => React.createElement('div', { key: t, style: { display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', fontSize: 14, color: 'var(--text-body)' } }, React.createElement(Icon, { name: ic, size: 18, color: 'var(--brand)' }), t))),
            React.createElement(TrustCallout, { icon: 'refund', title: 'Garantie visa 100 %', emphasis: true }, 'Refus de visa = remboursement intégral.'))))
    );
  }

  /* ---------- PACKS ---------- */
  function Skel() {
    const b = (s) => ({ background: 'linear-gradient(90deg,var(--ink-100),var(--ink-150),var(--ink-100))', backgroundSize: '200% 100%', animation: 'umshimmer 1.3s linear infinite', borderRadius: 8, ...s });
    return React.createElement('div', { style: { background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)', overflow: 'hidden' } },
      React.createElement('div', { style: b({ height: 150, borderRadius: 0 }) }),
      React.createElement('div', { style: { padding: 16 } }, React.createElement('div', { style: b({ height: 16, width: '70%' }) }), React.createElement('div', { style: b({ height: 12, width: '50%', marginTop: 10 }) }), React.createElement('div', { style: b({ height: 20, width: 90, marginTop: 18 }) })));
  }
  function DT_Packs({ state }) {
    const { convert } = useUM();
    const b = convert(2400);
    const packs = state === 'empty' ? [] : window.UMData.PACKS;
    let grid;
    if (state === 'loading') grid = React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 } }, [0, 1, 2].map((i) => React.createElement(Skel, { key: i })));
    else if (state === 'error') grid = React.createElement(StateBlock, { icon: 'alertTri', tone: { bg: 'var(--danger-surface)', fg: 'var(--danger)' }, title: 'Connexion interrompue', sub: 'Réseau instable ? Vérifie ta connexion et réessaie.', cta: 'Réessayer' });
    else if (packs.length === 0) grid = React.createElement(StateBlock, { icon: 'search', tone: { bg: 'var(--brand-subtle)', fg: 'var(--brand)' }, title: 'Aucun pack dans ce budget', sub: 'Augmente un peu ton budget ou allonge la durée — on trouvera la bonne combinaison.', cta: 'Ajuster mon budget' });
    else grid = React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 } }, packs.map((p) => React.createElement(window.UMPackCard, { key: p.id, pack: p, go: noop })));
    return React.createElement(DTShell, { active: 'packs' },
      React.createElement(Wrap, { style: { padding: '36px 48px 56px' } },
        React.createElement('h1', { style: { fontSize: 32, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em' } }, 'Packs dans ton budget'),
        React.createElement('p', { style: { fontSize: 15, color: 'var(--text-muted)', marginTop: 6 } }, b.value, ' ', b.code, ' · 3 mois · Accra'),
        (state === 'ready' || !state) && React.createElement('div', { style: { display: 'flex', gap: 10, margin: '20px 0' } }, ['Tous', 'Le moins cher', 'Le plus proche', 'Mieux noté'].map((c, i) => React.createElement('span', { key: c, style: { height: 38, display: 'inline-flex', alignItems: 'center', padding: '0 16px', borderRadius: 999, fontSize: 13.5, fontWeight: 700, border: i === 0 ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: i === 0 ? 'var(--brand)' : 'var(--surface-card)', color: i === 0 ? '#fff' : 'var(--text-muted)' } }, c))),
        React.createElement('div', { style: { marginTop: state === 'ready' || !state ? 0 : 24 } }, grid)));
  }
  function StateBlock({ icon, tone, title, sub, cta }) {
    return React.createElement('div', { style: { textAlign: 'center', padding: '72px 24px', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-xl)' } },
      React.createElement('div', { style: { width: 76, height: 76, borderRadius: 999, margin: '0 auto', display: 'grid', placeItems: 'center', background: tone.bg } }, React.createElement(Icon, { name: icon, size: 34, color: tone.fg })),
      React.createElement('h3', { style: { fontSize: 22, fontWeight: 800, color: 'var(--text-strong)', marginTop: 18 } }, title),
      React.createElement('p', { style: { fontSize: 15, color: 'var(--text-muted)', marginTop: 8, maxWidth: 420, margin: '8px auto 0', lineHeight: 1.55 } }, sub),
      React.createElement('div', { style: { marginTop: 22 } }, React.createElement(Button, { variant: 'primary', size: 'lg', onClick: noop }, cta)));
  }

  /* ---------- DETAIL ---------- */
  function DT_Detail() {
    const p = window.UMData.PACKS[0];
    const P = window.UMData.PHOTOS;
    const room = P[p.photo], school = P[p.schoolPhoto];
    const Line = ({ k, v, strong }) => React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', fontSize: 14.5, color: strong ? 'var(--text-strong)' : 'var(--text-body)', fontWeight: strong ? 700 : 500 } }, React.createElement('span', null, k), typeof v === 'number' ? React.createElement(Money, { ghs: v, size: strong ? 24 : 15, weight: strong ? 800 : 600, color: strong ? 'var(--text-strong)' : 'var(--text-body)' }) : React.createElement('span', { style: { fontWeight: 600 } }, v));
    return React.createElement(DTShell, { active: 'packs' },
      React.createElement(Wrap, { style: { padding: '28px 48px 56px' } },
        React.createElement('div', { style: { fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 16 } }, 'Packs', ' / ', React.createElement('span', { style: { color: 'var(--text-strong)', fontWeight: 600 } }, p.school)),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 28, alignItems: 'start' } },
          // left
          React.createElement('div', null,
            React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 10, gridAutoRows: '130px' } },
              React.createElement(Photo, { src: room.src, keyword: room.keyword, h: 270, tone: p.tone, radius: 'var(--radius-lg)', style: { gridRow: 'span 2' } }, React.createElement(GlassChip, { left: 12, bottom: 12 }, React.createElement(Icon, { name: 'play', size: 14, color: '#fff' }), 'Home tour · 0:48')),
              React.createElement(Photo, { src: school.src, keyword: school.keyword, h: 130, tone: 'blue', radius: 'var(--radius-lg)' }),
              React.createElement(Photo, { keyword: 'quartier ' + p.area + ', Accra', h: 130, tone: 'slate', radius: 'var(--radius-lg)' })),
            React.createElement('div', { style: { display: 'flex', gap: 10, marginTop: 18 } }, [['walk', p.dist], ['cap', 'Cours IELTS'], ['wifi', 'Wi-Fi inclus'], ['shieldCheck', 'Vérifié sur place']].map(([ic, t]) => React.createElement('div', { key: t, style: { flex: 1, background: 'var(--surface-sunken)', borderRadius: 'var(--radius-md)', padding: '14px 10px', textAlign: 'center' } }, React.createElement(Icon, { name: ic, size: 22, color: 'var(--brand)', style: { margin: '0 auto' } }), React.createElement('div', { style: { fontSize: 12.5, fontWeight: 700, color: 'var(--text-body)', marginTop: 8 } }, t)))),
            React.createElement('div', { style: { marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12 } },
              React.createElement(TrustCallout, { icon: 'lock', title: 'Caution conservée en séquestre' }, 'Bloquée par UniMate, jamais versée directement au propriétaire.'),
              React.createElement(TrustCallout, { icon: 'refund', title: 'Garantie visa 100 %', emphasis: true }, 'Refus de visa = remboursement intégral.'))),
          // right summary
          React.createElement('div', { style: { position: 'sticky', top: 24, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', padding: 24 } },
            React.createElement('div', { style: { display: 'flex', gap: 6, marginBottom: 10 } }, p.tags.map((t) => React.createElement(Badge, { key: t, tone: t === 'GTEC' ? 'brand' : 'neutral', size: 'sm' }, t))),
            React.createElement('h1', { style: { fontSize: 24, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.01em' } }, p.school),
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 5, marginTop: 4, color: 'var(--text-muted)', fontSize: 14.5 } }, React.createElement(Icon, { name: 'pin', size: 16, color: 'var(--text-muted)' }), p.housing, ' · ', p.area),
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 4, marginTop: 8, fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)' } }, React.createElement(Icon, { name: 'star', size: 16, color: 'var(--orange-400)' }), p.rating, React.createElement('span', { style: { color: 'var(--text-faint)', fontWeight: 600 } }, ' (', p.reviews, ' avis)')),
            React.createElement('div', { style: { marginTop: 16, paddingTop: 8, borderTop: '1px solid var(--border-subtle)' } }, React.createElement(Line, { k: 'Scolarité (3 mois)', v: p.tuition }), React.createElement(Line, { k: 'Logement (3 mois)', v: p.rent }), React.createElement(Line, { k: 'Accueil + Buddy', v: p.welcome }), React.createElement('div', { style: { borderTop: '1px solid var(--border-default)', marginTop: 6, paddingTop: 4 } }, React.createElement(Line, { k: 'Total tout compris', v: p.total, strong: true }))),
            React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 } },
              React.createElement(Button, { variant: 'accent', size: 'lg', block: true, onClick: noop }, 'Payer maintenant'),
              React.createElement(Button, { variant: 'secondary', size: 'lg', block: true, iconLeft: React.createElement(Icon, { name: 'chat', size: 17, color: 'var(--brand)' }), onClick: noop }, 'Faire payer un proche')))))
    );
  }

  Object.assign(window, { DT_Simulateur, DT_Packs, DT_Detail });
})();
