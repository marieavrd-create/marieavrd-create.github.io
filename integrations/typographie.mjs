// Typographie française appliquée à chaque page après la construction : apostrophes courbes et
// espaces insécables (« mot », mot : mot ; mot ! 30 pages). On écrit les textes normalement dans
// les sources, la correction se fait ici. Les scripts, les styles et les adresses ne sont pas touchés.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { pages } from './pages.mjs';

const INSECABLE = '\u00a0';
const FINE = '\u202f';

export function corriger(texte) {
  return texte
    .replace(/(\p{L})(?:'|&#39;|&#x27;)(?=\p{L}|«|\d)/gu, '$1’')
    .replace(/« ?/g, `«${INSECABLE}`)
    .replace(/ ?»/g, `${INSECABLE}»`)
    .replace(/ :(?=\s|$)/g, `${INSECABLE}:`)
    .replace(/ ([;!?])/g, `${FINE}$1`)
    .replace(/(\d) (?=(?:pages?|diapositives?|diapos|slides|posts|affiches|colonnes|pt|px|mm|ans)\b)/g, `$1${INSECABLE}`)
    .replace(/\bn° /g, `n°${INSECABLE}`);
}

/** Corrige le texte visible, les attributs lus à voix haute et les métadonnées d'une page */
export function corrigerPage(html) {
  return html
    .split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>)/g)
    .map((bout) => {
      if (!bout.startsWith('<')) return corriger(bout);
      if (/^<(script|style|!)/.test(bout)) return bout;
      if (/^<meta\b/.test(bout)) {
        return /(?:name|property)="(?:description|og:title|og:description)"/.test(bout)
          ? bout.replace(/content="([^"]*)"/, (_, v) => `content="${corriger(v)}"`)
          : bout;
      }
      return bout.replace(/ (alt|aria-label)="([^"]*)"/g, (_, nom, v) => ` ${nom}="${corriger(v)}"`);
    })
    .join('');
}

export default function typographie() {
  return {
    name: 'typographie',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        let n = 0;
        for await (const fichier of pages(fileURLToPath(dir))) {
          await writeFile(fichier, corrigerPage(await readFile(fichier, 'utf8')));
          n++;
        }
        logger.info(`typographie française vérifiée sur ${n} pages`);
      },
    },
  };
}
