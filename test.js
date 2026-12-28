// node test.js : vérifie ce qui casserait en silence (traductions, images, projets, jeu)
const assert = require('assert');
const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('src/index.html', 'utf8');
const js = fs.readFileSync('src/script.js', 'utf8');
const all = (re, s) => [...s.matchAll(re)].map(m => m[1]);

// Chaque texte français a sa traduction anglaise
const EN = vm.runInNewContext('(' + js.match(/var EN = (\{[\s\S]*?\n\});/)[1] + ')');
for (const key of all(/data-key="([^"]+)"/g, html)) assert(EN[key], 'traduction anglaise absente : ' + key);

// Chaque image citée existe
const SHOTS = vm.runInNewContext('(' + js.match(/var SHOTS = (\{[\s\S]*?\n\});/)[1] + ')');
const shots = Object.values(SHOTS).flat().map(s => 'Img/' + s[0] + '.webp');
for (const f of shots.concat(all(/(?:src|href)="(Img\/[^"]+)"/g, html))) assert(fs.existsSync('src/' + f), 'fichier absent : ' + f);

for (const f of all(/(?:src|href)="\.\/([^"]+)"/g, html)) assert(fs.existsSync('src/' + f), 'fichier absent : ' + f);

// Le formulaire a un vrai identifiant Formspree (sinon les messages seraient perdus) : bloque la mise en ligne
assert(/action="https:\/\/formspree\.io\/f\/[a-z0-9]+"/.test(html), 'identifiant Formspree absent dans index.html');

// Chaque projet a sa démo et ses captures ; le jeu est toujours faisable
const window = { matchMedia: () => ({ matches: true }) };
vm.runInNewContext(fs.readFileSync('src/demos.js', 'utf8'), { window });
const ids = all(/<article class="slide" id="([^"]+)"/g, html);
assert.strictEqual(ids.length, 7);
for (const id of ids) assert(window.DEMOS[id] && SHOTS[id], 'projet incomplet : ' + id);
const g = window.SORTI;
for (let i = 0; i < 200; i++) {
    const s = g.deal();
    assert.strictEqual(s.flat().sort().join(''), '0000111122223333');
    assert(g.solvable(s) && !g.finished(s));
}
assert.strictEqual(g.solvable([[0, 1, 0, 1], [1, 0, 1, 0]]), false);
assert.strictEqual(g.movable([0, 1, 1], [2, 1, 1]), 1);
console.log('OK');
