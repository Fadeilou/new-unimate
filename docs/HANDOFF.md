# Handoff — Site web UniMate (complet, responsive, multilingue)

## Vue d'ensemble

**UniMate** (éditeur **TrustLink Limited**, Accra, Ghana) est une plateforme **phygitale** qui aide les étudiants **francophones et lusophones d'Afrique de l'Ouest** à venir apprendre l'anglais / préparer l'IELTS-TOEFL à **Accra**, en toute sécurité. Le service couvre : simulateur de budget, packs **École + Logement** vérifiés, paiement sécurisé (y compris par un proche/sponsor sans compte), **caution en séquestre**, **garantie remboursement visa**, accueil à l'aéroport et accompagnement **« Buddy »**.

Ce package contient la **maquette haute-fidélité complète** du parcours client (25 écrans, déclinés Mobile **et** Desktop, avec tous les états) et tout le nécessaire pour la réimplémenter en site de production.

---

## À propos des fichiers de design

> **Les fichiers HTML/JSX de ce bundle sont des RÉFÉRENCES DE DESIGN** — des prototypes qui montrent l'apparence et le comportement voulus. **Ce n'est pas du code de production à copier tel quel.**

La maquette est écrite en **React + Babel inline** rendus dans un seul `.html` (pratique pour prototyper, pas pour livrer). La mission est de **recréer ces écrans dans un vrai codebase**. La stack recommandée et le déroulé exact sont dans **`PROMPT - Site UniMate Next.js.md`** (à la racine de ce bundle) — c'est le point de départ : colle-le dans ton agent de code, avec ce dossier joint.

Si tu pars sur une autre stack que Next.js, garde les **mêmes tokens, composants, écrans et états** ; seul l'emballage change.

## Fidélité

**Haute-fidélité (hi-fi).** Couleurs, typographie, espacements, rayons, ombres et interactions sont définitifs. Recrée l'UI **au pixel près** en t'appuyant sur les tokens et composants du design system fournis (`prototype/_ds/`). N'invente pas de nouvelles couleurs/typos.

---

## Design system — où le trouver

Tout est dans **`prototype/_ds/unimate-design-system-.../`** :
- `tokens/colors.css`, `typography.css`, `spacing.css` (rayons/ombres/motion/gradients), `fonts.css`, `base.css`
- `styles.css` (point d'entrée global)
- `_ds_bundle.js` (composants compilés) + `readme.md` (guide complet)
- `assets/` : logos (`logo-unimate.png` transparent, `logo-unimate-wordmark.png`, `logo-u-mark.png`)

**Reprends ces tokens tels quels** (copie-les dans `styles/tokens.css` de ton projet). Les valeurs ci-dessous en sont extraites.

### Couleurs (hex exacts)

| Rôle | Variable | Valeur |
|---|---|---|
| Brand (primary) | `--brand` | `#0E3C9E` |
| Brand profond / wordmark | `--brand-strong` | `#0C388D` |
| Brand hover | `--brand-hover` | `#0C388D` |
| Brand active | `--brand-active` | `#082C73` |
| Brand subtle (fond) | `--brand-subtle` | `#EEF3FF` |
| Accent (orange — 1 CTA/écran) | `--accent` | `#F06D15` |
| Accent hover | `--accent-hover` | `#E4511E` |
| Accent subtle | `--accent-subtle` | `#FFF4EA` |
| Trust (garanties uniquement) | `--trust` | `#1E8A5B` |
| Trust surface | `--trust-surface` | `#ECF9F1` |
| Trust ink | `--trust-ink` | `#157A4E` |
| Texte fort | `--text-strong` | `#0E1726` |
| Texte courant | `--text-body` | `#2B3648` |
| Texte atténué | `--text-muted` | `#5A6678` |
| Texte ténu | `--text-faint` | `#8893A4` |
| Page (fond) | `--surface-page` | `#F7F9FC` |
| Carte | `--surface-card` | `#FFFFFF` |
| Sunken (sous-panneau) | `--surface-sunken` | `#EFF2F6` |
| Brand deep (footer) | `--surface-brand-deep` | `#082C73` |
| Bordure subtile | `--border-subtle` | `#E9EDF3` |
| Bordure par défaut | `--border-default` | `#E2E7EE` |
| Bordure forte (inputs) | `--border-strong` | `#C2C9D4` |
| Succès | `--success` | `#1E8A5B` |
| Avertissement | `--warning` | `#C98A00` |
| Danger (refus) | `--danger` | `#D6422B` |

Gradients (héros / surfaces de marque uniquement) :
- `--grad-hero`: `linear-gradient(160deg, #0C388D 0%, #0E3C9E 55%, #1A4FBF 100%)`
- `--grad-u`: `linear-gradient(150deg, #0E3C9E 0%, #0C388D 55%, #F06D15 100%)`

### Typographie
- **Famille unique : Plus Jakarta Sans** (poids 400–800). En prod : self-host via `next/font` plutôt que CDN.
- Display / montants : **800**, tracking serré (`-0.02em`).
- Corps : 400/500. Labels/overlines : MAJUSCULES, `letter-spacing: 0.08em` (ex. `ÉTAPE 2 SUR 4`).
- **Montants : chiffres tabulaires** (`font-variant-numeric: tabular-nums`), séparateur de milliers = **espace fine** (`2 400 GHS`), code de devise toujours affiché.
- Tailles repères (mobile) : titres de page 26–30px/800, titres de carte 16–18px/700, corps 14px, labels 11–12px. Desktop : héros jusqu'à 50px/800.

### Espacement — grille 4px
`4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80`. Gutter mobile = 16px.

### Rayons
| Variable | Valeur | Usage |
|---|---|---|
| `--radius-md` | 14px | inputs, boutons |
| `--radius-lg` | 18px | cartes |
| `--radius-xl` | 24px | héros, sheets, gros panneaux |
| `--radius-pill` | 999px | pills, badges, avatars |

### Ombres (douces, teintées froid)
- `--shadow-xs` `0 1px 2px rgba(14,23,38,.06)`
- `--shadow-sm` `0 2px 6px rgba(14,23,38,.07)`
- `--shadow-md` `0 6px 18px rgba(14,23,38,.08)`
- `--shadow-lg` `0 14px 36px rgba(14,23,38,.12)`
- `--shadow-xl` `0 24px 56px rgba(8,44,115,.18)`
- Focus ring : `0 0 0 3px rgba(46,99,214,.35)`

### Motion
- Durées : `--dur-fast` 120ms (taps), `--dur-base` 200ms (états), `--dur-slow` 320ms (sheets).
- Easing : `cubic-bezier(.2,0,0,1)`. **Aucune** boucle décorative infinie, pas de parallax, spinners uniquement pour de vraies attentes async.

---

## Composants (API à reproduire fidèlement)

Recrée ces primitives en composants typés (elles sont dans `prototype/_ds/_ds_bundle.js` et utilisées partout) :

| Composant | Props clés | Notes |
|---|---|---|
| **Button** | `variant` (primary/accent/secondary/ghost), `size`, `block`, `iconLeft/iconRight`, `onClick`, `disabled` | accent (orange) = **un seul** CTA principal/écran ; **press → scale(0.97)** ; focus ring 3px |
| **Badge** | `tone` (brand/success/trust/warning/neutral/accent), `dot`, `size` | « Vérifié » = success ; séquestre/garantie = trust |
| **Card** | `variant` (raised/brand/flat), `padding`, `interactive` | hover : +2px + ombre plus profonde |
| **Avatar** | `name`, `src`, `size`, `status`, `ring` | repli initiales sur gradient de marque |
| **Input** | `label`, `hint`, `error`, `prefix/suffix`, `type` | bordure 1.5px → ring bleu au focus, rouge en erreur |
| **Select** | `label`, `options` (string ou `{value,label}`) | dropdown natif stylé, chevron Lucide |
| **Checkbox** | `checked`, `onChange`, `label`, `description` | ligne `description` pour les consentements |
| **Switch** | `checked`, `onChange`, `label` | bleu de marque à l'état on |
| **Banner** | `tone` (trust/success/warning/danger/info), `title`, `onClose` | alerte inline avec icône |
| **TrustCallout** ⭐ | `icon` (refund/lock/support/plane), `title`, `emphasis`, `variant="tile"` | **bloc signature** des garanties — vert trust |
| **Timeline** ⭐ | `steps` (`{title,caption,status,meta}`), status done/active/upcoming | **suivi logistique** Paiement → École → Logement → Arrivée |
| **TabBar** | `active`, `onChange`, `items` | nav basse mobile (icône pleine si active) |

**Icônes : `lucide-react`** (trait 2px arrondi). Map de la maquette dans `prototype/app/icons.jsx`. **Zéro emoji dans l'UI.**

**Helpers réutilisables** (dans `prototype/app/helpers.jsx`) : `Money` (conversion + formatage tabulaire), `Photo` (URL stock + **repli annoté** `onError`), `SectionLabel`, `GlassChip` (pastille sur image), et le `UMProvider` (contexte langue + devise).

---

## Écrans / vues (25 écrans × Mobile + Desktop)

Chaque écran existe en deux mises en page. **Mobile** = 430px, header de site 56px, un CTA au pouce. **Desktop** = nav horizontale, héros en split, grilles multi-colonnes, panneau récap collant à droite (détail/checkout), barre latérale pour l'espace connecté.

### Public
1. **Accueil** (`/`) — héros photo + titre « Étudie l'anglais à Accra, en toute sécurité. », bandeau de confiance (3 promesses), « Comment ça marche » (4 étapes), teaser simulateur, packs populaires (carrousel mobile / grille 3 desktop), piliers de confiance (`TrustCallout`), témoignage, stats + badges GTEC/vérifié, footer.
2. **Guides & conseils** (`/guides`) — article à la une + filtres catégories + liste (Visa, Budget, Logement, Vie à Accra).

### Offres
3. **Simulateur de budget** (`/simulateur`) — héros « Étape 1 sur 4 », slider de budget (montant en `Money`), durée (3/6/12 mois), ville (`Select`), **aperçu live** « X packs rentrent dans ton budget » (success/warning), CTA accent. Encarts confiance.
4. **Packs** (`/packs`) — **4 états** : résultats (filtres + grille de `PackCard`), **chargement** (skeletons + spinner), **vide** (budget trop bas → ajuster), **erreur** (réseau → réessayer).
5. **Détail du pack** (`/packs/[id]`) — galerie + home tour, distance école↔logement, carte école GTEC vérifiée, `TrustCallout` séquestre/garantie, détail du prix, aperçu Buddy, **barre de checkout collante** (Payer / Faire payer un proche).

### Tunnel
6. **Récapitulatif** (`/panier`) — carte pack + détail prix + garanties.
7. **Créer un compte** (`/inscription`) — prénom/nom, e-mail, indicatif+WhatsApp, mot de passe, `Banner` trust.
8. **Pièce d'identité** (`/identite`) — upload/validation CNI, `Banner` succès, document chiffré.
9. **Checkout** (`/checkout`) — choix radio « Je paie / Un proche paie », cases CGU + compréhension du séquestre.
10. **Paiement** (`/checkout/paiement`) — **état succès** (moyens MTN MoMo / Telecel Cash / Wave / Orange / Moov / Visa-Mastercard, montant, sécurisé Hubtel/Paystack) et **état échec** (`Banner` danger + réessayer).
11. **Paiement confirmé** (`/checkout/confirmation`) — héros succès, référence + reçu, `Timeline` de la suite.
12. **Faire payer un proche** (`/checkout/sponsor`) — nom + WhatsApp, montant, « on envoie un lien, sans compte ».

### Espace étudiant (layout sidebar desktop)
13. **Tableau de bord** (`/espace`) — progression, **`Timeline`** logistique, documents, carte Buddy.
14. **Documents** (`/espace/documents`) — liste téléchargeable (état rempli + **état vide**).
15. **Buddy** (`/espace/buddy`) — messagerie (bulles, composer).
16. **Accueil aéroport** (`/espace/accueil-aeroport`) — Kotoka, chauffeur, vol, `Timeline` du jour J.

### Confiance & communauté
17. **Garanties** (`/garanties`) — héros, 4 `TrustCallout`, **schéma du séquestre** (Toi → UniMate → Propriétaire), **FAQ accordéon**.
18. **Avis vérifiés** (`/avis`) — note 4,8/5 + distribution étoiles, filtres, cartes d'avis (FR + PT, badge Vérifié, photo).
19. **Parrainage** (`/parrainage`) — code copiable, partage WhatsApp, 250 GHS chacun, étapes, liste filleuls (crédité/en attente).

### Compte
20. **Profil** (`/profil`) — carte utilisateur (identité vérifiée), **préférences langue + devise** (fonctionnelles), notifications WhatsApp (`Switch`), liens compte, déconnexion.

> Les écrans 4, 10, 14 portent plusieurs **états** (chargement/vide/erreur/succès/échec) — tous présents dans la maquette, tous à conserver.

---

## Interactions & comportements

- **Boutons** : hover discret (primary fonce vers `--brand-hover`), **press = scale(0.97)**, focus ring bleu visible, disabled 50% + `not-allowed`.
- **Cartes interactives** : +2px au survol, ombre plus profonde.
- **Navigation** : header sticky (mobile + desktop), drawer (burger) mobile, sidebar dans l'espace connecté.
- **Simulateur** : le slider met à jour `Money` et l'aperçu (« X packs… ») en temps réel.
- **Packs** : skeletons pendant le chargement simulé ; vide si aucun pack ≤ budget ; erreur via flag réseau.
- **Paiement** : succès vs échec via un flag (`demoError`) — branche le vrai PSP plus tard.
- **Parrainage** : bouton copier le code (feedback « copié » 1,6 s).
- **Buddy** : zone de saisie + envoi (peut rester local en démo).
- **Transitions** : 120/200/320ms, easing `cubic-bezier(.2,0,0,1)`. Pas d'animations décoratives.

## État & données

- **Contextes** : `LanguageContext` (FR/PT/EN) + `CurrencyContext` (GHS base, FCFA, USD) — conversion et formatage centralisés. Persiste la locale (cookie) et la devise (localStorage).
- **Données de démo** (dans `prototype/app/data.jsx`) : packs (école, quartier, logement, distance, note, prix décomposé, tags GTEC/IELTS), photos (URL + mot-clé de repli), avis, filleuls. À porter dans `lib/data.ts` typé.
- **Pas de backend requis** : isole les accès derrière `lib/api.ts` (interface) pour brancher une vraie API plus tard ; simule délais et échec de paiement.

## i18n & devises

- **Langues** : FR (défaut), PT, EN — toutes les chaînes externalisées (`messages/{fr,pt,en}.json`). Le sélecteur (header + profil) change réellement la langue.
- **Devises** : GHS (base) / FCFA / USD, taux dans **un seul fichier** (`lib/currency.ts`). `Money` consomme le contexte. Toujours nommer la devise, chiffres tabulaires, espace fine.

## Accessibilité (AA)

Contrastes AA, **cibles tactiles ≥ 44px**, focus visibles, `aria-label` sur les boutons-icônes, navigation clavier, `alt` sur les images. Casse : **sentence case partout**, jamais de Title Case.

## Assets

- **Logos** : `prototype/assets/logo-unimate.png` (transparent, header), `logo-unimate-wordmark.png`, `logo-u-mark.png` (U seul, favicon/footer). Ne pas redessiner.
- **Photos** : la maquette utilise des **URLs Unsplash** avec repli annoté. ⚠️ À remplacer en prod par de **vraies photos d'Africains de l'Ouest à Accra** (étudiants, sponsors, Buddies, chauffeur ; écoles GTEC, logements vérifiés, aéroport Kotoka, scènes de rue). Le composant `Photo` gère déjà le repli si une URL échoue.
- **Icônes** : `lucide-react`.
- **Police** : Plus Jakarta Sans (self-host recommandé).

## Fichiers de ce bundle

```
PROMPT - Site UniMate Next.js.md     ← prompt de dev prêt à coller (POINT DE DÉPART)
prototype/
  UniMate Écrans (Mobile + Desktop).html   ← galerie : tous les écrans, Mobile + Desktop
  UniMate Prototype.html                    ← prototype cliquable (Public + Offres + Tunnel + Espace)
  app/        ← écrans mobile (JSX) : home, simulateur, packs, detail, account, pay, space, student, trust, content, profil + icons/helpers/data/chrome
  desktop/    ← écrans desktop (JSX) : dt-chrome, dt-public, dt-public2, dt-offres, dt-tunnel, dt-espace
  design-canvas.jsx
  _ds/        ← design system complet (tokens, styles, bundle, assets, readme)
  assets/     ← logos UniMate
```

**Pour visualiser** : ouvre les deux `.html` dans un navigateur (la galerie montre Mobile + Desktop côte à côte ; le prototype est cliquable). **Pour implémenter** : commence par le PROMPT, en gardant `_ds/` comme source de vérité visuelle.
