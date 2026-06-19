// UniMate — Galerie: tous les écrans, version Mobile et Desktop, sur un canvas
(function () {
  const { UMProvider } = window.UM;
  const Icon = window.UMIcon;
  const { SiteHeader, SiteFooter } = window.UMChrome;
  const noop = () => {};
  const PACK = () => window.UMData.PACKS[0];
  const SEED = [
    { from: 'buddy', text: 'Akwaaba Awa ! Je suis Kwame, ton Buddy à Accra.' },
    { from: 'buddy', text: 'Dès ton arrivée à Kotoka, je serai là avec le chauffeur. Des questions ?' },
    { from: 'me', text: 'Merci Kwame ! Il y a un marché près du logement ?' },
    { from: 'buddy', text: 'Oui, le marché de Madina est à 10 min. Je t\u2019y emmène la première semaine.' },
  ];
  const ce = React.createElement;

  // Mobile device frame (static, grows with content)
  function MobileFrame({ children }) {
    return ce('div', { style: { width: 430, background: 'var(--surface-page)', borderRadius: 34, overflow: 'hidden', boxShadow: '0 0 0 8px #0b1220, 0 0 0 10px #1c2638', position: 'relative' } },
      ce('div', { style: { height: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', fontSize: 13, fontWeight: 700, color: 'var(--text-strong)', background: 'rgba(255,255,255,0.9)' } },
        ce('span', null, '9:41'),
        ce('span', { style: { display: 'flex', gap: 6, alignItems: 'center', fontSize: 12 } }, ce('span', null, '5G'),
          ce('svg', { width: 22, height: 12, viewBox: '0 0 24 12', fill: 'none' }, ce('rect', { x: 1, y: 1, width: 19, height: 10, rx: 2.5, stroke: 'currentColor', strokeWidth: 1.4, opacity: 0.5 }), ce('rect', { x: 3, y: 3, width: 14, height: 6, rx: 1, fill: 'currentColor' })))),
      children);
  }

  // Compose a mobile screen with site header + content (+ footer / bottom bar)
  function mob(content, opts) {
    opts = opts || {};
    return ce(MobileFrame, null,
      ce(SiteHeader, { go: noop, onMenu: noop }),
      content,
      opts.footer ? ce(SiteFooter, { go: noop }) : null,
      opts.bottom || null);
  }

  const W = window;
  // [id, label, mobileFactory, desktopFactory]
  const SCREENS = [
    ['home', 'Accueil', () => mob(ce(W.HomeScreen, { go: noop }), { footer: true }), () => ce(W.DT_Home)],
    ['simulateur', 'Simulateur', () => mob(ce(W.SimulateurScreen, { go: noop, budget: 2400, setBudget: noop, months: 3, setMonths: noop, city: 'accra', setCity: noop, onSearch: noop }), { footer: true }), () => ce(W.DT_Simulateur)],
    ['packs', 'Packs · résultats', () => mob(ce(W.PacksScreen, { go: noop, status: 'ready', budget: 2400, forceEmpty: false, onRetry: noop }), { footer: true }), () => ce(W.DT_Packs, { state: 'ready' })],
    ['packs-loading', 'Packs · chargement', () => mob(ce(W.PacksScreen, { go: noop, status: 'loading', budget: 2400, forceEmpty: false, onRetry: noop })), () => ce(W.DT_Packs, { state: 'loading' })],
    ['packs-empty', 'Packs · vide', () => mob(ce(W.PacksScreen, { go: noop, status: 'ready', budget: 1500, forceEmpty: true, onRetry: noop })), () => ce(W.DT_Packs, { state: 'empty' })],
    ['packs-error', 'Packs · erreur', () => mob(ce(W.PacksScreen, { go: noop, status: 'error', budget: 2400, forceEmpty: false, onRetry: noop })), () => ce(W.DT_Packs, { state: 'error' })],
    ['detail', 'Détail du pack', () => mob(ce(W.DetailScreen, { go: noop, pack: PACK() }), { bottom: ce(W.UMCheckoutBar, { go: noop, pack: PACK() }) }), () => ce(W.DT_Detail)],
    ['cart', 'Récapitulatif', () => mob(ce(W.CartScreen, { go: noop, pack: PACK() })), () => ce(W.DT_Cart)],
    ['signup', 'Créer un compte', () => mob(ce(W.SignupScreen, { go: noop })), () => ce(W.DT_Signup)],
    ['kyc', 'Pièce d\u2019identité', () => mob(ce(W.KycScreen, { go: noop })), () => ce(W.DT_Kyc)],
    ['checkout', 'Checkout · qui paie', () => mob(ce(W.CheckoutScreen, { go: noop, pack: PACK() })), () => ce(W.DT_Checkout)],
    ['payment', 'Paiement', () => mob(ce(W.PaymentScreen, { go: noop, pack: PACK(), demoError: false })), () => ce(W.DT_Payment, {})],
    ['payment-error', 'Paiement · échec', () => mob(ce(W.PaymentScreen, { go: noop, pack: PACK(), demoError: true })), () => ce(W.DT_Payment, { error: true })],
    ['success', 'Paiement confirmé', () => mob(ce(W.SuccessScreen, { go: noop, pack: PACK() })), () => ce(W.DT_Success)],
    ['sponsor', 'Faire payer un proche', () => mob(ce(W.SponsorScreen, { go: noop, pack: PACK() })), () => ce(W.DT_Sponsor)],
    ['space', 'Espace · tableau de bord', () => mob(ce(W.SpaceScreen, { go: noop })), () => ce(W.DT_Space)],
    ['docs', 'Documents', () => mob(ce(W.DocsScreen, { go: noop, empty: false })), () => ce(W.DT_Docs)],
    ['docs-empty', 'Documents · vide', () => mob(ce(W.DocsScreen, { go: noop, empty: true })), () => ce(W.DT_Docs)],
    ['buddy', 'Buddy · messagerie', () => mob(ce(W.BuddyScreen, { go: noop, msgs: SEED, onSend: noop }), { bottom: ce(W.UMBuddyComposer, { onSend: noop }) }), () => ce(W.DT_Buddy)],
    ['pickup', 'Accueil aéroport', () => mob(ce(W.PickupScreen, { go: noop })), () => ce(W.DT_Pickup)],
    ['garanties', 'Garanties', () => mob(ce(W.GarantiesScreen, { go: noop }), { footer: true }), () => ce(W.DT_Garanties)],
    ['avis', 'Avis vérifiés', () => mob(ce(W.ReviewsScreen, { go: noop }), { footer: true }), () => ce(W.DT_Avis)],
    ['parrainage', 'Parrainage', () => mob(ce(W.ParrainageScreen, { go: noop }), { footer: true }), () => ce(W.DT_Parrainage)],
    ['contenu', 'Guides & conseils', () => mob(ce(W.ContenuScreen, { go: noop }), { footer: true }), () => ce(W.DT_Contenu)],
    ['profil', 'Profil', () => mob(ce(W.ProfilScreen, { go: noop })), () => ce(W.DT_Profil)],
  ];

  // height:auto + overflow:visible so the fixed-card never clips; numeric fallback for export.
  const grow = { height: 'auto', overflow: 'visible' };

  function Gallery() {
    const { DesignCanvas, DCSection, DCArtboard } = W;
    return ce(UMProvider, null,
      ce(DesignCanvas, null,
        ce(DCSection, { id: 'mobile', title: 'Mobile', subtitle: 'Tous les écrans · 430px · site responsive' },
          SCREENS.map(([id, label, m]) => ce(DCArtboard, { key: id, id: 'm-' + id, label, width: 430, height: 1400, style: grow }, m()))),
        ce(DCSection, { id: 'desktop', title: 'Desktop', subtitle: 'Tous les écrans · 1280px' },
          SCREENS.map(([id, label, m, d]) => ce(DCArtboard, { key: id, id: 'd-' + id, label, width: 1280, height: 1200, style: grow }, d())))));
  }

  function boot() {
    const need = ['HomeScreen', 'PacksScreen', 'DetailScreen', 'CartScreen', 'SignupScreen', 'KycScreen', 'CheckoutScreen', 'PaymentScreen', 'SuccessScreen', 'SponsorScreen', 'SpaceScreen', 'DocsScreen', 'BuddyScreen', 'PickupScreen', 'GarantiesScreen', 'ReviewsScreen', 'ParrainageScreen', 'ContenuScreen', 'ProfilScreen', 'SimulateurScreen', 'DT_Home', 'DT_Garanties', 'DT_Avis', 'DT_Parrainage', 'DT_Contenu', 'DT_Simulateur', 'DT_Packs', 'DT_Detail', 'DT_Cart', 'DT_Signup', 'DT_Kyc', 'DT_Checkout', 'DT_Payment', 'DT_Success', 'DT_Sponsor', 'DT_Space', 'DT_Docs', 'DT_Buddy', 'DT_Pickup', 'DT_Profil', 'DesignCanvas', 'UM', 'UniMateDesignSystem_1d1df5', 'UMChrome'];
    if (need.some((k) => !W[k])) { setTimeout(boot, 30); return; }
    ReactDOM.createRoot(document.getElementById('root')).render(ce(Gallery));
  }
  boot();
})();
