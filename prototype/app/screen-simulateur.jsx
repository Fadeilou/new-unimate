// UniMate — Offres: budget simulator (interactive)
(function () {
  const Icon = window.UMIcon;
  const { useUM, Money, SectionLabel } = window.UM;
  const { Button, Select } = window.UniMateDesignSystem_1d1df5;

  function SimulateurScreen({ go, budget, setBudget, months, setMonths, city, setCity, onSearch }) {
    const { t, cur, convert } = useUM();
    const fits = window.UMData.PACKS.filter((p) => p.total <= budget).length;
    const min = 1200, max = 6000;
    const pct = ((budget - min) / (max - min)) * 100;

    return (
      React.createElement('div', null,
        // brand hero
        React.createElement('div', { style: { background: 'var(--grad-hero)', color: '#fff', padding: '20px 20px 26px' } },
          React.createElement('button', { onClick: () => go('home'), style: { display: 'inline-flex', alignItems: 'center', gap: 4, background: 'rgba(255,255,255,0.14)', border: 'none', color: '#fff', borderRadius: 999, padding: '6px 12px 6px 8px', cursor: 'pointer', fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-sans)' } },
            React.createElement(Icon, { name: 'chevL', size: 16, color: '#fff' }), t('back')),
          React.createElement('div', { style: { fontSize: 11, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.8, marginTop: 16 } }, 'ÉTAPE 1 SUR 4'),
          React.createElement('h1', { style: { fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.15, marginTop: 6 } }, t('sim_title')),
          React.createElement('p', { style: { fontSize: 14, opacity: 0.88, marginTop: 8, lineHeight: 1.5 } }, t('sim_sub'))
        ),

        React.createElement('div', { style: { padding: '0 16px', marginTop: -16 } },
          React.createElement('div', { style: { background: 'var(--surface-card)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-subtle)', padding: 20 } },
            React.createElement(SectionLabel, null, t('sim_amount')),
            React.createElement('div', { style: { marginTop: 10 } }, React.createElement(Money, { ghs: budget, size: 40 })),
            React.createElement('input', {
              type: 'range', min, max, step: 50, value: budget, onChange: (e) => setBudget(+e.target.value),
              style: { width: '100%', marginTop: 14, accentColor: 'var(--accent)' },
            }),
            React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-faint)', fontWeight: 700 } },
              React.createElement('span', null, convert(min).value), React.createElement('span', null, convert(max).value, ' ', cur)),

            React.createElement(SectionLabel, { style: { marginTop: 22 } }, t('sim_duration')),
            React.createElement('div', { style: { display: 'flex', gap: 8, marginTop: 10 } },
              [3, 6, 12].map((m) => React.createElement('button', {
                key: m, onClick: () => setMonths(m),
                style: { flex: 1, height: 48, borderRadius: 'var(--radius-md)', cursor: 'pointer', fontWeight: 700, fontSize: 14, fontFamily: 'var(--font-sans)', border: months === m ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: months === m ? 'var(--brand-subtle)' : 'var(--surface-card)', color: months === m ? 'var(--brand)' : 'var(--text-muted)' },
              }, m, ' ', t('months')))
            ),

            React.createElement('div', { style: { marginTop: 20 } },
              React.createElement(Select, {
                label: t('sim_city'), value: city, onChange: (e) => setCity(e.target.value),
                options: [{ value: 'accra', label: 'Accra (East Legon, Osu, Cantonments…)' }, { value: 'tema', label: 'Tema' }],
              })
            ),

            // live preview
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 10, marginTop: 18, padding: '12px 14px', borderRadius: 'var(--radius-md)', background: fits ? 'var(--success-surface)' : 'var(--warning-surface)', border: '1px solid ' + (fits ? 'var(--success-border)' : 'var(--warning-border)') } },
              React.createElement(Icon, { name: fits ? 'checkCircle' : 'info', size: 20, color: fits ? 'var(--success)' : 'var(--warning)' }),
              React.createElement('div', { style: { fontSize: 13.5, fontWeight: 600, color: 'var(--text-body)' } },
                fits ? React.createElement('span', null, React.createElement('b', { style: { color: 'var(--text-strong)' } }, fits, ' packs'), ' rentrent dans ton budget.')
                     : 'Aucun pack à ce niveau — monte un peu le curseur.')
            ),

            React.createElement('div', { style: { marginTop: 18 } },
              React.createElement(Button, { variant: 'accent', size: 'lg', block: true, iconRight: React.createElement(Icon, { name: 'arrowR', size: 20, color: '#fff' }), onClick: onSearch }, t('sim_cta'))
            )
          ),

          // reassurance row
          React.createElement('div', { style: { display: 'flex', gap: 8, margin: '16px 0 4px' } },
            [['shieldCheck', t('trust_visa')], ['lock', t('trust_escrow')]].map(([ic, tx]) => React.createElement('div', {
              key: tx, style: { flex: 1, display: 'flex', gap: 8, padding: 12, borderRadius: 'var(--radius-md)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-xs)' },
            }, React.createElement(Icon, { name: ic, size: 18, color: 'var(--trust)', style: { marginTop: 1 } }), React.createElement('span', { style: { fontSize: 11.5, fontWeight: 700, color: 'var(--text-body)', lineHeight: 1.35 } }, tx)))
          )
        )
      )
    );
  }

  window.SimulateurScreen = SimulateurScreen;
})();
