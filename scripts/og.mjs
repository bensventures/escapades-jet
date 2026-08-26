/**
 * Génère l'image de partage (Open Graph).
 *
 * Run once with `node scripts/og.mjs` and commit the result — it is not part of
 * the build. Text is rasterised through sharp, which resolves fonts from the
 * system, so this is expected to be run on a machine with Didot available
 * (macOS). The output is a committed artefact, not a per-deploy step.
 *
 * The card carries Register B and the site's signature visual: three legible
 * bars and one that leaves the frame.
 */

import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const L = 1200;
const H = 630;
const PAD = 76;

const GROUND = '#ececea';
const INK = '#111312';
const INK_3 = '#82857f';
const RED = '#a81228';
const RULE = '#c9c9c3';

const SERIF = "Didot, 'Bodoni 72', 'Bodoni MT', Georgia, serif";
const MONO = "'IBM Plex Mono', Menlo, monospace";

/** gCO₂e/passager·km, drawn to a scale where the TGV sliver stays visible. */
const ECHELLE = 260;
const MODES = [
  { nom: 'TGV', valeur: 3 },
  { nom: 'Voiture', valeur: 142 },
  { nom: 'Avion de ligne', valeur: 225 },
  { nom: 'Jet privé', valeur: 1125, rouge: true },
];

const largeurUtile = L - PAD * 2;
const barre = (v) => (v / ECHELLE) * largeurUtile;

const barres = MODES.map((m, i) => {
  const y = 412 + i * 42;
  const w = Math.min(barre(m.valeur), L - PAD + 40);
  return `
    <text x="${PAD}" y="${y - 9}" font-family="${MONO}" font-size="15"
          fill="${m.rouge ? RED : INK_3}" letter-spacing="1.2">${m.nom}</text>
    <rect x="${PAD}" y="${y}" width="${w}" height="9" fill="${m.rouge ? RED : '#4b4e4d'}"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${H}">
  <rect width="${L}" height="${H}" fill="${GROUND}"/>

  <text x="${PAD}" y="${PAD + 14}" font-family="${MONO}" font-size="16"
        fill="${INK_3}" letter-spacing="2.6">ESCAPADES JET PRIVÉ</text>

  <text x="${PAD}" y="212" font-family="${SERIF}" font-size="76" fill="${RED}">Voyager en jet privé</text>
  <text x="${PAD}" y="292" font-family="${SERIF}" font-size="76" fill="${RED}">n’a aucun sens.</text>

  <text x="${PAD}" y="350" font-family="${SERIF}" font-size="34" fill="${INK}">Ne le faites pas.</text>

  <line x1="${PAD}" y1="386" x2="${L - PAD}" y2="386" stroke="${RULE}" stroke-width="1"/>

  ${barres}

  <text x="${PAD}" y="${H - 46}" font-family="${MONO}" font-size="15" fill="${INK_3}"
        letter-spacing="1.2">grammes de CO₂e par passager · kilomètre</text>
  <text x="${L - PAD}" y="${H - 46}" font-family="${MONO}" font-size="15" fill="${INK}"
        letter-spacing="1.2" text-anchor="end">escapadesjetprive.fr</text>
</svg>`;

await mkdir('public', { recursive: true });
await sharp(Buffer.from(svg)).png().toFile('public/og.png');

const { width, height, size } = await sharp('public/og.png').metadata();
console.log(`public/og.png — ${width}×${height}, ${Math.round(size / 1024)} Ko`);
