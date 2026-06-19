// UniMate — Espace étudiant: Buddy (messagerie) + Accueil aéroport
(function () {
  const Icon = window.UMIcon;
  const { useUM, SectionLabel, Photo, GlassChip } = window.UM;
  const { Avatar, Badge, Button, Banner, TrustCallout, Timeline, Input } = window.UniMateDesignSystem_1d1df5;

  function StudentHeader({ go, title, sub, right }) {
    return React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderBottom: '1px solid var(--border-subtle)' } },
      React.createElement('button', { onClick: () => go('space'), 'aria-label': 'Retour', style: { width: 38, height: 38, borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border-default)', background: 'var(--surface-card)', cursor: 'pointer', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: 'chevL', size: 20, color: 'var(--text-strong)' })),
      React.createElement('div', { style: { flex: 1, minWidth: 0 } },
        React.createElement('div', { style: { fontSize: 16, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.01em' } }, title),
        sub && React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-muted)' } }, sub)),
      right);
  }

  /* ---------------- BUDDY (messagerie) ---------------- */
  function BuddyScreen({ go, msgs, onSend }) {
    const endRef = React.useRef(null);
    React.useEffect(() => { const sc = endRef.current && endRef.current.closest('.um-scroll'); if (sc) sc.scrollTop = sc.scrollHeight; }, [msgs]);
    const quick = ['Quand commencent les cours ?', 'Comment me déplacer ?', 'Merci Kwame !'];
    return (
      React.createElement('div', { style: { paddingBottom: 12 } },
        React.createElement(StudentHeader, { go, title: 'Kwame · ton Buddy', sub: 'Bilingue FR/EN · en ligne',
          right: React.createElement('div', { style: { position: 'relative', flex: 'none' } }, React.createElement(Avatar, { name: 'Kwame Boateng', size: 'md', status: 'online' })) }),
        React.createElement('div', { style: { padding: '16px 16px 8px', display: 'flex', flexDirection: 'column', gap: 12 } },
          React.createElement('div', { style: { textAlign: 'center', fontSize: 11.5, color: 'var(--text-faint)', fontWeight: 600 } }, "Aujourd'hui"),
          msgs.map((m, i) => React.createElement('div', { key: i, style: { display: 'flex', justifyContent: m.from === 'me' ? 'flex-end' : 'flex-start', gap: 8, alignItems: 'flex-end' } },
            m.from === 'buddy' && React.createElement(Avatar, { name: 'Kwame Boateng', size: 'sm' }),
            React.createElement('div', { style: { maxWidth: '76%', padding: '10px 13px', borderRadius: m.from === 'me' ? '16px 16px 4px 16px' : '16px 16px 16px 4px', background: m.from === 'me' ? 'var(--brand)' : 'var(--surface-card)', color: m.from === 'me' ? '#fff' : 'var(--text-body)', border: m.from === 'me' ? 'none' : '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-xs)', fontSize: 14, lineHeight: 1.4 } }, m.text))),
          React.createElement('div', { ref: endRef })),
        React.createElement('div', { style: { display: 'flex', gap: 8, overflowX: 'auto', padding: '4px 16px 8px', scrollbarWidth: 'none' } },
          quick.map((q) => React.createElement('button', { key: q, onClick: () => onSend(q), style: { flex: 'none', height: 34, padding: '0 13px', borderRadius: 999, border: '1.5px solid var(--border-default)', background: 'var(--surface-card)', color: 'var(--brand)', fontSize: 12.5, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font-sans)', whiteSpace: 'nowrap' } }, q)))
      )
    );
  }

  function BuddyComposer({ onSend }) {
    const [draft, setDraft] = React.useState('');
    const send = () => { const t = draft.trim(); if (!t) return; onSend(t); setDraft(''); };
    return React.createElement('div', { style: { flex: 'none', display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px calc(10px + env(safe-area-inset-bottom,0))', borderTop: '1px solid var(--border-default)', background: 'var(--surface-card)' } },
      React.createElement('input', { value: draft, onChange: (e) => setDraft(e.target.value), onKeyDown: (e) => { if (e.key === 'Enter') send(); }, placeholder: 'Écris à Kwame…', style: { flex: 1, minWidth: 0, height: 44, borderRadius: 999, border: '1.5px solid var(--border-default)', background: 'var(--surface-page)', padding: '0 16px', fontSize: 14.5, fontFamily: 'var(--font-sans)', color: 'var(--text-strong)', outline: 'none' } }),
      React.createElement('button', { onClick: send, 'aria-label': 'Envoyer', style: { width: 44, height: 44, borderRadius: 999, border: 'none', background: 'var(--accent)', cursor: 'pointer', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: 'arrowR', size: 20, color: '#fff' })));
  }

  /* ---------------- PICKUP (accueil aéroport) ---------------- */
  function PickupScreen({ go }) {
    const P = window.UMData.PHOTOS;
    return (
      React.createElement('div', { style: { paddingBottom: 28 } },
        React.createElement(StudentHeader, { go, title: 'Accueil à l\u2019aéroport', sub: 'Aéroport international Kotoka, Accra' }),
        React.createElement('div', { style: { padding: '0' } },
          React.createElement(Photo, { src: P.airport.src, keyword: P.airport.keyword, h: 170, tone: 'blue', radius: 0, overlay: 'linear-gradient(180deg, rgba(6,32,90,0) 30%, rgba(6,32,90,0.7) 100%)' },
            React.createElement(GlassChip, { left: 14, bottom: 14, style: { padding: '7px 13px', fontSize: 12.5 } }, React.createElement(Icon, { name: 'plane', size: 15, color: '#fff' }), 'Terminal 3 · Arrivées internationales'))),
        React.createElement('div', { style: { padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 16 } },
          React.createElement(Banner, { tone: 'trust', title: 'Accueil inclus dans ton pack' }, 'Un chauffeur dédié t\u2019attend à la sortie, panneau UniMate à ton nom.'),

          // flight
          React.createElement('div', null,
            React.createElement(SectionLabel, { style: { marginBottom: 8 } }, 'Ton vol'),
            React.createElement('div', { style: { display: 'flex', gap: 10 } },
              React.createElement('div', { style: { flex: 1, minWidth: 0 } }, React.createElement(Input, { label: 'N° de vol', placeholder: 'Ex. ET 921' })),
              React.createElement('div', { style: { flex: 1, minWidth: 0 } }, React.createElement(Input, { label: 'Arrivée', placeholder: '03 juin · 18:40' }))),
            React.createElement('div', { style: { fontSize: 12, color: 'var(--text-muted)', marginTop: 6 } }, 'On suit ton vol et on ajuste l\u2019heure du chauffeur automatiquement.')),

          // driver
          React.createElement('div', null,
            React.createElement(SectionLabel, { style: { marginBottom: 8 } }, 'Ton chauffeur'),
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 14 } },
              React.createElement(Avatar, { name: 'Kofi Mensah', size: 'lg' }),
              React.createElement('div', { style: { flex: 1, minWidth: 0 } },
                React.createElement('div', { style: { fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' } }, 'Kofi Mensah'),
                React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'Toyota Corolla · GR-2481-22')),
              React.createElement(Badge, { tone: 'neutral', size: 'sm' }, 'Dans 19 j')),
            React.createElement('div', { style: { fontSize: 12, color: 'var(--text-muted)', marginTop: 6, display: 'flex', alignItems: 'center', gap: 6 } }, React.createElement(Icon, { name: 'lock', size: 13, color: 'var(--text-faint)' }), 'Coordonnées communiquées 48h avant ton arrivée.')),

          // meeting point
          React.createElement('div', null,
            React.createElement(SectionLabel, { style: { marginBottom: 8 } }, 'Point de rendez-vous'),
            React.createElement('div', { style: { borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-sm)' } },
              React.createElement(Photo, { keyword: 'plan aéroport Kotoka, sortie arrivées', h: 120, tone: 'slate', radius: 0 },
                React.createElement('span', { style: { position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 38, height: 38, borderRadius: 999, background: 'var(--accent)', display: 'grid', placeItems: 'center', boxShadow: 'var(--shadow-md)' } }, React.createElement(Icon, { name: 'pin', size: 18, color: '#fff' })),
                React.createElement(GlassChip, { bottom: 10, style: { left: '50%', transform: 'translateX(-50%)' } }, 'Hall des arrivées · sortie principale')))),

          // arrival timeline
          React.createElement('div', null,
            React.createElement(SectionLabel, { style: { marginBottom: 12 } }, 'Le jour J'),
            React.createElement(Timeline, { steps: [
              { title: 'Atterrissage à Kotoka', caption: 'Récupère tes bagages', status: 'upcoming' },
              { title: 'Retrouve Kofi', caption: 'Panneau « UniMate · Awa Diop »', status: 'upcoming' },
              { title: 'Trajet vers ton logement', caption: '~35 min · East Legon', status: 'upcoming' },
              { title: 'Installation + Buddy', caption: 'Kwame te rejoint sur place', status: 'upcoming' },
            ] })),

          React.createElement(Button, { variant: 'secondary', size: 'lg', block: true, iconLeft: React.createElement(Icon, { name: 'chat', size: 18, color: 'var(--brand)' }), onClick: () => go('buddy') }, 'Une question ? Écris à ton Buddy')
        )
      )
    );
  }

  window.BuddyScreen = BuddyScreen;
  window.BuddyComposer = BuddyComposer;
  window.UMBuddyComposer = BuddyComposer;
  window.PickupScreen = PickupScreen;
})();
