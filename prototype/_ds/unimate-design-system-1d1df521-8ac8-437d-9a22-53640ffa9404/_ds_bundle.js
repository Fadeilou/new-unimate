/* @ds-bundle: {"format":3,"namespace":"UniMateDesignSystem_1d1df5","components":[{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Banner","sourcePath":"components/feedback/Banner.jsx"},{"name":"TrustCallout","sourcePath":"components/feedback/TrustCallout.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"TabBar","sourcePath":"components/navigation/TabBar.jsx"},{"name":"Timeline","sourcePath":"components/navigation/Timeline.jsx"}],"sourceHashes":{"components/core/Avatar.jsx":"0a7b515686bb","components/core/Badge.jsx":"232eb76cb068","components/core/Button.jsx":"65b7dfb81307","components/core/Card.jsx":"bfab476c6e3b","components/feedback/Banner.jsx":"3058050ce4a0","components/feedback/TrustCallout.jsx":"617e856f8c6b","components/forms/Checkbox.jsx":"e8193da3254f","components/forms/Input.jsx":"70d90d4352c2","components/forms/Select.jsx":"118c159e0d5e","components/forms/Switch.jsx":"7a9ecfffd077","components/navigation/TabBar.jsx":"1e6fae3a9f37","components/navigation/Timeline.jsx":"8debc16816be","ui_kits/mobile_app/HomeScreen.jsx":"26753e6c306e","ui_kits/mobile_app/JourneyScreen.jsx":"b2bf240a03d4","ui_kits/mobile_app/PackDetailScreen.jsx":"90933a0229a5","ui_kits/mobile_app/PacksScreen.jsx":"6fa632e4b18a","ui_kits/mobile_app/helpers.jsx":"de8b33e35a2a"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.UniMateDesignSystem_1d1df5 = window.UniMateDesignSystem_1d1df5 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Avatar.jsx
try { (() => {
/**
 * UniMate Avatar — user/buddy photo or initials.
 * sizes: sm 32, md 40, lg 56, xl 72. Optional status ring & online dot.
 */
function Avatar({
  src = null,
  name = '',
  size = 'md',
  ring = false,
  status = null,
  style = {}
}) {
  const sizes = {
    sm: 32,
    md: 40,
    lg: 56,
    xl: 72
  };
  const px = sizes[size] || sizes.md;
  const initials = (name || '').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const statusColors = {
    online: 'var(--success)',
    busy: 'var(--warning)',
    offline: 'var(--ink-300)'
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'inline-block',
      width: px,
      height: px,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: px,
      height: px,
      borderRadius: '50%',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: src ? 'var(--ink-100)' : 'var(--grad-u)',
      color: '#fff',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: px * 0.4,
      letterSpacing: '-0.01em',
      boxShadow: ring ? '0 0 0 2px var(--surface-card), 0 0 0 4px var(--accent)' : 'none'
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : initials), status && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 0,
      bottom: 0,
      width: px * 0.3,
      height: px * 0.3,
      borderRadius: '50%',
      background: statusColors[status] || statusColors.offline,
      boxShadow: '0 0 0 2px var(--surface-card)'
    }
  }));
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
/**
 * UniMate Badge — compact status/label pill.
 * tones: neutral, brand, accent, success, warning, danger, trust.
 */
function Badge({
  children,
  tone = 'neutral',
  size = 'md',
  dot = false,
  icon = null,
  style = {}
}) {
  const tones = {
    neutral: {
      bg: 'var(--ink-100)',
      fg: 'var(--ink-700)',
      dot: 'var(--ink-400)'
    },
    brand: {
      bg: 'var(--blue-50)',
      fg: 'var(--blue-700)',
      dot: 'var(--blue-500)'
    },
    accent: {
      bg: 'var(--orange-50)',
      fg: 'var(--orange-700)',
      dot: 'var(--orange-500)'
    },
    success: {
      bg: 'var(--success-surface)',
      fg: 'var(--green-600)',
      dot: 'var(--success)'
    },
    warning: {
      bg: 'var(--warning-surface)',
      fg: 'var(--amber-600)',
      dot: 'var(--warning)'
    },
    danger: {
      bg: 'var(--danger-surface)',
      fg: 'var(--red-600)',
      dot: 'var(--danger)'
    },
    trust: {
      bg: 'var(--trust-surface)',
      fg: 'var(--trust-ink)',
      dot: 'var(--trust)'
    },
    solid: {
      bg: 'var(--brand)',
      fg: '#fff',
      dot: '#fff'
    }
  };
  const t = tones[tone] || tones.neutral;
  const pad = size === 'sm' ? '3px 8px' : '5px 11px';
  const fs = size === 'sm' ? 11 : 12.5;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: pad,
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: fs,
      lineHeight: 1,
      letterSpacing: '0.01em',
      color: t.fg,
      background: t.bg,
      borderRadius: 'var(--radius-pill)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: t.dot
    }
  }), icon, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * UniMate Button — primary action control.
 * Variants: primary (brand blue), accent (orange CTA), secondary (outline),
 * ghost (text), success/trust. Sizes: sm, md, lg, block.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  block = false,
  disabled = false,
  loading = false,
  iconLeft = null,
  iconRight = null,
  type = 'button',
  onClick,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      h: 38,
      px: 14,
      fs: 14,
      gap: 6,
      r: 'var(--radius-sm)'
    },
    md: {
      h: 48,
      px: 18,
      fs: 15,
      gap: 8,
      r: 'var(--radius-md)'
    },
    lg: {
      h: 56,
      px: 22,
      fs: 16,
      gap: 10,
      r: 'var(--radius-md)'
    }
  };
  const s = sizes[size] || sizes.md;
  const variants = {
    primary: {
      background: 'var(--brand)',
      color: 'var(--text-on-brand)',
      border: '1px solid transparent',
      shadow: 'var(--shadow-sm)'
    },
    accent: {
      background: 'var(--accent)',
      color: '#fff',
      border: '1px solid transparent',
      shadow: 'var(--shadow-accent)'
    },
    secondary: {
      background: 'var(--surface-card)',
      color: 'var(--text-brand)',
      border: '1.5px solid var(--border-strong)',
      shadow: 'none'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-brand)',
      border: '1px solid transparent',
      shadow: 'none'
    },
    success: {
      background: 'var(--success)',
      color: '#fff',
      border: '1px solid transparent',
      shadow: 'var(--shadow-sm)'
    },
    danger: {
      background: 'var(--danger)',
      color: '#fff',
      border: '1px solid transparent',
      shadow: 'none'
    }
  };
  const v = variants[variant] || variants.primary;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled || loading,
    onClick: onClick,
    style: {
      display: block ? 'flex' : 'inline-flex',
      width: block ? '100%' : 'auto',
      alignItems: 'center',
      justifyContent: 'center',
      gap: s.gap,
      height: s.h,
      padding: `0 ${s.px}px`,
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: s.fs,
      lineHeight: 1,
      letterSpacing: '-0.01em',
      color: v.color,
      background: v.background,
      border: v.border,
      borderRadius: s.r,
      boxShadow: disabled ? 'none' : v.shadow,
      cursor: disabled || loading ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      transition: 'transform var(--dur-fast) var(--ease-standard), filter var(--dur-fast) var(--ease-standard), background var(--dur-fast)',
      WebkitTapHighlightColor: 'transparent',
      ...style
    },
    onMouseDown: e => {
      if (!disabled && !loading) e.currentTarget.style.transform = 'scale(0.97)';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'scale(1)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'scale(1)';
    }
  }, rest), loading ? /*#__PURE__*/React.createElement(Spinner, null) : iconLeft, children, !loading && iconRight);
}
function Spinner() {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      borderRadius: '50%',
      border: '2px solid rgba(255,255,255,0.4)',
      borderTopColor: '#fff',
      display: 'inline-block',
      animation: 'umspin 0.7s linear infinite'
    }
  }, /*#__PURE__*/React.createElement("style", null, '@keyframes umspin{to{transform:rotate(360deg)}}'));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * UniMate Card — the base surface container. Padding, radius, elevation.
 * variant: plain (border), raised (shadow), brand (gradient), flat (sunken).
 */
function Card({
  children,
  variant = 'raised',
  padding = 'md',
  interactive = false,
  style = {},
  onClick,
  ...rest
}) {
  const pads = {
    none: 0,
    sm: 'var(--space-3)',
    md: 'var(--space-4)',
    lg: 'var(--space-6)'
  };
  const variants = {
    plain: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border-default)',
      boxShadow: 'none',
      color: 'var(--text-body)'
    },
    raised: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      boxShadow: 'var(--shadow-md)',
      color: 'var(--text-body)'
    },
    flat: {
      background: 'var(--surface-sunken)',
      border: '1px solid transparent',
      boxShadow: 'none',
      color: 'var(--text-body)'
    },
    brand: {
      background: 'var(--grad-hero)',
      border: '1px solid transparent',
      boxShadow: 'var(--shadow-brand)',
      color: '#fff'
    }
  };
  const v = variants[variant] || variants.raised;
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    style: {
      borderRadius: 'var(--radius-lg)',
      padding: pads[padding] ?? pads.md,
      cursor: interactive ? 'pointer' : 'default',
      transition: 'transform var(--dur-base) var(--ease-standard), box-shadow var(--dur-base)',
      ...v,
      ...style
    },
    onMouseEnter: interactive ? e => {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
    } : undefined,
    onMouseLeave: interactive ? e => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = v.boxShadow;
    } : undefined
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Banner.jsx
try { (() => {
/**
 * UniMate Banner — inline alert / notice.
 * tones: info, success, warning, danger, trust.
 */
function Banner({
  tone = 'info',
  title,
  children,
  icon = null,
  action = null,
  onClose = null,
  style = {}
}) {
  const tones = {
    info: {
      bg: 'var(--info-surface)',
      bd: 'var(--border-brand)',
      fg: 'var(--blue-700)',
      ico: 'var(--info)'
    },
    success: {
      bg: 'var(--success-surface)',
      bd: 'var(--success-border)',
      fg: 'var(--green-600)',
      ico: 'var(--success)'
    },
    warning: {
      bg: 'var(--warning-surface)',
      bd: 'var(--warning-border)',
      fg: 'var(--amber-600)',
      ico: 'var(--warning)'
    },
    danger: {
      bg: 'var(--danger-surface)',
      bd: 'var(--danger-border)',
      fg: 'var(--red-600)',
      ico: 'var(--danger)'
    },
    trust: {
      bg: 'var(--trust-surface)',
      bd: 'var(--success-border)',
      fg: 'var(--trust-ink)',
      ico: 'var(--trust)'
    }
  };
  const t = tones[tone] || tones.info;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12,
      padding: 'var(--space-4)',
      background: t.bg,
      border: `1px solid ${t.bd}`,
      borderRadius: 'var(--radius-md)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: t.ico,
      flex: 'none',
      display: 'flex',
      marginTop: 1
    }
  }, icon || /*#__PURE__*/React.createElement(DefaultIcon, {
    tone: tone
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 700,
      color: t.fg,
      marginBottom: children ? 3 : 0
    }
  }, title), children && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      color: 'var(--text-body)',
      lineHeight: 1.45
    }
  }, children), action && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, action)), onClose && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Fermer",
    style: {
      flex: 'none',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      color: 'var(--text-muted)',
      padding: 2,
      lineHeight: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "18",
    y1: "6",
    x2: "6",
    y2: "18"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "6",
    y1: "6",
    x2: "18",
    y2: "18"
  }))));
}
function DefaultIcon({
  tone
}) {
  if (tone === 'success' || tone === 'trust') {
    return /*#__PURE__*/React.createElement("svg", {
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2.2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M22 11.08V12a10 10 0 1 1-5.93-9.14"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "22 4 12 14.01 9 11.01"
    }));
  }
  if (tone === 'danger') {
    return /*#__PURE__*/React.createElement("svg", {
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2.2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "10"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "12",
      y1: "8",
      x2: "12",
      y2: "12"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "12",
      y1: "16",
      x2: "12.01",
      y2: "16"
    }));
  }
  return /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "16",
    x2: "12",
    y2: "12"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "8",
    x2: "12.01",
    y2: "8"
  }));
}
Object.assign(__ds_scope, { Banner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Banner.jsx", error: String((e && e.message) || e) }); }

// components/feedback/TrustCallout.jsx
try { (() => {
/**
 * UniMate TrustCallout — the signature trust/safety promise block.
 * Highlights guarantees: refund, escrow deposit, 24/7 bilingual team.
 * variant: tile (vertical, icon top) | row (horizontal).
 */
function TrustCallout({
  icon = 'shield',
  title,
  children,
  variant = 'row',
  emphasis = false,
  style = {}
}) {
  const Ico = ICONS[icon] || ICONS.shield;
  const isTile = variant === 'tile';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: isTile ? 'column' : 'row',
      alignItems: isTile ? 'flex-start' : 'center',
      gap: isTile ? 12 : 14,
      padding: isTile ? 'var(--space-5)' : 'var(--space-4)',
      background: emphasis ? 'var(--trust-surface)' : 'var(--surface-card)',
      border: `1px solid ${emphasis ? 'var(--success-border)' : 'var(--border-subtle)'}`,
      borderRadius: 'var(--radius-lg)',
      boxShadow: emphasis ? 'none' : 'var(--shadow-sm)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 'none',
      width: 44,
      height: 44,
      borderRadius: 'var(--radius-md)',
      background: 'var(--trust-surface)',
      color: 'var(--trust)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Ico, null)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: 'var(--text-strong)',
      marginBottom: 3
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)',
      lineHeight: 1.45
    }
  }, children)));
}
const S = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
};
const ICONS = {
  shield: () => /*#__PURE__*/React.createElement("svg", S, /*#__PURE__*/React.createElement("path", {
    d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "9 12 11 14 15 10"
  })),
  lock: () => /*#__PURE__*/React.createElement("svg", S, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "11",
    width: "18",
    height: "11",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 11V7a5 5 0 0 1 10 0v4"
  })),
  refund: () => /*#__PURE__*/React.createElement("svg", S, /*#__PURE__*/React.createElement("path", {
    d: "M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 3v5h5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8v4l2.5 1.5"
  })),
  support: () => /*#__PURE__*/React.createElement("svg", S, /*#__PURE__*/React.createElement("path", {
    d: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z"
  })),
  plane: () => /*#__PURE__*/React.createElement("svg", S, /*#__PURE__*/React.createElement("path", {
    d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3.5S18 3 16.5 4.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"
  })),
  check: () => /*#__PURE__*/React.createElement("svg", S, /*#__PURE__*/React.createElement("path", {
    d: "M22 11.08V12a10 10 0 1 1-5.93-9.14"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "22 4 12 14.01 9 11.01"
  }))
};
Object.assign(__ds_scope, { TrustCallout });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/TrustCallout.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
/**
 * UniMate Checkbox — selection control with optional label/description.
 */
function Checkbox({
  checked = false,
  onChange,
  disabled = false,
  label = null,
  description = null,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      width: 24,
      height: 24,
      flex: 'none',
      marginTop: 1,
      borderRadius: 'var(--radius-xs)',
      border: checked ? '1.5px solid var(--brand)' : '1.5px solid var(--border-strong)',
      background: checked ? 'var(--brand)' : 'var(--surface-card)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all var(--dur-fast) var(--ease-standard)'
    }
  }, checked && /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "3.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "20 6 9 17 4 12"
  }))), (label || description) && /*#__PURE__*/React.createElement("span", null, label && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 15,
      fontWeight: 500,
      color: 'var(--text-strong)'
    }
  }, label), description && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 13,
      color: 'var(--text-muted)',
      marginTop: 2
    }
  }, description)));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * UniMate Input — text field with label, hint, error, optional prefix/suffix.
 */
function Input({
  label,
  hint,
  error,
  prefix = null,
  suffix = null,
  size = 'md',
  disabled = false,
  id,
  style = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const inputId = id || React.useId();
  const h = size === 'lg' ? 56 : size === 'sm' ? 40 : 48;
  const borderColor = error ? 'var(--danger)' : focus ? 'var(--focus-ring)' : 'var(--border-strong)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--text-body)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: h,
      padding: '0 14px',
      background: disabled ? 'var(--surface-sunken)' : 'var(--surface-card)',
      border: `1.5px solid ${borderColor}`,
      borderRadius: 'var(--radius-md)',
      boxShadow: focus && !error ? 'var(--ring)' : 'none',
      transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)'
    }
  }, prefix && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)',
      display: 'flex'
    }
  }, prefix), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      minWidth: 0,
      height: '100%',
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontSize: 15,
      color: 'var(--text-strong)',
      fontFamily: 'var(--font-sans)'
    }
  }, rest)), suffix && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)',
      display: 'flex'
    }
  }, suffix)), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: error ? 'var(--danger)' : 'var(--text-muted)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * UniMate Select — styled native dropdown with label/hint/error.
 */
function Select({
  label,
  hint,
  error,
  options = [],
  placeholder = 'Choisir…',
  size = 'md',
  disabled = false,
  id,
  value,
  onChange,
  style = {},
  ...rest
}) {
  const selectId = id || React.useId();
  const h = size === 'lg' ? 56 : size === 'sm' ? 40 : 48;
  const borderColor = error ? 'var(--danger)' : 'var(--border-strong)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: selectId,
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--text-body)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: selectId,
    disabled: disabled,
    value: value,
    onChange: onChange,
    style: {
      width: '100%',
      height: h,
      padding: '0 40px 0 14px',
      appearance: 'none',
      WebkitAppearance: 'none',
      background: disabled ? 'var(--surface-sunken)' : 'var(--surface-card)',
      border: `1.5px solid ${borderColor}`,
      borderRadius: 'var(--radius-md)',
      fontSize: 15,
      color: value ? 'var(--text-strong)' : 'var(--text-faint)',
      fontFamily: 'var(--font-sans)',
      cursor: disabled ? 'not-allowed' : 'pointer'
    }
  }, rest), placeholder && /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true
  }, placeholder), options.map(o => {
    const opt = typeof o === 'string' ? {
      value: o,
      label: o
    } : o;
    return /*#__PURE__*/React.createElement("option", {
      key: opt.value,
      value: opt.value
    }, opt.label);
  })), /*#__PURE__*/React.createElement("svg", {
    style: {
      position: 'absolute',
      right: 14,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none'
    },
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--text-muted)",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "6 9 12 15 18 9"
  }))), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: error ? 'var(--danger)' : 'var(--text-muted)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
/**
 * UniMate Switch — on/off toggle.
 */
function Switch({
  checked = false,
  onChange,
  disabled = false,
  label = null,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      width: 46,
      height: 28,
      borderRadius: 'var(--radius-pill)',
      flex: 'none',
      background: checked ? 'var(--brand)' : 'var(--ink-300)',
      position: 'relative',
      transition: 'background var(--dur-base) var(--ease-standard)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 3,
      left: checked ? 21 : 3,
      width: 22,
      height: 22,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: 'var(--shadow-sm)',
      transition: 'left var(--dur-base) var(--ease-emphasized)'
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      color: 'var(--text-body)'
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/TabBar.jsx
try { (() => {
/**
 * UniMate TabBar — bottom mobile navigation.
 * items: { key, label, icon } where icon is one of the built-in names.
 */
function TabBar({
  items = [],
  active,
  onChange,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'stretch',
      justifyContent: 'space-around',
      height: 'var(--tabbar-h)',
      background: 'var(--surface-card)',
      borderTop: '1px solid var(--border-default)',
      paddingBottom: 'env(safe-area-inset-bottom, 0)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, items.map(it => {
    const on = it.key === active;
    const Ico = TAB_ICONS[it.icon] || TAB_ICONS.home;
    return /*#__PURE__*/React.createElement("button", {
      key: it.key,
      onClick: () => onChange && onChange(it.key),
      style: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: '6px 0',
        color: on ? 'var(--brand)' : 'var(--text-faint)',
        transition: 'color var(--dur-fast)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement(Ico, {
      filled: on
    }), it.badge && /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        top: -3,
        right: -5,
        minWidth: 7,
        height: 7,
        borderRadius: 999,
        background: 'var(--accent)'
      }
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: on ? 700 : 600,
        letterSpacing: '0.01em'
      }
    }, it.label));
  }));
}
const P = filled => ({
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: filled ? 'currentColor' : 'none',
  stroke: 'currentColor',
  strokeWidth: filled ? 0 : 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
});
const TAB_ICONS = {
  home: ({
    filled
  }) => /*#__PURE__*/React.createElement("svg", P(filled), /*#__PURE__*/React.createElement("path", {
    d: "M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"
  })),
  search: ({
    filled
  }) => /*#__PURE__*/React.createElement("svg", P(false), /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "7"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "21",
    y1: "21",
    x2: "16.65",
    y2: "16.65"
  })),
  packs: ({
    filled
  }) => /*#__PURE__*/React.createElement("svg", P(filled), /*#__PURE__*/React.createElement("path", {
    d: "M3 7l9-4 9 4-9 4-9-4z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 7v10l9 4 9-4V7",
    fill: filled ? 'currentColor' : 'none'
  })),
  journey: ({
    filled
  }) => /*#__PURE__*/React.createElement("svg", P(false), /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "6",
    r: "2.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "18",
    r: "2.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6 8.5v7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M18 6h-5a3 3 0 0 0-3 3v6"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "18",
    cy: "6",
    r: "2.5"
  })),
  profile: ({
    filled
  }) => /*#__PURE__*/React.createElement("svg", P(filled), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "8",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 20c0-4 4-6 8-6s8 2 8 6",
    fill: filled ? 'currentColor' : 'none'
  }))
};
Object.assign(__ds_scope, { TabBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TabBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Timeline.jsx
try { (() => {
/**
 * UniMate Timeline — the logistics journey tracker.
 * Vertical stepper: Paiement → École → Logement → Arrivée.
 * Each step: { title, caption, status: 'done'|'active'|'upcoming', meta }.
 */
function Timeline({
  steps = [],
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, steps.map((s, i) => {
    const last = i === steps.length - 1;
    const status = s.status || 'upcoming';
    const color = status === 'done' ? 'var(--success)' : status === 'active' ? 'var(--accent)' : 'var(--ink-300)';
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'flex',
        gap: 14,
        minHeight: last ? 'auto' : 64
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 32,
        height: 32,
        borderRadius: '50%',
        flex: 'none',
        background: status === 'upcoming' ? 'var(--surface-card)' : color,
        border: status === 'upcoming' ? '2px solid var(--border-strong)' : `2px solid ${color}`,
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: status === 'active' ? '0 0 0 4px var(--orange-100)' : 'none',
        transition: 'all var(--dur-base)'
      }
    }, status === 'done' ? /*#__PURE__*/React.createElement("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "#fff",
      strokeWidth: "3",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, /*#__PURE__*/React.createElement("polyline", {
      points: "20 6 9 17 4 12"
    })) : status === 'active' ? /*#__PURE__*/React.createElement("span", {
      style: {
        width: 8,
        height: 8,
        borderRadius: '50%',
        background: '#fff'
      }
    }) : /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        fontWeight: 700,
        color: 'var(--text-faint)'
      }
    }, i + 1)), !last && /*#__PURE__*/React.createElement("span", {
      style: {
        width: 2,
        flex: 1,
        background: status === 'done' ? 'var(--success)' : 'var(--border-default)',
        marginTop: 2,
        marginBottom: 2,
        borderRadius: 2
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        paddingBottom: last ? 0 : 18,
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: 8,
        alignItems: 'baseline'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 15,
        fontWeight: 700,
        color: status === 'upcoming' ? 'var(--text-muted)' : 'var(--text-strong)'
      }
    }, s.title), s.meta && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        color: status === 'active' ? 'var(--accent)' : 'var(--text-faint)',
        fontWeight: 600,
        flex: 'none'
      }
    }, s.meta)), s.caption && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: 'var(--text-muted)',
        marginTop: 2,
        lineHeight: 1.4
      }
    }, s.caption)));
  }));
}
Object.assign(__ds_scope, { Timeline });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Timeline.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile_app/HomeScreen.jsx
try { (() => {
// UniMate — Home / Budget simulator
function HomeScreen({
  go
}) {
  const {
    Money,
    SectionLabel,
    Icon
  } = window.UMHelpers;
  const {
    Button,
    TrustCallout,
    Badge
  } = window.UniMateDesignSystem_1d1df5;
  const [budget, setBudget] = React.useState(2400);
  const [months, setMonths] = React.useState(3);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--grad-hero)',
      padding: '14px 20px 26px',
      color: '#fff',
      borderBottomLeftRadius: 26,
      borderBottomRightRadius: 26
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 40
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-unimate.png",
    alt: "UniMate",
    style: {
      height: 26,
      filter: 'brightness(0) invert(1)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bell",
    size: 22,
    color: "#fff"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -1,
      right: -1,
      width: 7,
      height: 7,
      borderRadius: 999,
      background: 'var(--accent)'
    }
  }))), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 26,
      fontWeight: 800,
      letterSpacing: '-0.02em',
      lineHeight: 1.15,
      marginTop: 18
    }
  }, "\xC9tudie l'anglais \xE0 Accra,", /*#__PURE__*/React.createElement("br", null), "en toute s\xE9curit\xE9."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      opacity: 0.85,
      marginTop: 8
    }
  }, "On trouve l'\xE9cole et le logement qui rentrent dans ton budget.")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px',
      marginTop: -16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-xl)',
      boxShadow: 'var(--shadow-lg)',
      padding: 20,
      border: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "Simule ton budget"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 6,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(Money, {
    amount: budget,
    size: 40
  })), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "1200",
    max: "6000",
    step: "100",
    value: budget,
    onChange: e => setBudget(+e.target.value),
    style: {
      width: '100%',
      marginTop: 14,
      accentColor: 'var(--accent)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 11,
      color: 'var(--text-faint)',
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement("span", null, "1 200"), /*#__PURE__*/React.createElement("span", null, "6 000 GHS")), /*#__PURE__*/React.createElement(SectionLabel, {
    style: {
      marginTop: 18
    }
  }, "Dur\xE9e du s\xE9jour"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 10
    }
  }, [3, 6, 12].map(m => /*#__PURE__*/React.createElement("button", {
    key: m,
    onClick: () => setMonths(m),
    style: {
      flex: 1,
      height: 44,
      borderRadius: 'var(--radius-md)',
      cursor: 'pointer',
      fontWeight: 700,
      fontSize: 14,
      fontFamily: 'var(--font-sans)',
      border: months === m ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)',
      background: months === m ? 'var(--brand-subtle)' : 'var(--surface-card)',
      color: months === m ? 'var(--brand)' : 'var(--text-muted)'
    }
  }, m, " mois"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "lg",
    block: true,
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrowR",
      size: 20,
      color: "#fff"
    }),
    onClick: () => go('packs')
  }, "Trouve ton pack")))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '22px 16px 8px'
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, {
    style: {
      marginBottom: 12
    }
  }, "Pourquoi UniMate"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(TrustCallout, {
    icon: "refund",
    title: "Garantie visa 100 %",
    emphasis: true
  }, "Refus de visa = remboursement int\xE9gral, sans condition."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(TrustCallout, {
    icon: "lock",
    variant: "tile",
    title: "Caution en s\xE9questre"
  }, "Jamais vers\xE9e au propri\xE9taire."), /*#__PURE__*/React.createElement(TrustCallout, {
    icon: "support",
    variant: "tile",
    title: "\xC9quipe 24/7"
  }, "Bilingue, \xE0 Accra.")))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "brand",
    dot: true
  }, "\xC9coles certifi\xE9es GTEC"), /*#__PURE__*/React.createElement(Badge, {
    tone: "success",
    dot: true
  }, "Logements v\xE9rifi\xE9s sur place"))));
}
window.HomeScreen = HomeScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile_app/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile_app/JourneyScreen.jsx
try { (() => {
// UniMate — Journey tracking (logistics timeline + documents + buddy)
function JourneyScreen({
  go
}) {
  const {
    SectionLabel,
    Icon
  } = window.UMHelpers;
  const {
    Timeline,
    Avatar,
    Badge,
    Banner,
    Button
  } = window.UniMateDesignSystem_1d1df5;
  const docs = [{
    name: "Lettre d'admission",
    ready: true
  }, {
    name: 'Preuve de logement',
    ready: true
  }, {
    name: 'Reçu de paiement',
    ready: true
  }, {
    name: 'Confirmation de visa',
    ready: false
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--grad-hero)',
      color: '#fff',
      padding: '16px 20px 22px',
      borderBottomLeftRadius: 26,
      borderBottomRightRadius: 26
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      opacity: 0.85,
      fontWeight: 600,
      letterSpacing: '0.04em'
    }
  }, "TON PARCOURS"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 22,
      fontWeight: 800,
      letterSpacing: '-0.01em',
      marginTop: 4
    }
  }, "Tout avance bien \uD83C\uDF89"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      opacity: 0.85,
      marginTop: 4
    }
  }, "Accra Language Centre \xB7 d\xE9part dans 21 jours")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 16px'
    }
  }, /*#__PURE__*/React.createElement(Banner, {
    tone: "success",
    title: "Paiement re\xE7u",
    style: {
      marginBottom: 16
    }
  }, "Le paiement de ton sponsor a \xE9t\xE9 confirm\xE9. Re\xE7u envoy\xE9 par WhatsApp."), /*#__PURE__*/React.createElement(SectionLabel, {
    style: {
      marginBottom: 14
    }
  }, "Suivi logistique"), /*#__PURE__*/React.createElement(Timeline, {
    steps: [{
      title: 'Paiement confirmé',
      caption: 'Réglé par le sponsor · reçu envoyé',
      status: 'done',
      meta: '12 mai'
    }, {
      title: 'École confirmée',
      caption: 'Accra Language Centre · inscription validée',
      status: 'done',
      meta: '14 mai'
    }, {
      title: 'Logement réservé',
      caption: 'Chambre vérifiée · East Legon',
      status: 'active',
      meta: "Aujourd'hui"
    }, {
      title: 'Arrivée & accueil',
      caption: 'Chauffeur dédié à l\'aéroport + Buddy',
      status: 'upcoming'
    }]
  }), /*#__PURE__*/React.createElement(SectionLabel, {
    style: {
      margin: '22px 0 12px'
    }
  }, "Tes documents"), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      overflow: 'hidden'
    }
  }, docs.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: d.name,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '13px 14px',
      borderTop: i ? '1px solid var(--border-subtle)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 'var(--radius-sm)',
      background: d.ready ? 'var(--success-surface)' : 'var(--surface-sunken)',
      color: d.ready ? 'var(--success)' : 'var(--text-faint)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "doc",
    size: 18,
    color: d.ready ? 'var(--success)' : 'var(--text-faint)'
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 14.5,
      fontWeight: 600,
      color: d.ready ? 'var(--text-strong)' : 'var(--text-faint)'
    }
  }, d.name), d.ready ? /*#__PURE__*/React.createElement("button", {
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      color: 'var(--brand)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "download",
    size: 20,
    color: "var(--brand)"
  })) : /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral",
    size: "sm"
  }, "En attente")))), /*#__PURE__*/React.createElement(SectionLabel, {
    style: {
      margin: '22px 0 12px'
    }
  }, "Ton accompagnement \xE0 Accra"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      padding: 14
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Kwame Boateng",
    size: "lg",
    status: "online",
    ring: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, "Kwame \xB7 ton Buddy"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)'
    }
  }, "Bilingue FR/EN \xB7 r\xE9pond en 5 min")), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "whatsapp",
      size: 16,
      color: "var(--brand)"
    })
  }, "\xC9crire")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 'var(--radius-md)',
      background: 'var(--brand-subtle)',
      color: 'var(--brand)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "car",
    size: 24,
    color: "var(--brand)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, "Accueil \xE0 l'a\xE9roport"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)'
    }
  }, "Chauffeur d\xE9di\xE9 \xB7 d\xE9tails 48h avant")), /*#__PURE__*/React.createElement(Badge, {
    tone: "trust",
    dot: true
  }, "Inclus")))));
}
window.JourneyScreen = JourneyScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile_app/JourneyScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile_app/PackDetailScreen.jsx
try { (() => {
// UniMate — Pack detail / checkout (pay yourself or via sponsor)
function PackDetailScreen({
  go,
  pack
}) {
  const {
    Money,
    SectionLabel,
    Photo,
    Icon
  } = window.UMHelpers;
  const {
    Button,
    Badge,
    TrustCallout
  } = window.UniMateDesignSystem_1d1df5;
  const p = pack || window.UM_PACKS[0];
  const lines = [{
    k: "Frais de scolarité (3 mois)",
    v: 1450
  }, {
    k: 'Logement vérifié (3 mois)',
    v: 750
  }, {
    k: 'Accueil aéroport + Buddy',
    v: 200
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 120
    }
  }, /*#__PURE__*/React.createElement(Photo, {
    label: "\uD83C\uDFA5 Home tour \xB7 0:48",
    h: 230,
    tone: p.tone,
    radius: "0"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => go('packs'),
    style: {
      position: 'absolute',
      left: 14,
      top: 14,
      width: 38,
      height: 38,
      borderRadius: 999,
      border: 'none',
      background: 'rgba(255,255,255,0.92)',
      boxShadow: 'var(--shadow-sm)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevL",
    size: 22,
    color: "var(--text-strong)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 14,
      top: 14,
      display: 'flex',
      gap: 6
    }
  }, p.tags.map(t => /*#__PURE__*/React.createElement(Badge, {
    key: t,
    tone: t === 'GTEC' ? 'solid' : 'neutral',
    size: "sm"
  }, t)))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 16px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 21,
      fontWeight: 800,
      letterSpacing: '-0.01em',
      color: 'var(--text-strong)'
    }
  }, p.school), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      marginTop: 4,
      color: 'var(--text-muted)',
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "pin",
    size: 16,
    color: "var(--text-muted)"
  }), " ", p.housing, " \xB7 ", p.area)), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 3,
      fontWeight: 800,
      color: 'var(--text-strong)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "star",
    size: 16,
    color: "var(--orange-400)"
  }), " ", p.rating)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 14
    }
  }, [['walk', p.dist], ['school', 'Cours IELTS'], ['wifi', 'Wi-Fi inclus']].map(([ic, tx]) => /*#__PURE__*/React.createElement("div", {
    key: tx,
    style: {
      flex: 1,
      background: 'var(--surface-sunken)',
      borderRadius: 'var(--radius-md)',
      padding: '10px 8px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 20,
    color: "var(--brand)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      fontWeight: 600,
      color: 'var(--text-body)',
      marginTop: 4
    }
  }, tx)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, {
    style: {
      marginBottom: 8
    }
  }, "S\xE9curit\xE9"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(TrustCallout, {
    icon: "lock",
    title: "Caution conserv\xE9e en s\xE9questre"
  }, "Ta caution est bloqu\xE9e par UniMate, jamais vers\xE9e directement au propri\xE9taire."), /*#__PURE__*/React.createElement(TrustCallout, {
    icon: "refund",
    title: "Garantie visa 100 %",
    emphasis: true
  }, "Refus de visa = remboursement int\xE9gral."))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, {
    style: {
      marginBottom: 8
    }
  }, "D\xE9tail du prix"), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      padding: 14,
      boxShadow: 'var(--shadow-sm)'
    }
  }, lines.map(l => /*#__PURE__*/React.createElement("div", {
    key: l.k,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '7px 0',
      fontSize: 14,
      color: 'var(--text-body)'
    }
  }, /*#__PURE__*/React.createElement("span", null, l.k), /*#__PURE__*/React.createElement("span", {
    className: "u-amount",
    style: {
      fontWeight: 600
    }
  }, String(l.v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u2009'), " GHS"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 8,
      paddingTop: 12,
      borderTop: '1px solid var(--border-default)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, "Total tout compris"), /*#__PURE__*/React.createElement(Money, {
    amount: p.total,
    size: 22
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      background: 'var(--surface-card)',
      borderTop: '1px solid var(--border-default)',
      padding: '12px 16px calc(12px + env(safe-area-inset-bottom,0))',
      boxShadow: '0 -8px 24px rgba(14,23,38,0.08)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg",
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "whatsapp",
      size: 18,
      color: "var(--brand)"
    }),
    onClick: () => go('journey'),
    style: {
      flex: 1
    }
  }, "Faire payer un proche"), /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "lg",
    onClick: () => go('journey'),
    style: {
      flex: 1
    }
  }, "Payer maintenant"))));
}
window.PackDetailScreen = PackDetailScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile_app/PackDetailScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile_app/PacksScreen.jsx
try { (() => {
// UniMate — Packs results (École + Logement that fit the budget)
const UM_PACKS = [{
  id: 'p1',
  school: 'Accra Language Centre',
  area: 'East Legon',
  housing: 'Chambre privée vérifiée',
  dist: '8 min à pied',
  rating: 4.8,
  total: 2400,
  tone: 'warm',
  tags: ['GTEC', 'IELTS']
}, {
  id: 'p2',
  school: 'Ghana English Academy',
  area: 'Osu',
  housing: 'Studio meublé',
  dist: '12 min en tro-tro',
  rating: 4.6,
  total: 2750,
  tone: 'blue',
  tags: ['GTEC', 'TOEFL']
}, {
  id: 'p3',
  school: 'West Coast Institute',
  area: 'Cantonments',
  housing: 'Colocation (2 pers.)',
  dist: '5 min à pied',
  rating: 4.9,
  total: 2150,
  tone: 'green',
  tags: ['GTEC']
}];
function PackCard({
  pack,
  go
}) {
  const {
    Money,
    Icon
  } = window.UMHelpers;
  const {
    Badge
  } = window.UniMateDesignSystem_1d1df5;
  return /*#__PURE__*/React.createElement("div", {
    onClick: () => go('detail', pack),
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-md)',
      border: '1px solid var(--border-subtle)',
      overflow: 'hidden',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 130,
      background: pack.tone === 'warm' ? 'linear-gradient(135deg,#ffe7d1,#fdcba3)' : pack.tone === 'green' ? 'linear-gradient(135deg,#dcf3e7,#bfe9d2)' : 'linear-gradient(135deg,#dbe6ff,#c3d2f8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "image",
    size: 30,
    color: "rgba(14,60,158,0.3)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 10,
      top: 10,
      display: 'flex',
      gap: 6
    }
  }, pack.tags.map(t => /*#__PURE__*/React.createElement(Badge, {
    key: t,
    tone: t === 'GTEC' ? 'brand' : 'neutral',
    size: "sm"
  }, t))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 10,
      top: 10,
      display: 'flex',
      alignItems: 'center',
      gap: 3,
      background: 'rgba(14,23,38,0.55)',
      color: '#fff',
      padding: '4px 8px',
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 700
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "star",
    size: 13,
    color: "var(--orange-400)"
  }), " ", pack.rating), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 10,
      bottom: 10,
      fontSize: 11,
      fontWeight: 700,
      color: '#fff',
      background: 'rgba(14,23,38,0.55)',
      padding: '4px 9px',
      borderRadius: 999
    }
  }, "\uD83C\uDFA5 Home tour \xB7 0:48")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, pack.school), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)',
      marginTop: 2
    }
  }, pack.housing, " \xB7 ", pack.area))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      marginTop: 8,
      color: 'var(--text-muted)',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "walk",
    size: 16,
    color: "var(--text-muted)"
  }), " ", pack.dist), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      marginTop: 12,
      paddingTop: 12,
      borderTop: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-faint)',
      fontWeight: 600
    }
  }, "Total \xB7 tout compris"), /*#__PURE__*/React.createElement(Money, {
    amount: pack.total,
    size: 22
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 3,
      color: 'var(--brand)',
      fontWeight: 700,
      fontSize: 13
    }
  }, "Voir ", /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 16,
    color: "var(--brand)"
  })))));
}
function PacksScreen({
  go
}) {
  const {
    SectionLabel,
    Icon
  } = window.UMHelpers;
  const {
    Badge
  } = window.UniMateDesignSystem_1d1df5;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 5,
      background: 'var(--surface-card)',
      borderBottom: '1px solid var(--border-subtle)',
      padding: '12px 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => go('home'),
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      padding: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevL",
    size: 24,
    color: "var(--text-strong)"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, "Packs dans ton budget"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, "2 400 GHS \xB7 3 mois")))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 16px 0',
      display: 'flex',
      gap: 8,
      overflowX: 'auto'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "solid"
  }, "Tous"), /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral"
  }, "Le moins cher"), /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral"
  }, "Le plus proche"), /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral"
  }, "Mieux not\xE9")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "3 packs parfaits trouv\xE9s"), UM_PACKS.map(p => /*#__PURE__*/React.createElement(PackCard, {
    key: p.id,
    pack: p,
    go: go
  }))));
}
window.PacksScreen = PacksScreen;
window.UM_PACKS = UM_PACKS;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile_app/PacksScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile_app/helpers.jsx
try { (() => {
// UniMate UI kit — shared helpers & Lucide-style line icons
const {
  useState
} = React;

// Thin-space thousands + tabular money
function Money({
  amount,
  currency = 'GHS',
  size = 28,
  color = 'var(--text-strong)'
}) {
  const s = String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, '\u2009');
  return /*#__PURE__*/React.createElement("span", {
    className: "u-amount",
    style: {
      fontWeight: 800,
      fontSize: size,
      letterSpacing: '-0.02em',
      color
    }
  }, s, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: size * 0.5,
      fontWeight: 700,
      marginLeft: 4,
      color: 'var(--text-muted)'
    }
  }, currency));
}
function SectionLabel({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 800,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'var(--text-faint)',
      ...style
    }
  }, children);
}

// Photo placeholder that reads as an intentional product photo area
function Photo({
  label,
  h = 180,
  tone = 'blue',
  radius = 'var(--radius-lg)',
  children,
  style
}) {
  const tones = {
    blue: 'linear-gradient(135deg,#dbe6ff,#c3d2f8)',
    warm: 'linear-gradient(135deg,#ffe7d1,#fdcba3)',
    slate: 'linear-gradient(135deg,#e9edf3,#d7deea)',
    green: 'linear-gradient(135deg,#dcf3e7,#bfe9d2)'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: h,
      borderRadius: radius,
      overflow: 'hidden',
      background: tones[tone] || tones.blue,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "image",
    size: 34,
    color: "rgba(14,60,158,0.35)",
    stroke: 2
  }), label && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 10,
      bottom: 10,
      fontSize: 11,
      fontWeight: 700,
      color: '#fff',
      background: 'rgba(14,23,38,0.55)',
      padding: '4px 9px',
      borderRadius: 999,
      backdropFilter: 'blur(4px)'
    }
  }, label), children);
}
const ICONS = {
  image: 'M3 3h18v18H3z|M3 15l5-5 4 4 3-3 6 6|M8.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3',
  // custom below
  pin: 'M12 21s7-6.5 7-11a7 7 0 1 0-14 0c0 4.5 7 11 7 11z|circle:12,10,2.5',
  walk: 'M13 4a1 1 0 1 0 0 2 1 1 0 0 0 0-2|M11 8l-2 5 3 2 1 5|M9 13l-3 1|M14 11l3 1',
  school: 'M3 9l9-5 9 5-9 5-9-5z|M7 11v5c0 1 2 2 5 2s5-1 5-2v-5',
  clock: 'circle:12,12,9|M12 7v5l3 2',
  star: 'M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9 6.7 19.6l1-5.8L3.5 9.7l5.9-.9z',
  chevR: 'M9 6l6 6-6 6',
  chevL: 'M15 6l-6 6 6 6',
  doc: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z|M14 3v6h6|M8 13h8|M8 17h6',
  download: 'M12 3v12|M7 11l5 4 5-4|M5 21h14',
  wifi: 'M5 12a10 10 0 0 1 14 0|M8.5 15.5a5 5 0 0 1 7 0|circle:12,19,0.6',
  whatsapp: 'M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z|M8.5 9c0 4 3 6.5 6 7|',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z|M9 12l2 2 4-4',
  arrowR: 'M5 12h14|M13 6l6 6-6 6',
  check: 'M20 6L9 17l-5-5',
  bell: 'M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9|M13.7 21a2 2 0 0 1-3.4 0',
  car: 'M5 13l1.5-4.5A2 2 0 0 1 8.4 7h7.2a2 2 0 0 1 1.9 1.5L19 13v5h-2v-2H7v2H5z|circle:7.5,16,1.2|circle:16.5,16,1.2'
};
function Icon({
  name,
  size = 22,
  color = 'currentColor',
  stroke = 2
}) {
  const spec = ICONS[name];
  if (!spec) return null;
  if (name === 'image') {
    return /*#__PURE__*/React.createElement("svg", {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: color,
      strokeWidth: stroke,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, /*#__PURE__*/React.createElement("rect", {
      x: "3",
      y: "3",
      width: "18",
      height: "18",
      rx: "2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "8.5",
      cy: "8.5",
      r: "1.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M21 15l-5-5L5 21"
    }));
  }
  const parts = spec.split('|').filter(Boolean);
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, parts.map((p, i) => {
    if (p.startsWith('circle:')) {
      const [cx, cy, r] = p.slice(7).split(',');
      return /*#__PURE__*/React.createElement("circle", {
        key: i,
        cx: cx,
        cy: cy,
        r: r,
        fill: r < 1.5 ? color : 'none'
      });
    }
    return /*#__PURE__*/React.createElement("path", {
      key: i,
      d: p
    });
  }));
}
window.UMHelpers = {
  Money,
  SectionLabel,
  Photo,
  Icon
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile_app/helpers.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Banner = __ds_scope.Banner;

__ds_ns.TrustCallout = __ds_scope.TrustCallout;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.TabBar = __ds_scope.TabBar;

__ds_ns.Timeline = __ds_scope.Timeline;

})();
