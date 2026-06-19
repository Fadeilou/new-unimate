// UniMate — shared helpers: i18n (FR/PT/EN), currency (GHS/FCFA/USD), Money, Photo, SectionLabel
(function () {
  const Icon = window.UMIcon;

  /* ---------------- i18n ---------------- */
  const STRINGS = {
    fr: {
      nav_how: 'Comment ça marche', nav_packs: 'Packs', nav_guarantees: 'Garanties', nav_about: 'À propos',
      login: 'Se connecter', signup: 'Créer un compte', menu: 'Menu',
      hero_title: "Étudie l'anglais à Accra, en toute sécurité.",
      hero_sub: "École certifiée + logement vérifié, dans ton budget. On s'occupe de tout, de la simulation à l'accueil à l'aéroport.",
      hero_cta: 'Simule ton budget', hero_cta2: 'Voir les packs',
      trust_visa: 'Garantie remboursement visa 100 %', trust_escrow: 'Caution en séquestre', trust_team: 'Équipe bilingue 24/7 à Accra',
      how_title: 'Comment ça marche', how_sub: 'Quatre étapes, zéro mauvaise surprise.',
      sim_title: 'Simule ton budget', sim_sub: 'On te propose des packs École + Logement qui rentrent exactement dedans.',
      sim_amount: 'Ton budget total', sim_duration: 'Durée du séjour', sim_city: "Ville d'étude", sim_currency: 'Devise',
      sim_cta: 'Voir les packs dans mon budget', months: 'mois',
      packs_title: 'Packs dans ton budget', packs_found: 'packs parfaits trouvés', all_inclusive: 'Tout compris',
      verified: 'Vérifié', certified: 'Écoles certifiées GTEC', verified_housing: 'Logements vérifiés sur place',
      see: 'Voir', back: 'Retour', loading: 'On cherche tes meilleurs packs…',
      empty_title: 'Aucun pack dans ce budget', empty_sub: 'Augmente un peu ton budget ou allonge la durée — on trouvera la bonne combinaison.',
      empty_cta: 'Ajuster mon budget',
      error_title: 'Connexion interrompue', error_sub: 'Réseau instable ? Vérifie ta connexion et réessaie.', error_cta: 'Réessayer',
      foot_news: 'Reçois nos conseils pour étudier à Accra', foot_email: 'Ton adresse e-mail', foot_sub: "S'inscrire",
      pay_now: 'Payer maintenant', pay_sponsor: 'Faire payer un proche',
    },
    pt: {
      nav_how: 'Como funciona', nav_packs: 'Pacotes', nav_guarantees: 'Garantias', nav_about: 'Sobre',
      login: 'Entrar', signup: 'Criar conta', menu: 'Menu',
      hero_title: 'Estuda inglês em Acra, com toda a segurança.',
      hero_sub: 'Escola certificada + alojamento verificado, dentro do teu orçamento. Tratamos de tudo, da simulação ao acolhimento no aeroporto.',
      hero_cta: 'Simula o teu orçamento', hero_cta2: 'Ver os pacotes',
      trust_visa: 'Garantia reembolso de visto 100 %', trust_escrow: 'Caução em garantia', trust_team: 'Equipa bilingue 24/7 em Acra',
      how_title: 'Como funciona', how_sub: 'Quatro etapas, zero surpresas.',
      sim_title: 'Simula o teu orçamento', sim_sub: 'Propomos pacotes Escola + Alojamento que cabem exatamente nele.',
      sim_amount: 'O teu orçamento total', sim_duration: 'Duração da estadia', sim_city: 'Cidade de estudo', sim_currency: 'Moeda',
      sim_cta: 'Ver pacotes no meu orçamento', months: 'meses',
      packs_title: 'Pacotes no teu orçamento', packs_found: 'pacotes perfeitos encontrados', all_inclusive: 'Tudo incluído',
      verified: 'Verificado', certified: 'Escolas certificadas GTEC', verified_housing: 'Alojamentos verificados no local',
      see: 'Ver', back: 'Voltar', loading: 'À procura dos teus melhores pacotes…',
      empty_title: 'Nenhum pacote neste orçamento', empty_sub: 'Aumenta um pouco o orçamento ou alarga a duração — encontramos a combinação certa.',
      empty_cta: 'Ajustar o meu orçamento',
      error_title: 'Ligação interrompida', error_sub: 'Rede instável? Verifica a tua ligação e tenta de novo.', error_cta: 'Tentar de novo',
      foot_news: 'Recebe as nossas dicas para estudar em Acra', foot_email: 'O teu e-mail', foot_sub: 'Inscrever',
      pay_now: 'Pagar agora', pay_sponsor: 'Pedir a alguém para pagar',
    },
    en: {
      nav_how: 'How it works', nav_packs: 'Packs', nav_guarantees: 'Guarantees', nav_about: 'About',
      login: 'Log in', signup: 'Create account', menu: 'Menu',
      hero_title: 'Study English in Accra, completely safely.',
      hero_sub: 'A GTEC-certified school + verified housing, within your budget. We handle everything, from the budget to the airport welcome.',
      hero_cta: 'Simulate your budget', hero_cta2: 'See the packs',
      trust_visa: '100% visa refund guarantee', trust_escrow: 'Deposit held in escrow', trust_team: 'Bilingual team 24/7 in Accra',
      how_title: 'How it works', how_sub: 'Four steps, zero bad surprises.',
      sim_title: 'Simulate your budget', sim_sub: 'We propose School + Housing packs that fit exactly inside it.',
      sim_amount: 'Your total budget', sim_duration: 'Length of stay', sim_city: 'Study city', sim_currency: 'Currency',
      sim_cta: 'See packs in my budget', months: 'months',
      packs_title: 'Packs in your budget', packs_found: 'perfect packs found', all_inclusive: 'All-inclusive',
      verified: 'Verified', certified: 'GTEC-certified schools', verified_housing: 'Housing verified on site',
      see: 'View', back: 'Back', loading: 'Finding your best packs…',
      empty_title: 'No pack in this budget', empty_sub: 'Raise your budget a little or extend the stay — we will find the right mix.',
      empty_cta: 'Adjust my budget',
      error_title: 'Connection interrupted', error_sub: 'Unstable network? Check your connection and try again.', error_cta: 'Try again',
      foot_news: 'Get our tips for studying in Accra', foot_email: 'Your email address', foot_sub: 'Subscribe',
      pay_now: 'Pay now', pay_sponsor: 'Have someone pay',
    },
  };

  /* ---------------- currency (base = GHS) ---------------- */
  const CUR = {
    GHS: { rate: 1, code: 'GHS', dec: 0 },
    FCFA: { rate: 56, code: 'FCFA', dec: 0 },
    USD: { rate: 0.065, code: 'USD', dec: 0 },
  };
  function thin(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u2009'); }
  function convert(ghs, cur) {
    const c = CUR[cur] || CUR.GHS;
    const v = Math.round(ghs * c.rate);
    return { value: thin(v), code: c.code };
  }

  /* ---------------- context ---------------- */
  const UMContext = React.createContext(null);
  function UMProvider({ children }) {
    const [lang, setLang] = React.useState('fr');
    const [cur, setCur] = React.useState('GHS');
    const t = React.useCallback((k) => (STRINGS[lang] && STRINGS[lang][k]) || STRINGS.fr[k] || k, [lang]);
    const val = { lang, setLang, cur, setCur, t, convert: (ghs) => convert(ghs, cur) };
    return React.createElement(UMContext.Provider, { value: val }, children);
  }
  function useUM() { return React.useContext(UMContext); }

  /* ---------------- Money ---------------- */
  function Money({ ghs, size = 28, weight = 800, color = 'var(--text-strong)', curStyle }) {
    const um = useUM();
    const { value, code } = um ? um.convert(ghs) : convert(ghs, 'GHS');
    return React.createElement('span', { className: 'u-amount', style: { fontWeight: weight, fontSize: size, letterSpacing: '-0.02em', color, whiteSpace: 'nowrap' } },
      value,
      React.createElement('span', { style: { fontSize: size * 0.46, fontWeight: 700, marginLeft: 4, color: 'var(--text-muted)', ...curStyle } }, code)
    );
  }

  /* ---------------- SectionLabel ---------------- */
  function SectionLabel({ children, style }) {
    return React.createElement('div', { style: { fontSize: 11, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-faint)', ...style } }, children);
  }

  /* ---------------- Photo (real stock URL + graceful fallback) ---------------- */
  const TONES = {
    blue: 'linear-gradient(135deg,#dbe6ff,#c3d2f8)',
    warm: 'linear-gradient(135deg,#ffe7d1,#fdcba3)',
    slate: 'linear-gradient(135deg,#e9edf3,#d7deea)',
    green: 'linear-gradient(135deg,#dcf3e7,#bfe9d2)',
    deep: 'linear-gradient(150deg,#0C388D,#0E3C9E 55%,#1A4FBF)',
  };
  function Photo({ src, alt = '', keyword, h = 180, tone = 'blue', radius = 'var(--radius-lg)', overlay, children, style, imgStyle }) {
    const [failed, setFailed] = React.useState(!src);
    return React.createElement('div', {
      style: { position: 'relative', height: h, borderRadius: radius, overflow: 'hidden', background: TONES[tone] || TONES.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', ...style },
    },
      !failed && React.createElement('img', {
        src, alt, loading: 'lazy', onError: () => setFailed(true),
        style: { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', ...imgStyle },
      }),
      failed && React.createElement('div', { style: { textAlign: 'center', color: 'rgba(14,60,158,0.55)', padding: 16 } },
        React.createElement(Icon, { name: 'image', size: 30, color: 'rgba(14,60,158,0.45)' }),
        keyword && React.createElement('div', { style: { fontSize: 11, fontWeight: 700, marginTop: 8, color: 'rgba(14,60,158,0.6)', letterSpacing: '0.01em' } }, 'Photo : ' + keyword)
      ),
      overlay && React.createElement('div', { style: { position: 'absolute', inset: 0, background: overlay } }),
      children
    );
  }

  /* ---------------- Pill (image overlay chip) ---------------- */
  function GlassChip({ children, left, right, top, bottom, style }) {
    return React.createElement('span', { style: { position: 'absolute', left, right, top, bottom, display: 'inline-flex', alignItems: 'center', gap: 5, background: 'rgba(14,23,38,0.58)', backdropFilter: 'blur(6px)', color: '#fff', padding: '5px 10px', borderRadius: 999, fontSize: 11.5, fontWeight: 700, ...style } }, children);
  }

  /* ---------------- StepHeader (wizard brand banner) ---------------- */
  function StepHeader({ go, back, step, title, sub }) {
    const { t } = useUM();
    return React.createElement('div', { style: { background: 'var(--grad-hero)', color: '#fff', padding: '18px 20px 24px' } },
      back && React.createElement('button', { onClick: () => go(back), style: { display: 'inline-flex', alignItems: 'center', gap: 4, background: 'rgba(255,255,255,0.14)', border: 'none', color: '#fff', borderRadius: 999, padding: '6px 12px 6px 8px', cursor: 'pointer', fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-sans)' } },
        React.createElement(Icon, { name: 'chevL', size: 16, color: '#fff' }), t('back')),
      step && React.createElement('div', { style: { fontSize: 11, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.8, marginTop: back ? 16 : 0 } }, step),
      React.createElement('h1', { style: { fontSize: 25, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.15, marginTop: 6 } }, title),
      sub && React.createElement('p', { style: { fontSize: 14, opacity: 0.88, marginTop: 8, lineHeight: 1.5 } }, sub));
  }

  window.UM = { UMProvider, useUM, Money, SectionLabel, Photo, GlassChip, StepHeader, CUR };
})();
