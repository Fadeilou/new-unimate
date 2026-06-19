// UniMate — catalog access. Data lives in schools.ts / housings.ts /
// articles.ts; everything else reads it through these helpers so a real
// API can be slotted in later (see lib/api.ts).

import { SCHOOLS } from './schools';
import { HOUSINGS } from './housings';
import { ARTICLES } from './articles';
import type { Housing, School, Article, SchoolLink } from './types';

export { SCHOOLS, HOUSINGS, ARTICLES };
export * from './types';
export * from './fees';

export function getSchool(slugOrId: string): School | undefined {
  return SCHOOLS.find((s) => s.slug === slugOrId || s.id === slugOrId);
}

export function getHousing(slugOrId: string): Housing | undefined {
  return HOUSINGS.find((h) => h.slug === slugOrId || h.id === slugOrId);
}

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

/** Housings linked to a school (nearby), with the link metadata, nearest first. */
export function housingsForSchool(schoolId: string): { housing: Housing; link: SchoolLink }[] {
  return HOUSINGS.flatMap((h) => {
    const link = h.schools.find((l) => l.schoolId === schoolId);
    return link ? [{ housing: h, link }] : [];
  }).sort((a, b) => a.link.distanceMin - b.link.distanceMin);
}

/** Schools a housing is near, with link metadata, nearest first. */
export function schoolsForHousing(housing: Housing): { school: School; link: SchoolLink }[] {
  return housing.schools
    .flatMap((l) => {
      const school = getSchool(l.schoolId);
      return school ? [{ school, link: l }] : [];
    })
    .sort((a, b) => a.link.distanceMin - b.link.distanceMin);
}
