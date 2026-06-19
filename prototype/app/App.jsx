// UniMate — App shell: state machine + prototype chrome
(function () {
  const { UMProvider, useUM } = window.UM;
  const Icon = window.UMIcon;
  const { SiteHeader, MenuDrawer, SiteFooter } = window.UMChrome;

  function Frame() {
    const [screen, setScreen] = React.useState('home');
    const [pack, setPack] = React.useState(null);
    const [budget, setBudget] = React.useState(2400);
    const [months, setMonths] = React.useState(3);
    const [city, setCity] = React.useState('accra');
    const [status, setStatus] = React.useState('ready');
    const [forceEmpty, setForceEmpty] = React.useState(false);
    const [demoError, setDemoError] = React.useState(false);
    const [docsEmpty, setDocsEmpty] = React.useState(false);
    const [buddyMsgs, setBuddyMsgs] = React.useState([
      { from: 'buddy', text: 'Akwaaba Awa ! Je suis Kwame, ton Buddy à Accra.' },
      { from: 'buddy', text: 'Dès ton arrivée à Kotoka, je serai là avec le chauffeur. Des questions ?' },
    ]);
    const [menu, setMenu] = React.useState(false);
    const scrollRef = React.useRef(null);
    const timer = React.useRef(null);

    const toTop = () => { if (scrollRef.current) scrollRef.current.scrollTop = 0; };
    const loadPacks = () => {
      clearTimeout(timer.current); setStatus('loading');
      timer.current = setTimeout(() => setStatus('ready'), 1100);
    };
    const go = (s, payload) => {
      if (s === 'detail') setPack(payload);
      if (s === 'packs') { setForceEmpty(false); loadPacks(); }
      if (s !== 'payment') setDemoError(false);
      if (s !== 'docs') setDocsEmpty(false);
      setScreen(s); setMenu(false); toTop();
    };
    const payErrorDemo = () => { setDemoError(true); setScreen('payment'); setMenu(false); toTop(); };
    const docsEmptyDemo = () => { setDocsEmpty(true); setScreen('docs'); setMenu(false); toTop(); };
    const sendBuddy = (text) => {
      setBuddyMsgs((m) => [...m, { from: 'me', text }]);
      const reply = /cours/i.test(text) ? 'Tes cours démarrent le lundi suivant ton arrivée, à 9h.'
        : /(déplac|transport|tro|yango|bus)/i.test(text) ? 'Tro-tro et Yango sont simples — je te montre tout la première semaine.'
        : 'Bien reçu ! Je m’en occupe et je te tiens au courant.';
      setTimeout(() => setBuddyMsgs((m) => [...m, { from: 'buddy', text: reply }]), 900);
    };

    // prototype state controls
    const setState = (kind) => {
      setScreen('packs'); toTop(); clearTimeout(timer.current);
      if (kind === 'loading') { setForceEmpty(false); setStatus('loading'); }
      else if (kind === 'error') { setForceEmpty(false); setStatus('error'); }
      else if (kind === 'empty') { setForceEmpty(true); setStatus('ready'); }
      else { setForceEmpty(false); if (budget < 1980) setBudget(2400); setStatus('ready'); }
    };

    let content;
    if (screen === 'home') content = React.createElement(window.HomeScreen, { go });
    else if (screen === 'simulateur') content = React.createElement(window.SimulateurScreen, { go, budget, setBudget, months, setMonths, city, setCity, onSearch: () => go('packs') });
    else if (screen === 'packs') content = React.createElement(window.PacksScreen, { go, status, budget, forceEmpty, onRetry: loadPacks });
    else if (screen === 'detail') content = React.createElement(window.DetailScreen, { go, pack });
    else if (screen === 'cart') content = React.createElement(window.CartScreen, { go, pack });
    else if (screen === 'signup') content = React.createElement(window.SignupScreen, { go });
    else if (screen === 'kyc') content = React.createElement(window.KycScreen, { go });
    else if (screen === 'checkout') content = React.createElement(window.CheckoutScreen, { go, pack });
    else if (screen === 'payment') content = React.createElement(window.PaymentScreen, { go, pack, demoError });
    else if (screen === 'success') content = React.createElement(window.SuccessScreen, { go, pack });
    else if (screen === 'sponsor') content = React.createElement(window.SponsorScreen, { go, pack });
    else if (screen === 'space') content = React.createElement(window.SpaceScreen, { go });
    else if (screen === 'docs') content = React.createElement(window.DocsScreen, { go, empty: docsEmpty });
    else if (screen === 'buddy') content = React.createElement(window.BuddyScreen, { go, msgs: buddyMsgs, onSend: sendBuddy });
    else if (screen === 'pickup') content = React.createElement(window.PickupScreen, { go });
    else if (screen === 'garanties') content = React.createElement(window.GarantiesScreen, { go });
    else if (screen === 'avis') content = React.createElement(window.ReviewsScreen, { go });
    else if (screen === 'parrainage') content = React.createElement(window.ParrainageScreen, { go });
    else if (screen === 'contenu') content = React.createElement(window.ContenuScreen, { go });
    else if (screen === 'profil') content = React.createElement(window.ProfilScreen, { go });
    else content = React.createElement(window.HomeScreen, { go });

    const showFooter = ['home', 'simulateur', 'packs', 'garanties', 'avis', 'parrainage', 'contenu'].includes(screen);

    return React.createElement('div', { style: { width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 } },
      // prototype control rail
      React.createElement(ControlRail, { screen, go, setState, status, forceEmpty, demoError, docsEmpty, payErrorDemo, docsEmptyDemo }),
      // phone frame
      React.createElement('div', { className: 'um-frame' },
        React.createElement('div', { className: 'um-status' },
          React.createElement('span', null, '9:41'),
          React.createElement('span', { style: { display: 'flex', gap: 6, alignItems: 'center', fontSize: 12 } },
            React.createElement('span', null, '5G'),
            React.createElement('svg', { width: 22, height: 12, viewBox: '0 0 24 12', fill: 'none' },
              React.createElement('rect', { x: 1, y: 1, width: 19, height: 10, rx: 2.5, stroke: 'currentColor', strokeWidth: 1.4, opacity: 0.5 }),
              React.createElement('rect', { x: 3, y: 3, width: 14, height: 6, rx: 1, fill: 'currentColor' }),
              React.createElement('rect', { x: 21, y: 4, width: 2, height: 4, rx: 1, fill: 'currentColor', opacity: 0.6 })))),
        React.createElement('div', { className: 'um-scroll', ref: scrollRef, 'data-screen-label': screen },
          React.createElement(SiteHeader, { go, onMenu: () => setMenu(true) }),
          content,
          showFooter && React.createElement(SiteFooter, { go })),
        screen === 'detail' && React.createElement(window.UMCheckoutBar, { go, pack }),
        screen === 'buddy' && React.createElement(window.BuddyComposer, { onSend: sendBuddy }),
        React.createElement(MenuDrawer, { open: menu, onClose: () => setMenu(false), go })
      )
    );
  }

  function Pill({ active, onClick, children }) {
    return React.createElement('button', {
      onClick,
      style: { height: 32, padding: '0 13px', borderRadius: 999, cursor: 'pointer', fontSize: 12.5, fontWeight: 700, fontFamily: 'var(--font-sans)', whiteSpace: 'nowrap', border: '1px solid ' + (active ? 'transparent' : 'rgba(255,255,255,0.18)'), background: active ? '#fff' : 'rgba(255,255,255,0.08)', color: active ? '#0E1726' : 'rgba(255,255,255,0.78)', transition: 'all var(--dur-fast)' },
    }, children);
  }

  function ControlRail({ screen, go, setState, status, forceEmpty, demoError, docsEmpty, payErrorDemo, docsEmptyDemo }) {
    const packsState = status === 'loading' ? 'loading' : status === 'error' ? 'error' : forceEmpty ? 'empty' : 'ready';
    const tunnel = [['cart', 'Panier'], ['signup', 'Compte'], ['kyc', 'Pièce ID'], ['checkout', 'Checkout'], ['payment', 'Paiement'], ['success', 'Succès'], ['sponsor', 'Sponsor']];
    const espace = [['space', 'Tableau de bord'], ['docs', 'Documents'], ['buddy', 'Buddy'], ['pickup', 'Aéroport']];
    return React.createElement('div', { style: { width: 430, maxWidth: '100%', background: 'linear-gradient(135deg,#0C388D,#0E1726)', borderRadius: 'var(--radius-lg)', padding: '12px 14px', boxShadow: 'var(--shadow-md)' } },
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 } },
        React.createElement('img', { src: 'assets/logo-u-mark.png', alt: '', style: { height: 18 } }),
        React.createElement('span', { style: { color: '#fff', fontSize: 12.5, fontWeight: 800, letterSpacing: '-0.01em' } }, 'Prototype'),
        React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: 11, fontWeight: 600 } }, 'Public · Offres · Tunnel · Espace')),
      React.createElement('div', { style: { display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none', paddingBottom: 2 } },
        React.createElement(Pill, { active: screen === 'home', onClick: () => go('home') }, 'Accueil'),
        React.createElement(Pill, { active: screen === 'simulateur', onClick: () => go('simulateur') }, 'Simulateur'),
        React.createElement(Pill, { active: screen === 'packs', onClick: () => go('packs') }, 'Packs'),
        React.createElement(Pill, { active: screen === 'detail', onClick: () => go('detail', window.UMData.PACKS[0]) }, 'Détail')),
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, overflowX: 'auto', scrollbarWidth: 'none' } },
        React.createElement('span', { style: { fontSize: 10, fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', flex: 'none' } }, 'Tunnel'),
        tunnel.map(([dest, label]) => React.createElement(Pill, { key: dest, active: screen === dest && !(dest === 'payment' && demoError), onClick: () => go(dest) }, label)),
        React.createElement(Pill, { active: screen === 'payment' && demoError, onClick: payErrorDemo }, 'Échec')),
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, overflowX: 'auto', scrollbarWidth: 'none' } },
        React.createElement('span', { style: { fontSize: 10, fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', flex: 'none' } }, 'Espace'),
        espace.map(([dest, label]) => React.createElement(Pill, { key: dest, active: screen === dest && !(dest === 'docs' && docsEmpty), onClick: () => go(dest) }, label)),
        React.createElement(Pill, { active: screen === 'docs' && docsEmpty, onClick: docsEmptyDemo }, 'Docs vides')),
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, overflowX: 'auto', scrollbarWidth: 'none' } },
        React.createElement('span', { style: { fontSize: 10, fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', flex: 'none' } }, 'Confiance'),
        React.createElement(Pill, { active: screen === 'garanties', onClick: () => go('garanties') }, 'Garanties'),
        React.createElement(Pill, { active: screen === 'avis', onClick: () => go('avis') }, 'Avis'),
        React.createElement(Pill, { active: screen === 'parrainage', onClick: () => go('parrainage') }, 'Parrainage'),
        React.createElement(Pill, { active: screen === 'contenu', onClick: () => go('contenu') }, 'Contenu'),
        React.createElement(Pill, { active: screen === 'profil', onClick: () => go('profil') }, 'Profil')),
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, overflowX: 'auto', scrollbarWidth: 'none' } },
        React.createElement('span', { style: { fontSize: 10, fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', flex: 'none' } }, 'États packs'),
        React.createElement(Pill, { active: screen === 'packs' && packsState === 'ready', onClick: () => setState('ready') }, 'Résultats'),
        React.createElement(Pill, { active: screen === 'packs' && packsState === 'loading', onClick: () => setState('loading') }, 'Chargement'),
        React.createElement(Pill, { active: screen === 'packs' && packsState === 'empty', onClick: () => setState('empty') }, 'Vide'),
        React.createElement(Pill, { active: screen === 'packs' && packsState === 'error', onClick: () => setState('error') }, 'Erreur')));
  }

  function App() { return React.createElement(UMProvider, null, React.createElement(Frame)); }

  function boot() {
    if (!window.HomeScreen || !window.SimulateurScreen || !window.PacksScreen || !window.DetailScreen || !window.CartScreen || !window.SignupScreen || !window.KycScreen || !window.CheckoutScreen || !window.PaymentScreen || !window.SuccessScreen || !window.SponsorScreen || !window.SpaceScreen || !window.DocsScreen || !window.BuddyScreen || !window.PickupScreen || !window.GarantiesScreen || !window.ReviewsScreen || !window.ParrainageScreen || !window.ContenuScreen || !window.ProfilScreen || !window.UM || !window.UniMateDesignSystem_1d1df5) { setTimeout(boot, 30); return; }
    ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
  }
  boot();
})();
