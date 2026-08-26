/**
 * Comment s'y rendre autrement.
 *
 * The constructive close. Real rail and sea itineraries with indicative
 * journey times — the guide stops refusing and starts suggesting.
 *
 * Two of these do not work as a weekend, and the file says so. That honesty is
 * the point: pretending there is a comfortable train to Mykonos would be the
 * one lie that discredits everything else on the site. Where the overland
 * journey takes days, the answer is not « prenez le train pour le week-end »,
 * it is « n'y allez pas pour un week-end » — go for longer, or go elsewhere.
 *
 * Durations are indicative and vary by season, day and connection.
 */

export type ModeTerrestre = 'train' | 'ferry' | 'route';

export interface Etape {
  mode: ModeTerrestre;
  de: string;
  a: string;
  duree: string;
  operateur?: string;
}

export interface Alternative {
  slug: string;
  /** Reachable in a long weekend without flying? */
  weekend: boolean;
  total: string;
  etapes: Etape[];
  /** The editorial line — what the guide actually recommends. */
  verdict: string;
}

export const ALTERNATIVES: Alternative[] = [
  {
    slug: 'courchevel',
    weekend: true,
    total: 'environ 5 h 30',
    etapes: [
      {
        mode: 'train',
        de: 'Paris-Gare de Lyon',
        a: 'Moûtiers-Salins-Brides-les-Bains',
        duree: '≈ 4 h 30',
        operateur: 'TGV direct, liaisons renforcées en saison',
      },
      { mode: 'route', de: 'Moûtiers', a: 'Courchevel 1850', duree: '≈ 45 min', operateur: 'Navette ou autocar' },
    ],
    verdict:
      'La meilleure correspondance rail-neige de France. Le train dessert le fond de la vallée, la navette monte la route : on skie l’après-midi même.',
  },
  {
    slug: 'gstaad',
    weekend: true,
    total: 'environ 5 h 30',
    etapes: [
      { mode: 'train', de: 'Paris-Gare de Lyon', a: 'Lausanne', duree: '≈ 3 h 40', operateur: 'TGV Lyria' },
      { mode: 'train', de: 'Lausanne', a: 'Montreux', duree: '≈ 20 min', operateur: 'CFF' },
      {
        mode: 'train',
        de: 'Montreux',
        a: 'Gstaad',
        duree: '≈ 1 h 30',
        operateur: 'MOB — ligne GoldenPass',
      },
    ],
    verdict:
      'La dernière heure et demie est l’un des plus beaux parcours ferroviaires d’Europe. Le trajet cesse d’être un transfert et devient une partie du séjour.',
  },
  {
    slug: 'saint-tropez',
    weekend: true,
    total: 'environ 6 h',
    etapes: [
      {
        mode: 'train',
        de: 'Paris-Gare de Lyon',
        a: 'Saint-Raphaël-Valescure',
        duree: '≈ 5 h',
        operateur: 'TGV direct',
      },
      {
        mode: 'ferry',
        de: 'Saint-Raphaël',
        a: 'Saint-Tropez',
        duree: '≈ 1 h',
        operateur: 'Les Bateaux Verts, avril à octobre',
      },
    ],
    verdict:
      'Arriver par la mer est de toute façon la bonne manière d’arriver, et vous éviterez les embouteillages de la route du golfe, qui sont une institution locale.',
  },
  {
    slug: 'ibiza',
    weekend: false,
    total: 'environ 1 jour',
    etapes: [
      { mode: 'train', de: 'Paris-Gare de Lyon', a: 'Barcelone-Sants', duree: '≈ 6 h 35', operateur: 'TGV direct' },
      {
        mode: 'ferry',
        de: 'Barcelone',
        a: 'Ibiza',
        duree: '5 h à 9 h',
        operateur: 'Traversée rapide ou de nuit',
      },
    ],
    verdict:
      'Comptez une journée pleine dans chaque sens. Le calcul ne tient pas sur deux nuits ; il tient très bien sur dix jours, cabine de nuit comprise.',
  },
  {
    slug: 'marrakech',
    weekend: false,
    total: 'environ 2 jours',
    etapes: [
      { mode: 'train', de: 'Paris', a: 'Barcelone puis Madrid', duree: '≈ 10 h', operateur: 'TGV puis AVE' },
      { mode: 'train', de: 'Madrid', a: 'Algésiras', duree: '≈ 5 h 30', operateur: 'Renfe' },
      { mode: 'ferry', de: 'Algésiras', a: 'Tanger Med', duree: '≈ 1 h 30', operateur: 'Traversée du détroit' },
      { mode: 'train', de: 'Tanger', a: 'Marrakech', duree: '≈ 5 h 30', operateur: 'ONCF, via Al Boraq' },
    ],
    verdict:
      'Deux jours à l’aller, deux au retour. Ce n’est pas un week-end, et nous ne prétendrons pas le contraire : c’est un voyage, et c’est précisément ce qui le rend mémorable.',
  },
  {
    slug: 'mykonos',
    weekend: false,
    total: 'environ 3 jours',
    etapes: [
      { mode: 'train', de: 'Paris', a: 'Milan puis Bari', duree: '≈ 15 h', operateur: 'TGV puis Frecciarossa' },
      { mode: 'ferry', de: 'Bari', a: 'Patras', duree: '≈ 15 h', operateur: 'Traversée de nuit' },
      { mode: 'route', de: 'Patras', a: 'Athènes', duree: '≈ 3 h', operateur: 'Autocar' },
      { mode: 'ferry', de: 'Le Pirée', a: 'Mykonos', duree: '2 h 30 à 5 h', operateur: 'Selon le navire' },
    ],
    verdict:
      'Trois jours de trajet pour deux jours sur place n’a aucun sens. Pour deux semaines, en revanche, la traversée de l’Adriatique est le meilleur souvenir du voyage.',
  },
];

export const alternativeParSlug = (slug: string): Alternative | undefined =>
  ALTERNATIVES.find((a) => a.slug === slug);

export const LIBELLE_MODE: Record<ModeTerrestre, string> = {
  train: 'Train',
  ferry: 'Ferry',
  route: 'Route',
};
