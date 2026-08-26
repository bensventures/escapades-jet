# Escapades Jet Privé

A satirical French travel site for **escapadesjetprive.fr**. It looks like a luxury travel-inspiration
guide to private-jet escapades: you say where you're leaving from, how many days you have and what
sort of place you're after — and it recommends nowhere, every time, then explains why with sourced
figures.

The full brief, phase plan and risk notes live in [`SCOPE.md`](./SCOPE.md).

> It is a guide, not a broker. It sells no flights, quotes no prices, takes no bookings and collects
> no contact details. Ask a broker for a plane and get nothing, and it reads as a supply problem; ask
> a guide where to go and get nothing, and it reads as a judgement. The brand is invented and borrows
> no real operator's or publication's identity. See *Risques* in `SCOPE.md`.

## Commandes

```bash
npm install
npm run dev      # localhost:4321
npm run build    # → dist/
npm run preview  # serve the built site
npm run check    # astro + typescript diagnostics
npm run verif    # dead links, orphan scoped styles, heading structure (run after build)
```

### Passer une classe à un composant enfant

`npm run verif` exists mainly to catch one Astro trap, which cost real debugging time here.

Astro scopes a component's styles by rewriting `.hero` to `.hero[data-astro-cid-PARENT]` and stamping
that attribute on the elements in *its own* template. When you pass a class down to a child
component — `<ChampVisuel class="hero">` — the rule is still compiled against the **parent's** scope
id, but the rendered element only carries the **child's**. The selector never matches, the styles
vanish, and nothing warns you: the build passes, `astro check` passes, the class is right there in
the DOM.

The child has to forward the parent's scope, which arrives among its rest props:

```astro
const { haut, bas, class: classe = '', ...rest } = Astro.props;
---
<div class:list={['champ', classe]} {...rest}>
```

`ChampVisuel` does this. Any future component that accepts a `class` from a parent must too — or
style a wrapper the parent owns instead.

## Structure

```
src/
├── consts.ts               # brand, nav, airports, filter vocabularies
├── components/
│   ├── ChampVisuel.astro   # gradient + grain field; stands in for photography
│   ├── Entete.astro        # header, transparent over a dark hero
│   ├── PiedDePage.astro    # footer
│   ├── CarteDestination.astro
│   ├── Recherche.astro     # the inspiration engine — a real GET form
│   ├── MiseEnScene.astro   # the staged search sequence
│   ├── Comparatif.astro    # the chart the jet bar cannot fit inside
│   └── Alternatives.astro  # rail & sea itineraries — the constructive close
├── data/
│   ├── alternatives.ts     # overland routes; two honestly don't work
│   ├── destinations.ts     # 6 destinations, copy + field palettes
│   ├── emissions.ts        # every figure on the site, with its source
│   ├── flotte.ts           # 4 aircraft, real published specs
│   └── temoignages.ts      # reader carnets, initials only — never a face
├── layouts/
│   └── Base.astro          # <head>, fonts, skip link, register switch
├── pages/
│   ├── index.astro         # l'accueil
│   ├── resultats.astro     # l'écran zéro — registre B
│   ├── les-appareils.astro # ce que coûte une heure de vol
│   ├── sources.astro       # méthodologie et références
│   ├── a-propos.astro      # la seule page sans second degré
│   ├── mentions-legales.astro
│   ├── 404.astro
│   └── destinations/
│       ├── index.astro     # le catalogue, groupé par ambiance
│       └── [slug].astro    # × 6 — le refus, puis l'alternative
└── styles/
    ├── tokens.css          # the two visual registers
    └── base.css            # reset, type primitives, layout primitives, a11y
```

### Le formulaire et la mise en scène

`Recherche.astro` is a plain `<form method="get" action="/resultats">` carrying three params —
`depart`, `duree`, `ambiance` (repeatable). `MiseEnScene.astro` intercepts the submit and plays a
~4.9 s staged sequence before navigating. It is strictly enhancement: with no JavaScript, or under
`prefers-reduced-motion`, the handler stands down and the form submits normally. Escape or
« Passer » skips it.

`/resultats` is prerendered, so it reads the filters in the browser. That split is deliberate — the
refusal is static and unconditional, and only the echo of what you asked is enhancement. Query
values are used solely as **keys** into the vocabularies in `consts.ts`; only the site's own labels
are ever written to the DOM, so nothing user-supplied reaches the page and there is no reflected-XSS
surface.

### Les chiffres

Every figure rendered anywhere on the site lives in `src/data/emissions.ts` with a source attached,
and every claim on `/resultats` links to the matching anchor on `/sources`. Ranges, never false
precision — « 5 à 14 fois » is sourced; an invented « 11,3 × » would hand a critic the argument.

The chart is drawn to a scale where the TGV sliver stays visible, which means the private-jet bar
cannot fit inside its frame. It is plotted at the **low** end of the published range (5 ×), so the
chart argues with the most generous assumption available to it and still runs about 4,3 screen-widths
past the edge. The bars are drawn by default in CSS; script collapses them and grows them back on
scroll, so the chart is complete with JavaScript disabled.

### Les alternatives

`src/data/alternatives.ts` carries real rail and sea itineraries. Four of the six work as a weekend;
**Marrakech and Mykonos do not, and the data says so** via `weekend: false`, which the component
surfaces rather than hides. Pretending there is a comfortable train to Mykonos would be the one lie
that discredits everything else on the site — so where the overland journey takes days, the guide's
advice is not « prenez le train pour le week-end » but « n'y allez pas pour un week-end ».

### Photographie

`ChampVisuel` currently renders a duotone gradient with a grain overlay in place of a photograph,
one palette per destination. When real images arrive, drop an `<Image />` into its `fond` slot — the
scrim and grain already sit on top and treat a photo correctly, so nothing else changes.

## Les deux registres

The site runs two visual identities and switches between them exactly once.

**Registre A — la vente.** Everything before the results. Limestone and sand grounds, deep marine
fields, one brass accent, huge photography, slow reveals. It should be indistinguishable from a real
luxury broker.

**Registre B — le refus.** `/resultats` only. Institutional grey, tight ink, one stamped
administrative red, no photography, near-instant transitions. It reads like a document handed across
a counter. The break in visual language is the punchline.

Register B is applied by setting `registre="refus"` on the `Base` layout, which stamps
`data-registre="refus"` on `<body>`. Shared token names are remapped there, so components inherit the
refusal palette without knowing which register they render in — never hard-code a hex value in a
component.

The site commits to a light ground in both registers, deliberately: a luxury brochure has no dark
mode, and Register B depends on reading like paper.

## Typographie

- **Bodoni Moda** — display only. Its hairlines vanish below ~24px, so never use it for body copy.
- **Archivo** — body and UI.
- **IBM Plex Mono** — labels, data, the search sequence. The instrument-panel voice.

Fonts are self-hosted via `@fontsource` rather than loaded from the Google Fonts CDN: this is a
French site for a French audience, and the CDN transfers visitor IPs to Google.

## Avant la mise en ligne

- [ ] **`/mentions-legales` contains placeholders** and is not legally sufficient as it stands. Fill
      in `EDITEUR` and `HEBERGEUR` at the top of `src/pages/mentions-legales.astro`. Note that the
      LCEN (art. 6-III-2) lets a *non-professional* individual publisher stay anonymous to the public
      provided the host holds their details and the site names the host — that is the version
      currently rendered. Verify Vercel's legal address on their own site; it has moved before.
- [ ] Sanity-check the rail and ferry durations in `src/data/alternatives.ts` against current
      timetables, particularly the Renfe and ONCF legs.
- [ ] Re-read the Stay Grounded factsheet by hand — only page 3 of 4 was machine-readable here.

## Accessibilité

Checked at build: one `<h1>` per page, no heading-level skips, every form control labelled, no
empty links, `<main>` and `<footer>` on every page, skip link, visible focus rings, and
`prefers-reduced-motion` honoured by the search sequence and the chart.

Contrast is enforced at token level — `--ink-3` and `--brass` are set for a 4.5:1 ratio on their
grounds rather than for looks, because they carry 9–12px mono labels. Lowest ratio on small text is
4.81:1. **If you change a colour token, re-check it**: an earlier, prettier grey failed AA at 2.62:1.

## Image de partage

`public/og.png` is generated by `node scripts/og.mjs` and **committed** — it is not part of the
build. The script rasterises text through sharp using system fonts, so regenerate it on macOS, where
Didot stands in for Bodoni Moda. Re-run it only if the headline or the palette changes.

## Déploiement

Vercel, static output, free tier. `vercel.json` sets the framework, security headers and immutable
caching for hashed assets. No adapter is needed — the build is fully static.
