/**
 * Les appareils.
 *
 * Not an inventory — the guide charters nothing. This is the "which aircraft
 * suits which escapade" explainer any travel guide to private aviation would
 * carry.
 *
 * Real aircraft, real published specifications, presented with complete
 * admiration. No joke is written anywhere in this file — the numbers do the
 * work on their own, which is exactly the point (SCOPE.md, « /les-appareils »).
 *
 * Figures are manufacturer/type-certificate published values, rounded. Fuel
 * burn is a cruise average; it varies with weight, altitude and stage length.
 */

export interface Appareil {
  slug: string;
  constructeur: string;
  modele: string;
  categorie: 'Jet léger' | 'Midsize' | 'Long-courrier';
  passagers: string;
  /** Maximum range, km. */
  rayon: number;
  /** Typical cruise speed, km/h. */
  vitesse: number;
  /** Typical cruise fuel burn, litres per hour. */
  consommation: number;
  argument: string;
}

export const FLOTTE: Appareil[] = [
  {
    slug: 'phenom-300e',
    constructeur: 'Embraer',
    modele: 'Phenom 300E',
    categorie: 'Jet léger',
    passagers: '6 à 8',
    rayon: 3650,
    vitesse: 839,
    consommation: 620,
    argument:
      "Le jet léger le plus livré au monde depuis dix ans. Cabine debout partielle, soute accessible en vol, et l'agrément des pistes courtes.",
  },
  {
    slug: 'citation-xls',
    constructeur: 'Cessna',
    modele: 'Citation XLS+',
    categorie: 'Midsize',
    passagers: '9',
    rayon: 3700,
    vitesse: 815,
    consommation: 750,
    argument:
      "La référence du segment intermédiaire. Cabine debout, deux pilotes, et la capacité de se poser là où les appareils plus lourds ne sont pas admis.",
  },
  {
    slug: 'falcon-7x',
    constructeur: 'Dassault',
    modele: 'Falcon 7X',
    categorie: 'Long-courrier',
    passagers: '12 à 16',
    rayon: 11019,
    vitesse: 900,
    consommation: 1500,
    argument:
      "Trois réacteurs, commandes de vol numériques, et une approche à faible vitesse qui lui ouvre les terrains difficiles. Le fleuron français.",
  },
  {
    slug: 'global-7500',
    constructeur: 'Bombardier',
    modele: 'Global 7500',
    categorie: 'Long-courrier',
    passagers: '14 à 19',
    rayon: 14260,
    vitesse: 982,
    consommation: 1900,
    argument:
      "Quatre espaces de vie distincts, dont une véritable chambre. Paris–Singapour sans escale, à Mach 0,85.",
  },
];
