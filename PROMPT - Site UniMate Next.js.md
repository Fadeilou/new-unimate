# Prompt de développement — Site UniMate en Next.js

> Copie-colle tout ce qui suit dans ton agent de code (Claude Code, Cursor, etc.).
> Joins-y les fichiers de la maquette : le dossier `_ds/` (design system), les fichiers `app/*.jsx`, `desktop/*.jsx`, et les deux `.html`.

---

## CONTEXTE & MISSION

Tu es un ingénieur frontend senior. Tu dois transformer une **maquette haute-fidélité existante** (React + Babel inline, rendue dans un seul `.html`) en un **vrai site web Next.js de production**, complet, responsive et multilingue.

Le produit : **UniMate** (éditeur **TrustLink Limited**, Accra, Ghana) — plateforme phygitale qui aide les étudiants **francophones et lusophones d'Afrique de l'Ouest** à venir apprendre l'anglais / préparer l'IELTS-TOEFL à Accra, en toute sécurité. Service de confiance : simulateur de budget, packs École + Logement vérifiés, paiement sécurisé (y compris par un proche), caution en séquestre, garantie remboursement visa, accueil à l'aéroport, accompagnement « Buddy ».

**Ne réinvente rien sur le plan visuel.** La maquette EST la référence. Ton travail est l'industrialisation : routing, composants propres, responsive fluide, i18n, accessibilité, performance — sans changer l'identité ni la mise en page.

---

## STACK IMPOSÉE

- **Next.js 14+ (App Router)** + **React 18** + **TypeScript** (strict).
- **CSS** : reprendre tels quels les tokens du design system (variables CSS `--*`). Pas de Tailwind imposé ; si tu en utilises, mappe les tokens dans `tailwind.config` plutôt que de réinventer des valeurs. CSS Modules acceptés.
- **Composants UI** : recréer proprement en TSX les primitives du design system (`Button`, `Badge`, `Card`, `Avatar`, `Input`, `Select`, `Checkbox`, `Switch`, `Banner`, `TrustCallout`, `Timeline`, `TabBar`) en respectant exactement leur API et leur rendu actuels. Pas de librairie de composants tierce (pas de MUI/Chakra).
- **Icônes** : `lucide-react` (la maquette utilise déjà des icônes Lucide 2px arrondies). Zéro emoji dans l'UI.
- **Polices** : **Plus Jakarta Sans** via `next/font` (poids 400–800), avec figures tabulaires pour les montants.
- **Images** : `next/image`. Garder l'approche « photo réelle + repli annoté » (composant `Photo` avec fallback `onError`).
- **i18n** : `next-intl` (ou équivalent App Router) — **FR (défaut), PT, EN**.
- **État léger** : Context React pour langue + devise. Pas de Redux.
- **Lint/format** : ESLint + Prettier. Accessibilité : `eslint-plugin-jsx-a11y`.

---

## FIDÉLITÉ AU DESIGN SYSTEM (NON NÉGOCIABLE)

Reprendre **tels quels** les tokens fournis dans `_ds/.../tokens/*.css` :

- **Couleurs** : bleu royal `--brand:#0E3C9E` (dominant) / bleu profond `#0C388D`, orange mangue `--accent:#F06D15` (**un seul CTA orange par écran**), vert *trust* `--trust:#1E8A5B` (réservé aux garanties), page slate `--surface-page:#F7F9FC`, cartes blanches.
- **Rayons** : inputs/boutons 14px, cartes 18px, hero/sheets 24px, pills 999px.
- **Ombres** : douces, teintées froid (`--shadow-xs → xl`), `--shadow-brand` / `--shadow-accent` pour les CTA.
- **Typo** : échelle existante ; montants en 800 + chiffres tabulaires, séparateur de milliers = espace fine (`2 400 GHS`).
- **Boutons** : hover discret, **press = scale(0.97)**, focus ring bleu 3px, disabled 50%.
- **Motion** : 120ms taps / 200ms états / 320ms sheets, easing `cubic-bezier(.2,0,0,1)`. Aucune boucle décorative infinie, pas de parallax.

Casse : **sentence case partout** (pas de Title Case). Overlines en MAJUSCULES avec tracking large (`ÉTAPE 2 SUR 4`). Ton : tutoiement de l'étudiant (« tu »), UniMate parle en « on / nous ».

---

## ARCHITECTURE & ROUTING

Site web responsive (pas une app native) : **header de site + footer** sur mobile ET desktop. Layout fluide mobile-first ; breakpoint desktop ~`1024px`.

Routes (App Router, préfixées par la locale `/[locale]/…`) :

```
/                         Accueil (landing)
/simulateur               Simulateur de budget
/packs                    Liste des packs (états: résultats / chargement / vide / erreur)
/packs/[id]               Détail d'un pack
/panier                   Récapitulatif
/inscription              Créer un compte
/identite                 Téléversement pièce d'identité (KYC)
/checkout                 Choix « je paie / un proche paie »
/checkout/paiement        Paiement (état succès + état échec)
/checkout/confirmation    Paiement confirmé
/checkout/sponsor         Faire payer un proche (lien WhatsApp)
/espace                   Tableau de bord étudiant (suivi logistique)
/espace/documents         Documents (état rempli + état vide)
/espace/buddy             Messagerie Buddy
/espace/accueil-aeroport  Accueil aéroport Kotoka
/garanties                Garanties (3 promesses, séquestre, FAQ)
/avis                     Avis vérifiés
/parrainage               Parrainage
/guides                   Guides & conseils (contenu)
/profil                   Profil (préférences, langue, devise, déconnexion)
```

**Tous les états doivent exister** (succès / erreur / vide / chargement avec skeletons). Le chargement des packs et le paiement utilisent des loaders/skeletons, l'échec de paiement affiche un `Banner tone="danger"`.

L'espace étudiant (`/espace/*`) utilise un **layout à barre latérale** sur desktop et empilé sur mobile.

---

## I18N & DEVISES (FONCTIONNELS)

- **Langues** : FR (défaut), PT, EN. Toutes les chaînes UI externalisées dans des fichiers de messages. Le sélecteur de langue (dans le header + le profil) change réellement la langue.
- **Devises** : **GHS** (base), **FCFA**, **USD**. Un `CurrencyContext` convertit et formate (chiffres tabulaires, espace fine, code de devise toujours affiché). Taux configurables dans un seul fichier (`lib/currency.ts`). Le composant `Money` consomme ce contexte.
- Persiste langue + devise (cookie pour la locale, localStorage pour la devise).

---

## COMPOSANTS À PORTER (depuis la maquette)

Recrée fidèlement, en TSX typé :

1. **Primitives DS** : `Button` (variants primary/accent/secondary/ghost, sizes, `block`, `iconLeft/Right`), `Badge` (tones + `dot`), `Card`, `Avatar` (photo/initiales, `status`, `ring`), `Input`, `Select`, `Checkbox` (+ `description`), `Switch`, `Banner` (tones), `TrustCallout` (signature, `icon` refund/lock/support/plane, `emphasis`, `variant="tile"`), `Timeline` (statuts done/active/upcoming), `TabBar`.
2. **Helpers** : `Money`, `Photo` (URL stock + repli annoté `onError`), `SectionLabel`, `GlassChip` (pastille sur image).
3. **Chrome** : `SiteHeader` (logo, nav, sélecteur langue+devise, auth, burger), `MenuDrawer` (mobile), `SiteFooter` (newsletter, colonnes de liens, moyens de paiement, légal) ; et côté connecté `AppSidebar`.
4. **Icônes** : map le set utilisé (menu, chevrons, shield/lock/refund, home, plane, car, walk, cap, wallet, card, chat, star, check, etc.) vers `lucide-react`.

Conserve les **données de démo** (packs, photos avec mots-clés, avis, filleuls) dans `lib/data.ts`, typées.

---

## ÉLÉMENTS DE CONFIANCE (à garder partout où ils sont)

Badges « Vérifié » / « GTEC », caution en séquestre, garantie remboursement visa, paiement sécurisé Hubtel/Paystack, moyens **MTN MoMo / Telecel Cash / Wave / Orange / Moov / Visa / Mastercard**. Le flux sponsor (« fais payer un proche, sans qu'il crée de compte ») et le séquestre doivent être visibles aux étapes de paiement.

---

## RESPONSIVE

- **Mobile** : largeur de design 430px, gutters 16px, un CTA principal atteignable au pouce, header 56px.
- **Desktop** : vraies mises en page larges — header à nav horizontale, hero en split, grilles multi-colonnes, panneau récap collant à droite (détail pack / checkout), barre latérale pour l'espace.
- Pas de simple « mobile centré agrandi » : adapte réellement les grilles. Utilise CSS grid/flex avec `gap`, pas de marges fragiles.

---

## QUALITÉ & LIVRAISON

- **Accessibilité AA** : contrastes, cibles tactiles ≥ 44px, focus visibles, `aria-label` sur les boutons icônes, navigation clavier, `alt` sur les images.
- **Performance** : `next/image`, lazy-loading, code-splitting par route, polices `next/font` (pas de FOUT).
- **Propreté** : composants < 200 lignes, pas de styles en dur quand un token existe, pas de `any`.
- **SEO** : `metadata` par page, `lang` correct selon la locale, Open Graph basique.
- **Données** : pas de backend requis — données de démo en mémoire ; isole les appels (`lib/api.ts`) derrière une interface pour brancher une vraie API plus tard. Simule les délais (chargement) et l'échec de paiement via un flag.

### Structure de dossiers attendue
```
app/[locale]/(site)/...        pages publiques + tunnel (header+footer)
app/[locale]/(app)/espace/...  espace connecté (sidebar)
components/ui/                 primitives DS
components/chrome/             header, footer, drawer, sidebar
components/patterns/           PackCard, PriceSummary, StateBlock, etc.
lib/                           data.ts, currency.ts, i18n, api.ts
styles/tokens.css              variables CSS du design system (importées)
messages/{fr,pt,en}.json       traductions
public/assets/                 logos UniMate
```

---

## DÉROULÉ DEMANDÉ

1. Initialise le projet (Next.js + TS + ESLint/Prettier + next-intl + lucide-react + next/font).
2. Pose les tokens CSS et les primitives DS (avec une page `/_kitchensink` qui affiche tous les composants pour validation visuelle).
3. Construis le chrome (header/footer/drawer/sidebar) + les contextes langue/devise.
4. Implémente les écrans **dans cet ordre** : Accueil → Simulateur → Packs (+états) → Détail → tunnel (Panier → Inscription → Identité → Checkout → Paiement +états → Confirmation → Sponsor) → Espace (+ Documents/Buddy/Accueil aéroport) → Garanties → Avis → Parrainage → Guides → Profil.
5. Vérifie responsive (mobile + desktop), i18n (FR/PT/EN), états, accessibilité.
6. Livre un `README` : installation, scripts, où changer les taux de devise, comment brancher une vraie API/paiement.

**Contraintes finales** : reste 100 % fidèle à la charte (ne crée pas de nouvelle marque), aucun emoji dans l'UI, icônes cohérentes (Lucide uniquement), accessibilité et cohérence d'un écran à l'autre. Commence par me résumer en 5 lignes ton plan d'architecture, puis exécute écran par écran.
```
