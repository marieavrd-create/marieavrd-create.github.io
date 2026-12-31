// Passage d'une page à l'autre (transitions de vue du navigateur, activées dans global.css).
// Ce script dit seulement quels éléments se répondent :
//   vignette ⇄ page projet : le visuel devient la couverture, la pastille suit
//   projet → projet suivant : le titre du bas devient le titre de la page
// Placé dans le <head> : la page qui arrive doit être prête avant son premier affichage.
// Sans prise en charge, ou avec « réduire les animations », les pages s'ouvrent normalement.
(() => {
  const chemin = (url) => new URL(url).pathname.replace(/\/$/, '') || '/';
  const estProjet = (c) => c.startsWith('/projets/');
  const lien = (zone, c) => [...document.querySelectorAll(`${zone} a[href]`)].find((a) => chemin(a.href) === c);
  // Un élément hors de l'écran ne vole pas : au moins 80px doivent se voir sous l'en-tête
  const vu = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && Math.min(r.bottom, innerHeight) - Math.max(r.top, 70) >= Math.min(80, r.height);
  };

  // Les éléments de cette page qui répondent à l'autre
  const paires = (autre) => {
    const ici = chemin(location.href);
    const carte = lien('.carte', autre);
    if (carte) return { visuel: carte.querySelector('.carte-img'), pastille: carte.querySelector('.point') };
    if (!estProjet(ici)) return {};
    const suite = lien('.suivant', autre);
    if (suite) return { titre: suite, pastille: document.querySelector('.suivant .point') };
    const pastille = document.querySelector('.numero .point');
    return estProjet(autre) ? { titre: document.querySelector('.tete h1'), pastille } : { visuel: document.querySelector('.couverture img'), pastille };
  };

  let nommes = [];
  const effacer = () => {
    nommes.forEach((el) => (el.style.viewTransitionName = ''));
    nommes = [];
  };
  const nommer = (autre) => {
    effacer();
    for (const [nom, el] of Object.entries(paires(autre))) {
      if (!el || !vu(el)) continue;
      el.style.viewTransitionName = nom;
      nommes.push(el);
      // L'élément arrive déjà visible : il ne rejoue pas son apparition
      el.closest('[data-apparait]')?.classList.add('deja-la');
    }
  };

  addEventListener('pageswap', (e) => {
    if (e.viewTransition && e.activation?.entry?.url) nommer(chemin(e.activation.entry.url));
  });
  addEventListener('pagereveal', (e) => {
    effacer(); // page retrouvée avec le bouton Précédent
    const depuis = window.navigation?.activation?.from?.url;
    if (!e.viewTransition || !depuis) return;
    // « Tous les projets » mène à une ancre : on s'y place avant de chercher ce qui est visible
    if (location.hash && navigation.activation.navigationType === 'push') document.getElementById(location.hash.slice(1))?.scrollIntoView();
    nommer(chemin(depuis));
    e.viewTransition.finished.finally(effacer);
  });
})();
