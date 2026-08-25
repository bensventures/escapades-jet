# Escapades Jet Privé

A satirical French travel site for **escapadesjetprive.fr**. It looks like a private-jet charter
brochure, takes a lavish set of search filters, and returns zero results — every time — then explains
why, with sourced figures.

The full brief, phase plan and risk notes live in [`SCOPE.md`](./SCOPE.md).

> The brand is invented. It borrows no real operator's name, mark or imagery, and the site takes no
> bookings, no email addresses and no phone calls. See *Risques* in `SCOPE.md`.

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
├── consts.ts          # brand, nav, airports, filter vocabularies
├── layouts/
│   └── Base.astro     # <head>, fonts, skip link, register switch
├── pages/
│   └── index.astro    # placeholder until phase 01
└── styles/
    ├── tokens.css     # the two visual registers
    └── base.css       # reset, type primitives, layout primitives, a11y
```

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
