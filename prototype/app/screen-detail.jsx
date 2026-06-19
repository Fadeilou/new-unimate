// UniMate — Offres: pack detail (gallery, school, housing, price, trust, sticky checkout)
(function () {
  const Icon = window.UMIcon;
  const { useUM, Money, SectionLabel, Photo, GlassChip } = window.UM;
  const { Button, Badge, TrustCallout, Avatar } = window.UniMateDesignSystem_1d1df5;

  function Row({ k, v, strong }) {
    return React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', fontSize: 14, color: strong ? 'var(--text-strong)' : 'var(--text-body)' } },
      React.createElement('span', { style: { fontWeight: strong ? 700 : 500 } }, k),
      typeof v === 'number' ? React.createElement(Money, { ghs: v, size: strong ? 22 : 15, weight: strong ? 800 : 600, color: strong ? 'var(--text-strong)' : 'var(--text-body)' }) : React.createElement('span', { style: { fontWeight: 600 } }, v));
  }

  function DetailScreen({ go, pack }) {
    const { t } = useUM();
    const p = pack || window.UMData.PACKS[0];
    const P = window.UMData.PHOTOS;
    const room = P[p.photo] || {};
    const school = P[p.schoolPhoto] || {};
    const [tab, setTab] = React.useState(0);

    return (
      React.createElement('div', { style: { paddingBottom: 8 } },
        // gallery
        React.createElement('div', { style: { position: 'relative' } },
          React.createElement(Photo, { src: room.src, keyword: room.keyword, h: 250, tone: p.tone, radius: 0 },
            React.createElement('button', { onClick: () => go('packs'), 'aria-label': t('back'), style: { position: 'absolute', left: 14, top: 14, width: 40, height: 40, borderRadius: 999, border: 'none', background: 'rgba(255,255,255,0.92)', boxShadow: 'var(--shadow-sm)', cursor: 'pointer', display: 'grid', placeItems: 'center' } }, React.createElement(Icon, { name: 'chevL', size: 22, color: 'var(--text-strong)' })),
            React.createElement('button', { 'aria-label': 'Sauvegarder', style: { position: 'absolute', right: 14, top: 14, width: 40, height: 40, borderRadius: 999, border: 'none', background: 'rgba(255,255,255,0.92)', boxShadow: 'var(--shadow-sm)', cursor: 'pointer', display: 'grid', placeItems: 'center' } }, React.createElement(Icon, { name: 'heart', size: 20, color: 'var(--text-strong)' })),
            React.createElement(GlassChip, { left: 14, bottom: 14, style: { padding: '7px 13px', fontSize: 12.5 } }, React.createElement(Icon, { name: 'play', size: 15, color: '#fff' }), 'Home tour · 0:48'),
            React.createElement('div', { style: { position: 'absolute', right: 14, bottom: 14, display: 'flex', gap: 4 } }, [0, 1, 2, 3].map((i) => React.createElement('span', { key: i, style: { width: i === 0 ? 18 : 6, height: 6, borderRadius: 999, background: i === 0 ? '#fff' : 'rgba(255,255,255,0.55)' } })))
          )
        ),

        React.createElement('div', { style: { padding: '16px 16px 0' } },
          React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 } },
            React.createElement('div', null,
              React.createElement('div', { style: { display: 'flex', gap: 6, marginBottom: 8 } }, p.tags.map((tg) => React.createElement(Badge, { key: tg, tone: tg === 'GTEC' ? 'brand' : 'neutral', size: 'sm' }, tg))),
              React.createElement('h1', { style: { fontSize: 22, fontWeight: 800, letterSpacing: '-0.01em', color: 'var(--text-strong)' } }, p.school),
              React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 5, marginTop: 4, color: 'var(--text-muted)', fontSize: 14 } }, React.createElement(Icon, { name: 'pin', size: 16, color: 'var(--text-muted)' }), p.housing, ' · ', p.area)
            ),
            React.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 800, color: 'var(--text-strong)', fontSize: 15, flex: 'none' } }, React.createElement(Icon, { name: 'star', size: 16, color: 'var(--orange-400)' }), p.rating, React.createElement('span', { style: { fontSize: 12, color: 'var(--text-faint)', fontWeight: 600 } }, '(', p.reviews, ')'))
          ),

          // feature chips
          React.createElement('div', { style: { display: 'flex', gap: 8, marginTop: 16 } },
            [['walk', p.dist], ['cap', 'Cours IELTS'], ['wifi', 'Wi-Fi inclus']].map(([ic, tx]) => React.createElement('div', { key: tx, style: { flex: 1, background: 'var(--surface-sunken)', borderRadius: 'var(--radius-md)', padding: '12px 8px', textAlign: 'center' } },
              React.createElement(Icon, { name: ic, size: 20, color: 'var(--brand)', style: { margin: '0 auto' } }),
              React.createElement('div', { style: { fontSize: 11.5, fontWeight: 700, color: 'var(--text-body)', marginTop: 6, lineHeight: 1.25 } }, tx)))
          ),

          // distance / map
          React.createElement('div', { style: { marginTop: 18 } },
            React.createElement(SectionLabel, { style: { marginBottom: 8 } }, 'Distance école ↔ logement'),
            React.createElement('div', { style: { borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-sm)' } },
              React.createElement(Photo, { keyword: 'plan ' + p.area + ', Accra', h: 130, tone: 'slate', radius: 0 },
                React.createElement('div', { style: { position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0 } },
                  React.createElement('span', { style: { width: 34, height: 34, borderRadius: 999, background: 'var(--brand)', display: 'grid', placeItems: 'center', boxShadow: 'var(--shadow-md)' } }, React.createElement(Icon, { name: 'home', size: 16, color: '#fff' })),
                  React.createElement('span', { style: { height: 2, width: 70, borderTop: '2px dashed var(--brand)' } }),
                  React.createElement('span', { style: { width: 34, height: 34, borderRadius: 999, background: 'var(--accent)', display: 'grid', placeItems: 'center', boxShadow: 'var(--shadow-md)' } }, React.createElement(Icon, { name: 'cap', size: 16, color: '#fff' }))),
                React.createElement(GlassChip, { bottom: 10, style: { left: '50%', transform: 'translateX(-50%)' } }, React.createElement(Icon, { name: 'walk', size: 13, color: '#fff' }), p.dist))
            )
          ),

          // school card
          React.createElement('div', { style: { marginTop: 18 } },
            React.createElement(SectionLabel, { style: { marginBottom: 8 } }, 'Ton école'),
            React.createElement('div', { style: { display: 'flex', gap: 12, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 12 } },
              React.createElement(Photo, { src: school.src, keyword: school.keyword, h: 72, tone: 'blue', style: { width: 72, flex: 'none', borderRadius: 'var(--radius-md)' } }),
              React.createElement('div', { style: { minWidth: 0 } },
                React.createElement('div', { style: { fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' } }, p.school),
                React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 } }, 'Certifiée GTEC · cours intensifs'),
                React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 5, marginTop: 8 } }, React.createElement(Badge, { tone: 'success', dot: true, size: 'sm' }, t('verified')), React.createElement('span', { style: { fontSize: 12, color: 'var(--text-faint)' } }, 'Visitée le 4 mars 2026')))
            )
          ),

          // security
          React.createElement('div', { style: { marginTop: 18 } },
            React.createElement(SectionLabel, { style: { marginBottom: 8 } }, 'Sécurité'),
            React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
              React.createElement(TrustCallout, { icon: 'lock', title: 'Caution conservée en séquestre' }, 'Ta caution est bloquée par UniMate, jamais versée directement au propriétaire.'),
              React.createElement(TrustCallout, { icon: 'refund', title: 'Garantie visa 100 %', emphasis: true }, 'Refus de visa = remboursement intégral, sans condition.'))
          ),

          // price breakdown
          React.createElement('div', { style: { marginTop: 18 } },
            React.createElement(SectionLabel, { style: { marginBottom: 8 } }, 'Détail du prix'),
            React.createElement('div', { style: { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: '8px 14px' } },
              React.createElement(Row, { k: 'Frais de scolarité (3 mois)', v: p.tuition }),
              React.createElement(Row, { k: 'Logement vérifié (3 mois)', v: p.rent }),
              React.createElement(Row, { k: 'Accueil aéroport + Buddy', v: p.welcome }),
              React.createElement('div', { style: { borderTop: '1px solid var(--border-default)', marginTop: 6, paddingTop: 4 } }, React.createElement(Row, { k: t('all_inclusive'), v: p.total, strong: true })))
          ),

          // buddy preview
          React.createElement('div', { style: { marginTop: 18, display: 'flex', alignItems: 'center', gap: 12, background: 'var(--brand-subtle)', borderRadius: 'var(--radius-lg)', padding: 14 } },
            React.createElement(Avatar, { name: 'Kwame Boateng', size: 'lg', status: 'online', ring: true }),
            React.createElement('div', { style: { flex: 1, minWidth: 0 } },
              React.createElement('div', { style: { fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)' } }, 'Kwame · ton Buddy à ', p.area),
              React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-muted)' } }, 'Bilingue FR/EN · répond en 5 min')),
            React.createElement('span', { style: { width: 38, height: 38, borderRadius: 999, background: 'var(--surface-card)', display: 'grid', placeItems: 'center', boxShadow: 'var(--shadow-xs)' } }, React.createElement(Icon, { name: 'chat', size: 18, color: 'var(--brand)' })))
        )
      )
    );
  }

  // Checkout bar — rendered OUTSIDE the scroll, pinned to the frame bottom
  function CheckoutBar({ go, pack }) {
    const { t } = useUM();
    const p = pack || window.UMData.PACKS[0];
    return (
      React.createElement('div', { style: { flex: 'none', background: 'var(--surface-card)', borderTop: '1px solid var(--border-default)', padding: '12px 16px calc(12px + env(safe-area-inset-bottom,0))', boxShadow: '0 -8px 24px rgba(14,23,38,0.08)' } },
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 10 } },
          React.createElement('div', { style: { minWidth: 0 } },
            React.createElement('div', { style: { fontSize: 10.5, color: 'var(--text-faint)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' } }, t('all_inclusive')),
            React.createElement(Money, { ghs: p.total, size: 24 })),
          React.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--trust-ink)', fontSize: 11.5, fontWeight: 700, flex: 'none' } },
            React.createElement(Icon, { name: 'lock', size: 14, color: 'var(--trust)' }), 'Caution sécurisée')),
        React.createElement('div', { style: { display: 'flex', gap: 10 } },
          React.createElement(Button, { variant: 'secondary', size: 'lg', iconLeft: React.createElement(Icon, { name: 'chat', size: 17, color: 'var(--brand)' }), onClick: () => go('sponsor'), style: { flex: 1, minWidth: 0 } }, t('pay_sponsor')),
          React.createElement(Button, { variant: 'accent', size: 'lg', iconRight: React.createElement(Icon, { name: 'arrowR', size: 18, color: '#fff' }), onClick: () => go('cart'), style: { flex: 1, minWidth: 0 } }, t('pay_now'))))
    );
  }

  window.DetailScreen = DetailScreen;
  window.UMCheckoutBar = CheckoutBar;
})();
