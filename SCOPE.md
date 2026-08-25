# Escapades Jet Privé — périmètre de construction

**escapadesjetprive.fr** — A luxury private-jet travel site, built with total sincerity, whose
search engine has exactly one behaviour: it finds nothing, and explains why.

| | |
|---|---|
| Stack | Astro, static output |
| Langue | FR uniquement |
| Hébergement | Vercel (gratuit), déploiement local-first |
| Registre | Pince-sans-rire jusqu'à l'écran de résultats |
| Effort | 5,5 – 7 jours |
| Statut | Dépôt vide |

---

## Ce qui est arrêté

Settled. Everything below assumes these; recorded so we don't relitigate at hour forty.

| Décision | Choix | Conséquence |
|---|---|---|
| Framework | Astro, static output | Ships ~0 JS by default; islands only for the form and the search sequence. |
| Langue | French only | No i18n layer, no switcher. Copy lives inline in components and content files. |
| Données climat | Generic per-km, sourced | No per-route maths, no aircraft modelling. One comparison table, cited on-page. |
| Ton | Deadpan until the results page | Nothing winks. The polish *is* the setup — a sloppy site lets the reader off early. |
| Dans le périmètre | Search theatre · destination pages · alternatives | Three extras, all load-bearing for the joke. |
| Reporté | Shareable image card | Nice, not necessary. Canvas export lands in v2. |

---

## Le parcours — la colonne vertébrale

This is the product. Five beats, in order. The site is a setup and a punchline, and every build
decision serves the timing.

### 01 · La page d'accueil vend, sans ironie

Full-bleed photography, generous white space, a serif masthead. Nav reads
*Destinations · La Flotte · Conciergerie · Journal*. Testimonials, an Instagram-style grid, a fleet
strip. Nothing here is a joke. If a real broker's marketing director would sign it off, it's working.

### 02 · Les filtres sont généreux

Departure from the real French business-aviation hubs — Le Bourget, Nice-Côte d'Azur,
Cannes-Mandelieu, Toulon-Hyères. Destination, dates, passenger count, cabin class, and an
*ambiance* filter (plage / neige / désert / archipel). Make the choice architecture lavish. Every
extra filter raises the fall.

### 03 · La recherche se donne en spectacle

Four to six seconds of staged work:

```
● Interrogation de 340 opérateurs…
● Vérification des créneaux — Le Bourget
● Calcul de l'empreinte carbone…
○ ─────────────────────────────
        ▓▓▓▓▓▓▓▓░░░░  73 %
```

That third step is the tell, and it lands a beat before the reader can name why.

### 04 · Zéro résultat, et la direction artistique rompt le contrat

The reveal is carried by **art direction, not just copy**. Everything before this page is warm,
photographic, expensive. This page strips to stark type on flat ground — no imagery, no gradient,
just a number and an argument. The visual whiplash does half the work.

> **0**
> Aucun vol ne correspond à votre recherche.
> *Ce n'est pas une erreur. Nous n'en proposerons jamais.*

### 05 · Puis ça devient constructif

The refusal closes with a real itinerary to the same destination — night train, ferry, TGV — with
genuine journey times. The site stops being a scold and becomes a suggestion. This is the difference
between people sharing it and people rolling their eyes.

---

## Une seule visualisation porte l'argument

Centrepiece of the results page, and the only data-viz on the site. Bars scaled so the honest
comparison is legible — which means **the private-jet bar cannot fit in the frame**. That's not a
design trick; it's what the numbers do.

```
gCO₂e par passager·km

TGV                            ≈ 3    ▏
Voiture thermique            ≈ 142    ▓▓▓▓▓▓▓▓▓▓▓▓▓▓
Avion de ligne, court-courrier 225–258 ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
Jet privé          5–14 × l'avion      ████████████████████████████████→
                                                                    (hors cadre)
```

The TGV sliver and the jet bar leaving the frame are both true at the same scale. Animate the bars
growing on reveal; let the accent bar run past the edge and keep going.

Use **ranges, never false precision**. « 5 à 14 fois » is defensible and sourced; an invented
« 11,3 × » hands a critic the whole argument.

---

## Les chiffres, et d'où ils viennent

The entire data layer is one file — roughly forty lines of TypeScript. Every figure that appears on
screen carries a footnote link to a `/sources` page holding the full citation.

| Affirmation | Chiffre | Source |
|---|---|---|
| TGV | ≈ 3 g/pax·km | ADEME, Base Empreinte (via impactco2.fr) |
| Voiture thermique | ≈ 142 g/pax·km | ADEME, Base Empreinte |
| Avion court-courrier | 225 – 258 g/pax·km | ADEME, Base Empreinte |
| **Jet privé vs. avion de ligne** | **5 – 14 ×** | Transport & Environment (2021) |
| **Jet privé vs. train** | **≈ 50 ×** | Transport & Environment (2021) |
| Une heure de vol | ≈ 2 t CO₂ | Transport & Environment |
| Budget annuel moyen, UE | 8,2 t CO₂e / an | Transport & Environment |
| Émissions mondiales, jets privés 2023 | 19,5 Mt CO₂e | ICCT (juin 2025) |
| Croissance sur dix ans | + 25 % | ICCT (juin 2025) |

> **La statistique qui tue** — ICCT, juin 2025: private jets emitted more greenhouse gas in 2023 than
> *every single flight departing Heathrow* that year. One line, no chart needed. Give it its own screen.

Verify each figure against the primary document before it ships. I sourced these from the publishers,
but a number on a satire site gets read adversarially — and that's the point.

**Références**
- ADEME, Base Empreinte — <https://base-empreinte.ademe.fr> · <https://impactco2.fr>
- Transport & Environment (2021), *Private jets: can the super-rich supercharge zero-emission aviation?*
  <https://www.transportenvironment.org/articles/private-jets-can-the-super-rich-supercharge-zero-emission-aviation>
- ICCT (juin 2025), *Air and greenhouse gas pollution from private jets, 2023*
  <https://theicct.org/publication/air-and-ghg-pollution-from-private-jets-2023-jun25/>

---

## Arborescence

Nine routes, six of them generated from one content collection.

| Route | Rôle |
|---|---|
| `/` | Accueil — the sell |
| `/destinations` | Index, editorial grid |
| `/destinations/[slug]` | × 6, from content collection |
| `/resultats` | The payload — reads query params |
| `/la-flotte` | Real aircraft, real fuel burn |
| `/sources` | Méthodologie et références |
| `/a-propos` | The truth, for anyone who looks |
| `/404` | In character |

> **Décision d'architecture** — `/resultats` must be a **real page reading real query params**, not a
> JS overlay on the homepage. That single choice buys three things: the punchline is linkable and
> shareable, it works with JavaScript disabled, and the search theatre becomes a progressive
> enhancement rather than a dependency.

`/la-flotte` is quietly the best page on the site. List actual aircraft — Falcon 7X, Citation XLS,
Global 7500 — with their genuine specifications, fuel burn included, presented with complete
admiration. It reads as luxury spec-porn and as an indictment, and you don't write a single joke.

---

## Deux registres visuels

The site holds two looks and switches between them at exactly one moment.

**Registre A — tout ce qui précède les résultats.** Reference points: Aman, Le Collectionist,
*Cereal*, Kinfolk. Muted and expensive — bone, sand, deep marine, a single brass note. High-contrast
serif for display, quiet grotesque for body. Enormous photographs, generous margins, slow fades on
scroll. Restraint reads as money.

**Registre B — la page de résultats uniquement.** Flat ground, no photography, tight type, one
accent. The bars move, nothing else does. It should feel like the marketing department left the room.

`CLAUDE.md` warns against generic AI aesthetics, and there's a real tension: Register A's brief *is*
to look like a convincing luxury travel site. Resolve it by being specific rather than novel — pick
actual reference sites and match their spacing and type scale deliberately. Generic luxury and
well-executed luxury look very different side by side.

**Photographie.** Unsplash or Pexels, **downloaded and self-hosted** — never hot-linked — credited on
`/sources`. Astro's `<Image />` handles responsive variants. Budget an hour on selection alone; the
images carry Register A almost entirely.

---

## Chantier

Sequential; each phase is deployable, so you can put it in front of someone early. Estimates assume
you're driving Claude Code, and they're honest about where the time actually goes.

| # | Phase | Contenu | Est. |
|---|---|---|---|
| 00 | Socle | Astro scaffold, Vercel project, domain + DNS, design tokens, fonts, deploy pipeline green. | 0,5 j |
| 01 | Identité & accueil | Register A design system, hero, destination cards, fleet strip, testimonials, footer. | 1 – 1,5 j |
| 02 | Formulaire & mise en scène | Filter island, query-param submit, staged search sequence, transition to `/resultats`. | 1 j |
| 03 | L'écran zéro | Register B, the chart, the sourced figures, the ICCT screen, `/sources`. | 1 j |
| 04 | Destinations & alternatives | Content collection, 6 destination pages, alternatives with real journey times. **Copy-heavy.** | 1,5 – 2 j |
| 05 | Finitions | OG images, meta, `/a-propos`, 404, a11y pass, reduced-motion, Lighthouse. | 0,5 – 1 j |

**Total : 5,5 – 7 jours.** The critical path is not code — it's French copywriting. Six destination
pages in convincing luxury-broker voice is the largest single line item, and the one that can't be
rushed without the conceit collapsing.

---

## Risques

**Être pris pour un vrai courtier.** Deadpan is the right call and it carries real exposure. Guard
rails: an invented brand borrowing no existing operator's name, logo or imagery; **no booking flow,
no email capture, no phone number** anywhere; a findable `/a-propos`; an OG description that doesn't
actively deceive a search engine. Stay clearly on the parody side of French advertising law.

**Le problème du rebond.** The payload only fires after a search. Someone who lands, admires the hero
and leaves has seen a site that *glorifies* private jets. Mitigate by putting the argument on the
destination pages too, plus a quiet line in the footer.

**Faux témoignages, vrais visages.** Never put a stock photograph of a real person next to a
fabricated quote. Use initials and a city, set typographically. « Camille R., Neuilly » is funnier
than a face anyway.

**Accessibilité d'une blague fondée sur un délai.** The search sequence must be skippable, must
respect `prefers-reduced-motion` (jump straight to the result), and must announce the outcome to a
screen reader via a live region. A four-second wait with no accessible output is just a broken form.

---

## Reporté

- **Carte partageable.** Client-side canvas render of the verdict at 1080 × 1920, carrying the
  comparison and the domain. The obvious v2 — build it once the copy has settled.
- **Édition anglaise.** Only worth doing if the French version travels. Needs a translator, not a
  translation.
- **Compteur en direct.** A running estimate of private-jet departures from Le Bourget today. Needs a
  data source and probably a server function — out of scope for a static site, but it would be the
  strongest thing on the page.

---

*Périmètre établi le 25 août 2026.*