/* L'application : navigation par ancre (#clsc, #carte-clsc, #trajet-genou…), pages, parcours animés, repères, recherche, glossaire, favoris. */
{
const $ = (sel, dans = document) => dans.querySelector(sel);
const page = $('#page'), vueCarte = $('#vue-carte'), panneau = $('#panneau'), glossaire = $('#terme'), dialogue = $('#recherche'), champ = $('#champ-recherche'), resultats = $('#resultats');
const DONNEES = window.CARTE, SOURCES = DONNEES.sources, OUTILS = DONNEES.outils;

/* ---------- Glossaire : les notions des stations, plus quelques termes utiles ---------- */
const TERMES = [
  ...STATIONS.flatMap(s => s.notions.map(n => ({ ...n, station: s.id }))),
  ...DONNEES.glossaire
];
const rangTerme = (terme, station) => TERMES.findIndex(t => t.terme === terme && (!station || t.station === station));
const REPERES = DONNEES.reperes.map(([motif, terme]) => ({ re: new RegExp(`^(?:${motif})$`, 'iu'), rang: rangTerme(terme) }));
const RE_TERMES = new RegExp(`(?<![\\p{L}\\p{N}-])(?:${DONNEES.reperes.map(r => r[0]).join('|')})(?![\\p{L}\\p{N}-])`, 'giu');

/* Souligne les termes du glossaire, une seule fois chacun par page. */
function relier(texte, station, vus) {
  let sortie = '', fin = 0;
  for (const m of texte.matchAll(RE_TERMES)) {
    const { rang } = REPERES.find(r => r.re.test(m[0])), t = TERMES[rang];
    const definiIci = STATION[station]?.notions.some(n => n.terme === t.terme);
    if (vus.has(rang) || definiIci) continue;
    vus.add(rang);
    sortie += esc(texte.slice(fin, m.index)) + `<button type="button" class="mot" data-terme="${rang}" aria-haspopup="dialog">${esc(m[0])}</button>`;
    fin = m.index + m[0].length;
  }
  return sortie + esc(texte.slice(fin));
}

function ouvrirTerme(rang, ancre) {
  const t = TERMES[rang], s = STATION[t.station];
  const voisins = s.notions.map(n => rangTerme(n.terme, s.id)).filter(r => r !== rang).slice(0, 4);
  glossaire.innerHTML = `<div style="${couleurs(s.ligne)}">
    <button type="button" class="fermer" data-action="fermer-glossaire" aria-label="Fermer">${ICONE.croix}</button>
    <h2 id="terme-titre">${esc(t.terme)}</h2><p>${esc(t.definition)}</p>
    <a class="lien-station" href="#${s.id}">${pastille(s)}<span>${esc(s.titre)}</span></a>
    <p class="voisins"><span>Notions voisines</span>${voisins.map(r => `<button type="button" class="puce" data-terme="${r}">${esc(TERMES[r].terme)}</button>`).join('')}</p></div>`;
  if (!glossaire.matches(':popover-open')) {
    glossaire.retour = ancre;
    glossaire.showPopover();
    const r = ancre.getBoundingClientRect(), l = glossaire.offsetWidth, h = glossaire.offsetHeight;
    if (innerWidth > 640) {
      glossaire.style.left = Math.min(innerWidth - l - 16, Math.max(16, r.left)) + 'px';
      glossaire.style.top = Math.max(16, r.bottom + h + 12 > innerHeight ? r.top - h - 8 : r.bottom + 8) + 'px';
    } else glossaire.style.left = glossaire.style.top = '';
  }
  glossaire.focus({ preventScroll: true });
}

/* ---------- Favoris : gardés dans ce navigateur, sans compte ---------- */
const CLE = 'carte-sante.favoris';
const lireFavoris = () => { try { return JSON.parse(localStorage.getItem(CLE)).filter(i => STATION[i]); } catch { return memoire; } };
let memoire = [];
function basculerFavori(id) {
  const f = lireFavoris();
  memoire = f.includes(id) ? f.filter(x => x !== id) : [...f, id];
  try { localStorage.setItem(CLE, JSON.stringify(memoire)); } catch { /* stockage refusé : valable jusqu'à la fermeture */ }
  majFavoris();
}
function majFavoris() {
  const f = lireFavoris(), c = $('#compte-favoris');
  c.hidden = !f.length; c.textContent = f.length;
  document.querySelectorAll('[data-favori]').forEach(b => {
    const oui = f.includes(b.dataset.favori);
    b.setAttribute('aria-pressed', oui);
    b.querySelector('span').textContent = oui ? 'Dans vos favoris' : 'Ajouter aux favoris';
  });
}

/* ---------- Petits composants ---------- */
const svgIcone = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICONE = {
  croix: svgIcone('<path d="M6 6l12 12M18 6L6 18"/>'),
  fleche: svgIcone('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  retour: svgIcone('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  carte: svgIcone('<path d="M3 17h5l8-10h5"/><circle cx="12" cy="12" r="3"/>'),
  favori: svgIcone('<path d="M6 3.5h12v17l-6-4.5-6 4.5z"/>'),
  lecture: svgIcone('<path d="M8 5l11 7-11 7z"/>'),
  pause: svgIcone('<path d="M8 5v14M16 5v14"/>'),
  dehors: svgIcone('<path d="M14 5h5v5M19 5l-8 8M10 6H5v13h13v-5"/>'),
  des: svgIcone('<path d="M3 7h4l10 10h4M3 17h4L17 7h4M18 4l3 3-3 3M18 14l3 3-3 3"/>')
};
const pastille = s => `<span class="pastille" style="${couleurs(s.ligne)}">${s.numero}</span>`;
const pastilleLigne = l => `<span class="pastille ronde" style="${couleurs(l.id)}">${l.numero}</span>`;
const boutonFavori = id => `<button type="button" class="bouton discret" data-favori="${id}" aria-pressed="false">${ICONE.favori}<span>Ajouter aux favoris</span></button>`;
const listeCorrespondances = (id, prefixe = '') => `<ul class="corr">${correspondancesDe(id).map(c => `<li><a href="#${prefixe}${c.station.id}">${pastille(c.station)}<span><b>${esc(c.station.titre)}</b>${esc(c.raison)}</span></a></li>`).join('')}</ul>`;
const nb = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;

/* ---------- Schémas ---------- */
const SCHEMAS = {
  etapes: f => `<ol class="etapes n${f.etapes.length}">${f.etapes.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol>`,
  barres(f) {
    const max = Math.max(...f.lignes.map(l => l.valeur));
    return `<ul class="barres">${f.lignes.map(l => `<li><span class="nom">${esc(l.nom)}</span><span class="piste"><i style="width:${l.valeur / max * 100}%">${l.part ? `<i style="width:${l.part / l.valeur * 100}%"></i>` : ''}</i></span><b>${esc(l.affiche)}</b></li>`).join('')}</ul>
      ${f.legende ? `<p class="legende"><span class="fonce"></span>${esc(f.legende[0])} <span></span>${esc(f.legende[1])}</p>` : ''}`;
  },
  colonnes: f => `<div class="colonnes">${f.colonnes.map(c => `<div><h4>${esc(c.titre)}</h4><ul>${c.lignes.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ul></div>`).join('')}</div>`,
  chemins: f => `<div class="chemins"><p><b>${esc(f.depart[0])}</b><span>${esc(f.depart[1])}</span></p><ul>${f.voies.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ul><p><b>${esc(f.arrivee[0])}</b><span>${esc(f.arrivee[1])}</span></p></div>`,
  tableau: t => `<table class="c${t.colonnes.length}"><thead><tr>${t.colonnes.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${t.lignes.map(l => `<tr>${l.map((c, i) => i ? `<td data-l="${esc(t.colonnes[i])}"><span>${esc(c)}</span></td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table>`
};
const schema = f => `<figure><figcaption><h3>${esc(f.titre)}</h3>${f.sous ? `<p>${esc(f.sous)}</p>` : ''}</figcaption>${SCHEMAS[f.type](f)}${f.note ? `<p class="note">${esc(f.note)}</p>` : ''}</figure>`;
/* ---------- Pages ---------- */
const ligneEnStations = (l, courante) => `<ol class="ligne" style="${couleurs(l.id)}">${stationsDe(l.id).map(s => `<li><a href="#${s.id}" ${s.id === courante ? 'aria-current="page"' : ''}>${esc(s.titre)}</a></li>`).join('')}</ol>`;

let hasard = STATIONS[Math.floor(Math.random() * 36)];
const carteHasard = () => `<div class="hasard" style="${couleurs(hasard.ligne)}"><p class="titre-hasard">${pastille(hasard)} ${esc(hasard.titre)}</p><p class="question">${esc(hasard.question)}</p>
  <p class="actions"><a class="bouton plein" href="#${hasard.id}">Découvrir la réponse</a><button type="button" class="bouton" data-action="hasard">${ICONE.des}<span>Une autre station</span></button></p></div>`;

const rappel911 = '<p class="alerte rouge"><b>Danger immédiat ? Composez le 911.</b> Idées suicidaires : 1 866 APPELLE (277-3553), jour et nuit.</p>';
const REPERES_PAGES = [
  ['qui-fait-quoi', 'Qui fait quoi dans le réseau ?', 'Ministère, Santé Québec, établissements, RAMQ : posez une question, le schéma s’éclaire.', 'responsabilités organisation gouvernance décide gère paie schéma'],
  ['public-ou-prive', 'Public ou privé ?', 'Qui offre le service, qui le paie et quoi vérifier avant, dans 15 situations.', 'gratuit payant frais assurance clinique dentiste psychologue physiothérapie ambulance prix coût'],
  ['quiz', 'Quiz', 'Douze questions pour vérifier vos repères, avec une explication à chaque réponse.', 'test jeu question'],
  ['glossaire', 'Glossaire', 'Les sigles et les mots du réseau, en langage clair.', 'définition sigle mot vocabulaire'],
  ['consulter', 'Où consulter ?', 'Le 911, le 811 et les autres portes d’entrée, pour le corps et pour l’esprit.', 'urgence aide téléphone numéro rendez-vous crise détresse psy']
];

/* Les numéros à connaître. Les trois options du 811 restent trois services distincts. */
const numeros = () => `<div class="numeros">
    <div class="n911"><p class="grand-numero">911</p><h3>Urgence immédiate</h3><p>La vie ou la sécurité de quelqu’un est en danger, à cause du corps ou de l’esprit.</p></div>
    <div class="n811"><p class="grand-numero">811</p><h3>Conseils et orientation</h3><p>Pas de danger immédiat. Trois services, selon l’option choisie.</p>
      <ol><li><b>1</b><span><strong>Info-Santé</strong>Une question sur la santé physique. Jour et nuit.</span></li><li><b>2</b><span><strong>Info-Social</strong>Une question sur le moral, la famille ou un proche. Jour et nuit.</span></li><li><b>3</b><span><strong>GAP</strong>Un rendez-vous, seulement si vous n’avez ni médecin de famille ni IPS.</span></li></ol></div>
    <div class="nsuicide"><p class="grand-numero">1 866 APPELLE</p><h3>Prévention du suicide</h3><p>1 866 277-3553, texto au 535353 ou clavardage à suicide.ca. Jour et nuit, pour vous ou pour un proche.</p></div></div>`;
const liensOfficiels = ids => `<ul class="officiel">${ids.map(i => SOURCES[i]).map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.nom)}${ICONE.dehors}</a><span>${esc(s.organisme)}${s.relue ? '' : ', page non relue'}</span></li>`).join('')}</ul>`;

const cartesParcours = liste => `<ul class="parcours">${liste.map(p => `<li>${p.volet ? `<p class="volet">${p.volet === 'Corps' ? 'Santé physique' : 'Santé mentale'}</p>` : ''}<h3>${esc(p.titre)}</h3><p>${esc(p.accroche)}</p>
    <ol>${p.etapes.map(([id, t]) => `<li style="${couleurs(STATION[id].ligne)}"><a href="#${id}">${esc(STATION[id].titre)}</a><span>${esc(t)}</span></li>`).join('')}</ol>
    <a class="bouton" href="#trajet-${p.id}">${ICONE.lecture}<span>Suivre ce parcours sur la carte</span></a></li>`).join('')}</ul>`;
const noteParcours = 'Parcours illustratifs, pas des protocoles médicaux. Personne ne passe forcément par toutes ces étapes : le chemin dépend de la situation et de l’évaluation d’un professionnel.';

function pageAccueil() {
  return `<section class="hero"><div class="intro">
      <p class="chapeau">Le réseau de santé québécois</p>
      <h1 tabindex="-1">Comprendre le système. Trouver son chemin.</h1>
      <p class="appel">Six lignes pour découvrir les soins, les professionnels et les institutions qui composent notre système de santé.</p>
      <p class="actions"><a class="bouton plein grand" href="#carte">Explorer le réseau</a><span>36 stations à découvrir</span></p>
      <button type="button" class="faux-champ" data-action="recherche">${svgIcone('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>')}Psychologue, GMF, carte soleil…</button>
    </div>
    <a class="apercu" href="#carte" aria-label="Ouvrir la carte interactive">${dessinerCarte({ vue: { x: -100, y: 10, l: 1760, h: 985 }, taille: 27, classe: 'majeures', cadrage: 'xMidYMid meet' })}</a></section>
  <section class="secours"><div class="bande"><h2>Besoin de comprendre où consulter ?</h2>${numeros()}
    <p class="suite"><span>Ces raccourcis mènent vers des ressources officielles, sans remplacer une évaluation professionnelle.</span><a class="bouton" href="#consulter">Voir toutes les portes d’entrée</a></p></div></section>
  <section class="bande"><h2>Explorer les six lignes</h2>
    <ul class="lignes">${LIGNES.map(l => `<li><h3><a href="#carte-${l.id}">${pastilleLigne(l)}${esc(l.nom)}</a></h3><p>${esc(l.sous)}</p>${ligneEnStations(l)}</li>`).join('')}</ul></section>
  <section class="bande colle"><h2>Deux besoins, un même réseau</h2><p class="appel">Un genou qui fait mal et une anxiété qui s’installe suivent des chemins semblables.</p>${cartesParcours(PARCOURS.filter(p => p.vedette))}
    <p class="note">${noteParcours} <a href="#parcours">Voir les ${PARCOURS.length} parcours</a></p></section>
  <section class="bande colle"><h2>Des repères pour s’y retrouver</h2>${listeReperes()}</section>
  <section class="bande surprise"><div><h2>Laissez-vous surprendre</h2><p>Une station au hasard, une question. Il n’y a pas d’ordre à suivre.</p></div><div data-hasard>${carteHasard()}</div></section>`;
}
const listeReperes = () => `<ul class="outillage">${REPERES_PAGES.filter(p => p[0] !== 'consulter').map(([h, t, d]) => `<li><a href="#${h}"><b>${esc(t)}</b><span>${esc(d)}</span></a></li>`).join('')}</ul>`;

/* ---------- Page d'une station : sept sections, puis les sources ---------- */
const CATEGORIES = {
  concept: ['Notion stable', 'Cette notion change peu.'],
  organisation: ['Information évolutive', 'Les règles, les structures et les montants peuvent changer.'],
  orientation: ['Orientation et sécurité', 'Cette page touche à la sécurité. Suivez toujours les consignes officielles.']
};
const JOURS = { mensuelle: 31, trimestrielle: 92, annuelle: 366 };
const RYTHME = { mensuelle: 'chaque mois', trimestrielle: 'tous les trois mois', annuelle: 'chaque année' };
const dateLongue = d => new Date(d + 'T12:00').toLocaleDateString('fr-CA', { day: 'numeric', month: 'long', year: 'numeric' });
const enRetard = s => (Date.now() - new Date(s.lastReviewed)) / 864e5 > JOURS[s.reviewFrequency];

function pageStation(s) {
  const l = LIGNE[s.ligne], vus = new Set(), i = STATIONS.indexOf(s), avant = STATIONS[i - 1], apres = STATIONS[i + 1];
  const { x, y } = s.carte, lie = t => relier(t, s.id, vus);
  const saut = (v, mot) => !v ? '<span></span>' : `<a href="#${v.id}" class="${mot}" style="${couleurs(v.ligne)}">${mot === 'avant' ? ICONE.retour : ''}<span><small>${v.ligne === s.ligne ? 'Station ' : 'Ligne '}${mot === 'avant' ? 'précédente' : 'suivante'}</small><b>${esc(v.titre)}</b></span>${mot === 'apres' ? ICONE.fleche : ''}</a>`;
  const paires = (l, c) => `<dl class="${c}">${l.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${lie(d)}</dd></div>`).join('')}</dl>`;
  return `<article class="fiche" style="${couleurs(s.ligne)}">
    <nav class="fil" aria-label="Stations de la ligne ${l.numero}"><a class="nom-ligne" href="#carte-${l.id}">${pastilleLigne(l)}${esc(l.nom)}</a>${ligneEnStations(l, s.id)}</nav>
    <div class="deux">
      <header><p class="numero">Station ${s.numero}</p><h1 tabindex="-1">${esc(s.titre)}</h1>
        <p class="question">${esc(s.question)}</p>
        <p class="actions">${boutonFavori(s.id)}<span class="verifie">Vérifiée le ${dateLongue(s.lastReviewed)}${enRetard(s) ? ', à relire' : ''}</span></p>
        ${s.contentType === 'orientation' ? rappel911 : ''}${s.alerte ? `<p class="alerte">${esc(s.alerte)}</p>` : ''}</header>
      <aside><a class="vignette" href="#carte-${s.id}">${dessinerCarte({ vue: { x: x - 250, y: Math.min(y - 165, MONDE.y + MONDE.h - 330), l: 500, h: 330 }, choisie: s.id, taille: 19 })}<span class="legende-vignette">${ICONE.carte}Voir sur la carte</span></a>
        <h2>Correspondances</h2>${listeCorrespondances(s.id)}
        <h2>Où trouver l’information officielle ?</h2>${liensOfficiels(s.sources)}
        <p class="note"><b>${CATEGORIES[s.contentType][0]}.</b> ${CATEGORIES[s.contentType][1]} Révision prévue ${RYTHME[s.reviewFrequency]}.</p></aside>
      <div class="corps">
        <section><h2>Qu’est-ce que c’est ?</h2><p class="definition">${lie(s.definition)}</p></section>
        <section><h2>Quel est son rôle ?</h2><p>${lie(s.role)}</p>
          <dl class="duo"><div><dt>Le corps</dt><dd>${lie(s.corps)}</dd></div><div><dt>L’esprit</dt><dd>${lie(s.esprit)}</dd></div></dl></section>
        <section><h2>Comment ça fonctionne ?</h2>${schema(s.schema)}</section>
        <section><h2>Qui intervient ?</h2>${paires(s.intervenants, 'qui')}</section>
        <section class="concret"><h2>Exemple concret au Québec</h2><p>${lie(s.exemple)}</p></section>
        <section><h2>À ne pas confondre</h2>${paires(s.confondre, 'confondre n' + s.confondre.length)}</section>
        <section><h2>Les mots à connaître</h2><dl class="notions">${s.notions.map(n => `<div><dt>${esc(n.terme)}</dt><dd>${lie(n.definition)}</dd></div>`).join('')}</dl></section>
      </div>
    </div>
    <nav class="sauts" aria-label="Stations voisines">${saut(avant, 'avant')}${saut(apres, 'apres')}</nav></article>
    <a class="bouton plein flottant" href="#carte-${s.id}">${ICONE.carte}<span>Voir sur la carte</span></a>`;
}

/* ---------- Où consulter, parcours, repères ---------- */
const tete = (titre, texte) => `<h1 tabindex="-1">${titre}</h1><p class="appel">${texte}</p>`;

const pageConsulter = () => `<section class="secours haut"><div class="bande"><h1 tabindex="-1">Où consulter ?</h1><p class="appel">Les numéros à connaître d’abord, puis les portes d’entrée du réseau.</p>${numeros()}</div></section>
  <section class="bande"><h2>Les portes d’entrée, sans urgence immédiate</h2><p class="appel">La même porte peut servir pour le corps et pour l’esprit. En cas de doute, le 811 vous dirige.</p>
    <ul class="portes">${OUTILS.portes.map(p => { const s = STATION[p.station]; return `<li style="${couleurs(s.ligne)}"><h3>${esc(p.nom)}</h3><p>${esc(p.quand)}</p><dl class="duo"><div><dt>Le corps</dt><dd>${esc(p.corps)}</dd></div><div><dt>L’esprit</dt><dd>${esc(p.esprit)}</dd></div></dl><p class="comment"><b>Comment faire</b> ${esc(p.comment)}</p><a class="lien-station" href="#${s.id}">${pastille(s)}<span>${esc(s.titre)}</span></a></li>`; }).join('')}</ul></section>
  <section class="bande colle"><h2>Les pages officielles</h2>${liensOfficiels(['info-sante', 'info-social', 'gap', 'quand-urgence', 'aide-mentale', 'ressources-mentale', 'clsc', 'aire-ouverte', 'pharmaciens', 'gamf'])}
    <p class="note">Cette page est éducative. Elle n’évalue pas votre état et ne remplace pas un professionnel de la santé.</p></section>`;

const pageParcours = () => `<section class="bande tete">${tete('Parcours', 'Des situations courantes, racontées station par station.')}<p class="note">${noteParcours}</p></section><section class="bande">${cartesParcours(PARCOURS)}</section>`;

const pageReperes = () => `<section class="bande tete">${tete('Repères', 'Quatre outils pour comprendre l’ensemble avant les détails.')}${listeReperes()}</section>
  <section class="bande"><div data-hasard>${carteHasard()}</div></section>`;

function pageQuiFaitQuoi() {
  const { acteurs, questions } = OUTILS.quiFaitQuoi;
  const noeud = a => `<li data-acteur="${a.id}" style="${couleurs(STATION[a.station].ligne)}"><i></i><b>${esc(a.nom)}</b><span>${esc(a.role)}</span><a href="#${a.station}">Station ${esc(STATION[a.station].titre)}</a></li>`;
  return `<section class="bande tete">${tete('Qui fait quoi dans le réseau ?', 'Choisissez une question. Le schéma montre qui agit, et dans quel ordre.')}
    <div class="choix" role="group" aria-label="Questions">${questions.map((q, i) => `<button type="button" class="puce" data-question="${i}" aria-pressed="false">${esc(q.q)}</button>`).join('')}</div>
    <p class="reponse" role="status">Le ministère décide, Santé Québec gère, les établissements et les professionnels offrent les services.</p>
    <div class="reseau"><ol class="axe">${acteurs.filter(a => a.rang === 'axe').map(noeud).join('')}</ol><ul class="cote" aria-label="Autres organismes">${acteurs.filter(a => a.rang === 'cote').map(noeud).join('')}</ul></div>
    <p class="note">Schéma pédagogique simplifié, non exhaustif. Le gouvernement a annoncé en novembre 2026 une transformation de Santé Québec : ce schéma sera revu.</p></section>`;
}
function choisirQuestion(i) {
  const boutons = [...page.querySelectorAll('[data-question]')], actif = boutons[i].getAttribute('aria-pressed') === 'true';
  boutons.forEach((b, n) => b.setAttribute('aria-pressed', !actif && n === i));
  const q = OUTILS.quiFaitQuoi.questions[i], chemin = actif ? [] : q.chemin;
  $('.reseau', page).classList.toggle('filtre', !actif);
  page.querySelectorAll('[data-acteur]').forEach(n => { const r = chemin.indexOf(n.dataset.acteur); n.classList.toggle('allume', r >= 0); $('i', n).textContent = r >= 0 ? r + 1 : ''; });
  $('.reponse', page).textContent = actif ? 'Choisissez une question pour éclairer le schéma.' : q.reponse;
}

const DOMAINES = [['tout', 'Tout'], ['corps', 'Santé physique'], ['esprit', 'Santé mentale']];
const pagePublicPrive = () => `<section class="bande tete">${tete('Public ou privé ?', '« Public » ne veut pas dire « sans frais », et « privé » ne veut pas dire « payant ». Pour chaque service, posez deux questions : qui l’offre, et qui le paie.')}
    <div class="choix" role="group" aria-label="Filtrer">${DOMAINES.map(([d, n]) => `<button type="button" class="puce" data-domaine="${d}" aria-pressed="${d === 'tout'}">${n}</button>`).join('')}</div>
    <table class="pp"><thead><tr><th scope="col">Service</th><th scope="col">Qui l’offre</th><th scope="col">Qui le paie</th><th scope="col">À vérifier</th></tr></thead><tbody>${OUTILS.publicPrive.map(l => `<tr data-pour="${l.domaine}"><th scope="row"><a href="#${l.station}">${esc(l.service)}</a></th><td data-l="Qui l’offre"><span>${esc(l.offre)}</span></td><td data-l="Qui le paie"><span>${esc(l.paie)}</span></td><td data-l="À vérifier"><span>${esc(l.verifier)}</span></td></tr>`).join('')}</tbody></table>
    <p class="note">Aperçu général, vérifié le 25 décembre 2026. Des exceptions existent : confirmez auprès de la RAMQ ou de la clinique avant d’engager une dépense.</p>
    ${liensOfficiels(['ramq-services', 'regimes', 'frais-accessoires', 'non-participant'])}</section>`;
function filtrerDomaine(d) {
  page.querySelectorAll('[data-domaine]').forEach(b => b.setAttribute('aria-pressed', b.dataset.domaine === d));
  page.querySelectorAll('[data-pour]').forEach(l => { l.hidden = d !== 'tout' && l.dataset.pour !== d && l.dataset.pour !== 'les deux'; });
}

const pageGlossaire = () => `<section class="bande tete">${tete('Glossaire', `${TERMES.length} mots et sigles du réseau, en langage clair.`)}
    <label class="champ"><span>Filtrer</span><input id="filtre-glossaire" type="search" autocomplete="off" placeholder="GMF, triage, franchise…"></label><p class="lecteur" role="status" id="compte-glossaire"></p>
    <dl class="mots">${[...TERMES].sort((a, b) => a.terme.localeCompare(b.terme, 'fr')).map(t => `<div data-mot="${esc(simple(t.terme + ' ' + t.definition))}"><dt>${esc(t.terme)}</dt><dd>${esc(t.definition)} <a href="#${t.station}">${esc(STATION[t.station].titre)}</a></dd></div>`).join('')}</dl><p class="vide" id="glossaire-vide" hidden>Aucun mot ne correspond. Essayez un sigle ou un mot plus court.</p></section>`;
function filtrerGlossaire(q) {
  let n = 0;
  page.querySelectorAll('[data-mot]').forEach(d => { d.hidden = !d.dataset.mot.includes(simple(q.trim())); if (!d.hidden) n++; });
  $('#glossaire-vide').hidden = n > 0;
  $('#compte-glossaire').textContent = nb(n, 'mot');
}

/* ---------- Quiz ---------- */
let quiz = { rang: 0, reponses: [] };
const pageQuiz = () => { quiz = { rang: 0, reponses: [] }; return `<section class="bande tete">${tete('Quiz', 'Douze questions pour vérifier vos repères. Rien n’est enregistré.')}<div id="quiz">${vueQuiz()}</div></section>`; };
function vueQuiz() {
  const Q = OUTILS.quiz, q = Q[quiz.rang], choisi = quiz.reponses[quiz.rang];
  if (!q) {
    const ratees = Q.filter((x, i) => quiz.reponses[i] !== x.bonne);
    return `<h2 tabindex="-1">${Q.length - ratees.length} bonnes réponses sur ${Q.length}</h2>${ratees.length ? `<p>Les stations à revoir :</p><ul class="corr">${[...new Set(ratees.map(r => r.station))].map(i => STATION[i]).map(s => `<li><a href="#${s.id}">${pastille(s)}<span><b>${esc(s.titre)}</b>${esc(s.question)}</span></a></li>`).join('')}</ul>` : '<p>Vous connaissez bien le réseau.</p>'}
      <p class="actions"><button type="button" class="bouton plein" data-action="quiz-debut">Recommencer</button><a class="bouton" href="#carte">Explorer la carte</a></p>`;
  }
  return `<p class="numero">Question ${quiz.rang + 1} sur ${Q.length}</p><h2 tabindex="-1">${esc(q.question)}</h2>
    <ul class="reponses">${q.choix.map((c, i) => `<li><button type="button" data-reponse="${i}" ${choisi != null ? 'disabled' : ''} class="${choisi == null ? '' : i === q.bonne ? 'juste' : i === choisi ? 'faux' : ''}">${esc(c)}${choisi != null && i === q.bonne ? '<em>Bonne réponse</em>' : choisi === i ? '<em>Votre réponse</em>' : ''}</button></li>`).join('')}</ul>
    ${choisi == null ? '' : `<div class="retour" tabindex="-1"><p><b>${choisi === q.bonne ? 'Exact.' : 'Pas tout à fait.'}</b> ${esc(q.explication)}</p><p class="actions"><button type="button" class="bouton plein" data-action="quiz-suite">${quiz.rang + 1 < Q.length ? 'Question suivante' : 'Voir le résultat'}</button><a class="bouton" href="#${q.station}">Lire la station</a></p></div>`}`;
}
function majQuiz(cible) { $('#quiz').innerHTML = vueQuiz(); $(cible, page)?.focus({ preventScroll: true }); }
function repondre(i) { quiz.reponses[quiz.rang] = i; majQuiz('.retour'); }
function quizSuite() { quiz.rang++; majQuiz('#quiz h2'); }
function quizDebut() { quiz = { rang: 0, reponses: [] }; majQuiz('#quiz h2'); }

function pageFavoris() {
  const f = lireFavoris().map(i => STATION[i]);
  return `<section class="bande tete"><h1 tabindex="-1">Mes favoris</h1><p class="appel">${f.length ? `${nb(f.length, 'station')} dans ce navigateur, sans compte.` : 'Aucune station pour l’instant. Le bouton « Ajouter aux favoris » se trouve sur chaque station. Rien à créer, tout reste dans ce navigateur.'}</p>
    ${f.length ? `<ul class="favoris">${f.map(s => `<li style="${couleurs(s.ligne)}"><a href="#${s.id}">${pastille(s)}<span><b>${esc(s.titre)}</b>${esc(s.definition)}</span></a><button type="button" class="bouton discret" data-retirer="${s.id}" aria-label="Retirer ${esc(s.titre)} des favoris">${ICONE.croix}</button></li>`).join('')}</ul>` : `<p class="actions"><a class="bouton plein" href="#carte">Explorer la carte</a></p>`}</section>`;
}

/* ---------- La vue Explorer et son panneau ---------- */
const petit = matchMedia('(max-width: 760px)');
let minuterie = 0;
const explorateur = creerExplorateur({
  plan: $('#plan'), bulle: $('#bulle'),
  margeDroite: () => !petit.matches && !panneau.hidden ? panneau.offsetWidth + 16 : 0,
  margeBas: () => petit.matches && !panneau.hidden ? panneau.offsetHeight : 0,
  surStation: (id, clavier) => { versPanneau = clavier; aller('carte-' + id); },
  surOuvrir: id => aller(id),
  surLien: montrerLien,
  surVide: () => { if (!panneau.hidden) aller('carte'); }
});
let versPanneau = false;

$('#filtres').innerHTML = `<a href="#carte" data-filtre="">Toutes les lignes</a>` + LIGNES.map(l => `<a href="#carte-${l.id}" data-filtre="${l.id}">${pastilleLigne(l)}${esc(l.nom)}</a>`).join('');

const fermerPanneau = '<a class="fermer" href="#carte" aria-label="Fermer le panneau">' + ICONE.croix + '</a>';
function ouvrirPanneau(html, ligne) {
  panneau.innerHTML = fermerPanneau + html;
  panneau.style.cssText = ligne ? couleurs(ligne) : '';
  panneau.hidden = false;
  panneau.scrollTop = 0;
  majFavoris();
}
const panneauStation = s => `<p class="numero">Station ${s.numero}, ${esc(LIGNE[s.ligne].nom)}</p><h2 tabindex="-1">${esc(s.titre)}</h2><p class="definition">${esc(s.definition)}</p>${s.contentType === 'orientation' ? rappel911 : ''}
  <dl class="duo"><div><dt>Le corps</dt><dd>${esc(s.corps)}</dd></div><div><dt>L’esprit</dt><dd>${esc(s.esprit)}</dd></div></dl>
  <p class="puces">${s.notions.map(n => `<button type="button" class="puce" data-terme="${rangTerme(n.terme, s.id)}" aria-haspopup="dialog">${esc(n.terme)}</button>`).join('')}</p>
  <p class="actions"><a class="bouton plein" href="#${s.id}">Ouvrir la station</a>${boutonFavori(s.id)}</p>
  <h3>${nb(correspondancesDe(s.id).length, 'correspondance')}</h3>${listeCorrespondances(s.id, 'carte-')}`;
const panneauLigne = l => `<p class="numero">Ligne ${l.numero}</p><h2 tabindex="-1">${esc(l.nom)}</h2><p class="question">${esc(l.question)}</p><p>${esc(l.resume)}</p>
  <ol class="ligne debout">${stationsDe(l.id).map(s => `<li><a href="#carte-${s.id}">${esc(s.titre)}</a><span>${esc(s.motsCles)}</span></li>`).join('')}</ol>`;
/* ---------- Un parcours sur la carte : les stations s'allument l'une après l'autre ---------- */
let trajet = null, rangTrajet = 0, lectureTrajet = 0;
const panneauTrajet = p => `<p class="numero">Parcours illustratif, pas un protocole médical</p><h2 tabindex="-1">${esc(p.titre)}</h2><p>${esc(p.texte)}</p>
  <div class="lecteur-trajet"><button type="button" class="bouton" data-etape="-1" aria-label="Étape précédente">${ICONE.retour}</button><button type="button" class="bouton plein" data-action="lecture"></button><button type="button" class="bouton" data-etape="1" aria-label="Étape suivante">${ICONE.fleche}</button></div>
  <ol class="etapes-trajet">${p.etapes.map(([id, t]) => { const s = STATION[id]; return `<li style="${couleurs(s.ligne)}"><i></i><div><small>${esc(LIGNE[s.ligne].nom)}</small><b>${esc(s.titre)}</b><p>${esc(t)}</p><a href="#${id}">Ouvrir la station</a></div></li>`; }).join('')}</ol>
  <p class="note">Le chemin réel dépend de la situation et de l’évaluation clinique. Personne ne passe forcément par toutes ces étapes.</p>`;
function eclairer() {
  explorateur.montrer({ parcours: trajet, rang: rangTrajet });
  /* Sur téléphone, la carte suit l'étape en cours à une taille lisible. */
  if (petit.matches) explorateur.cadrer([STATION[trajet.etapes[rangTrajet][0]].carte], { kMin: .62, kMax: .62 });
  panneau.querySelectorAll('.etapes-trajet li').forEach((li, i) => {
    li.className = i < rangTrajet ? 'fait' : i === rangTrajet ? 'ici' : '';
    $('i', li).textContent = i + 1;
    if (i === rangTrajet) { li.setAttribute('aria-current', 'step'); const bas = li.offsetTop + li.offsetHeight - panneau.clientHeight + 24; if (bas > panneau.scrollTop || li.offsetTop < panneau.scrollTop) panneau.scrollTo({ top: Math.max(0, bas), behavior: mouvementReduit.matches ? 'auto' : 'smooth' }); } else li.removeAttribute('aria-current');
  });
  const b = $('[data-action=lecture]', panneau), fini = rangTrajet === trajet.etapes.length - 1;
  if (b) b.innerHTML = lectureTrajet ? `${ICONE.pause}<span>Pause</span>` : `${ICONE.lecture}<span>${fini ? 'Revoir' : 'Lecture'}</span>`;
  $('[data-etape="-1"]', panneau).setAttribute('aria-disabled', rangTrajet === 0);
  $('[data-etape="1"]', panneau).setAttribute('aria-disabled', fini);
}
function allerEtape(pas) {
  if (!trajet) return;
  rangTrajet = Math.min(trajet.etapes.length - 1, Math.max(0, rangTrajet + pas));
  if (rangTrajet === trajet.etapes.length - 1) arreterLecture();
  eclairer();
  const [id, t] = trajet.etapes[rangTrajet];
  if (!lectureTrajet) $('#annonce-carte').textContent = `Étape ${rangTrajet + 1} : ${STATION[id].titre}. ${t}`;
}
function arreterLecture() { clearInterval(lectureTrajet); lectureTrajet = 0; }
function arreterTrajet() { arreterLecture(); if (trajet && !panneau.hidden && $('[data-action=lecture]', panneau)) eclairer(); }
function basculerLecture() {
  if (lectureTrajet) { arreterLecture(); return eclairer(); }
  if (rangTrajet === trajet.etapes.length - 1) rangTrajet = 0;
  lectureTrajet = setInterval(() => allerEtape(1), 3200);
  eclairer();
}
/* Sans animation si la personne l'a demandé : tout le trajet s'affiche d'un coup. */
function lancerTrajet(p) {
  trajet = p;
  rangTrajet = mouvementReduit.matches ? p.etapes.length - 1 : 0;
  if (mouvementReduit.matches) eclairer(); else basculerLecture();
}

function montrerLien(i) {
  const l = LIENS[i], [a, b] = l.entre.map(e => STATION[e]);
  ouvrirPanneau(`<p class="numero">Correspondance entre deux lignes</p><h2 tabindex="-1">${esc(a.titre)} et ${esc(b.titre)}</h2><p class="definition">${esc(l.raison)}</p>
    <ul class="corr">${[a, b].map(s => `<li><a href="#carte-${s.id}">${pastille(s)}<span><b>${esc(s.titre)}</b>${esc(LIGNE[s.ligne].nom)}</span></a></li>`).join('')}</ul>`);
  explorateur.montrer({ lien: i });
}

function vueExplorer(cle) {
  const station = STATION[cle], ligne = LIGNE[cle], parcours = cle.startsWith('trajet-') && PARCOURS.find(p => p.id === cle.slice(7));
  trajet = null;
  const premiere = explorateur.afficher();
  arreterTrajet();
  document.querySelectorAll('[data-filtre]').forEach(a => a.dataset.filtre === (ligne ? cle : station || parcours ? null : '') ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  if (station) ouvrirPanneau(panneauStation(station), station.ligne);
  else if (ligne) ouvrirPanneau(panneauLigne(ligne), ligne.id);
  else if (parcours) ouvrirPanneau(panneauTrajet(parcours));
  else panneau.hidden = true;
  if (parcours) lancerTrajet(parcours); else explorateur.montrer({ station: station?.id, ligne: ligne?.id });
  /* Un court délai laisse le temps au double-clic d'arriver avant que la carte bouge. */
  clearTimeout(minuterie);
  minuterie = setTimeout(() => {
    if (vueCarte.hidden) return;
    const douceur = { doux: !premiere };
    if (station) explorateur.cadrer([station, ...correspondancesDe(station.id).map(c => c.station)].map(s => s.carte), petit.matches ? { ...douceur, kMin: .62, kMax: .62 } : { ...douceur, kMin: .6 });
    /* Sur téléphone, on montre le début de la ligne à une taille lisible plutôt que la ligne entière. */
    else if (ligne) explorateur.cadrer(stationsDe(ligne.id).slice(0, petit.matches ? 3 : 6).map(s => s.carte), petit.matches ? { ...douceur, kMin: .62, kMax: .62 } : douceur);
    else if (parcours && !petit.matches) explorateur.cadrer(parcours.etapes.map(e => STATION[e[0]].carte), douceur);
    if (station && petit.matches) explorateur.garderVisible(station.id);
  }, premiere ? 0 : 260);
  return station ? `${station.titre} sur la carte` : ligne ? ligne.nom : parcours ? parcours.titre : 'La carte';
}

/* ---------- Recherche ---------- */
const simple = t => t.normalize('NFD').replace(/\p{M}/gu, '').replace(/[’']/g, ' ').toLowerCase();
const INDEX = [
  ...STATIONS.map(s => ({ genre: 'station', s, href: s.id, titre: s.titre, sous: s.definition, n: simple(s.titre), reste: simple([s.definition, s.question, s.motsCles].join(' ')) })),
  ...TERMES.map((t, i) => ({ genre: 'notion', s: STATION[t.station], href: t.station, terme: i, titre: t.terme, sous: t.definition, n: simple(t.terme), reste: simple(t.definition) })),
  ...PARCOURS.map(p => ({ genre: 'parcours', href: 'trajet-' + p.id, titre: p.titre, sous: p.accroche, n: simple(p.titre), reste: simple([p.accroche, p.texte, ...p.etapes.map(e => e[1])].join(' ')) })),
  ...REPERES_PAGES.map(([href, titre, sous, mots]) => ({ genre: 'parcours', href, titre, sous, n: simple(titre), reste: simple(sous + ' ' + mots) }))
];
function chercher(q) {
  const mots = simple(q).split(/\s+/).filter(m => m.length > 1 || /\d/.test(m));
  if (!mots.length) return [];
  const debut = (texte, m) => (' ' + texte.replace(/[^a-z0-9]+/g, ' ')).includes(' ' + m);
  return INDEX.map(e => {
    let note = 0;
    for (const m of mots) { const p = debut(e.n, m) ? 10 : e.n.includes(m) ? 5 : debut(e.reste, m) ? 2 : 0; if (!p) return null; note += p; }
    if (e.n === simple(q).trim()) note += 20;
    if (e.genre === 'station') note += 1;
    return { ...e, note };
  }).filter(Boolean).sort((a, b) => b.note - a.note).slice(0, 14);
}
const option = (e, i) => `<a role="option" id="opt-${i}" aria-selected="false" href="#${e.href}" ${e.terme != null ? `data-resultat-terme="${e.terme}"` : ''}>${e.s ? pastille(e.s) : `<span class="pastille neutre">${ICONE.carte}</span>`}<span><b>${esc(e.titre)}</b>${esc(e.sous)}</span></a>`;
let choix = -1;
function majRecherche() {
  const q = champ.value.trim(), r = chercher(q);
  let html = '', i = 0;
  if (!q) {
    html = `<p class="groupe">Pour commencer</p>` + ['info-811', 'gap', 'sante-mentale', 'public-prive'].map(id => INDEX.find(e => e.genre === 'station' && e.href === id)).map(e => option(e, i++)).join('');
  } else if (!r.length) {
    html = `<p class="vide">Rien pour « ${esc(q)} ». Essayez un mot plus court, comme « psy », « urgence » ou « carte ».</p>`;
  } else {
    const groupes = [['station', 'Stations'], ['notion', 'Notions'], ['parcours', 'Parcours et repères']];
    /* Les relations : ce qui est relié à la station la plus proche de la recherche. */
    const pivot = r[0].s, reliees = pivot ? correspondancesDe(pivot.id) : [];
    html = groupes.map(([g, nom]) => { const x = r.filter(e => e.genre === g); return x.length ? `<p class="groupe">${nom}</p>` + x.map(e => option(e, i++)).join('') : ''; })
      .sort((a, b) => (b.includes(`>${esc(r[0].titre)}<`) ? 1 : 0) - (a.includes(`>${esc(r[0].titre)}<`) ? 1 : 0)).join('');
    if (pivot) html += `<p class="groupe">Relié à ${esc(pivot.titre)}</p>` + reliees.map(c => option({ href: c.station.id, s: c.station, titre: c.station.titre, sous: c.raison }, i++)).join('');
  }
  /* Une recherche liée à la détresse ou au danger affiche d'abord les numéros à composer. */
  resultats.innerHTML = (/suicid|mourir|tuer|detresse|crise|urgen|danger|911|avc|infarctus/.test(simple(q)) ? `<p class="alerte rouge"><b>En danger maintenant ? Composez le 911.</b> Idées suicidaires : 1 866 APPELLE (277-3553), jour et nuit.</p>` : '') + html;
  resultats.scrollTop = 0;
  /* Les identifiants suivent l'ordre affiché. */
  resultats.querySelectorAll('[role=option]').forEach((o, n) => { o.id = 'opt-' + n; });
  $('#annonce').textContent = q ? nb(r.length, 'résultat') : '';
  choisir(q && r.length ? 0 : -1);
}
function choisir(i) {
  const o = [...resultats.querySelectorAll('[role=option]')];
  choix = o.length ? Math.max(-1, Math.min(o.length - 1, i)) : -1;
  o.forEach((x, n) => x.setAttribute('aria-selected', n === choix));
  if (choix >= 0) { champ.setAttribute('aria-activedescendant', o[choix].id); o[choix].scrollIntoView({ block: 'nearest' }); } else champ.removeAttribute('aria-activedescendant');
}
function ouvrirRecherche() {
  if (dialogue.open) return;
  if (glossaire.matches(':popover-open')) glossaire.hidePopover();
  dialogue.showModal();
  champ.value = '';
  majRecherche();
  champ.focus();
}
champ.addEventListener('input', majRecherche);
champ.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); choisir(choix + (e.key === 'ArrowDown' ? 1 : -1)); }
  if (e.key === 'Enter') { e.preventDefault(); resultats.querySelectorAll('[role=option]')[Math.max(0, choix)]?.click(); }
});
dialogue.addEventListener('click', e => { if (e.target === dialogue) dialogue.close(); });

/* ---------- Aiguillage ---------- */
let premierAffichage = true, termeEnAttente = null;
function aller(cle) { if (decodeURIComponent(location.hash.slice(1)) === cle) aiguiller(); else location.hash = cle; }

function aiguiller() {
  const cle = decodeURIComponent(location.hash.slice(1));
  const surCarte = cle === 'carte' || cle.startsWith('carte-') || cle.startsWith('trajet-');
  const s = STATION[cle];
  if (glossaire.matches(':popover-open')) glossaire.hidePopover();
  if (dialogue.open) dialogue.close();
  arreterTrajet();
  vueCarte.hidden = !surCarte;
  page.hidden = surCarte;
  document.body.classList.toggle('mode-carte', surCarte);
  $('#bulle').hidden = true;

  const PAGES = { consulter: ['Où consulter ?', pageConsulter], parcours: ['Parcours', pageParcours], reperes: ['Repères', pageReperes], 'qui-fait-quoi': ['Qui fait quoi dans le réseau ?', pageQuiFaitQuoi], 'public-ou-prive': ['Public ou privé ?', pagePublicPrive], glossaire: ['Glossaire', pageGlossaire], quiz: ['Quiz', pageQuiz], favoris: ['Mes favoris', pageFavoris] };
  const onglet = surCarte ? (cle.startsWith('trajet-') ? 'parcours' : 'carte') : cle !== 'consulter' && REPERES_PAGES.some(p => p[0] === cle) ? 'reperes' : cle;
  let titre;
  if (surCarte) titre = vueExplorer(cle.replace(/^carte-?/, ''));
  else {
    page.innerHTML = s ? pageStation(s) : (PAGES[cle]?.[1] || pageAccueil)();
    titre = s ? s.titre : PAGES[cle]?.[0];
    scrollTo({ top: 0, behavior: 'instant' });
    const ici = $('.fil [aria-current]', page);
    if (ici) { const bande = ici.closest('ol'); bande.scrollLeft = ici.offsetLeft - bande.clientWidth / 2 + ici.offsetWidth / 2; }
  }
  document.title = titre ? `${titre} · Carte Santé` : 'Carte Santé';
  document.querySelectorAll('[data-onglet]').forEach(a => a.dataset.onglet === onglet ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  majFavoris();

  /* Le focus suit la page, sauf quand on clique dans la carte : il y reste. */
  if (!premierAffichage) {
    if (!surCarte) $('h1', page)?.focus({ preventScroll: true });
    else if (versPanneau || !vueCarte.contains(document.activeElement)) (panneau.hidden ? $('#titre-carte') : $('h2', panneau)).focus({ preventScroll: true });
  }
  versPanneau = premierAffichage = false;
  if (termeEnAttente != null) { const t = termeEnAttente; termeEnAttente = null; const n = page.querySelector(`dt [data-terme="${t}"]`) || $('h1', page); n?.scrollIntoView({ block: 'center' }); if (n) ouvrirTerme(t, n); }
}

document.addEventListener('click', e => {
  const t = e.target;
  const terme = t.closest('[data-terme]'), action = t.closest('[data-action]')?.dataset.action, favori = t.closest('[data-favori]'), retirer = t.closest('[data-retirer]'), resultat = t.closest('#resultats a'), zoom = t.closest('[data-zoom]');
  /* Un lien vers l'adresse courante ne déclenche pas hashchange : on rafraîchit la vue nous-mêmes. */
  const interne = t.closest('a[href^="#"]');
  if (interne && !resultat && !e.ctrlKey && !e.metaKey && interne.getAttribute('href') === (location.hash || '#accueil')) { e.preventDefault(); aiguiller(); }
  if (terme) ouvrirTerme(+terme.dataset.terme, terme);
  if (action === 'recherche') ouvrirRecherche();
  if (action === 'fermer-glossaire') { glossaire.hidePopover(); glossaire.retour?.focus({ preventScroll: true }); }
  if (action === 'hasard') {
    const autres = STATIONS.filter(s => s !== hasard); hasard = autres[Math.floor(Math.random() * autres.length)];
    const zone = t.closest('[data-hasard]'); zone.innerHTML = carteHasard(); $('[data-action=hasard]', zone).focus();
  }
  const etape = t.closest('[data-etape]'), question = t.closest('[data-question]'), domaine = t.closest('[data-domaine]'), reponse = t.closest('[data-reponse]');
  if (etape) { arreterTrajet(); allerEtape(+etape.dataset.etape); }
  if (action === 'lecture') basculerLecture();
  if (question) choisirQuestion(+question.dataset.question);
  if (domaine) filtrerDomaine(domaine.dataset.domaine);
  if (reponse) repondre(+reponse.dataset.reponse);
  if (action === 'quiz-suite') quizSuite();
  if (action === 'quiz-debut') quizDebut();
  if (favori) basculerFavori(favori.dataset.favori);
  if (retirer) { basculerFavori(retirer.dataset.retirer); page.innerHTML = pageFavoris(); $('h1', page).focus(); }
  if (resultat) { e.preventDefault(); if (resultat.dataset.resultatTerme) termeEnAttente = +resultat.dataset.resultatTerme; dialogue.close(); aller(resultat.getAttribute('href').slice(1)); }
  if (zoom) explorateur.zoomer(+zoom.dataset.zoom);
  if (t.closest('[data-saut]')) { e.preventDefault(); $('#contenu').focus(); }
  if (t.closest('#toutes')) { const b = $('#toutes'), oui = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', oui); explorateur.basculerTout(oui); }
});
document.addEventListener('input', e => { if (e.target.id === 'filtre-glossaire') filtrerGlossaire(e.target.value); });
document.addEventListener('keydown', e => {
  const saisie = e.target.closest('input, textarea');
  if ((e.key === '/' && !saisie && !e.ctrlKey && !e.metaKey) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) { e.preventDefault(); ouvrirRecherche(); }
  if (e.key === 'Escape' && !vueCarte.hidden && !panneau.hidden && !dialogue.open && !glossaire.matches(':popover-open')) {
    const id = decodeURIComponent(location.hash.slice(7));
    aller('carte');
    if (STATION[id]) explorateur.focus(id);
  }
});
addEventListener('hashchange', aiguiller);
aiguiller();
}
