// ============================================================
// UniMate — enrollment state (front-only, localStorage).
// Threads the student's choice (school, duration, housings of
// interest, payment status) across the tunnel and into the
// dashboard, with no backend. The tunnel also passes context via
// the URL, so this is a convenience mirror for the dashboard.
// ============================================================

'use client';

export interface Enrollment {
  schoolSlug: string;
  months: number;
  /** Slugs of housings the student flagged as interesting. */
  housingSlugs: string[];
  paid: boolean;
  reference?: string;
}

const KEY = 'unimate.enrollment';

export function getEnrollment(): Enrollment | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Enrollment) : null;
  } catch {
    return null;
  }
}

export function setEnrollment(next: Partial<Enrollment>): Enrollment {
  const current = getEnrollment() ?? { schoolSlug: '', months: 3, housingSlugs: [], paid: false };
  const merged: Enrollment = { ...current, ...next };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(merged));
  } catch {
    /* ignore */
  }
  return merged;
}

export function clearEnrollment(): void {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
