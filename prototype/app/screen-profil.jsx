// UniMate — Profil (compte, préférences, langue, déconnexion)
(function () {
  const Icon = window.UMIcon;
  const { useUM, SectionLabel } = window.UM;
  const { Avatar, Badge, Button, Select, Switch } = window.UniMateDesignSystem_1d1df5;

  function Row({ icon, label, value, onClick, danger }) {
    return React.createElement('button', { onClick, style: { display: 'flex', alignItems: 'center', gap: 12, width: '100%', padding: '14px', background: 'none', border: 'none', borderBottom: '1px solid var(--border-subtle)', cursor: 'pointer', textAlign: 'left', fontFamily: 'var(--font-sans)' } },
      React.createElement('span', { style: { width: 36, height: 36, borderRadius: 'var(--radius-sm)', background: danger ? 'var(--danger-surface)' : 'var(--brand-subtle)', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: icon, size: 18, color: danger ? 'var(--danger)' : 'var(--brand)' })),
      React.createElement('span', { style: { flex: 1, fontSize: 14.5, fontWeight: 600, color: danger ? 'var(--danger)' : 'var(--text-strong)' } }, label),
      value && React.createElement('span', { style: { fontSize: 13, color: 'var(--text-muted)' } }, value),
      React.createElement(Icon, { name: 'chevR', size: 18, color: 'var(--text-faint)' }));
  }

  function ProfilScreen({ go }) {
    const { lang, setLang, cur, setCur } = useUM();
    const [notif, setNotif] = React.useState(true);
    return (
      React.createElement('div', { style: { paddingBottom: 28 } },
        React.createElement('div', { style: { padding: '14px 16px 12px', borderBottom: '1px solid var(--border-subtle)' } },
          React.createElement('div', { style: { fontSize: 18, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.01em' } }, 'Profil')),
        React.createElement('div', { style: { padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 18 } },
          // user card
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 14, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 16 } },
            React.createElement(Avatar, { name: 'Awa Diop', size: 'xl', ring: true }),
            React.createElement('div', { style: { flex: 1, minWidth: 0 } },
              React.createElement('div', { style: { fontSize: 17, fontWeight: 800, color: 'var(--text-strong)' } }, 'Awa Diop'),
              React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'awa@email.com'),
              React.createElement('div', { style: { marginTop: 6 } }, React.createElement(Badge, { tone: 'success', dot: true, size: 'sm' }, 'Identité vérifiée'))),
            React.createElement('button', { 'aria-label': 'Modifier', style: { width: 38, height: 38, borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border-default)', background: 'var(--surface-card)', cursor: 'pointer', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(Icon, { name: 'user', size: 18, color: 'var(--brand)' }))),

          // preferences
          React.createElement('div', null,
            React.createElement(SectionLabel, { style: { marginBottom: 10 } }, 'Préférences'),
            React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 12, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 16 } },
              React.createElement(Select, { label: 'Langue', value: lang, onChange: (e) => setLang(e.target.value), options: [{ value: 'fr', label: 'Français' }, { value: 'pt', label: 'Português' }, { value: 'en', label: 'English' }] }),
              React.createElement(Select, { label: 'Devise', value: cur, onChange: (e) => setCur(e.target.value), options: [{ value: 'GHS', label: 'Cedi ghanéen (GHS)' }, { value: 'FCFA', label: 'Franc CFA (FCFA)' }, { value: 'USD', label: 'Dollar US (USD)' }] }),
              React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 4 } },
                React.createElement('div', null,
                  React.createElement('div', { style: { fontSize: 14, fontWeight: 600, color: 'var(--text-strong)' } }, 'Notifications WhatsApp'),
                  React.createElement('div', { style: { fontSize: 12, color: 'var(--text-muted)' } }, 'Reçus, statut du dossier, rappels')),
                React.createElement(Switch, { checked: notif, onChange: setNotif })))),

          // account
          React.createElement('div', null,
            React.createElement(SectionLabel, { style: { marginBottom: 10 } }, 'Mon compte'),
            React.createElement('div', { style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' } },
              React.createElement(Row, { icon: 'doc', label: 'Mes documents', value: '4 prêts', onClick: () => go('docs') }),
              React.createElement(Row, { icon: 'shield', label: 'Sécurité & mot de passe', onClick: () => go('profil') }),
              React.createElement(Row, { icon: 'card', label: 'Moyens de paiement', onClick: () => go('profil') }),
              React.createElement(Row, { icon: 'chat', label: 'Aide & contact', onClick: () => go('garanties') }))),

          React.createElement(Button, { variant: 'secondary', size: 'lg', block: true, iconLeft: React.createElement(Icon, { name: 'arrowL', size: 18, color: 'var(--danger)' }), onClick: () => go('home'), style: { color: 'var(--danger)', borderColor: 'var(--danger-border)' } }, 'Se déconnecter')
        )
      )
    );
  }

  window.ProfilScreen = ProfilScreen;
})();
