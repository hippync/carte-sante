/* Vérifie les données avant publication : node outils/verifier.mjs   (ajouter --liens pour tester les adresses) */
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const dossier = fileURLToPath(new URL('../donnees/', import.meta.url));
globalThis.window = globalThis;
const C = {}; const erreurs = [], avis = [];
const ko = m => erreurs.push(m);
for (const f of readdirSync(dossier)) {
  const m = readFileSync(dossier + f, 'utf8').match(/\.(\w+) = ([\s\S]*);\s*$/);
  try { C[m[1]] = JSON.parse(m[2]); } catch (e) { ko(`${f} : ${e.message}`); }
}
const stations = [1, 2, 3, 4, 5, 6].flatMap(i => C['stations' + i]), S = Object.fromEntries(stations.map(s => [s.id, s]));
if (stations.length !== 36 || Object.keys(S).length !== 36) ko('Il faut 36 stations distinctes.');
for (const l of C.lignes) if (stations.filter(s => s.ligne === l.id).length !== 6) ko(`${l.nom} : pas six stations`);
const champs = ['titre', 'question', 'definition', 'role', 'schema', 'corps', 'esprit', 'intervenants', 'exemple', 'confondre', 'notions', 'motsCles', 'contentType', 'lastReviewed', 'reviewFrequency', 'sources'];
const jours = { mensuelle: 31, trimestrielle: 92, annuelle: 366 };
for (const s of stations) {
  for (const c of champs) if (!s[c] || s[c].length === 0) ko(`${s.id} : ${c} manque`);
  for (const x of s.sources) if (!C.sources[x]) ko(`${s.id} : source inconnue ${x}`);
  const liens = C.correspondances.filter(l => l.entre.includes(s.id));
  if (liens.length < 3) ko(`${s.id} : ${liens.length} correspondance(s), trois au minimum`);
  if ((Date.now() - new Date(s.lastReviewed)) / 864e5 > jours[s.reviewFrequency]) avis.push(`${s.titre} : à relire (vérifiée le ${s.lastReviewed}, révision ${s.reviewFrequency})`);
}
const vues = new Set();
for (const l of C.correspondances) {
  const cle = [...l.entre].sort().join('+');
  if (vues.has(cle)) ko(`doublon ${cle}`); vues.add(cle);
  if (l.entre.some(e => !S[e])) ko(`station inconnue ${cle}`); else if (S[l.entre[0]].ligne === S[l.entre[1]].ligne) ko(`même ligne ${cle}`);
}
for (const p of C.parcours) for (const [id] of p.etapes) if (!S[id]) ko(`parcours ${p.id} : ${id}`);
const termes = [...stations.flatMap(s => s.notions.map(n => n.terme)), ...C.glossaire.map(g => g.terme)];
termes.forEach((t, i) => { if (termes.indexOf(t) !== i) ko(`terme en double : ${t}`); });
for (const g of C.glossaire) if (!S[g.station]) ko(`glossaire ${g.terme}`);
for (const [, t] of C.reperes) if (!termes.includes(t)) ko(`repère sans terme : ${t}`);
const o = C.outils, acteurs = new Set(o.quiFaitQuoi.acteurs.map(a => a.id));
for (const x of [...o.quiFaitQuoi.acteurs, ...o.publicPrive, ...o.quiz]) if (!S[x.station]) ko(`outil : ${x.station}`);
for (const q of o.quiFaitQuoi.questions) for (const a of q.chemin) if (!acteurs.has(a)) ko(`acteur ${a}`);
for (const k in C.sources) if (!stations.some(s => s.sources.includes(k))) avis.push(`source jamais citée : ${k}`);
const lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4).reduce((t, c, i) => t + c * [.2126, .7152, .0722][i], 0);
for (const l of C.lignes) { const r = 1.05 / (lum(l.encre) + .05); if (r < 4.5) ko(`${l.nom} : contraste ${r.toFixed(2)}`); }
if (process.argv.includes('--liens')) for (const [k, s] of Object.entries(C.sources)) {
  try { const r = await fetch(s.url, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(20000) }); if (!r.ok) avis.push(`${k} : ${r.status} ${s.url}`); } catch (e) { avis.push(`${k} : inaccessible ${s.url}`); }
}
avis.forEach(a => console.log('À voir :', a));
erreurs.forEach(e => console.log('ERREUR :', e));
console.log(erreurs.length ? `${erreurs.length} erreur(s)` : `Tout est cohérent : ${stations.length} stations, ${C.correspondances.length} correspondances, ${C.parcours.length} parcours, ${termes.length} termes, ${Object.keys(C.sources).length} sources.`);
process.exitCode = erreurs.length ? 1 : 0;
