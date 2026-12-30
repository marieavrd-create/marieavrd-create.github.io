// Après la construction, complète les balises <img> dont l'image est dans le site :
// - width et height, pour que la page ne bouge pas pendant le chargement ;
// - sur téléphone, une version de 900 px des grands visuels des pages projet (couverture et galerie).
// Les fichiers de public/ ne changent pas, et l'ordinateur reçoit toujours l'image d'origine.
import { readFile, writeFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { pages } from './pages.mjs';

const LARGEUR = 900;

export default function images() {
  return {
    name: 'images',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const racine = fileURLToPath(dir);
        const infos = new Map();
        let petites = 0;

        const lire = async (src) => {
          if (infos.has(src)) return infos.get(src);
          let info = null;
          try {
            const fichier = join(racine, decodeURI(src));
            const { width, height } = await sharp(fichier).metadata();
            info = { width, height, fichier };
          } catch { /* image absente ou format non lu : la balise reste telle quelle */ }
          infos.set(src, info);
          return info;
        };
        const reduire = async (src, info) => {
          if (info.petite !== undefined) return info.petite;
          info.petite = null;
          if (/\.webp$/.test(src) && info.width >= LARGEUR * 1.3) {
            const sortie = info.fichier.replace(/\.webp$/, `-${LARGEUR}.webp`);
            await sharp(info.fichier).resize({ width: LARGEUR }).webp({ quality: 84 }).toFile(sortie);
            if ((await stat(sortie)).size < (await stat(info.fichier)).size * 0.8) {
              info.petite = src.replace(/\.webp$/, `-${LARGEUR}.webp`);
              petites++;
            }
          }
          return info.petite;
        };

        for await (const page of pages(racine)) {
          const html = await readFile(page, 'utf8');
          let sortie = '';
          let fin = 0;
          for (const m of html.matchAll(/<img\b[^>]*>/g)) {
            let balise = m[0];
            const src = balise.match(/ src="(\/[^"]+)"/)?.[1];
            const info = src && (await lire(src));
            if (info) {
              if (!/ width=/.test(balise)) balise = balise.replace('<img', `<img width="${info.width}" height="${info.height}"`);
              if (/ data-adapte\b/.test(balise)) {
                const petite = await reduire(src, info);
                if (petite) balise = balise.replace(' src=', ` srcset="${petite} ${LARGEUR}w, ${src} ${info.width}w" sizes="(max-width: 760px) 92vw, ${info.width}px" src=`);
              }
            }
            sortie += html.slice(fin, m.index) + balise.replace(/ data-adapte(="[^"]*")?/, '');
            fin = m.index + m[0].length;
          }
          await writeFile(page, sortie + html.slice(fin));
        }
        logger.info(`${infos.size} images mesurées, ${petites} versions pour téléphone`);
      },
    },
  };
}
