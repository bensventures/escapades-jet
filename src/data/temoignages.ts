/**
 * Carnets de voyage — reader accounts sent in to the guide, printed as received.
 *
 * Initials and a city only — never a stock photograph of a real person beside a
 * fabricated quote (SCOPE.md, « Risques »). Set typographically instead; it is
 * funnier, and it is the difference between parody and passing off.
 *
 * Voice note: these are sincere. The guide hears nothing wrong with any of them
 * and prints them without comment. Everything uncomfortable arrives on the
 * reader's side of the page.
 */

export interface Temoignage {
  citation: string;
  initiales: string;
  ville: string;
  contexte: string;
}

export const TEMOIGNAGES: Temoignage[] = [
  {
    citation: 'Sublime. Discret. Nous n’avons croisé personne.',
    initiales: 'Camille R.',
    ville: 'Neuilly-sur-Seine',
    contexte: 'Le Bourget → Ibiza, juillet',
  },
  {
    citation:
      'Décidé à onze heures, décollé à quatorze. Je ne vois plus comment revenir en arrière.',
    initiales: 'Édouard V.',
    ville: 'Genève',
    contexte: 'Le Bourget → Gstaad, février',
  },
  {
    citation:
      'Les enfants ont dormi tout le vol. À l’aller comme au retour. Cela n’a pas de prix.',
    initiales: 'Marie-Alix de B.',
    ville: 'Bordeaux',
    contexte: 'Mérignac → Marrakech, avril',
  },
  {
    citation: 'Deux heures gagnées sur l’aller. Sur une vie, cela finit par compter.',
    initiales: 'Thibault M.',
    ville: 'Paris 8ᵉ',
    contexte: 'Le Bourget → Saint-Tropez, août',
  },
];
