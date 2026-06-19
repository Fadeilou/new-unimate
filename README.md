# UniMate — site web

> Étudie l'anglais à Accra, en toute sécurité.
> Éditeur : **TrustLink Limited** · Accra, Ghana.

Plateforme phygitale qui aide les étudiants **francophones et lusophones** d'Afrique de l'Ouest à venir apprendre l'anglais / préparer l'IELTS-TOEFL à Accra : simulateur de budget, packs **École + Logement** vérifiés, paiement sécurisé (y compris par un proche, sans compte), **caution en séquestre**, **garantie remboursement visa**, accueil à l'aéroport Kotoka et accompagnement **« Buddy »**.

Ce dépôt est l'**industrialisation** de la maquette haute-fidélité (conservée pour référence dans [`prototype/`](prototype/)) : routing, composants typés, responsive fluide, i18n, accessibilité et performance — sans changer l'identité ni la mise en page. Le brief d'origine est dans [`docs/HANDOFF.md`](docs/HANDOFF.md).

## Stack

- **Next.js 14** (App Router) · **React 18** · **TypeScript strict**
- **next-intl** — i18n **FR (défaut) / PT / EN**, locale dans l'URL (`/[locale]/…`)
- **lucide-react** — jeu d'icônes (2 px, arrondies ; zéro emoji)
- **Plus Jakarta Sans** via `next/font` (poids 400–800, chiffres tabulaires pour les montants)
- **next/image** pour les photos (avec repli annoté `onError`)
- État léger : **React Context** pour la devise ; la langue passe par le routing next-intl
- Styles : variables CSS du design system (`styles/tokens.css`, repris tels quels) + utilitaires responsive (`styles/responsive.css`) + styles inline mappés sur les tokens dans les primitives
- Qualité : **ESLint** (`next/core-web-vitals` + `jsx-a11y`) · **Prettier**

## Démarrage

```bash
npm install
npm run dev          # http://localhost:3000  (redirige vers /fr)
```

### Scripts

| Script              | Rôle                                            |
| ------------------- | ----------------------------------------------- |
| `npm run dev`       | Serveur de développement                        |
| `npm run build`     | Build de production (lint + typecheck inclus)   |
| `npm run start`     | Sert le build de production                      |
| `npm run lint`      | ESLint (Next core-web-vitals + jsx-a11y)        |
| `npm run typecheck` | `tsc --noEmit`                                   |
| `npm run format`    | Prettier (écriture)                             |

## Structure

```
app/[locale]/
  layout.tsx               <html lang>, next/font, providers (i18n + devise), metadata/OG
  (site)/                  pages publiques + tunnel  → SiteHeader + SiteFooter
    page.tsx               Accueil
    simulateur/  packs/  packs/[id]/  panier/  inscription/  identite/
    checkout/  checkout/paiement/  checkout/confirmation/  checkout/sponsor/
    garanties/  avis/  parrainage/  guides/  kitchensink/
  (app)/                   espace connecté           → SiteHeader + AppSidebar + SiteFooter
    espace/  espace/documents/  espace/buddy/  espace/accueil-aeroport/  profil/
components/
  ui/                      primitives DS typées (Button, Badge, Card, Avatar, Input,
                           Select, Checkbox, Switch, Banner, TrustCallout, Timeline,
                           TabBar) + helpers (Money, Photo, SectionLabel, GlassChip, Icon)
  chrome/                  SiteHeader, MenuDrawer, SiteFooter, AppSidebar, LangCurrencyMenu
  patterns/                PackCard, PackCardSkeleton, StateBlock, PriceSummary,
                           StepHeader, BackHeader, Stars
  providers/               CurrencyProvider (Context devise)
  screens/                 un composant client par écran
lib/
  data.ts                  données de démo typées (packs, photos, avis, articles, …)
  api.ts                   accès données derrière une interface (latence + échec simulés)
  currency.ts              devises + taux de change (source unique)
  font.ts                  next/font (Plus Jakarta Sans)
  i18n/                    routing (locales, Link/useRouter localisés) + request config
messages/                  fr.json (source de vérité) · pt.json · en.json
styles/                    tokens.css (design system) · responsive.css · globals.css
middleware.ts              négociation de locale (next-intl)
```

Les pages sont des **Server Components** minces (`setRequestLocale` + `generateMetadata`) qui rendent un **Screen** client (`'use client'`) contenant l'UI interactive.

## Internationalisation (FR / PT / EN)

- Toutes les chaînes d'UI sont externalisées dans `messages/{fr,pt,en}.json`. **`fr.json` est la source de vérité** : les trois fichiers ont exactement le même jeu de clés. Le contenu volontairement multilingue (témoignages d'avis) vit dans `lib/data.ts`.
- Le sélecteur **langue + devise** est dans le header (et le profil) ; changer de langue navigue réellement vers la même page sous l'autre locale. La locale est persistée par cookie (next-intl).
- Ajouter une langue : ajoute le code dans `lib/i18n/routing.ts` (`locales`, `localeNames`) et le fichier `messages/<code>.json`.

## Devises (GHS / FCFA / USD)

- **GHS** est la devise de base. La conversion + le formatage (chiffres tabulaires, espace fine, code de devise toujours affiché) passent par le composant `Money`, qui consomme le `CurrencyProvider`.
- La devise est persistée dans `localStorage`.
- **Changer les taux de change** : un seul endroit, [`lib/currency.ts`](lib/currency.ts) →

  ```ts
  export const CURRENCIES = {
    GHS:  { rate: 1,     code: 'GHS',  dec: 0 },
    FCFA: { rate: 56,    code: 'FCFA', dec: 0 },
    USD:  { rate: 0.065, code: 'USD',  dec: 0 },
  };
  ```

## Brancher une vraie API / un vrai paiement

Toutes les données sont en mémoire ; les appels sont isolés derrière [`lib/api.ts`](lib/api.ts) (interface stable) :

- `fetchPacks(query)` · `fetchPack(id)` — simulent une **latence** (~1,1 s, d'où les skeletons) et peuvent renvoyer une **liste vide** ou **lever une erreur** (états vide / erreur des packs).
- `processPayment({ forceError })` — simule le paiement (~1,7 s) et renvoie `{ ok, reference }` ou un échec (`Banner tone="danger"`).
- `sendSponsorLink({ name, phone })` — simule l'envoi du lien WhatsApp au proche.

Pour passer en production, remplace le **corps** de ces fonctions par de vrais `fetch()` (et l'intégration **Hubtel / Paystack** côté paiement, moyens **MTN MoMo / Telecel Cash / Wave / Orange / Moov / Visa / Mastercard**) — **sans toucher aux écrans**. Les flags `SIMULATE_PACKS_ERROR` / `SIMULATE_PAYMENT_FAILURE` en haut du fichier permettent de forcer les états d'erreur en démo (aussi accessibles via `?demo=error` / `?demo=empty` sur les pages concernées).

## Catalogue, simulateur & inscription

Le cœur métier : des **écoles** d'anglais à Accra et des **logements**, modélisés comme deux entités **séparées** ; un logement est rattaché à une ou plusieurs écoles **par la distance**.

- **Données** (`lib/catalog/`) : `schools.ts` (11 écoles réelles — Eagle Vision, ELL, GIL, ACE, Hope-Life, Durra, Global Baseline, BT Institute, Excel… avec programmes, pédagogie, valeurs, activités, galerie), `housings.ts` (20 logements avec équipements, loyer, galerie, `schools[]` = associations + distance), `articles.ts` (6 guides avec contenu complet). Photos curées : pools **distincts** école (campus/classe) vs logement (chambres/intérieurs) dans `photos.ts`.
- **Simulateur** (`lib/simulator.ts`) : `runSimulation({ budget, months })` casse le budget par école (cours × mois + frais d'inscription + commission UniMate), calcule le **restant pour le logement**, puis **associe** à chaque école abordable les logements proches qui rentrent. Renvoie des **paires école → logements** triées par choix. La page `/resultats` affiche ces paires (école + pastilles « +N logements », sans prix) ; le détail d'école `/ecoles/[slug]?budget=&months=` rejoue la répartition et marque les logements « dans ton budget ».
- **Frais** (`lib/catalog/fees.ts`) : la plateforme encaisse **frais d'inscription école + commission UniMate** (la commission varie par **palier de durée** — édite `FEE_TIERS`). Les frais de cours et le logement ne sont pas encaissés (estimations affichées). L'inscription (`/inscription?ecole=`) pré-remplit l'école, choisit la durée → calcule les frais, et permet de **sélectionner des logements d'intérêt** (parmi ceux proches de l'école — disponibilité confirmée ensuite).
- **Connexion (démo, front-only)** : `components/providers/AuthProvider.tsx` — n'importe quel e-mail/mot de passe connecte, plus un **compte démo** ; l'état est en `localStorage`. `/espace` et `/profil` sont protégés par `RequireAuth` (redirection vers `/connexion`). Aucun backend → déployable tel quel sur Vercel gratuit. L'inscription en cours est mémorisée via `lib/enrollment.ts` et reflétée dans le tableau de bord.

Routes ajoutées : `/ecoles`, `/ecoles/[slug]`, `/logements`, `/logements/[slug]`, `/resultats`, `/guides/[slug]`, `/connexion`. `/packs` et `/panier` redirigent (héritage).

## Design system

Les tokens du design system (couleurs, typo, rayons, ombres, motion) sont repris **tels quels** dans `styles/tokens.css`. Les 12 primitives sont recréées en TSX en respectant leur API et leur rendu d'origine. La page **[`/kitchensink`](http://localhost:3000/fr/kitchensink)** affiche toutes les primitives et tous leurs variants pour validation visuelle.

Repères : bleu royal `--brand:#0E3C9E` dominant, orange mangue `--accent:#F06D15` (**un seul CTA orange par écran**), vert _trust_ `--trust:#1E8A5B` réservé aux garanties. Casse en **sentence case**, overlines en MAJUSCULES, montants en 800 + chiffres tabulaires (`2 400 GHS`).

## Responsive

Mobile-first, breakpoint desktop **1024 px**. Un vrai header de site + footer sur mobile **et** desktop ; grilles multi-colonnes, hero en split et panneau récap collant à droite sur desktop ; l'espace étudiant a une barre latérale (desktop) / une nav empilée (mobile). Les utilitaires sont dans `styles/responsive.css` (`um-container`, `um-grid-2/3/4`, `um-split`, `um-rail`, `um-only-mobile` / `um-only-desktop`).

## Accessibilité & performance

- Contrastes AA, cibles tactiles ≥ 44 px, focus visibles (ring bleu 3 px), `aria-label` sur les boutons icônes, `alt` sur les images, navigation clavier.
- `eslint-plugin-jsx-a11y` activé ; le build échoue sur les violations.
- `next/image` (lazy-loading), polices `next/font` (pas de FOUT), code-splitting par route, `prefers-reduced-motion` respecté (pas de boucle décorative infinie).

## Notes

- Les photos de démo pointent vers des URL Unsplash ; hors-ligne, le composant `Photo` affiche un repli annoté (mot-clé) — c'est volontaire.
- La maquette de référence (`prototype/`) et le brief (`docs/HANDOFF.md`) sont conservés mais exclus du build (`tsconfig` `exclude`).
