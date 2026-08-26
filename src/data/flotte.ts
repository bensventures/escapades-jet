import { KG_CO2_PAR_LITRE, BUDGET_ANNUEL_UE } from './emissions';

/**
 * Les appareils.
 *
 * Not an inventory — the guide charters nothing, and it is not selling these.
 * An earlier version carried admiring copy about each aircraft, which read as
 * advocacy: nobody dreams of a Citation XLS+, so spec-porn for jets buys the
 * site nothing and costs it its position.
 *
 * What is left is what a thorough guide would publish anyway — manufacturer
 * figures, consumption included — with no comment attached. The consumption
 * column is presented exactly like range and speed, because that is what makes
 * it land: the guide is not making an argument, it is filling in a table.
 *
 * Figures are published cruise values, rounded. Fuel burn varies with weight,
 * altitude and stage length.
 */

export interface Appareil {
  slug: string;
  constructeur: string;
  modele: string;
  categorie: 'Jet léger' | 'Midsize' | 'Long-courrier';
  passagers: string;
  /** Maximum seating, for the per-passenger figure at full occupancy. */
  passagersMax: number;
  /** Maximum range, km. */
  rayon: number;
  /** Typical cruise speed, km/h. */
  vitesse: number;
  /** Typical cruise fuel burn, litres per hour. */
  consommation: number;
  /** What the aircraft is for. Flat, factual, no adjectives. */
  usage: string;
}

export const FLOTTE: Appareil[] = [
  {
    slug: 'phenom-300e',
    constructeur: 'Embraer',
    modele: 'Phenom 300E',
    categorie: 'Jet léger',
    passagers: '6 à 8',
    passagersMax: 8,
    rayon: 3650,
    vitesse: 839,
    consommation: 620,
    usage: 'Liaisons européennes courtes. Accès aux pistes de moins de 1 200 mètres.',
  },
  {
    slug: 'citation-xls',
    constructeur: 'Cessna',
    modele: 'Citation XLS+',
    categorie: 'Midsize',
    passagers: '9',
    passagersMax: 9,
    rayon: 3700,
    vitesse: 815,
    consommation: 750,
    usage: 'Le segment intermédiaire. Cabine debout, équipage de deux pilotes.',
  },
  {
    slug: 'falcon-7x',
    constructeur: 'Dassault',
    modele: 'Falcon 7X',
    categorie: 'Long-courrier',
    passagers: '12 à 16',
    passagersMax: 16,
    rayon: 11019,
    vitesse: 900,
    consommation: 1500,
    usage: 'Trois réacteurs. Approche à faible vitesse, terrains difficiles.',
  },
  {
    slug: 'global-7500',
    constructeur: 'Bombardier',
    modele: 'Global 7500',
    categorie: 'Long-courrier',
    passagers: '14 à 19',
    passagersMax: 19,
    rayon: 14260,
    vitesse: 982,
    consommation: 1900,
    usage: 'Quatre espaces de vie. Paris–Singapour sans escale.',
  },
];

/** Tonnes of CO₂ emitted per hour of cruise. */
export const co2ParHeure = (a: Appareil): number =>
  (a.consommation * KG_CO2_PAR_LITRE) / 1000;

/**
 * Months of an average EU resident's entire annual footprint, burnt per hour
 * of flight.
 */
export const moisDeBudget = (a: Appareil): number =>
  (co2ParHeure(a) / BUDGET_ANNUEL_UE) * 12;

/**
 * Kilograms of CO₂ per passenger per hour, **at full occupancy** — the most
 * favourable assumption available, and rarely the real one: private jets
 * routinely fly well below capacity, and empty on repositioning legs.
 */
export const co2ParPassager = (a: Appareil): number =>
  (a.consommation * KG_CO2_PAR_LITRE) / a.passagersMax;

/**
 * French-formatted number. Trailing zero decimals are dropped, so 7,0 prints
 * as « 7 » while 1,6 keeps its decimal.
 */
export const fr = (n: number, decimales = 1): string =>
  n
    .toLocaleString('fr-FR', {
      minimumFractionDigits: decimales,
      maximumFractionDigits: decimales,
    })
    .replace(/,0+$/, '');

/** French agreement: the unit stays singular below two. */
export const pluriel = (n: number, singulier: string, plurielMot = `${singulier}s`): string =>
  n < 2 ? singulier : plurielMot;
