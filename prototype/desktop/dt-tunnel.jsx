// UniMate Desktop — Tunnel (cart, signup, kyc, checkout, payment, success, sponsor)
(function () {
  const Icon = window.UMIcon;
  const { useUM, Money, SectionLabel, Photo } = window.UM;
  const { Button, Badge, Banner, TrustCallout, Checkbox, Input, Select, Timeline } = window.UniMateDesignSystem_1d1df5;
  const { DTShell } = window.DT;
  const noop = () => {};
  const Center = ({ w = 1000, children, style }) => React.createElement('div', { style: { maxWidth: w, margin: '0 auto', padding: '40px 48px 64px', ...style } }, children);
  const Card = ({ children, style }) => React.createElement('div', { style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 20, ...style } }, children);
  const Step = ({ n, t }) => React.createElement('div', null, React.createElement('div', { style: { fontSize: 12, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-faint)' } }, n), React.createElement('h1', { style: { fontSize: 30, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em', marginTop: 6, marginBottom: 24 } }, t));

  function PriceCard({ p }) {
    const L = ({ k, v, s }) => React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', fontSize: 14.5, color: s ? 'var(--text-strong)' : 'var(--text-body)', fontWeight: s ? 700 : 500 } }, React.createElement('span', null, k), typeof v === 'number' ? React.createElement(Money, { ghs: v, size: s ? 24 : 15, weight: s ? 800 : 600, color: s ? 'var(--text-strong)' : 'var(--text-body)' }) : v);
    return React.createElement(Card, null, React.createElement(L, { k: 'Scolarité (3 mois)', v: p.tuition }), React.createElement(L, { k: 'Logement (3 mois)', v: p.rent }), React.createElement(L, { k: 'Accueil + Buddy', v: p.welcome }), React.createElement('div', { style: { borderTop: '1px solid var(--border-default)', marginTop: 6, paddingTop: 4 } }, React.createElement(L, { k: 'Total tout compris', v: p.total, s: true })));
  }

  /* ---------- CART ---------- */
  function DT_Cart() {
    const p = window.UMData.PACKS[0]; const ph = window.UMData.PHOTOS[p.photo];
    return React.createElement(DTShell, { active: 'packs', footer: false },
      React.createElement(Center, { w: 1000 },
        React.createElement('h1', { style: { fontSize: 30, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em', marginBottom: 24 } }, 'Ton récapitulatif'),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24, alignItems: 'start' } },
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 16 } },
            React.createElement(Card, { style: { display: 'flex', gap: 16, padding: 16 } },
              React.createElement(Photo, { src: ph.src, keyword: ph.keyword, h: 96, tone: p.tone, style: { width: 130, flex: 'none', borderRadius: 'var(--radius-md)' } }),
              React.createElement('div', null, React.createElement('div', { style: { fontSize: 17, fontWeight: 700, color: 'var(--text-strong)' } }, p.school), React.createElement('div', { style: { fontSize: 14, color: 'var(--text-muted)', marginTop: 3 } }, p.housing, ' · ', p.area), React.createElement('div', { style: { display: 'flex', gap: 6, marginTop: 10 } }, React.createElement(Badge, { tone: 'success', dot: true, size: 'sm' }, 'Vérifié'), React.createElement(Badge, { tone: 'neutral', size: 'sm' }, '3 mois')))),
            React.createElement(TrustCallout, { icon: 'lock', title: 'Caution conservée en séquestre' }, 'Bloquée par UniMate, jamais versée au propriétaire.'),
            React.createElement(TrustCallout, { icon: 'refund', title: 'Garantie visa 100 %', emphasis: true }, 'Refus de visa = remboursement intégral.')),
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 14 } },
            React.createElement(PriceCard, { p }),
            React.createElement(Button, { variant: 'accent', size: 'lg', block: true, iconRight: React.createElement(Icon, { name: 'arrowR', size: 19, color: '#fff' }), onClick: noop }, 'Continuer')))));
  }

  /* ---------- SIGNUP ---------- */
  function DT_Signup() {
    return React.createElement(DTShell, { active: null, footer: false },
      React.createElement('div', { style: { background: 'radial-gradient(900px 400px at 50% -5%, #E7EEFB, transparent 60%)' } },
        React.createElement(Center, { w: 620 },
          React.createElement(Step, { n: 'Étape 1 sur 3 · Compte', t: 'Crée ton compte' }),
          React.createElement(Card, { style: { padding: 28, display: 'flex', flexDirection: 'column', gap: 16 } },
            React.createElement('div', { style: { display: 'flex', gap: 12 } }, React.createElement('div', { style: { flex: 1, minWidth: 0 } }, React.createElement(Input, { label: 'Prénom', placeholder: 'Awa' })), React.createElement('div', { style: { flex: 1, minWidth: 0 } }, React.createElement(Input, { label: 'Nom', placeholder: 'Diop' }))),
            React.createElement(Input, { label: 'E-mail', type: 'email', placeholder: 'awa@email.com', hint: 'On t\u2019y enverra ton reçu et tes documents.' }),
            React.createElement('div', { style: { display: 'flex', gap: 12 } }, React.createElement('div', { style: { width: 180, flex: 'none' } }, React.createElement(Select, { label: 'Indicatif', options: ['Sénégal +221', "Côte d'Ivoire +225", 'Guinée +224', 'Cap-Vert +238'] })), React.createElement('div', { style: { flex: 1, minWidth: 0 } }, React.createElement(Input, { label: 'WhatsApp', type: 'tel', placeholder: '77 123 45 67' }))),
            React.createElement(Input, { label: 'Mot de passe', type: 'password', placeholder: '8 caractères minimum' }),
            React.createElement(Banner, { tone: 'trust', title: 'Tes données sont protégées' }, 'Chiffrées et utilisées uniquement pour ton dossier UniMate.'),
            React.createElement(Button, { variant: 'accent', size: 'lg', block: true, iconRight: React.createElement(Icon, { name: 'arrowR', size: 19, color: '#fff' }), onClick: noop }, 'Continuer')))));
  }

  /* ---------- KYC ---------- */
  function DT_Kyc() {
    return React.createElement(DTShell, { active: null, footer: false },
      React.createElement(Center, { w: 620 },
        React.createElement(Step, { n: 'Étape 2 sur 3 · Identité', t: 'Téléverse ta pièce d\u2019identité' }),
        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 16 } },
          React.createElement(Card, { style: { display: 'flex', alignItems: 'center', gap: 14, padding: 18 } },
            React.createElement('span', { style: { width: 46, height: 46, borderRadius: 'var(--radius-sm)', background: 'var(--success-surface)', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: 'doc', size: 22, color: 'var(--success)' })),
            React.createElement('div', { style: { flex: 1 } }, React.createElement('div', { style: { fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' } }, 'Pièce vérifiée'), React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'CNI_recto.jpg · 1,8 Mo')),
            React.createElement(Badge, { tone: 'success', dot: true, size: 'sm' }, 'Validée')),
          React.createElement(Banner, { tone: 'success', title: 'Identité confirmée' }, 'Ta pièce a été vérifiée par notre équipe à Accra.'),
          React.createElement(TrustCallout, { icon: 'lock', title: 'Document chiffré' }, 'Stocké de façon sécurisée, jamais partagé sans ton accord.'),
          React.createElement(Button, { variant: 'accent', size: 'lg', block: true, iconRight: React.createElement(Icon, { name: 'arrowR', size: 19, color: '#fff' }), onClick: noop }, 'Continuer vers le paiement'))));
  }

  /* ---------- CHECKOUT ---------- */
  function DT_Checkout() {
    const p = window.UMData.PACKS[0];
    const Choice = ({ on, ic, t1, t2 }) => React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 14, padding: 16, borderRadius: 'var(--radius-lg)', border: on ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: on ? 'var(--brand-subtle)' : 'var(--surface-card)' } },
      React.createElement('span', { style: { width: 46, height: 46, borderRadius: 'var(--radius-md)', background: on ? 'var(--brand)' : 'var(--surface-sunken)', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: ic, size: 22, color: on ? '#fff' : 'var(--brand)' })),
      React.createElement('div', { style: { flex: 1 } }, React.createElement('div', { style: { fontSize: 15.5, fontWeight: 700, color: 'var(--text-strong)' } }, t1), React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)', marginTop: 2 } }, t2)),
      React.createElement('span', { style: { width: 22, height: 22, borderRadius: 999, border: on ? '6px solid var(--brand)' : '2px solid var(--border-strong)', flex: 'none' } }));
    return React.createElement(DTShell, { active: null, footer: false },
      React.createElement(Center, { w: 1000 },
        React.createElement(Step, { n: 'Étape 3 sur 3 · Paiement', t: 'Comment veux-tu payer ?' }),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 24, alignItems: 'start' } },
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
            React.createElement(Choice, { on: true, ic: 'card', t1: 'Je paie maintenant', t2: 'Mobile money ou carte bancaire' }),
            React.createElement(Choice, { on: false, ic: 'chat', t1: 'Un proche paie pour moi', t2: 'On lui envoie un lien WhatsApp, sans compte' }),
            React.createElement(Card, { style: { background: 'var(--surface-sunken)', display: 'flex', flexDirection: 'column', gap: 12, marginTop: 4 } },
              React.createElement(Checkbox, { checked: true, label: "J'accepte les conditions générales", description: 'Et la politique de confidentialité UniMate.' }),
              React.createElement(Checkbox, { checked: true, label: 'Je comprends le séquestre', description: 'Ma caution est conservée par UniMate, jamais versée au propriétaire.' }))),
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 14 } },
            React.createElement(PriceCard, { p }),
            React.createElement(Button, { variant: 'accent', size: 'lg', block: true, iconRight: React.createElement(Icon, { name: 'arrowR', size: 19, color: '#fff' }), onClick: noop }, 'Choisir le moyen de paiement')))));
  }

  /* ---------- PAYMENT ---------- */
  const METHODS = [['MTN MoMo', 'MTN', '#FFCC00', '#1B2436'], ['Telecel Cash', 'TC', '#E2231A', '#fff'], ['Wave', 'WV', '#1DC8F2', '#06205A'], ['Orange Money', 'OM', '#FF7900', '#fff'], ['Moov Money', 'MV', '#0C66B1', '#fff'], ['Visa · Mastercard', 'CB', '#1B2436', '#fff']];
  function DT_Payment({ error }) {
    const p = window.UMData.PACKS[0];
    return React.createElement(DTShell, { active: null, footer: false },
      React.createElement(Center, { w: 1000 },
        React.createElement('h1', { style: { fontSize: 30, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em', marginBottom: 24 } }, 'Paiement sécurisé'),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 24, alignItems: 'start' } },
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 16 } },
            error && React.createElement(Banner, { tone: 'danger', title: 'Paiement refusé' }, 'Le paiement n\u2019a pas abouti (solde ou réseau). Réessaie ou change de moyen.'),
            React.createElement('div', null, React.createElement(SectionLabel, { style: { marginBottom: 10 } }, 'Moyen de paiement'),
              React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 } }, METHODS.map(([name, tag, col, ink], i) => React.createElement('div', { key: name, style: { display: 'flex', alignItems: 'center', gap: 12, padding: 14, borderRadius: 'var(--radius-md)', border: i === 0 ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: i === 0 ? 'var(--brand-subtle)' : 'var(--surface-card)' } }, React.createElement('span', { style: { width: 36, height: 36, borderRadius: 8, background: col, color: ink, display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 800, flex: 'none' } }, tag), React.createElement('span', { style: { fontSize: 13.5, fontWeight: 700, color: 'var(--text-strong)' } }, name))))),
            React.createElement(TrustCallout, { icon: 'lock', title: 'Caution en séquestre' }, 'La part caution est conservée par UniMate, pas par le propriétaire.')),
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 14 } },
            React.createElement(Card, { style: { textAlign: 'center', padding: 24 } }, React.createElement(SectionLabel, null, 'Montant à payer'), React.createElement('div', { style: { marginTop: 8 } }, React.createElement(Money, { ghs: p.total, size: 40 }))),
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', color: 'var(--text-muted)', fontSize: 13, fontWeight: 600 } }, React.createElement(Icon, { name: 'lock', size: 15, color: 'var(--trust)' }), 'Sécurisé via Hubtel · Paystack'),
            React.createElement(Button, { variant: 'accent', size: 'lg', block: true, iconRight: React.createElement(Icon, { name: 'lock', size: 18, color: '#fff' }), onClick: noop }, error ? 'Réessayer le paiement' : 'Payer maintenant')))));
  }

  /* ---------- SUCCESS ---------- */
  function DT_Success() {
    const p = window.UMData.PACKS[0];
    return React.createElement(DTShell, { active: null, footer: false },
      React.createElement('div', { style: { background: 'var(--grad-hero)', color: '#fff', textAlign: 'center', padding: '48px 24px' } },
        React.createElement('span', { style: { width: 78, height: 78, borderRadius: 999, background: 'rgba(255,255,255,0.16)', display: 'grid', placeItems: 'center', margin: '0 auto 16px' } }, React.createElement('span', { style: { width: 56, height: 56, borderRadius: 999, background: 'var(--trust)', display: 'grid', placeItems: 'center' } }, React.createElement(Icon, { name: 'check', size: 30, color: '#fff', stroke: 2.6 }))),
        React.createElement('h1', { style: { fontSize: 34, fontWeight: 800, letterSpacing: '-0.02em' } }, 'Paiement confirmé'),
        React.createElement('p', { style: { fontSize: 16, opacity: 0.9, marginTop: 8 } }, 'Reçu envoyé par WhatsApp et e-mail.')),
      React.createElement(Center, { w: 760 },
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' } },
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 14 } },
            React.createElement(Card, null, React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }, React.createElement('div', null, React.createElement('div', { style: { fontSize: 11, color: 'var(--text-faint)', fontWeight: 700 } }, 'Référence'), React.createElement('div', { className: 'u-amount', style: { fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' } }, 'UM-2026-0481')), React.createElement(Money, { ghs: p.total, size: 24 })), React.createElement('div', { style: { fontSize: 13.5, color: 'var(--text-muted)', marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border-subtle)' } }, p.school, ' · ', p.area, ' · 3 mois')),
            React.createElement(TrustCallout, { icon: 'lock', title: 'Caution en séquestre' }, 'Conservée par UniMate jusqu\u2019à ton arrivée.'),
            React.createElement('div', { style: { display: 'flex', gap: 10 } }, React.createElement(Button, { variant: 'secondary', size: 'lg', iconLeft: React.createElement(Icon, { name: 'download', size: 18, color: 'var(--brand)' }), onClick: noop, style: { flex: 1 } }, 'Le reçu'), React.createElement(Button, { variant: 'accent', size: 'lg', onClick: noop, style: { flex: 1 } }, 'Voir mon suivi'))),
          React.createElement(Card, null, React.createElement(SectionLabel, { style: { marginBottom: 12 } }, 'La suite de ton parcours'), React.createElement(Timeline, { steps: [{ title: 'Paiement confirmé', caption: 'Reçu envoyé', status: 'done', meta: "Auj." }, { title: 'École confirmée', caption: 'Validation en cours', status: 'active' }, { title: 'Logement réservé', caption: 'Chambre vérifiée', status: 'upcoming' }, { title: 'Arrivée & accueil', caption: 'Chauffeur + Buddy', status: 'upcoming' }] })))));
  }

  /* ---------- SPONSOR ---------- */
  function DT_Sponsor() {
    const p = window.UMData.PACKS[0];
    return React.createElement(DTShell, { active: null, footer: false },
      React.createElement('div', { style: { background: 'var(--grad-hero)', color: '#fff' } }, React.createElement('div', { style: { maxWidth: 1000, margin: '0 auto', padding: '40px 48px' } }, React.createElement('div', { style: { fontSize: 12, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.8 } }, 'Paiement par un proche'), React.createElement('h1', { style: { fontSize: 34, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 6 } }, 'Fais payer un proche'), React.createElement('p', { style: { fontSize: 16, opacity: 0.9, marginTop: 8 } }, 'Sans qu\u2019il crée de compte. On s\u2019occupe du reste.'))),
      React.createElement(Center, { w: 1000, style: { paddingTop: 32 } },
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' } },
          React.createElement(Card, { style: { display: 'flex', flexDirection: 'column', gap: 14, padding: 24 } },
            React.createElement(Input, { label: 'Nom du proche', placeholder: 'Ex. Papa, Fatou…' }),
            React.createElement(Input, { label: 'Numéro WhatsApp', type: 'tel', placeholder: '+221 77 123 45 67', hint: 'On lui enverra un lien de paiement sécurisé.' }),
            React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 4 } }, React.createElement('span', { style: { fontSize: 14, fontWeight: 700, color: 'var(--text-muted)' } }, 'Montant à régler'), React.createElement(Money, { ghs: p.total, size: 24 })),
            React.createElement(Button, { variant: 'accent', size: 'lg', block: true, iconLeft: React.createElement(Icon, { name: 'chat', size: 18, color: '#fff' }), onClick: noop }, 'Envoyer le lien WhatsApp')),
          React.createElement(Card, { style: { background: 'var(--surface-sunken)', display: 'flex', flexDirection: 'column', gap: 16, padding: 24 } },
            [['chat', 'On envoie un lien WhatsApp', 'À ton proche, où qu\u2019il soit.'], ['card', 'Il paie sans créer de compte', 'Mobile money ou carte, en 2 min.'], ['lock', 'Caution en séquestre', 'Conservée par UniMate, montant exact.']].map(([ic, t1, t2]) => React.createElement('div', { key: t1, style: { display: 'flex', gap: 12, alignItems: 'flex-start' } }, React.createElement('span', { style: { width: 40, height: 40, borderRadius: 999, background: 'var(--surface-card)', display: 'grid', placeItems: 'center', flex: 'none', boxShadow: 'var(--shadow-xs)' } }, React.createElement(Icon, { name: ic, size: 19, color: 'var(--brand)' })), React.createElement('div', null, React.createElement('div', { style: { fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' } }, t1), React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)', marginTop: 2 } }, t2))))))));
  }

  Object.assign(window, { DT_Cart, DT_Signup, DT_Kyc, DT_Checkout, DT_Payment, DT_Success, DT_Sponsor });
})();
