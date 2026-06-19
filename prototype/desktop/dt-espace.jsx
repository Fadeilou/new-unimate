// UniMate Desktop — Espace (space, docs, buddy, pickup, profil)
(function () {
  const Icon = window.UMIcon;
  const { useUM, Money, SectionLabel, Photo, GlassChip } = window.UM;
  const { Button, Badge, Banner, TrustCallout, Avatar, Timeline, Input, Select, Switch } = window.UniMateDesignSystem_1d1df5;
  const { DTAppShell, DTStudentNav } = window.DT;
  const noop = () => {};
  const Pad = ({ children, style }) => React.createElement('div', { style: { padding: '32px 40px', maxWidth: 1000, ...style } }, children);
  const Card = ({ children, style }) => React.createElement('div', { style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 20, ...style } }, children);

  /* ---------- SPACE ---------- */
  function DT_Space() {
    return React.createElement(DTAppShell, { active: 'space', sidebar: React.createElement(DTStudentNav, { active: 'space' }) },
      React.createElement(Pad, null,
        React.createElement('div', { style: { background: 'var(--grad-hero)', color: '#fff', borderRadius: 'var(--radius-xl)', padding: 28 } },
          React.createElement('div', { style: { fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', opacity: 0.85 } }, 'Ton parcours'),
          React.createElement('h1', { style: { fontSize: 28, fontWeight: 800, letterSpacing: '-0.01em', marginTop: 6 } }, 'Tout avance bien, Awa.'),
          React.createElement('p', { style: { fontSize: 14.5, opacity: 0.88, marginTop: 4 } }, 'Accra Language Centre · départ dans 21 jours'),
          React.createElement('div', { style: { height: 8, borderRadius: 999, background: 'rgba(255,255,255,0.22)', overflow: 'hidden', marginTop: 16 } }, React.createElement('div', { style: { width: '62%', height: '100%', background: 'var(--accent)' } })),
          React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, opacity: 0.85, marginTop: 6 } }, React.createElement('span', null, 'Étape 3 sur 4'), React.createElement('span', null, '62 %'))),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 20, marginTop: 20, alignItems: 'start' } },
          React.createElement('div', null, React.createElement(SectionLabel, { style: { marginBottom: 12 } }, 'Suivi logistique'), React.createElement(Card, null, React.createElement(Timeline, { steps: [
            { title: 'Paiement confirmé', caption: 'Réglé · reçu WhatsApp', status: 'done', meta: '12 mai' },
            { title: 'École confirmée', caption: 'Inscription validée', status: 'done', meta: '14 mai' },
            { title: 'Logement réservé', caption: 'Chambre vérifiée · East Legon', status: 'active', meta: "Auj." },
            { title: 'Arrivée & accueil', caption: 'Chauffeur + Buddy', status: 'upcoming' }] }))),
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 16 } },
            React.createElement('div', null, React.createElement(SectionLabel, { style: { marginBottom: 12 } }, 'Documents'), React.createElement(Card, { style: { padding: 0, overflow: 'hidden' } }, [['Lettre d\u2019admission', true], ['Reçu de paiement', true], ['Confirmation de visa', false]].map(([n, r], i) => React.createElement('div', { key: n, style: { display: 'flex', alignItems: 'center', gap: 12, padding: '13px 16px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' } }, React.createElement('span', { style: { width: 34, height: 34, borderRadius: 'var(--radius-sm)', background: r ? 'var(--success-surface)' : 'var(--surface-sunken)', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: 'doc', size: 17, color: r ? 'var(--success)' : 'var(--text-faint)' })), React.createElement('span', { style: { flex: 1, fontSize: 14, fontWeight: 600, color: r ? 'var(--text-strong)' : 'var(--text-faint)' } }, n), r ? React.createElement(Icon, { name: 'download', size: 19, color: 'var(--brand)' }) : React.createElement(Badge, { tone: 'neutral', size: 'sm' }, 'En attente'))))),
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12, background: 'var(--brand-subtle)', borderRadius: 'var(--radius-lg)', padding: 16 } }, React.createElement(Avatar, { name: 'Kwame Boateng', size: 'lg', status: 'online', ring: true }), React.createElement('div', { style: { flex: 1 } }, React.createElement('div', { style: { fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)' } }, 'Kwame · ton Buddy'), React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'Bilingue FR/EN · répond en 5 min')), React.createElement(Button, { variant: 'secondary', size: 'sm', onClick: noop }, 'Écrire'))))));
  }

  /* ---------- DOCS ---------- */
  function DT_Docs() {
    const docs = [['Lettre d\u2019admission', 'ready', 'PDF · 240 Ko'], ['Preuve de logement', 'ready', 'PDF · 180 Ko'], ['Reçu de paiement', 'ready', 'PDF · 96 Ko'], ['Attestation d\u2019inscription', 'ready', 'PDF · 210 Ko'], ['Confirmation de visa', 'pending', 'En cours de traitement']];
    return React.createElement(DTAppShell, { active: 'docs', sidebar: React.createElement(DTStudentNav, { active: 'docs' }) },
      React.createElement(Pad, null,
        React.createElement('h1', { style: { fontSize: 28, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em' } }, 'Tes documents'),
        React.createElement('p', { style: { fontSize: 14.5, color: 'var(--text-muted)', marginTop: 4, marginBottom: 20 } }, '4 prêts · 1 en attente'),
        React.createElement(Banner, { tone: 'trust', title: 'Documents officiels', style: { marginBottom: 16 } }, 'Téléchargeables à tout moment, valables pour ton dossier de visa.'),
        React.createElement(Card, { style: { padding: 0, overflow: 'hidden' } }, docs.map(([n, s, meta], i) => React.createElement('div', { key: n, style: { display: 'flex', alignItems: 'center', gap: 14, padding: '16px 18px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' } },
          React.createElement('span', { style: { width: 44, height: 44, borderRadius: 'var(--radius-sm)', background: s === 'ready' ? 'var(--success-surface)' : 'var(--surface-sunken)', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: 'doc', size: 21, color: s === 'ready' ? 'var(--success)' : 'var(--text-faint)' })),
          React.createElement('div', { style: { flex: 1 } }, React.createElement('div', { style: { fontSize: 15, fontWeight: 700, color: s === 'ready' ? 'var(--text-strong)' : 'var(--text-faint)' } }, n), React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-muted)' } }, meta)),
          s === 'ready' ? React.createElement(Button, { variant: 'secondary', size: 'sm', iconLeft: React.createElement(Icon, { name: 'download', size: 16, color: 'var(--brand)' }), onClick: noop }, 'Télécharger') : React.createElement(Badge, { tone: 'warning', dot: true, size: 'sm' }, 'En attente'))))));
  }

  /* ---------- BUDDY ---------- */
  function DT_Buddy() {
    const msgs = [['buddy', 'Akwaaba Awa ! Je suis Kwame, ton Buddy à Accra.'], ['buddy', 'Dès ton arrivée à Kotoka, je serai là avec le chauffeur. Des questions ?'], ['me', 'Merci Kwame ! Il y a un marché près du logement ?'], ['buddy', 'Oui, le marché de Madina est à 10 min. Je t\u2019y emmène la première semaine.']];
    return React.createElement(DTAppShell, { active: 'buddy', sidebar: React.createElement(DTStudentNav, { active: 'buddy' }) },
      React.createElement('div', { style: { maxWidth: 820, padding: '24px 40px', display: 'flex', flexDirection: 'column', height: '100%' } },
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 16, borderBottom: '1px solid var(--border-subtle)' } }, React.createElement(Avatar, { name: 'Kwame Boateng', size: 'md', status: 'online' }), React.createElement('div', null, React.createElement('div', { style: { fontSize: 16, fontWeight: 800, color: 'var(--text-strong)' } }, 'Kwame · ton Buddy'), React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'Bilingue FR/EN · en ligne'))),
        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 12, padding: '20px 0', flex: 1 } }, msgs.map(([f, t], i) => React.createElement('div', { key: i, style: { display: 'flex', justifyContent: f === 'me' ? 'flex-end' : 'flex-start', gap: 8, alignItems: 'flex-end' } }, f === 'buddy' && React.createElement(Avatar, { name: 'Kwame Boateng', size: 'sm' }), React.createElement('div', { style: { maxWidth: '70%', padding: '11px 15px', borderRadius: f === 'me' ? '16px 16px 4px 16px' : '16px 16px 16px 4px', background: f === 'me' ? 'var(--brand)' : 'var(--surface-card)', color: f === 'me' ? '#fff' : 'var(--text-body)', border: f === 'me' ? 'none' : '1px solid var(--border-subtle)', fontSize: 14.5, lineHeight: 1.4 } }, t)))),
        React.createElement('div', { style: { display: 'flex', gap: 10, alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--border-subtle)' } }, React.createElement('div', { style: { flex: 1, height: 46, borderRadius: 999, border: '1.5px solid var(--border-default)', background: 'var(--surface-page)', display: 'flex', alignItems: 'center', padding: '0 18px', fontSize: 14.5, color: 'var(--text-faint)' } }, 'Écris à Kwame…'), React.createElement('span', { style: { width: 46, height: 46, borderRadius: 999, background: 'var(--accent)', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: 'arrowR', size: 20, color: '#fff' })))));
  }

  /* ---------- PICKUP ---------- */
  function DT_Pickup() {
    const P = window.UMData.PHOTOS;
    return React.createElement(DTAppShell, { active: 'pickup', sidebar: React.createElement(DTStudentNav, { active: 'pickup' }) },
      React.createElement(Pad, null,
        React.createElement('h1', { style: { fontSize: 28, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em' } }, 'Accueil à l\u2019aéroport'),
        React.createElement('p', { style: { fontSize: 14.5, color: 'var(--text-muted)', marginTop: 4, marginBottom: 20 } }, 'Aéroport international Kotoka, Accra'),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, alignItems: 'start' } },
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 16 } },
            React.createElement('div', { style: { borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)' } }, React.createElement(Photo, { src: P.airport.src, keyword: P.airport.keyword, h: 180, tone: 'blue', radius: 0, overlay: 'linear-gradient(180deg,rgba(6,32,90,0) 40%,rgba(6,32,90,0.6))' }, React.createElement(GlassChip, { left: 14, bottom: 14 }, React.createElement(Icon, { name: 'plane', size: 15, color: '#fff' }), 'Terminal 3 · Arrivées'))),
            React.createElement(Banner, { tone: 'trust', title: 'Accueil inclus dans ton pack' }, 'Un chauffeur dédié t\u2019attend à la sortie, panneau UniMate à ton nom.'),
            React.createElement(Card, null, React.createElement(SectionLabel, { style: { marginBottom: 10 } }, 'Ton vol'), React.createElement('div', { style: { display: 'flex', gap: 12 } }, React.createElement('div', { style: { flex: 1, minWidth: 0 } }, React.createElement(Input, { label: 'N° de vol', placeholder: 'Ex. ET 921' })), React.createElement('div', { style: { flex: 1, minWidth: 0 } }, React.createElement(Input, { label: 'Arrivée', placeholder: '03 juin · 18:40' }))))),
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 16 } },
            React.createElement(Card, { style: { display: 'flex', alignItems: 'center', gap: 12 } }, React.createElement(Avatar, { name: 'Kofi Mensah', size: 'lg' }), React.createElement('div', { style: { flex: 1 } }, React.createElement('div', { style: { fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' } }, 'Kofi Mensah'), React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'Toyota Corolla · GR-2481-22')), React.createElement(Badge, { tone: 'neutral', size: 'sm' }, 'Dans 19 j')),
            React.createElement(Card, null, React.createElement(SectionLabel, { style: { marginBottom: 12 } }, 'Le jour J'), React.createElement(Timeline, { steps: [{ title: 'Atterrissage à Kotoka', caption: 'Récupère tes bagages', status: 'upcoming' }, { title: 'Retrouve Kofi', caption: 'Panneau « UniMate · Awa Diop »', status: 'upcoming' }, { title: 'Trajet vers ton logement', caption: '~35 min · East Legon', status: 'upcoming' }, { title: 'Installation + Buddy', caption: 'Kwame te rejoint', status: 'upcoming' }] }))))));
  }

  /* ---------- PROFIL ---------- */
  function DT_Profil() {
    const Row = ({ ic, label, value, danger }) => React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderTop: '1px solid var(--border-subtle)' } }, React.createElement('span', { style: { width: 36, height: 36, borderRadius: 'var(--radius-sm)', background: danger ? 'var(--danger-surface)' : 'var(--brand-subtle)', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: ic, size: 18, color: danger ? 'var(--danger)' : 'var(--brand)' })), React.createElement('span', { style: { flex: 1, fontSize: 14.5, fontWeight: 600, color: danger ? 'var(--danger)' : 'var(--text-strong)' } }, label), value && React.createElement('span', { style: { fontSize: 13, color: 'var(--text-muted)' } }, value), React.createElement(Icon, { name: 'chevR', size: 18, color: 'var(--text-faint)' }));
    return React.createElement(DTAppShell, { active: 'profil', sidebar: React.createElement(DTStudentNav, { active: 'profil' }) },
      React.createElement(Pad, { style: { maxWidth: 820 } },
        React.createElement('h1', { style: { fontSize: 28, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em', marginBottom: 20 } }, 'Profil'),
        React.createElement(Card, { style: { display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 } }, React.createElement(Avatar, { name: 'Awa Diop', size: 'xl', ring: true }), React.createElement('div', { style: { flex: 1 } }, React.createElement('div', { style: { fontSize: 18, fontWeight: 800, color: 'var(--text-strong)' } }, 'Awa Diop'), React.createElement('div', { style: { fontSize: 13.5, color: 'var(--text-muted)' } }, 'awa@email.com'), React.createElement('div', { style: { marginTop: 6 } }, React.createElement(Badge, { tone: 'success', dot: true, size: 'sm' }, 'Identité vérifiée'))), React.createElement(Button, { variant: 'secondary', size: 'sm', onClick: noop }, 'Modifier')),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, alignItems: 'start' } },
          React.createElement('div', null, React.createElement(SectionLabel, { style: { marginBottom: 10 } }, 'Préférences'), React.createElement(Card, { style: { display: 'flex', flexDirection: 'column', gap: 12 } }, React.createElement(Select, { label: 'Langue', options: [{ value: 'fr', label: 'Français' }, { value: 'pt', label: 'Português' }, { value: 'en', label: 'English' }] }), React.createElement(Select, { label: 'Devise', options: ['Cedi ghanéen (GHS)', 'Franc CFA (FCFA)', 'Dollar US (USD)'] }), React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 4 } }, React.createElement('div', null, React.createElement('div', { style: { fontSize: 14, fontWeight: 600, color: 'var(--text-strong)' } }, 'Notifications WhatsApp'), React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-muted)' } }, 'Reçus, statut, rappels')), React.createElement(Switch, { checked: true })))),
          React.createElement('div', null, React.createElement(SectionLabel, { style: { marginBottom: 10 } }, 'Mon compte'), React.createElement(Card, { style: { padding: 0, overflow: 'hidden' } }, React.createElement('div', { style: { marginTop: -1 } }), React.createElement(Row, { ic: 'doc', label: 'Mes documents', value: '4 prêts' }), React.createElement(Row, { ic: 'shield', label: 'Sécurité & mot de passe' }), React.createElement(Row, { ic: 'card', label: 'Moyens de paiement' }), React.createElement(Row, { ic: 'arrowL', label: 'Se déconnecter', danger: true }))))));
  }

  Object.assign(window, { DT_Space, DT_Docs, DT_Buddy, DT_Pickup, DT_Profil });
})();
