// UniMate — Tunnel: récapitulatif, checkout, paiement (+états), succès, sponsor
(function () {
  const Icon = window.UMIcon;
  const { useUM, Money, SectionLabel, Photo, GlassChip, StepHeader } = window.UM;
  const { Button, Badge, Banner, TrustCallout, Checkbox, Input, Timeline } = window.UniMateDesignSystem_1d1df5;

  const getPack = (p) => p || window.UMData.PACKS[0];
  function PlainHeader({ go, back, title, sub }) {
    return React.createElement('div', { style: { padding: '14px 16px 12px', borderBottom: '1px solid var(--border-subtle)' } },
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
        React.createElement('button', { onClick: () => go(back), 'aria-label': 'Retour', style: { width: 38, height: 38, borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border-default)', background: 'var(--surface-card)', cursor: 'pointer', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: 'chevL', size: 20, color: 'var(--text-strong)' })),
        React.createElement('div', null,
          React.createElement('div', { style: { fontSize: 18, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.01em' } }, title),
          sub && React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)' } }, sub))));
  }
  function PriceRow({ k, v, strong }) {
    return React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', fontSize: 14, color: strong ? 'var(--text-strong)' : 'var(--text-body)' } },
      React.createElement('span', { style: { fontWeight: strong ? 700 : 500 } }, k),
      typeof v === 'number' ? React.createElement(Money, { ghs: v, size: strong ? 22 : 15, weight: strong ? 800 : 600, color: strong ? 'var(--text-strong)' : 'var(--text-body)' }) : React.createElement('span', { style: { fontWeight: 600 } }, v));
  }
  function PriceCard({ p }) {
    return React.createElement('div', { style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: '8px 14px' } },
      React.createElement(PriceRow, { k: 'Frais de scolarité (3 mois)', v: p.tuition }),
      React.createElement(PriceRow, { k: 'Logement vérifié (3 mois)', v: p.rent }),
      React.createElement(PriceRow, { k: 'Accueil aéroport + Buddy', v: p.welcome }),
      React.createElement('div', { style: { borderTop: '1px solid var(--border-default)', marginTop: 6, paddingTop: 4 } }, React.createElement(PriceRow, { k: 'Total tout compris', v: p.total, strong: true })));
  }

  /* ---------------- CART ---------------- */
  function CartScreen({ go, pack }) {
    const p = getPack(pack);
    const ph = window.UMData.PHOTOS[p.photo] || {};
    return (
      React.createElement('div', { style: { paddingBottom: 28 } },
        React.createElement(PlainHeader, { go, back: 'detail', title: 'Ton récapitulatif', sub: 'Vérifie ton pack avant de payer.' }),
        React.createElement('div', { style: { padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 16 } },
          React.createElement('div', { style: { display: 'flex', gap: 12, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 12 } },
            React.createElement(Photo, { src: ph.src, keyword: ph.keyword, h: 76, tone: p.tone, style: { width: 76, flex: 'none', borderRadius: 'var(--radius-md)' } }),
            React.createElement('div', { style: { minWidth: 0, flex: 1 } },
              React.createElement('div', { style: { fontSize: 15.5, fontWeight: 700, color: 'var(--text-strong)' } }, p.school),
              React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)', marginTop: 2 } }, p.housing, ' · ', p.area),
              React.createElement('div', { style: { display: 'flex', gap: 6, marginTop: 8 } }, React.createElement(Badge, { tone: 'success', dot: true, size: 'sm' }, 'Vérifié'), React.createElement(Badge, { tone: 'neutral', size: 'sm' }, '3 mois')))),
          React.createElement('div', null,
            React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 } },
              React.createElement(SectionLabel, null, 'Détail du prix'),
              React.createElement('a', { onClick: () => go('detail'), style: { fontSize: 13, fontWeight: 700, color: 'var(--brand)', cursor: 'pointer' } }, 'Modifier')),
            React.createElement(PriceCard, { p })),
          React.createElement(TrustCallout, { icon: 'lock', title: 'Caution conservée en séquestre' }, 'Bloquée par UniMate, jamais versée directement au propriétaire.'),
          React.createElement(TrustCallout, { icon: 'refund', title: 'Garantie visa 100 %', emphasis: true }, 'Refus de visa = remboursement intégral, sans condition.'),
          React.createElement(Button, { variant: 'accent', size: 'lg', block: true, iconRight: React.createElement(Icon, { name: 'arrowR', size: 19, color: '#fff' }), onClick: () => go('signup') }, 'Continuer')
        )
      )
    );
  }

  /* ---------------- CHECKOUT (qui paie + consentement) ---------------- */
  function CheckoutScreen({ go, pack }) {
    const p = getPack(pack);
    const [who, setWho] = React.useState('self');
    const [cgu, setCgu] = React.useState(false);
    const [escrow, setEscrow] = React.useState(false);
    const ready = cgu && escrow;
    const Choice = ({ id, icon, title, sub }) => React.createElement('button', {
      onClick: () => setWho(id),
      style: { display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left', width: '100%', padding: 14, borderRadius: 'var(--radius-lg)', cursor: 'pointer', fontFamily: 'var(--font-sans)', border: who === id ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: who === id ? 'var(--brand-subtle)' : 'var(--surface-card)', boxShadow: who === id ? 'none' : 'var(--shadow-xs)' } },
      React.createElement('span', { style: { width: 44, height: 44, borderRadius: 'var(--radius-md)', background: who === id ? 'var(--brand)' : 'var(--surface-sunken)', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: icon, size: 22, color: who === id ? '#fff' : 'var(--brand)' })),
      React.createElement('span', { style: { flex: 1, minWidth: 0 } },
        React.createElement('span', { style: { display: 'block', fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' } }, title),
        React.createElement('span', { style: { display: 'block', fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 } }, sub)),
      React.createElement('span', { style: { width: 22, height: 22, borderRadius: 999, border: who === id ? '6px solid var(--brand)' : '2px solid var(--border-strong)', flex: 'none' } }));
    return (
      React.createElement('div', { style: { paddingBottom: 28 } },
        React.createElement(StepHeader, { go, back: 'kyc', step: 'Étape 3 sur 3 · Paiement', title: 'Comment veux-tu payer ?', sub: 'Toi-même, ou un proche — en toute sécurité.' }),
        React.createElement('div', { style: { padding: '18px 16px 0', display: 'flex', flexDirection: 'column', gap: 12 } },
          React.createElement(Choice, { id: 'self', icon: 'card', title: 'Je paie maintenant', sub: 'Mobile money ou carte bancaire' }),
          React.createElement(Choice, { id: 'sponsor', icon: 'chat', title: 'Un proche paie pour moi', sub: 'On lui envoie un lien WhatsApp, sans compte' }),
          React.createElement('div', { style: { marginTop: 6, display: 'flex', flexDirection: 'column', gap: 12, padding: 14, borderRadius: 'var(--radius-lg)', background: 'var(--surface-sunken)' } },
            React.createElement(Checkbox, { checked: cgu, onChange: setCgu, label: "J'accepte les conditions générales", description: 'Et la politique de confidentialité UniMate.' }),
            React.createElement(Checkbox, { checked: escrow, onChange: setEscrow, label: 'Je comprends le séquestre', description: 'Ma caution est conservée par UniMate, jamais versée au propriétaire.' })),
          React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 2px' } },
            React.createElement('span', { style: { fontSize: 13, fontWeight: 700, color: 'var(--text-muted)' } }, 'Total tout compris'), React.createElement(Money, { ghs: p.total, size: 22 })),
          React.createElement(Button, { variant: 'accent', size: 'lg', block: true, disabled: !ready, iconRight: ready ? React.createElement(Icon, { name: 'arrowR', size: 19, color: '#fff' }) : null, onClick: () => go(who === 'self' ? 'payment' : 'sponsor') }, who === 'self' ? 'Choisir le moyen de paiement' : 'Préparer le lien pour un proche')
        )
      )
    );
  }

  /* ---------------- PAYMENT (méthodes + états) ---------------- */
  const METHODS = [
    { id: 'momo', name: 'MTN MoMo', tag: 'MTN', color: '#FFCC00', ink: '#1B2436' },
    { id: 'telecel', name: 'Telecel Cash', tag: 'TC', color: '#E2231A', ink: '#fff' },
    { id: 'wave', name: 'Wave', tag: 'WV', color: '#1DC8F2', ink: '#06205A' },
    { id: 'orange', name: 'Orange Money', tag: 'OM', color: '#FF7900', ink: '#fff' },
    { id: 'moov', name: 'Moov Money', tag: 'MV', color: '#0C66B1', ink: '#fff' },
    { id: 'card', name: 'Visa · Mastercard', tag: 'CB', color: '#1B2436', ink: '#fff' },
  ];
  function PaymentScreen({ go, pack, demoError }) {
    const p = getPack(pack);
    const [method, setMethod] = React.useState('momo');
    const [phase, setPhase] = React.useState(demoError ? 'error' : 'idle');
    React.useEffect(() => { setPhase(demoError ? 'error' : 'idle'); }, [demoError]);
    React.useEffect(() => {
      if (phase === 'processing') { const id = setTimeout(() => go('success'), 1700); return () => clearTimeout(id); }
    }, [phase]);
    return (
      React.createElement('div', { style: { paddingBottom: 28, position: 'relative' } },
        React.createElement(PlainHeader, { go, back: 'checkout', title: 'Paiement sécurisé', sub: p.school }),
        React.createElement('div', { style: { padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 16 } },
          React.createElement('div', { style: { textAlign: 'center', padding: '8px 0 4px' } },
            React.createElement(SectionLabel, null, 'Montant à payer'),
            React.createElement('div', { style: { marginTop: 6 } }, React.createElement(Money, { ghs: p.total, size: 40 }))),
          phase === 'error' && React.createElement(Banner, { tone: 'danger', title: 'Paiement refusé' }, 'Le paiement n\u2019a pas abouti (solde ou réseau). Réessaie ou change de moyen.'),
          React.createElement('div', null,
            React.createElement(SectionLabel, { style: { marginBottom: 10 } }, 'Moyen de paiement'),
            React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 } },
              METHODS.map((m) => React.createElement('button', {
                key: m.id, onClick: () => setMethod(m.id),
                style: { display: 'flex', alignItems: 'center', gap: 10, padding: 12, borderRadius: 'var(--radius-md)', cursor: 'pointer', fontFamily: 'var(--font-sans)', border: method === m.id ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: method === m.id ? 'var(--brand-subtle)' : 'var(--surface-card)' },
              },
                React.createElement('span', { style: { width: 34, height: 34, borderRadius: 8, background: m.color, color: m.ink, display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 800, flex: 'none' } }, m.tag),
                React.createElement('span', { style: { fontSize: 12.5, fontWeight: 700, color: 'var(--text-strong)', lineHeight: 1.2 } }, m.name)))) ),
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', color: 'var(--text-muted)', fontSize: 12, fontWeight: 600 } },
            React.createElement(Icon, { name: 'lock', size: 15, color: 'var(--trust)' }), 'Paiement sécurisé via Hubtel · Paystack'),
          React.createElement(TrustCallout, { icon: 'lock', title: 'Caution en séquestre' }, 'La part caution est conservée par UniMate, pas par le propriétaire.'),
          React.createElement(Button, { variant: 'accent', size: 'lg', block: true, loading: phase === 'processing', iconRight: phase !== 'processing' ? React.createElement(Icon, { name: 'lock', size: 18, color: '#fff' }) : null, onClick: () => setPhase('processing') }, phase === 'error' ? 'Réessayer le paiement' : 'Payer maintenant')
        ),
        phase === 'processing' && React.createElement('div', { style: { position: 'absolute', inset: 0, background: 'rgba(247,249,252,0.92)', backdropFilter: 'blur(3px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, zIndex: 20 } },
          React.createElement('span', { className: 'um-spin', style: { width: 44, height: 44, borderRadius: 999, border: '4px solid var(--border-default)', borderTopColor: 'var(--accent)' } }),
          React.createElement('div', { style: { fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' } }, 'Paiement en cours…'),
          React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'Ne ferme pas cette page.'))
      )
    );
  }

  /* ---------------- SUCCESS ---------------- */
  function SuccessScreen({ go, pack }) {
    const p = getPack(pack);
    return (
      React.createElement('div', { style: { paddingBottom: 28 } },
        React.createElement('div', { style: { background: 'var(--grad-hero)', color: '#fff', padding: '32px 20px 28px', textAlign: 'center' } },
          React.createElement('div', { style: { width: 74, height: 74, borderRadius: 999, background: 'rgba(255,255,255,0.16)', display: 'grid', placeItems: 'center', margin: '0 auto 16px' } },
            React.createElement('span', { style: { width: 54, height: 54, borderRadius: 999, background: 'var(--trust)', display: 'grid', placeItems: 'center' } }, React.createElement(Icon, { name: 'check', size: 30, color: '#fff', stroke: 2.6 }))),
          React.createElement('h1', { style: { fontSize: 25, fontWeight: 800, letterSpacing: '-0.01em' } }, 'Paiement confirmé'),
          React.createElement('p', { style: { fontSize: 14, opacity: 0.9, marginTop: 6 } }, 'Reçu envoyé par WhatsApp et e-mail.')),
        React.createElement('div', { style: { padding: '18px 16px 0', display: 'flex', flexDirection: 'column', gap: 16 } },
          React.createElement('div', { style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 14 } },
            React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
              React.createElement('div', null, React.createElement('div', { style: { fontSize: 11, color: 'var(--text-faint)', fontWeight: 700 } }, 'Référence'), React.createElement('div', { className: 'u-amount', style: { fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' } }, 'UM-2026-0481')),
              React.createElement(Money, { ghs: p.total, size: 22 })),
            React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)', marginTop: 8, paddingTop: 10, borderTop: '1px solid var(--border-subtle)' } }, p.school, ' · ', p.area, ' · 3 mois')),
          React.createElement('div', null,
            React.createElement(SectionLabel, { style: { marginBottom: 12 } }, 'La suite de ton parcours'),
            React.createElement(Timeline, { steps: [
              { title: 'Paiement confirmé', caption: 'Reçu envoyé', status: 'done', meta: "Aujourd'hui" },
              { title: 'École confirmée', caption: 'Inscription en cours de validation', status: 'active' },
              { title: 'Logement réservé', caption: 'Chambre vérifiée', status: 'upcoming' },
              { title: 'Arrivée & accueil', caption: 'Chauffeur + Buddy', status: 'upcoming' },
            ] })),
          React.createElement(TrustCallout, { icon: 'lock', title: 'Caution en séquestre' }, 'Conservée par UniMate jusqu\u2019à ton arrivée.'),
          React.createElement('div', { style: { display: 'flex', gap: 10 } },
            React.createElement(Button, { variant: 'secondary', size: 'lg', iconLeft: React.createElement(Icon, { name: 'download', size: 18, color: 'var(--brand)' }), onClick: () => go('docs'), style: { flex: 1 } }, 'Le reçu'),
            React.createElement(Button, { variant: 'accent', size: 'lg', iconRight: React.createElement(Icon, { name: 'arrowR', size: 18, color: '#fff' }), onClick: () => go('space'), style: { flex: 1 } }, 'Voir mon suivi'))
        )
      )
    );
  }

  /* ---------------- SPONSOR (faire payer un proche) ---------------- */
  function SponsorScreen({ go, pack }) {
    const p = getPack(pack);
    const [f, setF] = React.useState({ nom: '', tel: '' });
    const [sent, setSent] = React.useState(false);
    const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
    const can = f.nom.trim() && f.tel.trim();
    const steps = [
      ['chat', 'On envoie un lien WhatsApp', 'À ton proche, où qu\u2019il soit.'],
      ['card', 'Il paie sans créer de compte', 'Mobile money ou carte, en 2 min.'],
      ['lock', 'Caution en séquestre', 'Conservée par UniMate, montant exact.'],
    ];
    if (sent) {
      return React.createElement('div', { style: { paddingBottom: 28 } },
        React.createElement(PlainHeader, { go, back: 'checkout', title: 'Lien envoyé' }),
        React.createElement('div', { style: { padding: '28px 20px', textAlign: 'center' } },
          React.createElement('div', { style: { width: 68, height: 68, borderRadius: 999, background: 'var(--trust-surface)', display: 'grid', placeItems: 'center', margin: '0 auto 16px' } }, React.createElement(Icon, { name: 'chat', size: 30, color: 'var(--trust)' })),
          React.createElement('h2', { style: { fontSize: 20, fontWeight: 800, color: 'var(--text-strong)' } }, 'Lien envoyé à ', f.nom || 'ton proche'),
          React.createElement('p', { style: { fontSize: 14, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.55, maxWidth: 320, margin: '8px auto 0' } }, 'Dès qu\u2019il paie, tu reçois une confirmation par WhatsApp. Le montant et la caution sont déjà fixés.'),
          React.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 18, padding: '10px 14px', borderRadius: 999, background: 'var(--warning-surface)', border: '1px solid var(--warning-border)', color: 'var(--amber-600)', fontSize: 13, fontWeight: 700 } },
            React.createElement('span', { className: 'um-spin', style: { width: 16, height: 16, borderRadius: 999, border: '2px solid var(--amber-100)', borderTopColor: 'var(--warning)' } }), 'En attente du paiement'),
          React.createElement('div', { style: { display: 'flex', gap: 10, marginTop: 24 } },
            React.createElement(Button, { variant: 'secondary', size: 'lg', onClick: () => setSent(false), style: { flex: 1 } }, 'Renvoyer'),
            React.createElement(Button, { variant: 'accent', size: 'lg', onClick: () => go('home'), style: { flex: 1 } }, 'Accueil'))));
    }
    return (
      React.createElement('div', { style: { paddingBottom: 28 } },
        React.createElement(StepHeader, { go, back: 'checkout', step: 'Paiement par un proche', title: 'Fais payer un proche', sub: 'Sans qu\u2019il crée de compte. On s\u2019occupe du reste.' }),
        React.createElement('div', { style: { padding: '18px 16px 0', display: 'flex', flexDirection: 'column', gap: 16 } },
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
            React.createElement(Input, { label: 'Nom du proche', placeholder: 'Ex. Papa, Fatou…', value: f.nom, onChange: set('nom') }),
            React.createElement(Input, { label: 'Numéro WhatsApp', type: 'tel', placeholder: '+221 77 123 45 67', value: f.tel, onChange: set('tel'), hint: 'On lui enverra un lien de paiement sécurisé.' })),
          React.createElement('div', { style: { background: 'var(--surface-sunken)', borderRadius: 'var(--radius-lg)', padding: 16, display: 'flex', flexDirection: 'column', gap: 14 } },
            steps.map(([ic, t1, t2]) => React.createElement('div', { key: t1, style: { display: 'flex', gap: 12, alignItems: 'flex-start' } },
              React.createElement('span', { style: { width: 36, height: 36, borderRadius: 999, background: 'var(--surface-card)', display: 'grid', placeItems: 'center', flex: 'none', boxShadow: 'var(--shadow-xs)' } }, React.createElement(Icon, { name: ic, size: 18, color: 'var(--brand)' })),
              React.createElement('div', null, React.createElement('div', { style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, t1), React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-muted)', marginTop: 1 } }, t2))))),
          React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 2px' } },
            React.createElement('span', { style: { fontSize: 13, fontWeight: 700, color: 'var(--text-muted)' } }, 'Montant à régler'), React.createElement(Money, { ghs: p.total, size: 22 })),
          React.createElement(Button, { variant: 'accent', size: 'lg', block: true, disabled: !can, iconLeft: React.createElement(Icon, { name: 'chat', size: 18, color: '#fff' }), onClick: () => setSent(true) }, 'Envoyer le lien WhatsApp')
        )
      )
    );
  }

  Object.assign(window, { CartScreen, CheckoutScreen, PaymentScreen, SuccessScreen, SponsorScreen });
})();
