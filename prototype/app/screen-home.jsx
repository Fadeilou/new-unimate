// UniMate — Public: landing / Accueil
(function () {
  const Icon = window.UMIcon;
  const { useUM, Money, SectionLabel, Photo, GlassChip } = window.UM;
  const { Button, Badge, TrustCallout, Avatar } = window.UniMateDesignSystem_1d1df5;
  const PackCard = window.UMPackCard;

  function Step({ n, icon, title, body }) {
    return (
      React.createElement('div', { style: { display: 'flex', gap: 14 } },
        React.createElement('div', { style: { position: 'relative', flex: 'none' } },
          React.createElement('div', { style: { width: 46, height: 46, borderRadius: 'var(--radius-md)', background: 'var(--brand-subtle)', color: 'var(--brand)', display: 'grid', placeItems: 'center' } }, React.createElement(Icon, { name: icon, size: 22, color: 'var(--brand)' })),
          React.createElement('span', { style: { position: 'absolute', top: -6, left: -6, width: 22, height: 22, borderRadius: 999, background: 'var(--accent)', color: '#fff', fontSize: 11, fontWeight: 800, display: 'grid', placeItems: 'center' } }, n)
        ),
        React.createElement('div', { style: { paddingTop: 2 } },
          React.createElement('div', { style: { fontSize: 15.5, fontWeight: 700, color: 'var(--text-strong)' } }, title),
          React.createElement('div', { style: { fontSize: 13.5, color: 'var(--text-muted)', marginTop: 3, lineHeight: 1.5 } }, body)
        )
      )
    );
  }

  function HomeScreen({ go }) {
    const { t } = useUM();
    const P = window.UMData.PHOTOS;
    const packs = window.UMData.PACKS.slice(0, 3);

    return (
      React.createElement('div', { style: { paddingBottom: 8 } },
        // HERO
        React.createElement('div', { style: { position: 'relative' } },
          React.createElement(Photo, { src: P.hero.src, keyword: P.hero.keyword, h: 460, tone: 'deep', radius: 0, overlay: 'linear-gradient(180deg, rgba(6,32,90,0.55) 0%, rgba(6,32,90,0.35) 40%, rgba(6,32,90,0.92) 100%)' }),
          React.createElement('div', { style: { position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '24px 20px 26px', color: '#fff' } },
            React.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: 6, alignSelf: 'flex-start', background: 'rgba(255,255,255,0.16)', backdropFilter: 'blur(6px)', borderRadius: 999, padding: '6px 12px', fontSize: 12, fontWeight: 700, marginBottom: 14 } },
              React.createElement(Icon, { name: 'badgeCheck', size: 15, color: 'var(--orange-300)' }), 'Service de confiance · Accra'),
            React.createElement('h1', { style: { fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.12, textWrap: 'balance' } }, t('hero_title')),
            React.createElement('p', { style: { fontSize: 14.5, opacity: 0.9, marginTop: 10, lineHeight: 1.5, maxWidth: 360 } }, t('hero_sub')),
            React.createElement('div', { style: { display: 'flex', gap: 10, marginTop: 18 } },
              React.createElement(Button, { variant: 'accent', size: 'lg', iconRight: React.createElement(Icon, { name: 'arrowR', size: 19, color: '#fff' }), onClick: () => go('simulateur'), style: { flex: 1 } }, t('hero_cta')),
              React.createElement(Button, { variant: 'secondary', size: 'lg', onClick: () => go('packs'), style: { flex: 'none', background: 'rgba(255,255,255,0.16)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.3)' } }, t('hero_cta2'))
            )
          )
        ),

        // TRUST STRIP
        React.createElement('div', { style: { display: 'flex', gap: 8, padding: '14px 16px', overflowX: 'auto', scrollbarWidth: 'none' } },
          [['refund', t('trust_visa')], ['lock', t('trust_escrow')], ['chat', t('trust_team')]].map(([ic, tx]) => React.createElement('div', {
            key: tx, style: { flex: '1 0 auto', minWidth: 150, display: 'flex', alignItems: 'center', gap: 9, padding: '11px 13px', borderRadius: 'var(--radius-md)', background: 'var(--trust-surface)', border: '1px solid var(--success-border)' },
          }, React.createElement(Icon, { name: ic, size: 19, color: 'var(--trust)' }), React.createElement('span', { style: { fontSize: 12.5, fontWeight: 700, color: 'var(--trust-ink)', lineHeight: 1.3 } }, tx)))
        ),

        // HOW IT WORKS
        React.createElement('div', { style: { padding: '14px 16px 8px' } },
          React.createElement('h2', { style: { fontSize: 22, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.01em' } }, t('how_title')),
          React.createElement('p', { style: { fontSize: 14, color: 'var(--text-muted)', marginTop: 4, marginBottom: 18 } }, t('how_sub')),
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 18 } },
            React.createElement(Step, { n: 1, icon: 'wallet', title: 'Simule ton budget', body: 'Indique ton budget et ta durée. On propose des packs École + Logement qui rentrent dedans.' }),
            React.createElement(Step, { n: 2, icon: 'shieldCheck', title: 'Choisis un pack vérifié', body: 'Écoles certifiées GTEC, logements visités sur place, distance à l\u2019école affichée.' }),
            React.createElement(Step, { n: 3, icon: 'card', title: 'Paie en sécurité', body: 'Toi ou un proche, sans créer de compte. Caution conservée en séquestre.' }),
            React.createElement(Step, { n: 4, icon: 'plane', title: 'On t\u2019accueille à Accra', body: 'Chauffeur dédié à l\u2019aéroport Kotoka, puis un Buddy local bilingue.' })
          )
        ),

        // SIMULATEUR TEASER
        React.createElement('div', { style: { padding: '20px 16px 4px' } },
          React.createElement('div', { style: { background: 'var(--grad-u)', borderRadius: 'var(--radius-xl)', padding: 20, color: '#fff', position: 'relative', overflow: 'hidden' } },
            React.createElement(SectionLabel, { style: { color: 'rgba(255,255,255,0.75)' } }, 'À partir de'),
            React.createElement('div', { style: { marginTop: 6 } }, React.createElement(Money, { ghs: 1980, size: 36, color: '#fff' })),
            React.createElement('div', { style: { fontSize: 14, opacity: 0.9, marginTop: 6, lineHeight: 1.5 } }, 'pour 3 mois, école + logement + accueil. Trouve la combinaison qui rentre dans ton budget.'),
            React.createElement(Button, { variant: 'accent', size: 'lg', block: true, iconRight: React.createElement(Icon, { name: 'arrowR', size: 19, color: '#fff' }), onClick: () => go('simulateur'), style: { marginTop: 16 } }, t('hero_cta'))
          )
        ),

        // FEATURED PACKS
        React.createElement('div', { style: { padding: '20px 0 4px' } },
          React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '0 16px', marginBottom: 12 } },
            React.createElement('h2', { style: { fontSize: 20, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.01em' } }, 'Packs populaires'),
            React.createElement('button', { onClick: () => go('packs'), style: { border: 'none', background: 'none', color: 'var(--brand)', fontWeight: 700, fontSize: 13.5, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 2, fontFamily: 'var(--font-sans)' } }, 'Tout voir', React.createElement(Icon, { name: 'chevR', size: 15, color: 'var(--brand)' }))
          ),
          React.createElement('div', { style: { display: 'flex', gap: 14, overflowX: 'auto', padding: '0 16px 6px', scrollbarWidth: 'none' } },
            packs.map((p) => React.createElement('div', { key: p.id, style: { flex: '0 0 270px' } }, React.createElement(PackCard, { pack: p, go })))
          )
        ),

        // TRUST PILLARS
        React.createElement('div', { style: { padding: '20px 16px 4px' } },
          React.createElement(SectionLabel, { style: { marginBottom: 12 } }, 'Pourquoi UniMate'),
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
            React.createElement(TrustCallout, { icon: 'refund', title: 'Garantie visa 100 %', emphasis: true }, 'Refus de visa = remboursement intégral, sans condition.'),
            React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 } },
              React.createElement(TrustCallout, { icon: 'lock', variant: 'tile', title: 'Caution en séquestre' }, 'Jamais versée au propriétaire.'),
              React.createElement(TrustCallout, { icon: 'support', variant: 'tile', title: 'Équipe 24/7' }, 'Bilingue, présente à Accra.')
            )
          )
        ),

        // TESTIMONIAL
        React.createElement('div', { style: { padding: '20px 16px 4px' } },
          React.createElement('div', { style: { background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-md)', overflow: 'hidden' } },
            React.createElement(Photo, { src: P.parentStudent.src, keyword: P.parentStudent.keyword, h: 160, tone: 'warm', radius: 0 },
              React.createElement(GlassChip, { left: 12, bottom: 12 }, React.createElement(Icon, { name: 'play', size: 13, color: '#fff' }), 'Témoignage · 1:12')),
            React.createElement('div', { style: { padding: 16 } },
              React.createElement('div', { style: { display: 'flex', gap: 2, color: 'var(--orange-400)', marginBottom: 8 } }, [0, 1, 2, 3, 4].map((i) => React.createElement(Icon, { key: i, name: 'star', size: 15, color: 'var(--orange-400)' }))),
              React.createElement('p', { style: { fontSize: 15, fontWeight: 600, color: 'var(--text-strong)', lineHeight: 1.5, letterSpacing: '-0.01em' } }, '« Tout était prêt à mon arrivée : l\u2019école, ma chambre, et Kwame qui m\u2019attendait à l\u2019aéroport. Mes parents ont pu payer depuis Dakar, sans compte. »'),
              React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 10, marginTop: 14 } },
                React.createElement(Avatar, { name: 'Awa Diop', size: 'md' }),
                React.createElement('div', null,
                  React.createElement('div', { style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, 'Awa Diop'),
                  React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-muted)' } }, 'Dakar → Accra · 6 mois IELTS'))
              )
            )
          )
        ),

        // CERTIFIED + STATS
        React.createElement('div', { style: { padding: '20px 16px 8px' } },
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 16 } },
            React.createElement(Badge, { tone: 'brand', dot: true }, t('certified')),
            React.createElement(Badge, { tone: 'success', dot: true }, t('verified_housing'))
          ),
          React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 } },
            [['1 200+', 'étudiants accueillis'], ['100 %', 'logements visités'], ['4,8/5', 'note moyenne']].map(([n, l]) => React.createElement('div', {
              key: l, style: { textAlign: 'center', padding: '14px 8px', borderRadius: 'var(--radius-md)', background: 'var(--surface-sunken)' },
            }, React.createElement('div', { className: 'u-amount', style: { fontSize: 20, fontWeight: 800, color: 'var(--brand)', letterSpacing: '-0.02em' } }, n), React.createElement('div', { style: { fontSize: 11.5, color: 'var(--text-muted)', marginTop: 3, fontWeight: 600 } }, l)))
          )
        )
      )
    );
  }

  window.HomeScreen = HomeScreen;
})();
