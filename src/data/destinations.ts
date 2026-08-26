/**
 * Les destinations.
 *
 * Copy is written completely straight — this is the setup, and nothing here
 * winks. Flight durations are plausible block times from Paris–Le Bourget.
 *
 * NOTE — `chapeau`, `paragraphes`, `aVoir`, `saison` and `note` are currently
 * NOT rendered anywhere. They were written for the destination pages, which now
 * open straight onto the refusal: brochure copy there made the page argue
 * against itself and pushed the argument far below the fold. The seduction is
 * carried by `accroche` on the cards instead.
 *
 * They are kept rather than deleted because the material is good and reusable —
 * `note` in particular (Courchevel's 537 m runway at 18,6 %) belongs on
 * /les-appareils. Delete them if that never happens.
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
  /** When the guide says to go. */
  saison: string;
  /** Editorial body for the destination page. */
  paragraphes: string[];
  /** Three things the guide points at. */
  aVoir: { titre: string; texte: string }[];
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
    saison: 'Mai, juin et octobre. Juillet et août appartiennent à quelqu’un d’autre.',
    paragraphes: [
      "Il y a deux Ibiza, et celle dont tout le monde parle occupe une bande de huit kilomètres au sud. Le reste de l'île — Sant Joan, Sant Miquel, les criques du nord-est — n'a pas beaucoup changé depuis que les premiers voyageurs y sont arrivés dans les années soixante, ce qui, sur une île de cette réputation, tient du prodige.",
      "La lumière y est la vraie raison de venir. Les salines du sud filtrent le soleil de fin de journée d'une manière que les photographes connaissent bien, et à l'ouest, Es Vedrà sort de l'eau à trois cent quatre-vingts mètres, ce qui suffit à faire taire une conversation.",
      "Le dîner se prend tard, vers vingt-deux heures, et les meilleures tables ne sont pas celles du port. Elles sont à l'intérieur des terres, sans enseigne, et il faut connaître quelqu'un — ou simplement s'y prendre à l'avance.",
    ],
    aVoir: [
      {
        titre: 'Es Vedrà',
        texte: 'L’îlot calcaire au large de Cala d’Hort. Inhabité, protégé, et visible depuis la côte au coucher du soleil.',
      },
      {
        titre: 'Ses Salines',
        texte: 'Les marais salants, exploités depuis les Phéniciens, aujourd’hui parc naturel. Flamants roses au passage migratoire.',
      },
      {
        titre: 'Le nord-est',
        texte: 'Sant Carles, le marché de Las Dalias, et les criques auxquelles on accède à pied.',
      },
    ],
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
    saison: 'De mi-décembre à mi-avril. Février pour la neige, mars pour la lumière.',
    paragraphes: [
      "Courchevel n'est pas une station mais quatre villages étagés, de 1300 au Praz jusqu'à 1850, et l'usage veut qu'on précise lequel. Le Praz a gardé ses fermes et ses mélèzes ; 1850 a des vitrines qu'on trouverait normales avenue Montaigne.",
      "L'ensemble ouvre sur les Trois Vallées, le plus vaste domaine skiable relié au monde. On peut partir le matin, déjeuner à Val Thorens et rentrer par Méribel sans jamais déchausser autrement que pour la table.",
      "L'altiport, lui, est une curiosité en soi. On le regarde depuis la terrasse du restaurant qui le surplombe, et on comprend assez vite pourquoi les équipages y sont qualifiés séparément.",
    ],
    aVoir: [
      {
        titre: 'La Saulire',
        texte: 'Le sommet à 2 738 m, la bascule vers Méribel, et la vue sur le mont Blanc quand le temps s’y prête.',
      },
      {
        titre: 'Le Praz',
        texte: 'Le village d’origine, ses tremplins olympiques de 1992, et le seul endroit de la vallée où l’on entend encore le silence.',
      },
      {
        titre: 'L’altiport',
        texte: '537 mètres de piste, 18,6 % de pente, aucune remise de gaz possible. Le spectacle est gratuit depuis la terrasse.',
      },
    ],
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
    saison: 'Mai, juin, septembre. En août, le village appartient aux autres.',
    paragraphes: [
      "Le village fait mille cinq cents mètres de long et se traverse en un quart d'heure. Tout le reste — les vignes de Ramatuelle, les pins de Gassin, les trois kilomètres de sable de Pampelonne — se trouve autour, et c'est là que se joue l'essentiel.",
      "La Ponche, l'ancien quartier des pêcheurs, a résisté à tout : aux incendies, aux promoteurs, et à sa propre réputation. On y trouve encore des façades ocre, une plage minuscule et deux ou trois tables où personne ne regarde qui entre.",
      "La citadelle domine le golfe depuis le XVIIᵉ siècle. On y monte pour la vue, à l'heure où le mistral tombe et où la lumière passe du blanc au miel.",
    ],
    aVoir: [
      {
        titre: 'La Ponche',
        texte: 'Le quartier des pêcheurs, en contrebas de la citadelle. Le seul endroit du village épargné par le mois d’août.',
      },
      {
        titre: 'Ramatuelle et Gassin',
        texte: 'Deux villages perchés à dix minutes, classés parmi les plus beaux de France, et des vignes jusqu’à la mer.',
      },
      {
        titre: 'Le sentier du littoral',
        texte: 'Douze kilomètres de côte à pied, de la Ponche au cap Camarat. Gratuit, et souvent désert.',
      },
    ],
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
    saison: 'D’octobre à avril. L’été, la ville se vide et pour de bonnes raisons.',
    paragraphes: [
      "La médina est une ville en soi, inscrite au patrimoine mondial, et l'on s'y perd volontairement pendant les deux premières heures. Passé ce délai, les repères viennent : la Koutoubia au sud-ouest, la place au nord, et les souks organisés par corporation comme ils l'étaient au XIIᵉ siècle.",
      "La Palmeraie, au nord, compte cent cinquante mille arbres et une poignée de propriétés dont on ne voit rien depuis la route. C'est là que la ville respire, et là que se trouvent les tables qu'on ne réserve pas depuis Paris.",
      "L'Atlas ferme l'horizon au sud, enneigé de décembre à mars. Une heure de route suffit à passer des quarante degrés de la plaine aux vallées de l'Ourika, ce qui explique pourquoi les Marrakchis y montent chaque week-end.",
    ],
    aVoir: [
      {
        titre: 'Jemaa el-Fna',
        texte: 'La place, à la tombée du jour, quand les cuisines s’installent. Classée par l’UNESCO au patrimoine oral de l’humanité.',
      },
      {
        titre: 'Le jardin Majorelle',
        texte: 'Le bleu de Jacques Majorelle, sauvé par Yves Saint Laurent en 1980, et le musée qui lui est consacré à côté.',
      },
      {
        titre: 'La vallée de l’Ourika',
        texte: 'Une heure de route vers l’Atlas, des villages berbères et de l’eau courante. L’antidote à la médina.',
      },
    ],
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
    saison: 'Mai, juin et septembre. Le meltem souffle en juillet et août.',
    paragraphes: [
      "Chora se visite à pied, et uniquement à pied : les ruelles ont été dessinées étroites et sans logique apparente pour égarer les pirates, et elles remplissent encore leur office avec les visiteurs. Les moulins du XVIᵉ siècle tiennent la crête au-dessus de la Petite Venise.",
      "L'intérêt de Mykonos est cependant à trois kilomètres de là, sous l'eau et sur l'île d'en face. Délos, inhabitée, fut l'un des sanctuaires les plus importants du monde grec et reste l'un des sites archéologiques les mieux conservés de Méditerranée.",
      "Le meltem, le vent du nord, décide de tout entre juillet et août : des traversées, des terrasses, et de l'humeur générale. En mai et en septembre il se tait, et l'archipel redevient ce qu'il est.",
    ],
    aVoir: [
      {
        titre: 'Délos',
        texte: 'Trente minutes de bateau. Sanctuaire d’Apollon, mosaïques intactes, et personne après seize heures — le dernier bateau repart tôt.',
      },
      {
        titre: 'La Petite Venise',
        texte: 'Les maisons de marchands construites au ras de l’eau, au XVIIIᵉ siècle. Le point le plus photographié des Cyclades.',
      },
      {
        titre: 'Ano Mera',
        texte: 'Le village de l’intérieur, à huit kilomètres, avec son monastère du XVIᵉ et une place où l’on déjeune pour le tiers du prix.',
      },
    ],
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
    saison: 'Janvier à mars pour la neige. Juin à septembre pour les alpages.',
    paragraphes: [
      "La Promenade fait quatre cents mètres, elle est piétonne, et la commune y interdit les enseignes lumineuses ainsi que la plupart des chaînes. Le résultat ressemble à un village de l'Oberland des années cinquante, ce qui est exactement l'intention.",
      "Le domaine skiable s'étend sur trois vallées et deux cantons, jusqu'au Glacier 3000 et ses pistes ouvertes une bonne partie de l'année. Il n'est pas le plus vaste des Alpes et personne, ici, ne semble s'en émouvoir.",
      "L'été, le rapport s'inverse : les alpages, les fromageries d'altitude et deux cent cinquante kilomètres de sentiers font de Gstaad une destination de marche que sa réputation hivernale masque complètement.",
    ],
    aVoir: [
      {
        titre: 'La Promenade',
        texte: 'Quatre cents mètres piétonniers, sans néon et sans chaîne. La municipalité y veille depuis des décennies.',
      },
      {
        titre: 'Glacier 3000',
        texte: 'Le glacier des Diablerets, la passerelle suspendue entre deux sommets, et du ski une grande partie de l’année.',
      },
      {
        titre: 'La ligne du GoldenPass',
        texte: 'Le train à voie métrique de Montreux, qui monte par Château-d’Œx. À faire dans ce sens, assis à droite.',
      },
    ],
    champ: { haut: '#e6e8e3', bas: '#42513f', encre: 'clair' },
  },
];

export const destinationParSlug = (slug: string): Destination | undefined =>
  DESTINATIONS.find((d) => d.slug === slug);
