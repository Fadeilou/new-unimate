// ============================================================
// UniMate — curated image pools. School images are clearly
// CAMPUS / CLASSROOM / STUDY scenes; housing images are clearly
// ROOMS / APARTMENTS / INTERIORS — so the two entity types never
// look alike. URLs are Unsplash stock; the Photo component shows
// an annotated fallback (keyword) when an image can't load.
// ============================================================

const U = 'https://images.unsplash.com/';
const Q = '?auto=format&fit=crop&w=1000&q=70';

const img = (id: string, keyword: string) => ({ src: U + id + Q, keyword });

// --- School / classroom / campus imagery ---
export const SCHOOL_IMAGES = [
  img('photo-1523240795612-9a054b0db644', "classe d'anglais, étudiants ouest-africains"),
  img('photo-1577896851231-70ef18881754', "cours d'anglais, étudiants africains"),
  img('photo-1571260899304-425eee4c7efc', 'salle de classe lumineuse, école de langue'),
  img('photo-1503676260728-1c00da094a0b', "professeur au tableau, cours d'anglais"),
  img('photo-1524178232363-1fb2b075b655', 'amphithéâtre, étudiants en cours'),
  img('photo-1427504494785-3a9ca7044f45', "salle de cours, prise de notes"),
  img('photo-1509062522246-3755977927d7', 'élèves en classe, école'),
  img('photo-1546410531-bb4caa6b424d', 'examen écrit, préparation IELTS'),
  img('photo-1517486808906-6ca8b3f04846', 'étudiant qui révise sur ordinateur'),
  img('photo-1488190211105-8b0e65b80b4e', 'campus, étudiants devant le bâtiment'),
  img('photo-1541339907198-e08756dedf3f', 'université, hall et étudiants'),
  img('photo-1523580846011-d3a5bc25702b', 'bibliothèque, étude'),
];

// --- Housing / room / apartment imagery ---
export const HOUSING_IMAGES = [
  img('photo-1505693416388-ac5ce068fe85', 'chambre meublée lumineuse'),
  img('photo-1522708323590-d24dbb6b0267', 'studio moderne meublé'),
  img('photo-1560448204-e02f11c3d0e2', 'salon de colocation lumineux'),
  img('photo-1502672260266-1c1ef2d93688', 'chambre étudiante meublée'),
  img('photo-1560185007-cde436f6a4d0', 'appartement moderne, salon'),
  img('photo-1554995207-c18c203602cb', 'séjour confortable, canapé'),
  img('photo-1556911220-bff31c812dba', 'cuisine équipée'),
  img('photo-1484154218962-a197022b5858', 'cuisine moderne'),
  img('photo-1493809842364-78817add7ffb', 'chambre cosy, lit double'),
  img('photo-1522771739844-6a9f6d5f14af', 'intérieur, espace de vie'),
  img('photo-1540518614846-7eded433c457', 'studio, coin bureau'),
  img('photo-1598928506311-c55ded91a20c', 'salon meublé, plantes'),
  img('photo-1586023492125-27b2c045efd7', 'séjour design, lumière naturelle'),
  img('photo-1567767292278-a4f21aa2d36e', 'chambre épurée'),
];

export const MISC_PHOTOS = {
  hero: img('photo-1523240795612-9a054b0db644', 'étudiants ouest-africains souriants, Accra'),
  airport: img('photo-1436491865332-7a61a109cc05', 'accueil aéroport Kotoka, chauffeur dédié'),
  parentStudent: img('photo-1531123897727-8f129e1688ce', 'étudiante africaine confiante'),
  street: img('photo-1547471080-7cc2caa01a7e', 'scène de rue Accra, tro-tro'),
  guideVisa: img('photo-1569098644584-210bcd375b59', 'passeport & visa, démarches étudiant'),
  guideBudget: img('photo-1554224155-6726b3ff858f', 'budget, calcul FCFA / cedi'),
  guideLife: img('photo-1518998053901-5348d3961a04', 'vie à Accra, quartier Osu'),
  guideHousing: img('photo-1502672260266-1c1ef2d93688', 'logement étudiant meublé'),
  guideArrival: img('photo-1473163928189-364b2c4e1135', "arrivée à Accra, valise"),
} as const;

/** Build a small gallery from an image pool (offset rotates the pool). */
export function buildGallery(
  pool: { src: string; keyword: string }[],
  offset: number,
  count: number,
): { src: string; keyword: string; type: 'photo' | 'video' }[] {
  const out: { src: string; keyword: string; type: 'photo' | 'video' }[] = [];
  for (let i = 0; i < count; i++) {
    const item = pool[(offset + i) % pool.length]!;
    out.push({ ...item, type: i === count - 1 ? 'video' : 'photo' });
  }
  return out;
}
