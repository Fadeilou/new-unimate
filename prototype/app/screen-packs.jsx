// UniMate — Offres: Packs results (PackCard + loading / success / empty / error states)
(function () {
  const Icon = window.UMIcon;
  const { useUM, Money, SectionLabel, Photo, GlassChip } = window.UM;
  const { Badge } = window.UniMateDesignSystem_1d1df5;

  function PackCard({ pack, go }) {
    const { t } = useUM();
    const ph = window.UMData.PHOTOS[pack.photo] || {};
    const [hover, setHover] = React.useState(false);
    return (
      React.createElement('div', {
        onClick: () => go('detail', pack), onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false),
        style: { background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)', boxShadow: hover ? 'var(--shadow-lg)' : 'var(--shadow-md)', border: '1px solid var(--border-subtle)', overflow: 'hidden', cursor: 'pointer', transform: hover ? 'translateY(-2px)' : 'none', transition: 'transform var(--dur-base) var(--ease-standard), box-shadow var(--dur-base)' },
      },
        React.createElement(Photo, { src: ph.src, keyword: ph.keyword, h: 152, tone: pack.tone, radius: 0 },
          React.createElement('span', { style: { position: 'absolute', left: 10, top: 10, display: 'flex', gap: 6 } },
            pack.tags.map((tg) => React.createElement(Badge, { key: tg, tone: tg === 'GTEC' ? 'solid' : 'neutral', size: 'sm' }, tg))
          ),
          React.createElement(GlassChip, { right: 10, top: 10 }, React.createElement(Icon, { name: 'star', size: 13, color: 'var(--orange-400)' }), pack.rating),
          React.createElement(GlassChip, { left: 10, bottom: 10 }, React.createElement(Icon, { name: 'play', size: 13, color: '#fff' }), 'Home tour · 0:48')
        ),
        React.createElement('div', { style: { padding: 14 } },
          React.createElement('div', { style: { fontSize: 16, fontWeight: 700, color: 'var(--text-strong)', letterSpacing: '-0.01em' } }, pack.school),
          React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)', marginTop: 2 } }, pack.housing, ' · ', pack.area),
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 5, marginTop: 8, color: 'var(--text-muted)', fontSize: 13 } },
            React.createElement(Icon, { name: 'walk', size: 16, color: 'var(--text-muted)' }), pack.dist),
          React.createElement('div', { style: { display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border-subtle)' } },
            React.createElement('div', null,
              React.createElement('div', { style: { fontSize: 11, color: 'var(--text-faint)', fontWeight: 700 } }, t('all_inclusive')),
              React.createElement(Money, { ghs: pack.total, size: 22 })
            ),
            React.createElement('span', { style: { display: 'flex', alignItems: 'center', gap: 3, color: 'var(--brand)', fontWeight: 700, fontSize: 13 } }, t('see'), React.createElement(Icon, { name: 'chevR', size: 16, color: 'var(--brand)' }))
          )
        )
      )
    );
  }

  function SkeletonCard() {
    const box = (s) => ({ background: 'linear-gradient(90deg,var(--ink-100),var(--ink-150),var(--ink-100))', backgroundSize: '200% 100%', animation: 'umshimmer 1.3s linear infinite', borderRadius: 8, ...s });
    return (
      React.createElement('div', { style: { background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' } },
        React.createElement('div', { style: box({ height: 152, borderRadius: 0 }) }),
        React.createElement('div', { style: { padding: 14 } },
          React.createElement('div', { style: box({ height: 16, width: '70%' }) }),
          React.createElement('div', { style: box({ height: 12, width: '50%', marginTop: 10 }) }),
          React.createElement('div', { style: box({ height: 12, width: '40%', marginTop: 16 }) }),
          React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', marginTop: 16 } },
            React.createElement('div', { style: box({ height: 22, width: 90 }) }),
            React.createElement('div', { style: box({ height: 22, width: 50 }) })
          )
        )
      )
    );
  }

  function FilterRow() {
    const [active, setActive] = React.useState(0);
    const chips = ['Tous', 'Le moins cher', 'Le plus proche', 'Mieux noté'];
    return (
      React.createElement('div', { style: { display: 'flex', gap: 8, overflowX: 'auto', padding: '0 16px 2px', margin: '0 -16px', scrollbarWidth: 'none' } },
        chips.map((c, i) => React.createElement('button', {
          key: c, onClick: () => setActive(i),
          style: { flex: 'none', height: 36, padding: '0 14px', borderRadius: 999, cursor: 'pointer', fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-sans)', border: i === active ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: i === active ? 'var(--brand)' : 'var(--surface-card)', color: i === active ? '#fff' : 'var(--text-muted)' },
        }, c))
      )
    );
  }

  function StateBlock({ icon, tone, title, sub, cta, onCta, secondary }) {
    return (
      React.createElement('div', { style: { textAlign: 'center', padding: '48px 24px' } },
        React.createElement('div', { style: { width: 68, height: 68, borderRadius: 999, margin: '0 auto', display: 'grid', placeItems: 'center', background: tone.bg, color: tone.fg } },
          React.createElement(Icon, { name: icon, size: 30, color: tone.fg })),
        React.createElement('h3', { style: { fontSize: 19, fontWeight: 800, color: 'var(--text-strong)', marginTop: 18, letterSpacing: '-0.01em' } }, title),
        React.createElement('p', { style: { fontSize: 14, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.55, maxWidth: 320, marginLeft: 'auto', marginRight: 'auto' } }, sub),
        cta && React.createElement('button', { onClick: onCta, style: { marginTop: 20, height: 48, padding: '0 22px', borderRadius: 999, border: 'none', background: 'var(--brand)', color: '#fff', fontWeight: 700, fontSize: 15, cursor: 'pointer', fontFamily: 'var(--font-sans)' } }, cta),
        secondary
      )
    );
  }

  function PacksHeader({ go, budget }) {
    const { t, convert } = useUM();
    const b = convert(budget);
    return (
      React.createElement('div', { style: { padding: '14px 16px 12px' } },
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
          React.createElement('button', { onClick: () => go('simulateur'), 'aria-label': t('back'), style: { width: 38, height: 38, borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border-default)', background: 'var(--surface-card)', cursor: 'pointer', display: 'grid', placeItems: 'center', flex: 'none' } },
            React.createElement(Icon, { name: 'chevL', size: 20, color: 'var(--text-strong)' })),
          React.createElement('div', null,
            React.createElement('div', { style: { fontSize: 18, fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.01em' } }, t('packs_title')),
            React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)' } }, b.value, ' ', b.code, ' · 3 ', t('months'))
          )
        )
      )
    );
  }

  function PacksScreen({ go, status, budget, forceEmpty, onRetry }) {
    const { t } = useUM();
    const packs = forceEmpty ? [] : window.UMData.PACKS.filter((p) => p.total <= budget);

    let body;
    if (status === 'loading') {
      body = React.createElement('div', { style: { padding: '6px 16px 28px' } },
        React.createElement(FilterRow),
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 10, margin: '16px 0 14px', color: 'var(--text-muted)', fontSize: 13.5, fontWeight: 600 } },
          React.createElement('span', { className: 'um-spin', style: { width: 18, height: 18, borderRadius: 999, border: '2.5px solid var(--border-default)', borderTopColor: 'var(--brand)', display: 'block' } }),
          t('loading')),
        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 14 } }, [0, 1, 2].map((i) => React.createElement(SkeletonCard, { key: i })))
      );
    } else if (status === 'error') {
      body = React.createElement(StateBlock, {
        icon: 'alertTri', tone: { bg: 'var(--danger-surface)', fg: 'var(--danger)' },
        title: t('error_title'), sub: t('error_sub'), cta: t('error_cta'), onCta: onRetry,
      });
    } else if (packs.length === 0) {
      body = React.createElement(StateBlock, {
        icon: 'search', tone: { bg: 'var(--brand-subtle)', fg: 'var(--brand)' },
        title: t('empty_title'), sub: t('empty_sub'), cta: t('empty_cta'), onCta: () => go('simulateur'),
      });
    } else {
      body = React.createElement('div', { style: { padding: '6px 16px 28px' } },
        React.createElement(FilterRow),
        React.createElement(SectionLabel, { style: { margin: '16px 0 12px' } }, packs.length, ' ', t('packs_found')),
        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 14 } },
          packs.map((p) => React.createElement(PackCard, { key: p.id, pack: p, go }))
        ),
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', marginTop: 18, color: 'var(--trust-ink)', fontSize: 12.5, fontWeight: 700 } },
          React.createElement(Icon, { name: 'shieldCheck', size: 16, color: 'var(--trust)' }),
          'Tous les logements sont vérifiés physiquement par notre équipe.')
      );
    }

    return React.createElement('div', null,
      React.createElement(PacksHeader, { go, budget }),
      body
    );
  }

  window.UMPackCard = PackCard;
  window.PacksScreen = PacksScreen;
})();
