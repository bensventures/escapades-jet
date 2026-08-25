/**
 * Les destinations.
 *
 * Copy is written completely straight — this is the setup, and nothing here
 * winks. Flight durations are plausible block times from Paris–Le Bourget.
 *
 * `champ` holds the two gradient stops standing in for photography until real
 * images land (see SCOPE.md, « Photographie »). Each palette is drawn from the
 * place: Ibiza's bleached salt and evening sea, Courchevel's blue shadow on
 * snow, Marrakech's pisé and dusk.
 */

export interface Destination {
  slug: string;
  nom: string;
  region: string;
  pays: string;
  code: string;
  /** Block time from Paris–Le Bourget, hh h mm. */
  duree: string;
  ambiance: 'plage' | 'neige' | 'desert' | 'archipel' | 'vignoble';
  /** The one-line editorial hook, set in Bodoni on the card. */
  accroche: string;
  /** Two or three sentences of brochure copy. */
  chapeau: string;
  /** A true, checkable detail about the aerodrome. Authenticity is the setup. */
  note: string;
  champ: { haut: string; bas: string; encre: 'clair' | 'sombre' };
}

export const DESTINATIONS: Destination[] = [
  {
    slug: 'ibiza',
    nom: 'Ibiza',
    region: 'Baléares',
    pays: 'Espagne',
    code: 'IBZ',
    duree: '1 h 55',
    ambiance: 'plage',
    accroche: 'Arriver quand les autres repartent.',
    chapeau:
      "Les vols de ligne déposent leurs passagers à midi, avec les valises et l'attente. Vous vous poserez à dix-neuf heures, à vingt minutes de Cala Comte, pour un dîner que vous n'aurez pas eu besoin de réserver six semaines à l'avance.",
    note: "L'aéroport d'Ibiza accueille l'aviation d'affaires sur une aire dédiée, à l'écart du terminal principal.",
    champ: { haut: '#e8d5b0', bas: '#2d6c86', encre: 'clair' },
  },
  {
    slug: 'courchevel',
    nom: 'Courchevel',
    region: 'Savoie',
    pays: 'France',
    code: 'CVF',
    duree: '1 h 15',
    ambiance: 'neige',
    accroche: 'La piste la plus courte d’Europe. C’est le sujet du dîner.',
    chapeau:
      "Se poser à Courchevel n'est pas un transfert, c'est une qualification. L'altiport ne reçoit que des équipages formés spécifiquement, et vous serez sur les pistes quarante minutes après le contact des roues.",
    note: "L'altiport de Courchevel (1 722 m d'altitude) présente une piste de 537 mètres avec une pente de 18,6 %. Aucune procédure d'approche aux instruments, aucune remise de gaz possible.",
    champ: { haut: '#dbe6ee', bas: '#3d5a7a', encre: 'clair' },
  },
  {
    slug: 'saint-tropez',
    nom: 'Saint-Tropez',
    region: 'Var',
    pays: 'France',
    code: 'LTT',
    duree: '1 h 25',
    ambiance: 'plage',
    accroche: 'Quinze minutes de tarmac à la Ponche.',
    chapeau:
      "L'aérodrome de La Môle se trouve à vingt-cinq kilomètres du port, ce qui, au mois d'août, constitue le seul itinéraire de la région où l'on ne perd pas deux heures. Le reste est une affaire de voiture et de discrétion.",
    note: "La Môle–Saint-Tropez dispose d'une piste de 1 200 mètres, réservée à l'aviation générale et d'affaires.",
    champ: { haut: '#f0e2c8', bas: '#1f5f5b', encre: 'clair' },
  },
  {
    slug: 'marrakech',
    nom: 'Marrakech',
    region: 'Atlas',
    pays: 'Maroc',
    code: 'RAK',
    duree: '2 h 55',
    ambiance: 'desert',
    accroche: 'Le désert, sans la journée de voyage.',
    chapeau:
      "Trois heures depuis Le Bourget, formalités comprises. La Palmeraie au coucher du soleil, l'Atlas le lendemain, et le retour lundi matin sans que personne au bureau n'ait eu à le savoir.",
    note: "Marrakech–Ménara possède un terminal d'aviation d'affaires distinct, avec traitement des formalités à part.",
    champ: { haut: '#e3b98a', bas: '#7a3b2e', encre: 'clair' },
  },
  {
    slug: 'mykonos',
    nom: 'Mykonos',
    region: 'Cyclades',
    pays: 'Grèce',
    code: 'JMK',
    duree: '3 h 05',
    ambiance: 'archipel',
    accroche: 'L’archipel commence à la porte de l’appareil.',
    chapeau:
      "Le tender vous attend à Ornos, et les îles voisines sont à une heure de mer. Delos avant les groupes, Rinia sans personne. On revient à Mykonos pour dîner, quand la lumière tombe.",
    note: "La piste de Mykonos (1 850 m) impose des restrictions de masse au décollage en été, la chaleur réduisant la portance.",
    champ: { haut: '#f2efe6', bas: '#1c4f7c', encre: 'clair' },
  },
  {
    slug: 'gstaad',
    nom: 'Gstaad',
    region: 'Oberland bernois',
    pays: 'Suisse',
    code: 'GSMB',
    duree: '1 h 10',
    ambiance: 'neige',
    accroche: 'Le village qui a interdit les enseignes lumineuses.',
    chapeau:
      "Saanen est à six minutes du Palace. Gstaad interdit les chaînes commerciales dans sa rue principale et n'a jamais autorisé une seule enseigne au néon — ce qui explique une bonne partie de sa clientèle.",
    note: "L'aérodrome de Saanen (1 018 m d'altitude) dispose d'une piste de 1 400 mètres, ouverte à l'aviation d'affaires sur autorisation préalable.",
    champ: { haut: '#e6e8e3', bas: '#42513f', encre: 'clair' },
  },
];

export const destinationParSlug = (slug: string): Destination | undefined =>
  DESTINATIONS.find((d) => d.slug === slug);
