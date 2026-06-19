// ============================================================
// UniMate — API abstraction. All data is in-memory demo data;
// these async functions simulate network latency and a payment
// failure so the UI states (loading / success / empty / error)
// are exercised. Swap the bodies for real fetch() calls later
// without touching the screens.
// ============================================================

import { PACKS, getPack, type Pack } from './data';

/** Toggle to force the packs list into an error state on load. */
export const SIMULATE_PACKS_ERROR = false;

/** Toggle to force payments to fail (demo of the danger Banner). */
export const SIMULATE_PAYMENT_FAILURE = false;

const PACKS_LATENCY_MS = 1100;
const PAYMENT_LATENCY_MS = 1700;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface PackQuery {
  /** Max total budget (GHS). */
  budget?: number;
  months?: number;
  city?: string;
  forceEmpty?: boolean;
  forceError?: boolean;
}

/** Fetch packs that fit the query. Simulates latency + optional error. */
export async function fetchPacks(query: PackQuery = {}): Promise<Pack[]> {
  await delay(PACKS_LATENCY_MS);
  if (query.forceError || SIMULATE_PACKS_ERROR) {
    throw new Error('NETWORK');
  }
  if (query.forceEmpty) return [];
  const budget = query.budget ?? Infinity;
  return PACKS.filter((p) => p.total <= budget);
}

/** Fetch a single pack by id (falls back to the first pack). */
export async function fetchPack(id?: string | null): Promise<Pack> {
  await delay(300);
  return getPack(id);
}

export interface PaymentResult {
  ok: boolean;
  reference?: string;
  error?: string;
}

/** Process a payment. Simulates latency + optional failure flag. */
export async function processPayment(opts: { forceError?: boolean } = {}): Promise<PaymentResult> {
  await delay(PAYMENT_LATENCY_MS);
  if (opts.forceError || SIMULATE_PAYMENT_FAILURE) {
    return { ok: false, error: 'DECLINED' };
  }
  return { ok: true, reference: 'UM-2026-0481' };
}

/** Send a sponsor payment link (WhatsApp). Simulated. */
export async function sendSponsorLink(_opts: { name: string; phone: string }): Promise<{ ok: boolean }> {
  await delay(600);
  return { ok: true };
}
