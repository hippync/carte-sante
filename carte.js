/* La carte : dessin SVG, zoom, déplacement, sélection.
   dessinerCarte() sert à l'accueil, à la vue Explorer et à la vignette de chaque station. */

const { lignes: LIGNES, zones: ZONES, correspondances: LIENS, parcours: PARCOURS } = window.CARTE;
const STATIONS = [1, 2, 3, 4, 5, 6].flatMap(i => window.CARTE['stations' + i]);
const LIGNE = Object.fromEntries(LIGNES.map(l => [l.id, l]));
const STATION = Object.fromEntries(STATIONS.map(s => [s.id, s]));
const MONDE = { x: -30, y: 10, l: 1690, h: 985 };
const mouvementReduit = matchMedia('(prefers-reduced-motion: reduce)');

/* Échappe le HTML et pose les espaces insécables du français (« ? », « 30 % », « 21,25 $ »). */
const esc = t => String(t).replace(/ ([?!:;»%$])/g, '\u00A0$1').replace(/« /g, '«\u00A0').replace(/1 866 /g, '1\u00A0866\u00A0').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const stationsDe = ligne => STATIONS.filter(s => s.ligne === ligne);
const couleurs = ligne => `--c:${LIGNE[ligne].couleur};--e:${LIGNE[ligne].encre}`;

/* Les correspondances d'une station, dans l'ordre : majeures d'abord. */
function correspondancesDe(id) {
  return LIENS.map((lien, i) => ({ ...lien, i }))
    .filter(l => l.entre.includes(id))
    .map(l => ({ i: l.i, raison: l.raison, majeure: l.majeure, station: STATION[l.entre.find(e => e !== id)] }))
    .sort((a, b) => (b.majeure ? 1 : 0) - (a.majeure ? 1 : 0));
}

/* Un tracé de ligne avec des coudes arrondis. */
function chemin(points, rayon = 26) {
  let d = `M${points[0]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [p, c, n] = [points[i - 1], points[i], points[i + 1]];
    const vers = q => {
      const long = Math.hypot(q[0] - c[0], q[1] - c[1]), r = Math.min(rayon, long / 2);
      return [c[0] + (q[0] - c[0]) * r / long, c[1] + (q[1] - c[1]) * r / long];
    };
    d += `L${vers(p)}Q${c} ${vers(n)}`;
  }
  return d + `L${points.at(-1)}`;
}

function arc(a, b) {
  const { x: x1, y: y1 } = a.carte, { x: x2, y: y2 } = b.carte;
  const dx = x2 - x1, dy = y2 - y1;
  return `M${x1} ${y1}Q${(x1 + x2) / 2 - dy * .14} ${(y1 + y2) / 2 + dx * .14} ${x2} ${y2}`;
}

function etiquette(s) {
  const { x, y, etiquette: cote } = s.carte;
  /* haut, bas, droite, gauche ; ag : en haut à gauche, hd : en haut vers la droite, pour éviter un tracé. */
  const p = { h: [x, y - 22, 'middle'], b: [x, y + 22, 'middle'], d: [x + 24, y, 'start'], g: [x - 24, y, 'end'], ag: [x - 16, y - 17, 'end'], hd: [x - 12, y - 21, 'start'] }[cote];
  const dy = { h: '0', ag: '0', hd: '0', b: '.75em', d: '.35em', g: '.35em' }[cote];
  return `<text x="${p[0]}" y="${p[1]}" dy="${dy}" text-anchor="${p[2]}">${esc(s.titre)}</text>`;
}

const MAJEURES = new Set(LIENS.filter(l => l.majeure).flatMap(l => l.entre));

function dessinerCarte({ vue = MONDE, interactif = false, choisie = null, taille = 19, classe = '', cadrage = 'xMidYMid slice' } = {}) {
  const liees = new Set(choisie ? correspondancesDe(choisie).map(c => c.station.id) : []);
  const etat = s => !choisie ? '' : s.id === choisie ? 'choisie' : liees.has(s.id) ? 'liee' : 'loin';
  return `<svg class="carte ${classe}" viewBox="${vue.x} ${vue.y} ${vue.l} ${vue.h}" preserveAspectRatio="${cadrage}" style="--t:${taille}px"
    ${interactif ? 'role="group" aria-label="Carte des 36 stations. Flèches gauche et droite : suivre la ligne. Flèches haut et bas : changer de ligne. Entrée : ouvrir la station."' : 'aria-hidden="true"'}>
    <g class="monde">
      <g class="zones">${ZONES.map(z => `<path d="${z.trace}" fill="${z.teinte}"/><text x="${z.x}" y="${z.y}" text-anchor="${z.ancre}">${esc(z.nom)}</text>`).join('')}</g>
      <g class="traces">${LIGNES.map(l => `<path d="${chemin(l.trace)}" stroke="${l.couleur}" data-ligne="${l.id}"/>`).join('')}</g>
      <g class="arcs">${LIENS.map((l, i) => {
        if (!interactif && !l.entre.includes(choisie)) return '';
        const d = arc(STATION[l.entre[0]], STATION[l.entre[1]]);
        return `<g class="arc ${l.entre.includes(choisie) ? 'actif' : ''}" data-lien="${i}"><path class="prise" d="${d}"/><path class="trait" d="${d}"/></g>`;
      }).join('')}</g>
      <g class="couloirs">${LIENS.map((l, i) => {
        if (!l.majeure) return '';
        const [a, b] = l.entre.map(e => STATION[e].carte);
        return `<g class="couloir ${choisie && !l.entre.includes(choisie) ? 'loin' : ''}" data-lien="${i}"><path d="M${a.x} ${a.y}L${b.x} ${b.y}"/><path d="M${a.x} ${a.y}L${b.x} ${b.y}"/></g>`;
      }).join('')}</g>
      <path class="trajet"/>
      <g class="pastilles">${LIGNES.map(l => `<g data-ligne="${l.id}" style="${couleurs(l.id)}" transform="translate(${l.pastille})"><circle r="21"/><text dy=".36em">${l.numero}</text></g>`).join('')}</g>
      <g class="stations">${STATIONS.map((s, i) => `<g class="station ${etat(s)} ${MAJEURES.has(s.id) ? 'majeure' : ''}" data-id="${s.id}" data-ligne="${s.ligne}" style="${couleurs(s.ligne)}"
        ${interactif ? `role="button" tabindex="${i ? -1 : 0}" aria-label="${esc(`${s.titre}, station ${s.numero}, ${LIGNE[s.ligne].nom}, ${correspondancesDe(s.id).length} correspondances`)}"` : ''}>
        <circle class="prise" cx="${s.carte.x}" cy="${s.carte.y}" r="30"/><circle class="halo" cx="${s.carte.x}" cy="${s.carte.y}" r="22"/><circle class="point" cx="${s.carte.x}" cy="${s.carte.y}" r="11"/>${etiquette(s)}</g>`).join('')}</g>
      <g class="jalons"></g>
    </g></svg>`;
}

/* La carte manipulable de la vue Explorer. */
function creerExplorateur({ plan, bulle, surStation, surOuvrir, surLien, surVide, margeDroite, margeBas }) {
  plan.innerHTML = dessinerCarte({ interactif: true });
  const svg = plan.firstElementChild, monde = svg.querySelector('.monde');
  svg.removeAttribute('viewBox');
  const noeud = id => svg.querySelector(`.station[data-id="${id}"]`);
  let v = { k: 1, x: 0, y: 0 }, largeur = 0, hauteur = 0, animation = 0, prete = false;

  const kAjuste = () => Math.min(largeur / MONDE.l, hauteur / MONDE.h);
  const borner = k => Math.min(2.6, Math.max(kAjuste() * .8, k));

  function appliquer() {
    /* On ne peut pas perdre la carte : son centre visible reste toujours dans le monde. */
    v.x = Math.min(largeur / 2 - MONDE.x * v.k, Math.max(largeur / 2 - (MONDE.x + MONDE.l) * v.k, v.x));
    v.y = Math.min(hauteur / 2 - MONDE.y * v.k, Math.max(hauteur / 2 - (MONDE.y + MONDE.h) * v.k, v.y));
    monde.setAttribute('transform', `translate(${v.x} ${v.y}) scale(${v.k})`);
    /* Les étiquettes restent lisibles : de 13 à 18 px à l'écran, quel que soit le zoom. */
    svg.style.setProperty('--t', Math.min(18, Math.max(13, 15.5 * Math.sqrt(v.k))) / v.k + 'px');
    svg.classList.toggle('eloignee', v.k < .56);
  }

  function aller(cible, doux = true) {
    cancelAnimationFrame(animation);
    if (!doux || mouvementReduit.matches) { v = cible; return appliquer(); }
    const depart = { ...v }, t0 = performance.now();
    (function pas(t) {
      const p = Math.min(1, Math.max(0, (t - t0) / 380)), e = 1 - (1 - p) ** 3;
      for (const c of ['k', 'x', 'y']) v[c] = depart[c] + (cible[c] - depart[c]) * e;
      appliquer();
      if (p < 1) animation = requestAnimationFrame(pas);
    })(t0);
  }

  /* Cadre une liste de points dans la partie de la carte que le panneau ne couvre pas. */
  function cadrer(points, { kMax = 1.15, kMin = 0, marge = 50, doux = true } = {}) {
    /* L'étiquette compte : à gauche ou à droite du point, elle doit rester visible. */
    const xs = points.flatMap(p => [p.x - (p.etiquette === 'g' ? 160 : 40), p.x + (p.etiquette === 'd' ? 120 : 40)]), ys = points.map(p => p.y);
    const [x1, x2, y1, y2] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const l = largeur - margeDroite(), h = hauteur - margeBas();
    const m = Math.min(marge, l * .18);
    const k = borner(Math.max(kMin, Math.min(kMax, (l - 2 * m) / Math.max(1, x2 - x1), (h - 2.8 * m) / Math.max(1, y2 - y1))));
    aller({ k, x: l / 2 - (x1 + x2) / 2 * k, y: h / 2 - (y1 + y2) / 2 * k + 14 }, doux);
  }

  function toutVoir(doux) {
    const l = largeur - margeDroite();
    const h = hauteur - (hauteur > 560 ? 62 : 0); /* place pour la légende et les boutons */
    const kk = borner(Math.min(l / MONDE.l, h / MONDE.h));
    aller({ k: kk, x: l / 2 - (MONDE.x + MONDE.l / 2) * kk, y: h / 2 - (MONDE.y + MONDE.h / 2) * kk }, doux);
  }

  /* Vue de départ : toute la carte sur grand écran, la première ligne sur téléphone. */
  function vueInitiale(doux) {
    if (kAjuste() >= .5) return toutVoir(doux);
    const k = .66;
    aller({ k, x: largeur / 2 - 560 * k, y: hauteur / 2 - 735 * k }, doux);
  }

  function zoomer(f, cx = (largeur - margeDroite()) / 2, cy = hauteur / 2, doux = false) {
    const k = borner(v.k * f), r = k / v.k;
    aller({ k, x: cx - (cx - v.x) * r, y: cy - (cy - v.y) * r }, doux);
  }

  /* Sélection : une station, une ligne, une correspondance, ou un parcours éclairé jusqu'à l'étape « rang ». */
  function montrer({ station, ligne, parcours, rang = 5, lien } = {}) {
    const faites = parcours ? parcours.etapes.slice(0, rang + 1).map(e => STATION[e[0]]) : [];
    const liens = station ? correspondancesDe(station).map(c => c.i) : lien != null ? [lien] : [];
    const proches = new Set(station ? correspondancesDe(station).map(c => c.station.id) : lien != null ? LIENS[lien].entre : faites.map(s => s.id));
    const selection = Boolean(station || ligne || parcours || lien != null);
    svg.classList.toggle('selection', selection);
    svg.querySelectorAll('.station').forEach(n => {
      const s = STATION[n.dataset.id], choisie = s.id === station;
      const liee = proches.has(s.id) || s.ligne === ligne;
      n.classList.toggle('choisie', choisie);
      n.classList.toggle('liee', liee);
      n.classList.toggle('loin', selection && !choisie && !liee);
      if (choisie) { n.setAttribute('aria-current', 'true'); activer(n, false); } else n.removeAttribute('aria-current');
    });
    svg.querySelectorAll('.traces path, .pastilles g').forEach(n => {
      const garde = !selection || n.dataset.ligne === ligne || n.dataset.ligne === STATION[station]?.ligne;
      n.classList.toggle('loin', !garde);
    });
    svg.querySelector('.trajet').setAttribute('d', faites.slice(1).map((s, i) => arc(faites[i], s)).join(''));
    svg.querySelector('.jalons').innerHTML = faites.map((s, i) => `<g class="${i === rang ? 'ici' : ''}" transform="translate(${s.carte.x} ${s.carte.y})"><circle r="${i === rang ? 21 : 16}"/><text dy=".36em">${i + 1}</text></g>`).join('');
    svg.querySelectorAll('.arc').forEach(n => n.classList.toggle('actif', liens.includes(+n.dataset.lien)));
    svg.querySelectorAll('.couloir').forEach(n => n.classList.toggle('loin', selection && !liens.includes(+n.dataset.lien)));
  }

  /* Un seul arrêt de tabulation pour la carte, puis les flèches. */
  function activer(n, focus = true) {
    svg.querySelectorAll('.station[tabindex="0"]').forEach(x => x.setAttribute('tabindex', -1));
    n.setAttribute('tabindex', 0);
    if (focus) { n.focus({ preventScroll: true }); garderVisible(n.dataset.id); }
  }
  function garderVisible(id) {
    const { x, y } = STATION[id].carte, sx = x * v.k + v.x, sy = y * v.k + v.y, l = largeur - margeDroite(), h = hauteur - margeBas();
    if (sx < 60 || sx > l - 60 || sy < 90 || sy > h - 60) aller({ k: v.k, x: l / 2 - x * v.k, y: h / 2 - y * v.k });
  }
  svg.addEventListener('keydown', e => {
    const n = e.target.closest('.station');
    if (!n) return;
    const s = STATION[n.dataset.id], li = LIGNES.findIndex(l => l.id === s.ligne), groupe = stationsDe(s.ligne), rang = groupe.indexOf(s);
    const cible = { ArrowRight: groupe[rang + 1], ArrowLeft: groupe[rang - 1], ArrowDown: LIGNES[li + 1] && stationsDe(LIGNES[li + 1].id)[rang], ArrowUp: LIGNES[li - 1] && stationsDe(LIGNES[li - 1].id)[rang], Home: groupe[0], End: groupe[5] }[e.key];
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); surStation(s.id, true); }
    else if (e.key.startsWith('Arrow') || e.key === 'Home' || e.key === 'End') { e.preventDefault(); if (cible) activer(noeud(cible.id)); }
    else if (e.key === '+' || e.key === '=') zoomer(1.35, undefined, undefined, true);
    else if (e.key === '-') zoomer(.74, undefined, undefined, true);
  });

  /* Infobulle au survol : le nom et la définition. */
  function montrerBulle(n) {
    const s = STATION[n.dataset.id], { x, y } = s.carte;
    bulle.innerHTML = `<b>${esc(s.titre)}</b><span>${esc(s.definition)}</span>`;
    bulle.hidden = false;
    const sx = x * v.k + v.x, sy = y * v.k + v.y, l = bulle.offsetWidth, h = bulle.offsetHeight;
    const dessous = sy - h - 30 < 0;
    bulle.style.transform = `translate(${Math.min(largeur - l - 8, Math.max(8, sx - l / 2))}px, ${plan.offsetTop + (dessous ? sy + 26 : sy - h - 26)}px)`;
  }
  const cacherBulle = () => { bulle.hidden = true; };
  svg.addEventListener('pointerover', e => { const n = e.target.closest('.station'); if (n && e.pointerType === 'mouse' && !doigts.size) montrerBulle(n); else cacherBulle(); });
  svg.addEventListener('pointerleave', cacherBulle);
  svg.addEventListener('focusin', e => { const n = e.target.closest('.station'); if (n?.matches(':focus-visible')) montrerBulle(n); });
  svg.addEventListener('focusout', cacherBulle);

  /* Déplacement à un doigt ou à la souris, zoom à deux doigts. */
  const doigts = new Map();
  let bouge = false, origine = null;
  const position = e => { const r = svg.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  svg.addEventListener('pointerdown', e => {
    if (e.button) return;
    cancelAnimationFrame(animation);
    doigts.set(e.pointerId, position(e));
    if (doigts.size === 1) { bouge = false; origine = position(e); }
  });
  svg.addEventListener('pointermove', e => {
    const avant = doigts.get(e.pointerId);
    if (!avant) return;
    const ici = position(e);
    if (doigts.size === 1) {
      if (!bouge && Math.hypot(ici.x - origine.x, ici.y - origine.y) < 6) return;
      if (!bouge) { bouge = true; svg.setPointerCapture(e.pointerId); svg.classList.add('glisse'); cacherBulle(); }
      v.x += ici.x - avant.x; v.y += ici.y - avant.y;
    } else {
      bouge = true;
      const autre = [...doigts].find(([id]) => id !== e.pointerId)[1];
      const d0 = Math.hypot(avant.x - autre.x, avant.y - autre.y), d1 = Math.hypot(ici.x - autre.x, ici.y - autre.y);
      const k = borner(v.k * d1 / (d0 || 1)), r = k / v.k;
      const m0 = { x: (avant.x + autre.x) / 2, y: (avant.y + autre.y) / 2 }, m1 = { x: (ici.x + autre.x) / 2, y: (ici.y + autre.y) / 2 };
      v = { k, x: m1.x - (m0.x - v.x) * r, y: m1.y - (m0.y - v.y) * r };
    }
    doigts.set(e.pointerId, ici);
    appliquer();
  });
  for (const fin of ['pointerup', 'pointercancel']) svg.addEventListener(fin, e => { doigts.delete(e.pointerId); if (!doigts.size) svg.classList.remove('glisse'); });
  svg.addEventListener('wheel', e => {
    e.preventDefault();
    cancelAnimationFrame(animation);
    cacherBulle();
    const p = position(e);
    zoomer(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : e.deltaMode ? .05 : .0016)), p.x, p.y);
  }, { passive: false });

  svg.addEventListener('click', e => {
    if (bouge) { bouge = false; return; }
    const n = e.target.closest('.station'), lien = e.target.closest('[data-lien]'), ligne = e.target.closest('.pastilles g');
    cacherBulle();
    if (n) surStation(n.dataset.id, false);
    else if (lien) surLien(+lien.dataset.lien);
    else if (ligne) location.hash = 'carte-' + ligne.dataset.ligne;
    else surVide();
  });
  svg.addEventListener('dblclick', e => {
    const n = e.target.closest('.station'), p = position(e);
    if (n) surOuvrir(n.dataset.id); else zoomer(1.6, p.x, p.y, true);
  });

  new ResizeObserver(() => {
    if (!plan.clientWidth) return;
    const dx = plan.clientWidth - largeur, dy = plan.clientHeight - hauteur;
    largeur = plan.clientWidth; hauteur = plan.clientHeight;
    if (!prete) return;
    v.x += dx / 2; v.y += dy / 2; appliquer();
  }).observe(plan);

  return {
    montrer, cadrer, toutVoir, vueInitiale, garderVisible,
    zoomer: f => f ? zoomer(f, undefined, undefined, true) : toutVoir(true),
    /* À appeler quand la vue devient visible : mesure et place la carte la première fois. */
    afficher() {
      largeur = plan.clientWidth; hauteur = plan.clientHeight;
      const premiere = !prete;
      if (premiere) { prete = true; vueInitiale(false); }
      return premiere;
    },
    focus: id => noeud(id)?.focus({ preventScroll: true }),
    basculerTout: oui => svg.classList.toggle('toutes', oui)
  };
}
