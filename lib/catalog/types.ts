// ============================================================
// UniMate — domain model.
// Schools and Housings are SEPARATE entities. A housing is linked
// to one or more schools by distance (it sits near them). The
// budget simulator pairs an affordable school with its affordable
// nearby housings for a given budget & duration.
// ============================================================

import type { PhotoTone } from '@/components/ui/Photo';

export interface GalleryItem {
  src: string;
  /** Annotated fallback label shown when the image can't load. */
  keyword: string;
  type: 'photo' | 'video';
}

export interface SchoolProgram {
  name: string;
  /** e.g. "Préparation IELTS", "Anglais général" */
  focus: string;
  /** Typical length, free text. */
  duration: string;
}

export interface School {
  id: string;
  slug: string;
  name: string;
  area: string; // neighbourhood, e.g. "Achimota"
  city: string;
  tagline: string;
  description: string; // rich FR copy
  established?: number;
  /** Monthly tuition for an intensive course (GHS). */
  monthlyTuition: number;
  /** The school's own one-off registration fee (GHS). */
  registrationFee: number;
  programs: SchoolProgram[];
  pedagogy: string;
  values: string[];
  activities: string[];
  highlights: string[];
  accreditation: string[];
  /** Languages of instruction / support. */
  languages: string[];
  rating: number;
  reviews: number;
  tags: string[]; // e.g. ['IELTS','TOEFL','Francophone']
  tone: PhotoTone;
  photo: string; // cover (school-type image)
  gallery: GalleryItem[];
}

export type HousingType =
  | 'Chambre privée'
  | 'Studio meublé'
  | 'Colocation'
  | 'Résidence étudiante'
  | 'Appartement';

export interface SchoolLink {
  schoolId: string;
  distanceMin: number;
  distanceLabel: string;
  mode: 'walk' | 'trotro' | 'car';
}

export interface Housing {
  id: string;
  slug: string;
  name: string;
  type: HousingType;
  area: string;
  city: string;
  description: string;
  /** Monthly rent (GHS). */
  monthlyRent: number;
  amenities: string[];
  capacity: number;
  furnished: boolean;
  rating: number;
  reviews: number;
  verified: boolean;
  tags: string[];
  tone: PhotoTone;
  photo: string; // cover (housing-type image)
  gallery: GalleryItem[];
  /** Schools this housing is near, with distance. */
  schools: SchoolLink[];
}

export interface ArticleSection {
  heading?: string;
  /** Paragraphs of body text. */
  paragraphs: string[];
  /** Optional bullet list after the paragraphs. */
  bullets?: string[];
}

export interface Article {
  slug: string;
  cat: string;
  title: string;
  excerpt: string;
  read: string;
  date: string;
  author: string;
  photo: string;
  tone: PhotoTone;
  sections: ArticleSection[];
}
