/**
 * Constantes du site.
 *
 * The brand is invented. It borrows no existing operator's name, mark or
 * imagery, and the site takes no bookings, no email addresses and no phone
 * calls — see SCOPE.md, « Risques ».
 */

export const SITE = {
  nom: 'Escapades Jet Privé',
  domaine: 'escapadesjetprive.fr',
  url: 'https://escapadesjetprive.fr',
  accroche: "L'art du départ immédiat.",
  langue: 'fr-FR',
} as const;

export const NAV = [
  { libelle: 'Destinations', href: '/destinations' },
  { libelle: 'La Flotte', href: '/la-flotte' },
  { libelle: 'Conciergerie', href: '/conciergerie' },
  { libelle: 'Journal', href: '/journal' },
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

export const AMBIANCES = [
  { cle: 'plage', libelle: 'Plage' },
  { cle: 'neige', libelle: 'Neige' },
  { cle: 'desert', libelle: 'Désert' },
  { cle: 'archipel', libelle: 'Archipel' },
  { cle: 'vignoble', libelle: 'Vignoble' },
] as const;

export const CABINES = [
  { cle: 'leger', libelle: 'Jet léger', places: '4 – 6 passagers' },
  { cle: 'midsize', libelle: 'Midsize', places: '7 – 9 passagers' },
  { cle: 'lourd', libelle: 'Long-courrier', places: '10 – 16 passagers' },
] as const;

export type Ambiance = (typeof AMBIANCES)[number]['cle'];
export type Cabine = (typeof CABINES)[number]['cle'];
