/**
 * La couche données.
 *
 * Every figure rendered anywhere on the site comes from this file, and every
 * one of them carries a source. Ranges, never false precision: « 5 à 14 fois »
 * is defensible and sourced; an invented « 11,3 × » would hand a critic the
 * whole argument.
 *
 * Deliberately generic, per-kilometre figures — the site computes nothing for a
 * specific route, because it never returns one.
 */

export interface Source {
  cle: string;
  organisme: string;
  titre: string;
  annee: string;
  url: string;
}

export const SOURCES: Record<string, Source> = {
  ademe: {
    cle: 'ademe',
    organisme: 'ADEME',
    titre: 'Base Empreinte — facteurs d’émission des transports',
    annee: 'consultée en 2026',
    url: 'https://base-empreinte.ademe.fr',
  },
  te: {
    cle: 'te',
    organisme: 'Transport & Environment',
    titre: 'Private jets: can the super-rich supercharge zero-emission aviation?',
    annee: '2021',
    url: 'https://www.transportenvironment.org/articles/private-jets-can-the-super-rich-supercharge-zero-emission-aviation',
  },
  icct: {
    cle: 'icct',
    organisme: 'ICCT',
    titre: 'Air and greenhouse gas pollution from private jets, 2023',
    annee: 'juin 2025',
    url: 'https://theicct.org/publication/air-and-ghg-pollution-from-private-jets-2023-jun25/',
  },
  stayGrounded: {
    cle: 'stayGrounded',
    organisme: 'Stay Grounded / Rester sur Terre',
    titre: 'Fiche d’information — les jets privés',
    annee: 'novembre 2023',
    url: 'https://stay-grounded.org/wp-content/uploads/2023/11/Stay-Grounded-factsheet-private-jets-FR-2023-11.pdf',
  },
};

export interface Mode {
  cle: string;
  libelle: string;
  /** gCO₂e per passenger-kilometre. A pair renders as a range. */
  valeur: number | [number, number];
  /** What to print when the number alone would overstate our confidence. */
  affichage?: string;
  note?: string;
  source: string;
  /** The one bar that leaves the frame. */
  hors_cadre?: boolean;
}

/** The scale the chart is drawn to, gCO₂e/passager·km. */
export const ECHELLE = 260;

export const MODES: Mode[] = [
  {
    cle: 'tgv',
    libelle: 'TGV',
    valeur: 3,
    affichage: '≈ 3',
    source: 'ademe',
  },
  {
    cle: 'voiture',
    libelle: 'Voiture thermique',
    valeur: 142,
    affichage: '≈ 142',
    note: 'Un seul occupant.',
    source: 'ademe',
  },
  {
    cle: 'avion',
    libelle: 'Avion de ligne, court-courrier',
    valeur: [225, 258],
    affichage: '225 – 258',
    note: 'Variable selon la distance et le taux de remplissage.',
    source: 'ademe',
  },
  {
    cle: 'jet',
    libelle: 'Jet privé',
    // Drawn at the *low* end of the sourced multiplier — 5 × the airline
    // figure — so the chart is arguing with the most generous assumption
    // available to it, and still cannot contain the bar.
    valeur: 1125,
    affichage: '5 à 14 × l’avion de ligne',
    note: 'Tracé ici sur l’hypothèse la plus favorable : 5 ×.',
    source: 'te',
    hors_cadre: true,
  },
];

/** Standalone figures used outside the chart. */
export const CHIFFRES = {
  heureDeVol: {
    valeur: '≈ 2 tonnes',
    libelle: 'de CO₂ émises par heure de vol en jet privé',
    source: 'te',
  },
  empreinteEuropeenne: {
    valeur: '8,2 tonnes',
    libelle: 'l’empreinte carbone annuelle moyenne d’un résident de l’Union européenne',
    source: 'te',
  },
  versusTrain: {
    valeur: '≈ 50 ×',
    libelle: 'l’écart entre le jet privé et le train, par passager et par kilomètre',
    source: 'te',
  },
  mondial2023: {
    valeur: '19,5 Mt',
    libelle: 'de CO₂e émises par les jets privés dans le monde en 2023',
    source: 'icct',
  },
  croissance: {
    valeur: '+ 25 %',
    libelle: 'la hausse de ces émissions en dix ans',
    source: 'icct',
  },
  partAviation: {
    valeur: '≈ 4 %',
    libelle: 'la part des jets privés dans les émissions de l’aviation civile',
    source: 'icct',
  },
  unPourCent: {
    valeur: '1 %',
    libelle:
      'de la population mondiale était responsable de la moitié des émissions de l’aviation en 2018',
    source: 'stayGrounded',
  },
  jamaisVole: {
    valeur: '80 %',
    libelle: 'de l’humanité n’a jamais mis les pieds dans un avion',
    source: 'stayGrounded',
  },
  classeAffaires: {
    valeur: '2,6 à 4,3 ×',
    libelle: 'les émissions par passager d’un siège en classe affaires, par rapport à l’économique',
    source: 'stayGrounded',
  },
  kerosene: {
    valeur: '≈ 2,5 kg',
    libelle: 'de CO₂ par litre de kérosène brûlé, à la combustion',
    source: 'ademe',
  },
} as const;

/**
 * Combustion factor for Jet A-1, kg CO₂ per litre burnt.
 *
 * Direct combustion only. It excludes the non-CO₂ effects of high-altitude
 * aviation — contrails, nitrogen oxides — which would widen every gap on this
 * site rather than narrow it. Understating our own case is the habit here.
 */
export const KG_CO2_PAR_LITRE = 2.5;

/** Reference budget: the average annual footprint of an EU resident, tonnes. */
export const BUDGET_ANNUEL_UE = 8.2;

/** How far the private-jet bar runs past the edge, at ECHELLE. */
export const DEBORDEMENT = Math.round((1125 / ECHELLE) * 10) / 10;
