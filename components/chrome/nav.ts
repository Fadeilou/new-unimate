// Shared navigation config for the site chrome.
export interface NavLink {
  key: string;
  href: string;
}

// Desktop top-nav (horizontal).
export const PRIMARY_NAV: NavLink[] = [
  { key: 'home', href: '/' },
  { key: 'schools', href: '/ecoles' },
  { key: 'housings', href: '/logements' },
  { key: 'guarantees', href: '/garanties' },
  { key: 'guides', href: '/guides' },
];

// Mobile drawer (fuller list).
export const DRAWER_NAV: NavLink[] = [
  { key: 'home', href: '/' },
  { key: 'simulator', href: '/simulateur' },
  { key: 'schools', href: '/ecoles' },
  { key: 'housings', href: '/logements' },
  { key: 'guarantees', href: '/garanties' },
  { key: 'reviews', href: '/avis' },
  { key: 'referral', href: '/parrainage' },
  { key: 'guides', href: '/guides' },
  { key: 'space', href: '/espace' },
  { key: 'profile', href: '/profil' },
];

// Connected student area (sidebar + mobile horizontal nav).
export interface AppNav {
  key: string;
  href: string;
  icon: 'home' | 'doc' | 'chat' | 'plane' | 'user';
  labelKey: string;
}

export const APP_NAV: AppNav[] = [
  { key: 'dashboard', href: '/espace', icon: 'home', labelKey: 'dashboard' },
  { key: 'documents', href: '/espace/documents', icon: 'doc', labelKey: 'documents' },
  { key: 'buddy', href: '/espace/buddy', icon: 'chat', labelKey: 'buddy' },
  { key: 'pickup', href: '/espace/accueil-aeroport', icon: 'plane', labelKey: 'pickup' },
  { key: 'profile', href: '/profil', icon: 'user', labelKey: 'profile' },
];
