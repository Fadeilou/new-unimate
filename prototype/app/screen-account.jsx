// UniMate — Auth: créer un compte + pièce d'identité (KYC)
(function () {
  const Icon = window.UMIcon;
  const { useUM, StepHeader, Photo } = window.UM;
  const { Button, Input, Select, Banner, TrustCallout, Badge } = window.UniMateDesignSystem_1d1df5;

  function SignupScreen({ go }) {
    const [f, setF] = React.useState({ prenom: '', nom: '', email: '', tel: '', pays: 'sn', pwd: '' });
    const [err, setErr] = React.useState({});
    const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
    const submit = () => {
      const e = {};
      if (!f.prenom.trim()) e.prenom = 'Ton prénom est requis.';
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) e.email = 'Adresse e-mail invalide.';
      if (f.pwd.length < 8) e.pwd = 'Au moins 8 caractères.';
      setErr(e);
      if (Object.keys(e).length === 0) go('kyc');
    };
    return (
      React.createElement('div', { style: { paddingBottom: 28 } },
        React.createElement(StepHeader, { go, back: 'cart', step: 'Étape 1 sur 3 · Compte', title: 'Crée ton compte', sub: 'Pour suivre ton dossier et récupérer tes documents officiels.' }),
        React.createElement('div', { style: { padding: '18px 16px 0', display: 'flex', flexDirection: 'column', gap: 14 } },
          React.createElement('div', { style: { display: 'flex', gap: 10 } },
            React.createElement('div', { style: { flex: 1, minWidth: 0 } }, React.createElement(Input, { label: 'Prénom', placeholder: 'Awa', value: f.prenom, onChange: set('prenom'), error: err.prenom })),
            React.createElement('div', { style: { flex: 1, minWidth: 0 } }, React.createElement(Input, { label: 'Nom', placeholder: 'Diop', value: f.nom, onChange: set('nom') }))),
          React.createElement(Input, { label: 'E-mail', type: 'email', placeholder: 'awa@email.com', value: f.email, onChange: set('email'), error: err.email, hint: 'On t\u2019y enverra ton reçu et tes documents.' }),
          React.createElement('div', { style: { display: 'flex', gap: 10 } },
            React.createElement('div', { style: { width: 148, flex: 'none' } }, React.createElement(Select, { label: 'Indicatif', value: f.pays, onChange: set('pays'), options: [{ value: 'sn', label: 'Sénégal +221' }, { value: 'ci', label: "Côte d'Ivoire +225" }, { value: 'gn', label: 'Guinée +224' }, { value: 'cv', label: 'Cap-Vert +238' }] })),
            React.createElement('div', { style: { flex: 1, minWidth: 0 } }, React.createElement(Input, { label: 'WhatsApp', type: 'tel', placeholder: '77 123 45 67', value: f.tel, onChange: set('tel') }))),
          React.createElement(Input, { label: 'Mot de passe', type: 'password', placeholder: '8 caractères minimum', value: f.pwd, onChange: set('pwd'), error: err.pwd }),
          React.createElement(Banner, { tone: 'trust', title: 'Tes données sont protégées' }, 'Chiffrées et utilisées uniquement pour ton dossier UniMate.'),
          React.createElement(Button, { variant: 'accent', size: 'lg', block: true, iconRight: React.createElement(Icon, { name: 'arrowR', size: 19, color: '#fff' }), onClick: submit }, 'Continuer'),
          React.createElement('div', { style: { textAlign: 'center', fontSize: 13.5, color: 'var(--text-muted)' } }, 'Tu as déjà un compte ? ', React.createElement('a', { onClick: () => go('cart'), style: { color: 'var(--brand)', fontWeight: 700, cursor: 'pointer' } }, 'Se connecter'))
        )
      )
    );
  }

  function KycScreen({ go }) {
    // states: empty -> uploaded -> verifying -> verified
    const [state, setState] = React.useState('empty');
    React.useEffect(() => {
      if (state === 'verifying') { const id = setTimeout(() => setState('verified'), 1700); return () => clearTimeout(id); }
    }, [state]);

    const dropzone = React.createElement('button', {
      onClick: () => setState('verifying'),
      style: { width: '100%', border: '1.5px dashed var(--border-strong)', borderRadius: 'var(--radius-lg)', background: 'var(--surface-sunken)', padding: '30px 20px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, fontFamily: 'var(--font-sans)' },
    },
      React.createElement('span', { style: { width: 52, height: 52, borderRadius: 999, background: 'var(--brand-subtle)', display: 'grid', placeItems: 'center' } }, React.createElement(Icon, { name: 'upload', size: 24, color: 'var(--brand)' })),
      React.createElement('span', { style: { fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' } }, 'Téléverse ta pièce d\u2019identité'),
      React.createElement('span', { style: { fontSize: 12.5, color: 'var(--text-muted)' } }, 'CNI ou passeport · photo nette, recto-verso'));

    const fileChip = (label, status) => React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12, padding: 14, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' } },
      React.createElement('span', { style: { width: 42, height: 42, borderRadius: 'var(--radius-sm)', background: 'var(--brand-subtle)', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: 'doc', size: 20, color: 'var(--brand)' })),
      React.createElement('div', { style: { flex: 1, minWidth: 0 } },
        React.createElement('div', { style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, label),
        React.createElement('div', { style: { fontSize: 12, color: 'var(--text-muted)' } }, 'CNI_recto.jpg · 1,8 Mo')),
      status);

    return (
      React.createElement('div', { style: { paddingBottom: 28 } },
        React.createElement(StepHeader, { go, back: 'signup', step: 'Étape 2 sur 3 · Identité', title: 'Téléverse ta pièce d\u2019identité', sub: 'Obligatoire pour ton admission et ta demande de visa.' }),
        React.createElement('div', { style: { padding: '18px 16px 0', display: 'flex', flexDirection: 'column', gap: 14 } },
          state === 'empty' && React.createElement(Banner, { tone: 'warning', title: 'Pièce d\u2019identité requise' }, 'Téléverse ta CNI ou ton passeport pour continuer.'),
          state === 'empty' && dropzone,
          state === 'verifying' && fileChip('Pièce en vérification…', React.createElement('span', { className: 'um-spin', style: { width: 20, height: 20, borderRadius: 999, border: '2.5px solid var(--border-default)', borderTopColor: 'var(--brand)', flex: 'none' } })),
          state === 'verified' && fileChip('Pièce vérifiée', React.createElement(Badge, { tone: 'success', dot: true, size: 'sm' }, 'Validée')),
          state === 'verified' && React.createElement(Banner, { tone: 'success', title: 'Identité confirmée' }, 'Ta pièce a été vérifiée par notre équipe à Accra.'),
          React.createElement(TrustCallout, { icon: 'lock', title: 'Document chiffré' }, 'Stocké de façon sécurisée, jamais partagé sans ton accord.'),
          React.createElement(Button, { variant: state === 'verified' ? 'accent' : 'secondary', size: 'lg', block: true, disabled: state !== 'verified', iconRight: state === 'verified' ? React.createElement(Icon, { name: 'arrowR', size: 19, color: '#fff' }) : null, onClick: () => go('checkout') }, state === 'verified' ? 'Continuer vers le paiement' : 'Téléverse pour continuer')
        )
      )
    );
  }

  window.SignupScreen = SignupScreen;
  window.KycScreen = KycScreen;
})();
