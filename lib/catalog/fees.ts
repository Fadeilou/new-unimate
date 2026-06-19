// ============================================================
// UniMate — service fees. The platform charges a commission that
// depends on the LENGTH of stay and the service tier it covers.
// What the platform collects at checkout = the school's own
// registration fee + the UniMate commission. Tuition (paid to the
// school) and housing rent are NOT collected by the platform yet —
// they are shown as estimates only.
// Edit the tiers below to change pricing (single source).
// ============================================================

import type { School } from './types';

export interface FeeTier {
  id: string;
  /** Inclusive upper bound in months. */
  maxMonths: number;
  label: string;
  /** UniMate commission for this tier (GHS). */
  uniMateFee: number;
  /** What this tier covers. */
  services: string[];
}

// >>> EDIT FEE TIERS HERE <<<
export const FEE_TIERS: FeeTier[] = [
  {
    id: 'discovery',
    maxMonths: 1,
    label: '1 mois',
    uniMateFee: 750,
    services: ['Inscription à l’école', 'Vérification du logement', 'Accueil à l’aéroport'],
  },
  {
    id: 'short',
    maxMonths: 3,
    label: '2 à 3 mois',
    uniMateFee: 1200,
    services: [
      'Inscription à l’école',
      'Logement vérifié + caution en séquestre',
      'Accueil aéroport + Buddy',
      'Suivi du dossier de visa',
    ],
  },
  {
    id: 'mid',
    maxMonths: 6,
    label: '4 à 6 mois',
    uniMateFee: 1800,
    services: [
      'Tout du palier précédent',
      'Accompagnement Buddy prolongé',
      'Assistance administrative sur place',
      'Garantie remboursement visa',
    ],
  },
  {
    id: 'long',
    maxMonths: 12,
    label: '7 à 12 mois',
    uniMateFee: 2500,
    services: [
      'Tout du palier précédent',
      'Renouvellement de séjour assisté',
      'Suivi prioritaire 24/7',
      'Ouverture de compte Mobile Money',
    ],
  },
];

export function feeTierForMonths(months: number): FeeTier {
  return FEE_TIERS.find((t) => months <= t.maxMonths) ?? FEE_TIERS[FEE_TIERS.length - 1]!;
}

export interface RegistrationQuote {
  months: number;
  tier: FeeTier;
  /** School's own registration fee (collected). */
  schoolRegistration: number;
  /** UniMate commission (collected). */
  uniMateFee: number;
  /** Total collected by the platform at checkout. */
  total: number;
  /** Estimated tuition over the period (paid to the school, not collected). */
  tuitionEstimate: number;
}

/** Compute what the student pays UniMate to register at a school. */
export function quoteRegistration(school: School, months: number): RegistrationQuote {
  const tier = feeTierForMonths(months);
  const schoolRegistration = school.registrationFee;
  const uniMateFee = tier.uniMateFee;
  return {
    months,
    tier,
    schoolRegistration,
    uniMateFee,
    total: schoolRegistration + uniMateFee,
    tuitionEstimate: school.monthlyTuition * months,
  };
}
