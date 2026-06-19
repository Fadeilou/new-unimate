// ============================================================
// UniMate — budget simulator.
// Given a total budget and a duration (months), it breaks the
// budget down per school and pairs each affordable school with the
// nearby housings the remaining budget can cover. Output is a list
// of viable school → housing pairings (each school with ≥1 housing
// that fits). No prices are required on the result cards — the
// engine just surfaces the schools and the housings that fit.
// ============================================================

import { SCHOOLS, HOUSINGS } from './catalog';
import { quoteRegistration, type RegistrationQuote } from './catalog/fees';
import type { Housing, School } from './catalog/types';

export interface SimInput {
  budget: number; // GHS total
  months: number;
}

export interface AffordableHousing {
  housing: Housing;
  distanceMin: number;
  distanceLabel: string;
  totalRent: number; // rent over the period
  /** True when it leaves comfortable headroom (≥10% of budget). */
  comfortable: boolean;
}

export interface SimResult {
  school: School;
  quote: RegistrationQuote;
  /** tuition + school registration + UniMate fee over the period. */
  schoolCost: number;
  /** budget left for housing after the school cost. */
  remainingForHousing: number;
  housings: AffordableHousing[];
  /** cheapest viable monthly all-in (school/months + cheapest rent). */
  fromMonthly: number;
}

function schoolCostFor(school: School, months: number): { cost: number; quote: RegistrationQuote } {
  const quote = quoteRegistration(school, months);
  // Total a student must budget for the school side over the period:
  // tuition for the period + the school's registration + UniMate's fee.
  const cost = quote.tuitionEstimate + quote.schoolRegistration + quote.uniMateFee;
  return { cost, quote };
}

/**
 * Run the budget simulation. Returns viable school→housing pairings,
 * sorted by how many housings fit (more choice first), then rating.
 */
export function runSimulation({ budget, months }: SimInput): SimResult[] {
  const results: SimResult[] = [];

  for (const school of SCHOOLS) {
    const { cost, quote } = schoolCostFor(school, months);
    const remaining = budget - cost;
    if (remaining <= 0) continue; // can't even afford the school side

    const linked = HOUSINGS.flatMap((h) => {
      const link = h.schools.find((l) => l.schoolId === school.id);
      if (!link) return [];
      const totalRent = h.monthlyRent * months;
      if (totalRent > remaining) return [];
      return [
        {
          housing: h,
          distanceMin: link.distanceMin,
          distanceLabel: link.distanceLabel,
          totalRent,
          comfortable: remaining - totalRent >= budget * 0.1,
        } satisfies AffordableHousing,
      ];
    });

    if (linked.length === 0) continue; // no viable pair → skip

    linked.sort((a, b) => a.totalRent - b.totalRent || a.distanceMin - b.distanceMin);
    const cheapestRent = linked[0]!.housing.monthlyRent;

    results.push({
      school,
      quote,
      schoolCost: cost,
      remainingForHousing: remaining,
      housings: linked,
      fromMonthly: Math.round(cost / months + cheapestRent),
    });
  }

  return results.sort(
    (a, b) => b.housings.length - a.housings.length || b.school.rating - a.school.rating,
  );
}

/** How many viable pairings exist for a budget — used for the live preview. */
export function countViablePairings(input: SimInput): number {
  return runSimulation(input).length;
}
