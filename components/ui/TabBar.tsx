'use client';

import type { CSSProperties } from 'react';
import { Home, Search, Package, Route, User, type LucideIcon } from 'lucide-react';

export type TabIconName = 'home' | 'search' | 'packs' | 'journey' | 'profile';

export interface TabItem {
  key: string;
  label: string;
  icon: TabIconName;
  badge?: boolean;
}

export interface TabBarProps {
  items?: TabItem[];
  active?: string;
  onChange?: (key: string) => void;
  style?: CSSProperties;
}

const TAB_ICONS: Record<TabIconName, LucideIcon> = {
  home: Home,
  search: Search,
  packs: Package,
  journey: Route,
  profile: User,
};

export function TabBar({ items = [], active, onChange, style = {} }: TabBarProps) {
  return (
    <nav
      style={{
        display: 'flex',
        alignItems: 'stretch',
        justifyContent: 'space-around',
        height: 'var(--tabbar-h)',
        background: 'var(--surface-card)',
        borderTop: '1px solid var(--border-default)',
        paddingBottom: 'env(safe-area-inset-bottom, 0)',
        fontFamily: 'var(--font-sans)',
        ...style,
      }}
    >
      {items.map((it) => {
        const on = it.key === active;
        const Glyph = TAB_ICONS[it.icon];
        return (
          <button
            key={it.key}
            onClick={() => onChange?.(it.key)}
            aria-current={on ? 'page' : undefined}
            style={{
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
              transition: 'color var(--dur-fast)',
            }}
          >
            <span style={{ display: 'flex', position: 'relative' }}>
              <Glyph size={24} strokeWidth={2} fill={on ? 'currentColor' : 'none'} aria-hidden />
              {it.badge && (
                <span style={{ position: 'absolute', top: -3, right: -5, minWidth: 7, height: 7, borderRadius: 999, background: 'var(--accent)' }} />
              )}
            </span>
            <span style={{ fontSize: 11, fontWeight: on ? 700 : 600, letterSpacing: '0.01em' }}>{it.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
