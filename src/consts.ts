/**
 * Constantes du site.
 *
 * Escapades Jet Privé is a travel-inspiration guide, not a charter broker. It
 * sells no flights, quotes no prices, takes no bookings and collects no contact
 * details — it recommends destinations. That framing is deliberate: a magazine
 * that refuses to recommend anywhere is making an editorial judgement, which is
 * the argument the site is actually making. See SCOPE.md.
 */

export const SITE = {
  nom: 'Escapades Jet Privé',
  domaine: 'escapadesjetprive.fr',
  url: 'https://escapadesjetprive.fr',
  accroche: 'Le guide des escapades en jet privé.',
  langue: 'fr-FR',
} as const;

/**
 * Every nav entry points at a page that exists. « Le Journal » was here as set
 * dressing and has been removed rather than pointed at « # »: a link that goes
 * nowhere reads as a broken site, and this one trades entirely on looking
 * credible.
 */
export const NAV = [
  { libelle: 'Destinations', href: '/destinations' },
  { libelle: 'Les Appareils', href: '/les-appareils' },
] as const;

/** Real French business-aviation hubs. The authenticity is the setup. */
export const AEROPORTS = [
  { code: 'LBG', ville: 'Paris', nom: 'Paris–Le Bourget' },
  { code: 'NCE', ville: 'Nice', nom: 'Nice–Côte d’Azur' },
  { code: 'CEQ', ville: 'Cannes', nom: 'Cannes–Mandelieu' },
  { code: 'TLN', ville: 'Toulon', nom: 'Toulon–Hyères' },
  { code: 'LYS', ville: 'Lyon', nom: 'Lyon–Saint-Exupéry' },
  { code: 'BOD', ville: 'Bordeaux', nom: 'Bordeaux–Mérignac' },
] as const;

/** How long you have, rather than when you leave. */
export const DUREES = [
  { cle: 'week-end', libelle: 'Un week-end', detail: '2 à 3 jours' },
  { cle: 'quatre-jours', libelle: 'Quatre jours', detail: 'Le pont' },
  { cle: 'semaine', libelle: 'Une semaine', detail: '7 jours' },
  { cle: 'plus', libelle: 'Davantage', detail: '10 jours et plus' },
] as const;

export const AMBIANCES = [
  { cle: 'plage', libelle: 'Plage' },
  { cle: 'neige', libelle: 'Neige' },
  { cle: 'desert', libelle: 'Désert' },
  { cle: 'archipel', libelle: 'Archipel' },
  { cle: 'vignoble', libelle: 'Vignoble' },
] as const;

export type Ambiance = (typeof AMBIANCES)[number]['cle'];
export type Duree = (typeof DUREES)[number]['cle'];
