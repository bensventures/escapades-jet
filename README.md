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
```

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
│   └── MiseEnScene.astro   # the staged search sequence
├── data/
│   ├── destinations.ts     # 6 destinations, copy + field palettes
│   ├── flotte.ts           # 4 aircraft, real published specs
│   └── temoignages.ts      # reader carnets, initials only — never a face
├── layouts/
│   └── Base.astro          # <head>, fonts, skip link, register switch
├── pages/
│   ├── index.astro         # l'accueil
│   └── resultats.astro     # l'écran zéro — registre B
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

## Déploiement

Vercel, static output, free tier. `vercel.json` sets the framework, security headers and immutable
caching for hashed assets. No adapter is needed — the build is fully static.
