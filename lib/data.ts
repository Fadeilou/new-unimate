// ============================================================
// UniMate — in-memory demo data (typed). No backend required.
// Photos use real stock URLs; the Photo component falls back to
// an annotated placeholder (keyword) when offline / blocked.
// ============================================================

import type { PhotoTone } from '@/components/ui/Photo';
import type { IconName } from '@/components/ui/Icon';

const U = 'https://images.unsplash.com/';
const Q = '?auto=format&fit=crop&w=900&q=70';

export interface PhotoSlot {
  src: string;
  keyword: string;
}

export type PhotoKey =
  | 'hero'
  | 'classA'
  | 'classB'
  | 'roomA'
  | 'roomB'
  | 'roomC'
  | 'buddy'
  | 'airport'
  | 'street'
  | 'sponsor'
  | 'parentStudent'
  | 'guideVisa'
  | 'guideBudget'
  | 'guideLife'
  | 'guideHousing';

export const PHOTOS: Record<PhotoKey, PhotoSlot> = {
  hero: { src: U + 'photo-1523240795612-9a054b0db644' + Q, keyword: 'étudiants ouest-africains souriants, Accra' },
  classA: { src: U + 'photo-1571260899304-425eee4c7efc' + Q, keyword: 'salle de classe, école de langue Accra' },
  classB: { src: U + 'photo-1577896851231-70ef18881754' + Q, keyword: "cours d'anglais IELTS, étudiants africains" },
  roomA: { src: U + 'photo-1505693416388-ac5ce068fe85' + Q, keyword: 'chambre meublée vérifiée, East Legon' },
  roomB: { src: U + 'photo-1522708323590-d24dbb6b0267' + Q, keyword: 'studio moderne, Osu' },
  roomC: { src: U + 'photo-1560448204-e02f11c3d0e2' + Q, keyword: 'colocation lumineuse, Cantonments' },
  buddy: { src: U + 'photo-1531384441138-2736e62e0919' + Q, keyword: 'Buddy local bilingue, Accra' },
  airport: { src: U + 'photo-1436491865332-7a61a109cc05' + Q, keyword: 'accueil aéroport Kotoka, chauffeur dédié' },
  street: { src: U + 'photo-1547471080-7cc2caa01a7e' + Q, keyword: 'scène de rue Accra, tro-tro' },
  sponsor: { src: U + 'photo-1543269865-cbf427effbad' + Q, keyword: 'parent / sponsor au téléphone' },
  parentStudent: { src: U + 'photo-1531123897727-8f129e1688ce' + Q, keyword: 'étudiante africaine confiante' },
  guideVisa: { src: U + 'photo-1569098644584-210bcd375b59' + Q, keyword: 'passeport & visa, démarches étudiant' },
  guideBudget: { src: U + 'photo-1554224155-6726b3ff858f' + Q, keyword: 'budget, calcul FCFA / cedi' },
  guideLife: { src: U + 'photo-1518998053901-5348d3961a04' + Q, keyword: 'vie à Accra, quartier Osu' },
  guideHousing: { src: U + 'photo-1502672260266-1c1ef2d93688' + Q, keyword: 'logement étudiant meublé' },
};

export interface Pack {
  id: string;
  school: string;
  area: string;
  city: string;
  housing: string;
  dist: string;
  distMin: number;
  rating: number;
  reviews: number;
  total: number;
  tuition: number;
  rent: number;
  welcome: number;
  tone: PhotoTone;
  tags: string[];
  photo: PhotoKey;
  schoolPhoto: PhotoKey;
}

export const PACKS: Pack[] = [
  { id: 'p1', school: 'Accra Language Centre', area: 'East Legon', city: 'Accra', housing: 'Chambre privée vérifiée', dist: '8 min à pied', distMin: 8, rating: 4.8, reviews: 126, total: 2400, tuition: 1450, rent: 750, welcome: 200, tone: 'warm', tags: ['GTEC', 'IELTS'], photo: 'roomA', schoolPhoto: 'classA' },
  { id: 'p2', school: 'Ghana English Academy', area: 'Osu', city: 'Accra', housing: 'Studio meublé', dist: '12 min en tro-tro', distMin: 12, rating: 4.6, reviews: 89, total: 2750, tuition: 1700, rent: 850, welcome: 200, tone: 'blue', tags: ['GTEC', 'TOEFL'], photo: 'roomB', schoolPhoto: 'classB' },
  { id: 'p3', school: 'West Coast Institute', area: 'Cantonments', city: 'Accra', housing: 'Colocation (2 pers.)', dist: '5 min à pied', distMin: 5, rating: 4.9, reviews: 154, total: 2150, tuition: 1300, rent: 650, welcome: 200, tone: 'green', tags: ['GTEC'], photo: 'roomC', schoolPhoto: 'classA' },
  { id: 'p4', school: 'Madina Study House', area: 'Madina', city: 'Accra', housing: 'Chambre en résidence', dist: '15 min en tro-tro', distMin: 15, rating: 4.5, reviews: 61, total: 1980, tuition: 1250, rent: 560, welcome: 170, tone: 'slate', tags: ['GTEC'], photo: 'roomA', schoolPhoto: 'classB' },
];

export function getPack(id?: string | null): Pack {
  return PACKS.find((p) => p.id === id) ?? PACKS[0]!;
}

export interface Review {
  name: string;
  route: string;
  months: string;
  rating: number;
  text: string;
  date: string;
  photo?: PhotoKey | null;
}

export const REVIEWS: Review[] = [
  { name: 'Awa Diop', route: 'Dakar → Accra', months: '6 mois IELTS', rating: 5, text: "Tout était prêt à mon arrivée : l'école, ma chambre, et Kwame à l'aéroport. Mes parents ont payé depuis Dakar, sans compte.", date: 'mai 2026', photo: 'parentStudent' },
  { name: 'João Mendes', route: 'Bissau → Accra', months: '3 mois anglais', rating: 5, text: 'A caução ficou em garantia, isso tranquilizou a minha família. O Buddy ajudou-me em tudo na primeira semana.', date: 'avr. 2026', photo: null },
  { name: 'Fatou Camara', route: 'Conakry → Accra', months: '6 mois TOEFL', rating: 4, text: "Logement exactement comme sur la vidéo, à 5 min de l'école. Le simulateur de budget m'a évité les mauvaises surprises.", date: 'mars 2026', photo: null },
  { name: 'Ousmane Bâ', route: 'Bamako → Accra', months: '3 mois IELTS', rating: 5, text: 'Le paiement par mon oncle via WhatsApp a tout simplifié. Service sérieux et humain.', date: 'févr. 2026', photo: null },
  { name: 'Adama Traoré', route: 'Abidjan → Accra', months: '6 mois anglais', rating: 5, text: "East Legon est calme et proche de l'école. Kwame m'a aidée à ouvrir un compte MoMo.", date: 'janv. 2026', photo: null },
  { name: 'Mariam Sow', route: 'Dakar → Accra', months: '3 mois TOEFL', rating: 4, text: "Très bon accompagnement. J'aurais aimé plus de photos du quartier, mais tout était conforme.", date: 'janv. 2026', photo: null },
];

export const RATING_DISTRIBUTION: [number, number][] = [
  [5, 78],
  [4, 16],
  [3, 4],
  [2, 1],
  [1, 1],
];

export interface Article {
  cat: string;
  photo: PhotoKey;
  title: string;
  read: string;
}

export const ARTICLES: Article[] = [
  { cat: 'Visa', photo: 'guideVisa', title: 'Visa étudiant pour le Ghana : le guide 2026', read: '6 min' },
  { cat: 'Budget', photo: 'guideBudget', title: 'Combien coûte vraiment 3 mois à Accra ?', read: '5 min' },
  { cat: 'Logement', photo: 'guideHousing', title: 'East Legon, Osu, Madina : où se loger ?', read: '4 min' },
  { cat: 'Vie à Accra', photo: 'guideLife', title: 'Tro-tro, Yango, waakye : ton premier mois', read: '7 min' },
];

export interface Referral {
  name: string;
  status: 'credited' | 'pending';
}

export const REFERRALS: Referral[] = [
  { name: 'Fatou', status: 'credited' },
  { name: 'Ousmane', status: 'pending' },
  { name: 'Mariam', status: 'credited' },
];

export interface PaymentMethod {
  id: string;
  name: string;
  tag: string;
  color: string;
  ink: string;
}

export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'momo', name: 'MTN MoMo', tag: 'MTN', color: '#FFCC00', ink: '#1B2436' },
  { id: 'telecel', name: 'Telecel Cash', tag: 'TC', color: '#E2231A', ink: '#fff' },
  { id: 'wave', name: 'Wave', tag: 'WV', color: '#1DC8F2', ink: '#06205A' },
  { id: 'orange', name: 'Orange Money', tag: 'OM', color: '#FF7900', ink: '#fff' },
  { id: 'moov', name: 'Moov Money', tag: 'MV', color: '#0C66B1', ink: '#fff' },
  { id: 'card', name: 'Visa · Mastercard', tag: 'CB', color: '#1B2436', ink: '#fff' },
];

export interface DocItem {
  n: string;
  s: 'ready' | 'pending';
  meta: string;
}

export const DOCUMENTS: DocItem[] = [
  { n: "Lettre d'admission", s: 'ready', meta: 'PDF · 240 Ko' },
  { n: 'Preuve de logement', s: 'ready', meta: 'PDF · 180 Ko' },
  { n: 'Reçu de paiement', s: 'ready', meta: 'PDF · 96 Ko' },
  { n: "Attestation d'inscription", s: 'ready', meta: 'PDF · 210 Ko' },
  { n: 'Confirmation de visa', s: 'pending', meta: 'En cours de traitement' },
];

export interface CountryCode {
  value: string;
  label: string;
}

export const COUNTRY_CODES: CountryCode[] = [
  { value: 'sn', label: 'Sénégal +221' },
  { value: 'ci', label: "Côte d'Ivoire +225" },
  { value: 'gn', label: 'Guinée +224' },
  { value: 'cv', label: 'Cap-Vert +238' },
];

export interface BuddyMessage {
  from: 'buddy' | 'me';
  text: string;
}

export const BUDDY_SEED: BuddyMessage[] = [
  { from: 'buddy', text: 'Akwaaba Awa ! Je suis Kwame, ton Buddy à Accra.' },
  { from: 'buddy', text: 'Dès ton arrivée à Kotoka, je serai là avec le chauffeur. Des questions ?' },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const GUARANTEE_FAQ: FaqItem[] = [
  { q: 'Que se passe-t-il si mon visa est refusé ?', a: "Tu es remboursé à 100 %, sans condition. On te renvoie l'intégralité de ce que tu as payé, dès réception de la preuve de refus." },
  { q: 'Qui détient ma caution ?', a: "UniMate la conserve en séquestre sur un compte dédié. Elle n'est jamais versée directement au propriétaire, et t'est restituée à la fin de ton séjour." },
  { q: 'Comment suis-je remboursé ?', a: 'Par le même moyen que ton paiement (MoMo, Wave, carte…), sous 5 à 10 jours ouvrés.' },
  { q: 'Et si le logement ne correspond pas ?', a: "Chaque logement est visité physiquement par notre équipe. S'il y a un écart, on te reloge ou on te rembourse." },
];

export interface JourneyStep {
  title: string;
  caption: string;
  status: 'done' | 'active' | 'upcoming';
  meta?: string;
}

// Logistics tracker for the student dashboard.
export const DASHBOARD_STEPS: JourneyStep[] = [
  { title: 'Paiement confirmé', caption: 'Réglé · reçu envoyé par WhatsApp', status: 'done', meta: '12 mai' },
  { title: 'École confirmée', caption: 'Accra Language Centre · inscription validée', status: 'done', meta: '14 mai' },
  { title: 'Logement réservé', caption: 'Chambre vérifiée · East Legon', status: 'active', meta: "Aujourd'hui" },
  { title: 'Arrivée & accueil', caption: 'Chauffeur dédié + Buddy à Accra', status: 'upcoming' },
];

// Sidebar / tabbar navigation for the connected student area.
export interface AppNavItem {
  key: string;
  href: string;
  icon: IconName;
  labelKey: string;
}
