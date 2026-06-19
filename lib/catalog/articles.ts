// ============================================================
// UniMate — guides « Vie à Accra » pour étudiants francophones.
// Contenu rédactionnel utile (FR), données statiques.
// Les photos proviennent de MISC_PHOTOS.
// ============================================================

import type { Article } from './types';
import { MISC_PHOTOS } from './photos';

export const ARTICLES: Article[] = [
  {
    slug: 'visa-etudiant-ghana-2026',
    cat: 'Visa',
    title: 'Visa étudiant pour le Ghana en 2026 : le guide complet',
    excerpt:
      "Comment obtenir et prolonger un visa pour étudier l'anglais à Accra, étape par étape, sans mauvaise surprise.",
    read: '8 min',
    date: 'juin 2026',
    author: 'L’équipe UniMate',
    photo: MISC_PHOTOS.guideVisa.src,
    tone: 'blue',
    sections: [
      {
        heading: 'Quel visa pour étudier l’anglais à Accra ?',
        paragraphs: [
          "Pour un séjour d'étude de quelques semaines à plusieurs mois, la plupart des étudiants francophones entrent au Ghana avec un visa d'entrée, puis demandent un permis de séjour étudiant (resident permit) une fois sur place. Le type exact dépend de votre nationalité et de la durée prévue.",
          "Les ressortissants de la CEDEAO (Sénégal, Côte d'Ivoire, Mali, Burkina Faso, Guinée, etc.) bénéficient d'une situation plus souple à l'entrée, mais doivent tout de même régulariser leur séjour s'ils restent au-delà de la durée autorisée. Anticipez : la régularisation se fait toujours plus sereinement dès les premières semaines.",
        ],
      },
      {
        heading: 'Les documents à préparer',
        paragraphs: [
          "Constituer un dossier propre en amont vous évitera des allers-retours. Préparez vos pièces en version papier et numérique, et gardez plusieurs photocopies sur place.",
        ],
        bullets: [
          'Passeport valide au moins 6 mois après la date d’entrée',
          'Lettre d’admission ou d’inscription de votre école de langue',
          'Photos d’identité récentes (format passeport)',
          'Justificatif de logement à Accra',
          'Preuve de moyens financiers pour la durée du séjour',
          'Billet aller-retour ou preuve de fonds pour le retour',
        ],
      },
      {
        heading: 'La régularisation sur place',
        paragraphs: [
          "Le permis de séjour se demande auprès du Ghana Immigration Service. Comptez des frais officiels variables selon la durée, et prévoyez un délai de traitement de quelques semaines. Conservez précieusement le reçu remis lors du dépôt.",
          "UniMate accompagne ce suivi de dossier dans ses formules de 2 mois et plus : prise de rendez-vous, vérification des pièces et rappels d'échéance pour éviter le dépassement de séjour.",
        ],
      },
      {
        heading: 'Nos conseils pour éviter les pièges',
        paragraphs: [
          "Le piège le plus fréquent est d'attendre la dernière minute. Un séjour qui se prolonge sans permis à jour peut entraîner une pénalité à la sortie du territoire. Mettez une alerte dans votre téléphone bien avant l'expiration.",
        ],
        bullets: [
          'Lancez la régularisation dès le premier mois',
          'Gardez toujours une copie numérique de vos documents',
          'Notez la date d’expiration de votre autorisation de séjour',
          'Ne confiez votre passeport qu’à des interlocuteurs officiels',
        ],
      },
    ],
  },
  {
    slug: 'budget-reel-3-mois-accra',
    cat: 'Budget',
    title: 'Le budget réel de 3 mois à Accra : combien prévoir ?',
    excerpt:
      "Logement, école, transport, nourriture : une estimation honnête en cedis et en FCFA pour bien préparer son séjour.",
    read: '7 min',
    date: 'juin 2026',
    author: 'L’équipe UniMate',
    photo: MISC_PHOTOS.guideBudget.src,
    tone: 'green',
    sections: [
      {
        heading: 'Les grands postes de dépense',
        paragraphs: [
          "Sur trois mois, votre budget se répartit principalement entre quatre postes : les frais de scolarité, le logement, l'alimentation et le transport. À cela s'ajoutent les frais d'inscription à l'école et la commission de la plateforme, payés une seule fois au départ.",
          "À Accra, un étudiant francophone vivant simplement mais confortablement peut s'en sortir avec un budget mensuel raisonnable, à condition de bien choisir son quartier et son école.",
        ],
      },
      {
        heading: 'Une estimation mensuelle réaliste',
        paragraphs: [
          "Les montants ci-dessous sont des ordres de grandeur en cedis ghanéens (GHS) pour un mois de vie ordinaire. Ils varient selon le standing du logement et vos habitudes.",
        ],
        bullets: [
          'Scolarité : 600 à 1 300 GHS / mois selon l’école',
          'Logement : 480 à 1 600 GHS / mois selon la zone',
          'Nourriture : 600 à 1 000 GHS / mois',
          'Transport (tro-tro, Yango) : 150 à 400 GHS / mois',
          'Téléphone et données : 60 à 120 GHS / mois',
        ],
      },
      {
        heading: 'Les frais uniques du départ',
        paragraphs: [
          "Au moment de réserver, vous réglez les frais d'inscription de l'école et la commission UniMate, qui couvre des services comme l'accueil à l'aéroport, la vérification du logement et le suivi de visa. La scolarité et le loyer, eux, sont des estimations payées sur place.",
          "Prévoyez aussi un petit fonds d'installation pour les premiers achats : carte SIM, draps, ustensiles, et de quoi voir venir avant d'avoir vos repères.",
        ],
      },
      {
        heading: 'Penser en FCFA pour s’y retrouver',
        paragraphs: [
          "Beaucoup d'étudiants raisonnent plus facilement en francs CFA. Fixez-vous un taux de référence au moment du départ et convertissez vos grands postes une fois pour toutes. Cela évite de recalculer à chaque dépense et aide à tenir son budget.",
          "Astuce : gardez une réserve d'urgence équivalant à environ un mois de vie. Elle vous protège en cas d'imprévu de santé, de retard de virement ou de prolongation de séjour.",
        ],
      },
    ],
  },
  {
    slug: 'choisir-son-quartier-accra',
    cat: 'Logement',
    title: 'Choisir son quartier à Accra : East Legon, Osu, Achimota ou Madina ?',
    excerpt:
      "Standing, ambiance, prix et proximité des écoles : comment trouver le quartier qui vous correspond.",
    read: '6 min',
    date: 'mai 2026',
    author: 'L’équipe UniMate',
    photo: MISC_PHOTOS.guideHousing.src,
    tone: 'warm',
    sections: [
      {
        heading: 'East Legon : confort et standing',
        paragraphs: [
          "East Legon est l'un des quartiers les plus résidentiels et modernes d'Accra. On y trouve des studios et appartements confortables, souvent climatisés, dans un environnement calme et sécurisé. C'est aussi le plus cher : à privilégier si vous recherchez le confort et que votre budget le permet.",
          "C'est le quartier idéal pour étudier au campus East Legon du Ghana Institute of Languages, sans longs trajets.",
        ],
      },
      {
        heading: 'Achimota : équilibre et écoles réputées',
        paragraphs: [
          "Achimota offre un bon équilibre entre tranquillité, prix raisonnables et proximité d'écoles très appréciées des francophones, comme Eagle Vision et BT Institute. Le quartier est verdoyant et bien desservi, ce qui en fait un choix sûr pour un premier séjour.",
        ],
      },
      {
        heading: 'Osu : l’animation et la vie nocturne',
        paragraphs: [
          "Osu est le quartier vivant et cosmopolite d'Accra, réputé pour ses restaurants, cafés et sa vie nocturne. On y vient surtout pour l'ambiance ; côté logement, les prix peuvent grimper et le calme n'est pas garanti. Un bon choix si vous aimez l'effervescence et la proximité de la mer.",
        ],
      },
      {
        heading: 'Madina et l’axe Legon : pratique et abordable',
        paragraphs: [
          "Madina et les abords de l'université du Ghana (Legon) sont des zones étudiantes par excellence : logements abordables, vie de quartier animée et forte présence de jeunes. La desserte en tro-tro vers East Legon et le centre est excellente.",
        ],
        bullets: [
          'East Legon : confortable, calme, plus cher',
          'Achimota : équilibré, écoles réputées, bon premier choix',
          'Osu : animé, central, ambiance forte',
          'Madina / Legon : étudiant, économique, bien desservi',
        ],
      },
    ],
  },
  {
    slug: 'se-deplacer-accra-trotro-yango',
    cat: 'Transport',
    title: 'Se déplacer à Accra : tro-tro, Yango et marche à pied',
    excerpt:
      "Comprendre les transports d'Accra pour aller en cours sans se ruiner ni se perdre.",
    read: '6 min',
    date: 'mai 2026',
    author: 'L’équipe UniMate',
    photo: MISC_PHOTOS.street.src,
    tone: 'slate',
    sections: [
      {
        heading: 'Le tro-tro : l’épine dorsale de la ville',
        paragraphs: [
          "Le tro-tro est le minibus partagé qui sillonne tout Accra. C'est de loin le moyen le plus économique de se déplacer. Les destinations sont annoncées à voix haute par le « mate », l'assistant du chauffeur, à l'aide de gestes de la main qu'on apprend vite à reconnaître.",
          "On paie en liquide, en cedis, directement au mate pendant le trajet. Gardez toujours de la petite monnaie sur vous. N'hésitez pas à demander confirmation de la destination avant de monter : les habitants sont serviables.",
        ],
      },
      {
        heading: 'Yango et Bolt : le confort à la demande',
        paragraphs: [
          "Pour plus de confort, de sécurité ou quand vous êtes pressé, les applications comme Yango et Bolt fonctionnent très bien à Accra. Le prix s'affiche à l'avance et le paiement peut se faire en espèces ou par Mobile Money.",
          "C'est la solution idéale le soir, en cas de pluie, ou pour transporter des bagages. Comptez un coût supérieur au tro-tro mais qui reste raisonnable comparé à un taxi pris dans la rue.",
        ],
      },
      {
        heading: 'La marche à pied : à privilégier près de chez soi',
        paragraphs: [
          "Beaucoup de logements UniMate sont choisis à distance de marche de leur école. Pour les trajets courts, marcher reste le plus simple et le plus économique. Prévoyez de bonnes chaussures, de l'eau, et évitez les heures les plus chaudes.",
        ],
        bullets: [
          'Tro-tro : le moins cher, payer en liquide au mate',
          'Yango / Bolt : confortable, prix affiché, paiement MoMo possible',
          'Marche : idéale pour les trajets de moins de 15 minutes',
          'Gardez toujours de la petite monnaie et de l’eau',
        ],
      },
    ],
  },
  {
    slug: 'premier-mois-demarches-accra',
    cat: 'Vie pratique',
    title: 'Votre premier mois à Accra : SIM, Mobile Money et banque',
    excerpt:
      "Les démarches essentielles des premières semaines pour s'installer sans stress.",
    read: '7 min',
    date: 'juin 2026',
    author: 'L’équipe UniMate',
    photo: MISC_PHOTOS.guideArrival.src,
    tone: 'blue',
    sections: [
      {
        heading: 'Obtenir une carte SIM locale',
        paragraphs: [
          "Dès votre arrivée, procurez-vous une carte SIM locale (MTN, Telecel ou AirtelTigo). MTN offre la couverture la plus large à Accra. L'enregistrement de la SIM exige une pièce d'identité : présentez votre passeport. Activez ensuite un forfait data, indispensable pour les applications du quotidien.",
          "Gardez votre numéro précieusement : il vous servira pour le Mobile Money, les courses, les transports et vos contacts d'école.",
        ],
      },
      {
        heading: 'Activer le Mobile Money (MoMo)',
        paragraphs: [
          "Le Mobile Money est au cœur de la vie quotidienne au Ghana. Avec MTN MoMo, vous payez vos courses, votre loyer, vos trajets et vous recevez de l'argent en quelques secondes. L'inscription se fait avec votre carte SIM et votre passeport, chez un agent agréé reconnaissable à son enseigne.",
          "UniMate aide à l'ouverture du Mobile Money dans ses formules longues. Une fois actif, ce sera votre outil financier numéro un sur place.",
        ],
      },
      {
        heading: 'Faut-il ouvrir un compte bancaire ?',
        paragraphs: [
          "Pour un séjour de quelques mois, le Mobile Money suffit souvent. Si vous restez plus longtemps ou recevez des virements réguliers depuis l'étranger, un compte bancaire local peut être utile. L'ouverture demande passeport, justificatif de domicile et parfois une lettre de votre école.",
        ],
      },
      {
        heading: 'Les autres réflexes des premières semaines',
        paragraphs: [
          "Au-delà des démarches administratives, quelques gestes simples facilitent l'installation et vous aident à vous sentir chez vous rapidement.",
        ],
        bullets: [
          'Enregistrer les contacts utiles : école, logeur, buddy UniMate',
          'Repérer la pharmacie, le marché et l’arrêt de tro-tro les plus proches',
          'Convertir mentalement les prix en FCFA les premiers jours',
          'Toujours garder un peu de liquide et du crédit MoMo',
        ],
      },
    ],
  },
  {
    slug: 'culture-nourriture-accra',
    cat: 'Culture',
    title: 'Culture et nourriture à Accra : waakye, jollof et marchés',
    excerpt:
      "Manger bon et local, découvrir les marchés et s'imprégner de la vie ghanéenne.",
    read: '6 min',
    date: 'mai 2026',
    author: 'L’équipe UniMate',
    photo: MISC_PHOTOS.guideLife.src,
    tone: 'warm',
    sections: [
      {
        heading: 'Les plats à goûter absolument',
        paragraphs: [
          "La cuisine ghanéenne est généreuse et savoureuse. Le waakye (riz et haricots cuits ensemble, servi avec sauce, spaghetti, œuf et viande) est un incontournable du petit-déjeuner et du déjeuner. Le jollof rice, plat emblématique d'Afrique de l'Ouest, fait l'objet d'une douce rivalité entre Ghanéens et voisins.",
          "Goûtez aussi le banku et le kenkey (pâtes de maïs fermenté) accompagnés de poisson et de sauce pimentée, ou le red red, un ragoût de haricots au plantain frit. Les francophones retrouvent vite des saveurs familières, avec une touche locale.",
        ],
      },
      {
        heading: 'Manger local sans se ruiner',
        paragraphs: [
          "Les « chop bars » et les vendeuses de rue proposent des repas copieux à petit prix. C'est souvent là que l'on mange le mieux et le plus authentique. Repérez les stands fréquentés par les habitants : forte affluence rime généralement avec fraîcheur et bon goût.",
        ],
        bullets: [
          'Waakye : le matin, souvent épuisé en début d’après-midi',
          'Jollof rice : la valeur sûre du déjeuner',
          'Banku / kenkey : avec poisson et sauce pimentée',
          'Red red : haricots et plantain frit, généreux et économique',
        ],
      },
      {
        heading: 'Les marchés, cœur battant de la ville',
        paragraphs: [
          "Les grands marchés comme Kaneshie ou Madina sont une expérience à part entière : on y trouve fruits, légumes, tissus, ustensiles et produits du quotidien. Marchander fait partie du jeu, toujours avec le sourire. Allez-y le matin pour les meilleurs produits et plus de fraîcheur.",
        ],
      },
      {
        heading: 'Vivre la culture au quotidien',
        paragraphs: [
          "Au-delà de l'assiette, le Ghana se découvre par sa chaleur humaine. La politesse compte : on salue avant de demander quelque chose, et un sourire ouvre bien des portes. Les clubs de conversation des écoles sont l'occasion parfaite de pratiquer l'anglais tout en se faisant des amis.",
          "Profitez des week-ends pour explorer : marchés d'artisanat, bord de mer à Labadi, musées et quartiers animés comme Osu. C'est en sortant que l'on progresse le plus vite, en langue comme en confiance.",
        ],
      },
    ],
  },
];
