# UniMate — Design System

> **UniMate** (édité par **TrustLink Limited**, Accra) est une plateforme **phygitale** (digitale + accompagnement physique sur le terrain) qui aide les étudiants **francophones et lusophones d'Afrique de l'Ouest** à venir apprendre l'anglais / préparer l'IELTS-TOEFL à **Accra (Ghana)**, en toute sécurité.

This repository is the **single source of truth** for UniMate's product UI: design tokens, reusable React components, foundation specimen cards, and a high-fidelity UI kit of the mobile app. It is **mobile-first, accessible, and bilingual (FR / PT)**.

---

## 1. Product context

The typical UniMate journey, which the UI is built to serve:

1. **Simuler un budget** (montant + durée) → the platform proposes realistic "École + Logement" packs that fit *exactly* inside the budget.
2. **Explorer** des écoles certifiées **GTEC** and physically-verified housing (photos, *home tour* video, distance to school).
3. **Créer un compte**, upload an ID document.
4. **Payer** — yourself, or have a parent/sponsor pay via a secure **WhatsApp** link, *without an account*.
5. **Suivre la logistique** in real time via a timeline (**Paiement → École → Logement → Arrivée**).
6. **Récupérer ses documents** officiels (admission letter, proof of housing, receipt).
7. Be **welcomed at the airport** by a dedicated driver, then accompanied by a local **"Buddy"**.

**Trust promises — surface these prominently, everywhere:**
- 🛡️ **Garantie remboursement 100 %** en cas de refus de visa.
- 🔒 **Caution conservée en séquestre** (jamais versée directement au propriétaire).
- 💬 **Équipe humaine bilingue présente à Accra, 24/7.**

These promises are the brand's core differentiator and have a dedicated component (`TrustCallout`) and a dedicated semantic color (`--trust`, a confident green).

### Sources provided
- `uploads/screen4.png` — the **UniMate wordmark** (logo). This is the only brand asset supplied; the full "section 4" visual-identity spec referenced in the brief was **not** included, so the visual system below is **derived from the logo** (deep royal blue + warm orange) and the product's trust-first, bilingual nature. **→ See CAVEATS at the bottom.**

---

## 2. CONTENT FUNDAMENTALS — how UniMate writes

**Language.** Primary UI language is **French**, with **Portuguese** as a first-class second language (lusophone students from Cap-Vert, Guinée-Bissau…). Never write UK/US-centric idioms that don't translate. Keep sentences short — they get translated and read on small screens.

**Voice & person.** Warm, direct, reassuring — a knowledgeable older friend, not an institution. Address the student as **"tu"** (`Trouve ton pack`, `Téléverse ta pièce d'identité`), never the formal *vous*, to feel like a peer / buddy. Speak about UniMate as **"on"** / **"nous"** (`On s'occupe de tout`, `On lui enverra un lien`).

**Tone.** Calm confidence over hype. We sell **safety and certainty**, so copy reassures: state guarantees plainly and factually, never with exclamation-mark salesmanship. Money is always concrete and exact (`2 400 GHS`, `tout compris`).

**Casing.** Sentence case for everything — headings, buttons, labels. **No Title Case.** Overlines/labels may be UPPERCASE with wide tracking (`ÉTAPE 2 SUR 4`).

**Numbers & money.** Amounts use a thin space as thousands separator (`2 400 GHS`) and **tabular figures**. Always name the currency (**GHS** = Ghanaian cedi). Durations in months (`3 mois`).

**Examples of on-brand copy:**
- Hero: *"Étudie l'anglais à Accra, en toute sécurité."*
- Budget CTA: *"Trouve ton pack"* · *"Voir les packs dans mon budget"*
- Trust: *"Refus de visa = remboursement intégral, sans condition."*
- Sponsor flow: *"Fais payer un proche, sans qu'il crée de compte."*
- Status: *"Logement vérifié physiquement, à 8 min de l'école."*

**Emoji.** Used **sparingly** and only for the three trust pillars or playful micro-moments — never as decorative bullets across the UI. Prefer the line-icon set (see Iconography). The brand is trustworthy first; restraint signals seriousness.

---

## 3. VISUAL FOUNDATIONS

**Palette.** Two brand colors, taken straight from the wordmark:
- **Deep royal blue** `#0C388D` (wordmark) / `#0E3C9E` (`--brand`) — trust, institutions, calm, the digital backbone. The dominant color.
- **Warm orange** `#F06D15` (`--accent`) — energy, guidance, the human "Buddy" warmth. Used **sparingly**: one primary CTA per screen, highlights, the active step of a journey.
- **Cool slate** neutrals for text/borders/surfaces (`--ink-*`), on a very light slate page (`--surface-page` = `#F7F9FC`).
- **Trust green** `#1E8A5B` (`--trust`) exclusively for the safety guarantees, plus standard success/warning/danger semantics.

**Typography.** A single family — **Plus Jakarta Sans** — friendly geometric-humanist, trustworthy yet warm, excellent at small sizes, full Latin coverage for FR/PT. Weights 400–800. Display/amounts are 800 with tight tracking; body is 400/500. Money uses **tabular lining figures**. *(Loaded from Google Fonts CDN — see CAVEATS.)*

**Backgrounds.** Predominantly **flat light slate** (`--surface-page`) with **white cards**. Gradients are reserved for **hero/brand surfaces only** — the `--grad-hero` deep-blue and the `--grad-u` blue→orange echoing the U-mark. No noisy textures, no full-bleed stock-photo washes behind text. Real photography (school exteriors, verified rooms, home-tour video stills) lives **inside** cards with rounded corners, warm and natural in tone (not heavily filtered, not B&W).

**Corner radii.** Generous and friendly. Inputs/buttons `--radius-md` (14px), cards `--radius-lg` (18px), sheets/hero `--radius-xl` (24px), pills `999px`. Nothing sharp-cornered.

**Cards.** White surface, `--radius-lg`, a hairline `--border-subtle`, and a **soft cool-tinted shadow** (`--shadow-md` = `0 6px 18px rgba(14,23,38,.08)`). Not heavy, not flat — gently floating. Interactive cards lift 2px on hover and deepen their shadow.

**Shadows.** Soft, cool-tinted, never harsh. Scale `xs → xl`; plus a `--shadow-brand` blue glow and `--shadow-accent` orange glow for primary CTAs.

**Borders.** Hairline, low-contrast (`--border-subtle/-default`), `1–1.5px`. Inputs use a `1.5px` `--border-strong` resting border that turns to the blue focus ring on focus, red on error.

**Buttons & states.**
- *Hover:* subtle — primary darkens toward `--brand-hover`; secondary/ghost get a faint tint. No dramatic color flips.
- *Press:* **scale to 0.97** (tactile, mobile-native) — the signature interaction. No color change needed.
- *Focus:* visible `--ring` (3px blue, 35% alpha) for keyboard accessibility.
- *Disabled:* 50% opacity, shadow removed, `not-allowed`.

**Motion.** Quick and purposeful. `--dur-fast` 120ms for taps, `--dur-base` 200ms for state changes, `--dur-slow` 320ms for sheets. Easing `--ease-standard` `cubic-bezier(.2,0,0,1)`; toggles use a slightly springy `--ease-emphasized`. **No** infinite decorative loops, no bounces on content, no parallax. Spinners only for real async waits.

**Transparency & blur.** Minimal. Reserved for sticky headers / bottom sheets over scrolling content (a subtle frosted `--surface-card` overlay). Never blur behind body text.

**Layout rules.** Mobile-first, design width **430px** (`--container-mobile`). 4px spacing grid. Fixed **56px header** and **64px bottom TabBar** (safe-area aware). Comfortable gutters (16px). Generous vertical rhythm; one clear primary action per screen, always reachable by thumb.

---

## 4. ICONOGRAPHY

- **No bespoke logo redraws.** The wordmark and U-mark are raster assets in `assets/` (`logo-unimate.png` transparent, `logo-unimate-wordmark.png` on white, `logo-u-mark.png` the standalone U). Never hand-trace or regenerate them.
- **Line icons.** UniMate uses a **single-stroke, rounded** icon language (2px stroke, round caps/joins, 24×24) — the **Lucide** family is the reference and the recommended CDN set (`https://unpkg.com/lucide@latest`). It matches the few inline SVGs already shipped inside the components (`TrustCallout` shield/lock/refund, `Timeline` checks, `TabBar` glyphs, `Banner`, `Checkbox`, `Select` chevrons). When you need an icon not built into a component, pull it from Lucide at the same 2px-rounded spec. **→ This is a documented substitution; see CAVEATS.**
- **Active/filled states.** The bottom-nav icons fill (solid) when active; otherwise icons are stroked outlines.
- **Emoji** are *not* an icon system here — only the three trust pillars (🛡️ 🔒 💬) may appear in prose/marketing. Production UI uses the line icons.
- **Currency / units** are typed text with tabular figures, never icon glyphs.

---

## 5. Index / manifest

**Root**
- `styles.css` — global entry point (consumers link this). `@import`s only.
- `readme.md` — this guide. · `SKILL.md` — Agent-Skills wrapper.

**`tokens/`** — `fonts.css` · `colors.css` · `typography.css` · `spacing.css` (radii/shadows/motion/gradients) · `base.css` (reset).

**`assets/`** — `logo-unimate.png` (transparent), `logo-unimate-wordmark.png` (on white), `logo-unimate-full.png` (original), `logo-u-mark.png` (U only).

**`components/`** (React primitives — `window.UniMateDesignSystem_1d1df5`)
- `core/` — **Button**, **Badge**, **Card**, **Avatar**
- `forms/` — **Input**, **Select**, **Checkbox**, **Switch**
- `feedback/` — **Banner**, **TrustCallout** *(signature)*
- `navigation/` — **Timeline** *(signature journey tracker)*, **TabBar**

**`guidelines/cards/`** — foundation specimen cards (Colors, Type, Spacing, Brand) shown in the Design System tab.

**`ui_kits/mobile_app/`** — high-fidelity click-through of the UniMate app (budget → packs → trust/checkout → journey tracking).

---

## CAVEATS — please read

1. **Visual identity derived, not supplied.** The brief referenced an existing "section 4" visual identity, but only the **logo** was attached. The entire palette/type/spacing system was **inferred from the logo** + product nature. If a real brand spec exists, share it and I'll reconcile.
2. **Fonts are CDN-loaded.** Plus Jakarta Sans loads from Google Fonts; it is my **substitution** for whatever UniMate's real brand font is (unknown). For production, self-host the `.woff2` files and swap `tokens/fonts.css`. **If you have the real brand font, send the files.**
3. **Icons = Lucide (substitution).** No icon assets were provided; Lucide is the closest 2px-rounded match and is referenced from CDN. Swap if UniMate has its own set.
