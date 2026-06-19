// UniMate — demo data: packs + photo slots (stock URL + fallback keyword)
(function () {
  const U = 'https://images.unsplash.com/';
  const q = '?auto=format&fit=crop&w=900&q=70';
  const PHOTOS = {
    hero:    { src: U + 'photo-1523240795612-9a054b0db644' + q, keyword: 'étudiants ouest-africains souriants, Accra' },
    classA:  { src: U + 'photo-1571260899304-425eee4c7efc' + q, keyword: 'salle de classe, école de langue Accra' },
    classB:  { src: U + 'photo-1577896851231-70ef18881754' + q, keyword: 'cours d\u2019anglais IELTS, étudiants africains' },
    roomA:   { src: U + 'photo-1505693416388-ac5ce068fe85' + q, keyword: 'chambre meublée vérifiée, East Legon' },
    roomB:   { src: U + 'photo-1522708323590-d24dbb6b0267' + q, keyword: 'studio moderne, Osu' },
    roomC:   { src: U + 'photo-1560448204-e02f11c3d0e2' + q, keyword: 'colocation lumineuse, Cantonments' },
    buddy:   { src: U + 'photo-1531384441138-2736e62e0919' + q, keyword: 'Buddy local bilingue, Accra' },
    airport: { src: U + 'photo-1436491865332-7a61a109cc05' + q, keyword: 'accueil aéroport Kotoka, chauffeur dédié' },
    street:  { src: U + 'photo-1547471080-7cc2caa01a7e' + q, keyword: 'scène de rue Accra, tro-tro' },
    sponsor: { src: U + 'photo-1543269865-cbf427effbad' + q, keyword: 'parent / sponsor au téléphone' },
    parentStudent: { src: U + 'photo-1531123897727-8f129e1688ce' + q, keyword: 'étudiante africaine confiante' },
    guideVisa: { src: U + 'photo-1569098644584-210bcd375b59' + q, keyword: 'passeport & visa, démarches étudiant' },
    guideBudget: { src: U + 'photo-1554224155-6726b3ff858f' + q, keyword: 'budget, calcul FCFA / cedi' },
    guideLife: { src: U + 'photo-1518998053901-5348d3961a04' + q, keyword: 'vie à Accra, quartier Osu' },
    guideHousing: { src: U + 'photo-1502672260266-1c1ef2d93688' + q, keyword: 'logement étudiant meublé' },
  };

  const PACKS = [
    {
      id: 'p1', school: 'Accra Language Centre', area: 'East Legon', city: 'Accra',
      housing: 'Chambre privée vérifiée', dist: '8 min à pied', distMin: 8, rating: 4.8, reviews: 126,
      total: 2400, tuition: 1450, rent: 750, welcome: 200, tone: 'warm', tags: ['GTEC', 'IELTS'],
      photo: 'roomA', schoolPhoto: 'classA',
    },
    {
      id: 'p2', school: 'Ghana English Academy', area: 'Osu', city: 'Accra',
      housing: 'Studio meublé', dist: '12 min en tro-tro', distMin: 12, rating: 4.6, reviews: 89,
      total: 2750, tuition: 1700, rent: 850, welcome: 200, tone: 'blue', tags: ['GTEC', 'TOEFL'],
      photo: 'roomB', schoolPhoto: 'classB',
    },
    {
      id: 'p3', school: 'West Coast Institute', area: 'Cantonments', city: 'Accra',
      housing: 'Colocation (2 pers.)', dist: '5 min à pied', distMin: 5, rating: 4.9, reviews: 154,
      total: 2150, tuition: 1300, rent: 650, welcome: 200, tone: 'green', tags: ['GTEC'],
      photo: 'roomC', schoolPhoto: 'classA',
    },
    {
      id: 'p4', school: 'Madina Study House', area: 'Madina', city: 'Accra',
      housing: 'Chambre en résidence', dist: '15 min en tro-tro', distMin: 15, rating: 4.5, reviews: 61,
      total: 1980, tuition: 1250, rent: 560, welcome: 170, tone: 'slate', tags: ['GTEC'],
      photo: 'roomA', schoolPhoto: 'classB',
    },
  ];

  window.UMData = { PHOTOS, PACKS };
})();
