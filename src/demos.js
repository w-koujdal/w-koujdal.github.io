/* Les 7 démos jouables. Chacune : fonction(root, t, helpers) → fonction de nettoyage (facultative).
   t(fr, en) choisit la langue. Une seule démo est montée à la fois (voir script.js). */
(function () {
'use strict';

var CALM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s, c) { return c.querySelector(s); }
function $$(s, c) { return Array.prototype.slice.call(c.querySelectorAll(s)); }
function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function plain(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
// Surligne q dans s, sans tenir compte des accents ni des majuscules
function hit(s, q) {
    s = s.normalize('NFC');
    var i = q ? plain(s).indexOf(plain(q)) : -1;
    return i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length));
}
function clock(t) {
    var d = new Date(), h = d.getHours(), m = String(d.getMinutes()).padStart(2, '0');
    return t(h + ' h ' + m, h + ':' + m);
}
function press(list, el) { list.forEach(function (b) { b.setAttribute('aria-pressed', b === el); }); }

var demos = {};

/* ── Prestly : le devis s'écrit, puis se signe ──────────── */
demos.prestly = function (root, t, say) {
    // [désignation, quantité, unité, prix unitaire] — prix d'exemple
    var jobs = [
        { chip: t('Changer un chauffe-eau', 'Replace a water heater'), ask: t('Chauffe-eau 200 L à remplacer, l\'ancien fuit.', '200 L water heater to replace, the old one leaks.'), lines: [
            [t('Dépose de l\'ancien ballon', 'Remove the old tank'), 1, '', 90], [t('Chauffe-eau électrique 200 L', '200 L electric water heater'), 1, '', 480],
            [t('Groupe de sécurité et raccords', 'Safety valve and fittings'), 1, '', 85], [t('Pose et mise en service', 'Installation and start-up'), 4, 'h', 55]] },
        { chip: t('Carreler 20 m²', 'Tile 20 m²'), ask: t('Carrelage du salon, 20 m², sol à préparer.', 'Living room tiling, 20 m², floor to prepare.'), lines: [
            [t('Préparation du sol', 'Floor preparation'), 20, 'm²', 12], [t('Grès cérame 60 × 60', 'Porcelain tiles 60 × 60'), 22, 'm²', 28],
            [t('Colle et joints', 'Adhesive and grout'), 20, 'm²', 9], [t('Pose du carrelage', 'Tile laying'), 20, 'm²', 42]] },
        { chip: t('Refaire un tableau électrique', 'Rewire a fuse box'), ask: t('Tableau électrique vétuste, 3 rangées.', 'Old electrical panel, 3 rows.'), lines: [
            [t('Dépose de l\'ancien tableau', 'Remove the old panel'), 1, '', 110], [t('Coffret 3 rangées équipé', 'Fitted 3-row enclosure'), 1, '', 420],
            [t('Interrupteur différentiel 30 mA', '30 mA residual current switch'), 3, '', 65], [t('Câblage et tests', 'Wiring and tests'), 6, 'h', 55]] }
    ];
    var nf = new Intl.NumberFormat(t('fr-FR', 'en-GB'), { style: 'currency', currency: 'EUR' });
    root.innerHTML = '<div class="d-prestly"><div class="side"><strong>' + t('Que demande le client ?', 'What does the client need?') + '</strong>'
        + jobs.map(function (j, i) { return '<button type="button" class="chip" data-i="' + i + '">' + j.chip + '</button>'; }).join('')
        + '<p class="note">' + t('Démo : textes et prix d\'exemple.', 'Demo: sample texts and prices.') + '</p></div>'
        + '<div class="quote"><div class="q-head"><b>' + t('Devis', 'Quote') + '</b><span>Mme Martin</span></div><p class="q-ask"></p><ul></ul>'
        + '<div class="q-foot"><div class="sign"><canvas aria-hidden="true"></canvas><label></label><button type="button"></button></div>'
        + '<div class="q-total"><span></span><b></b></div></div></div></div>';
    var ask = $('.q-ask', root), ul = $('ul', root), sub = $('.q-total span', root), tot = $('.q-total b', root);
    var box = $('.sign', root), cv = $('canvas', root), lab = $('label', root), clr = $('.sign button', root), chips = $$('.chip', root);
    var timers = [], raf = 0, ink = 0, last = null, ctx = cv.getContext('2d');
    function later(f, ms) { timers.push(setTimeout(f, ms)); }
    function stop() { timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(raf); }
    function unsign() {
        var r = cv.getBoundingClientRect(), k = window.devicePixelRatio || 1;
        cv.width = r.width * k; cv.height = r.height * k; ctx.setTransform(k, 0, 0, k, 0, 0);
        ctx.lineWidth = 2.4; ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = '#17171a';
        ink = 0; box.classList.remove('done');
        lab.textContent = t('Signez ici, au doigt ou à la souris', 'Sign here, with finger or mouse');
        clr.textContent = t('Signer pour moi', 'Sign for me');
    }
    function signed() {
        box.classList.add('done');
        lab.textContent = t('Signé à ', 'Signed at ') + clock(t);
        clr.textContent = t('Effacer', 'Clear');
        say(lab.textContent);
    }
    function pt(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    cv.onpointerdown = function (e) { if (box.classList.contains('done')) return; cv.setPointerCapture(e.pointerId); last = pt(e); };
    cv.onpointermove = function (e) {
        if (!last) return;
        var p = pt(e);
        ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
        ink += Math.hypot(p[0] - last[0], p[1] - last[1]); last = p;
    };
    cv.onpointerup = cv.onpointercancel = function () { last = null; if (ink > 60 && !box.classList.contains('done')) signed(); };
    clr.onclick = function () {
        if (box.classList.contains('done')) { unsign(); return; }
        unsign();
        ctx.font = 'italic 34px "Segoe Script", "Brush Script MT", cursive'; ctx.fillStyle = '#17171a';
        ctx.fillText('Martin', 26, 64); signed();
    };
    function run(i) {
        stop(); press(chips, chips[i]); unsign();
        var job = jobs[i], ht = job.lines.reduce(function (s, l) { return s + l[1] * l[3]; }, 0);
        ul.innerHTML = ''; ask.textContent = '';
        function total(v) { sub.textContent = t('HT ', 'Net ') + nf.format(v) + t(' + TVA 10 %', ' + VAT 10%'); tot.textContent = nf.format(v * 1.1); }
        function line(l) {
            var li = document.createElement('li');
            li.innerHTML = '<span>' + l[0] + '</span><span>' + l[1] + (l[2] ? ' ' + l[2] : '') + ' × ' + l[3] + ' €</span><span>' + nf.format(l[1] * l[3]) + '</span>';
            ul.appendChild(li);
            if (!CALM) li.animate([{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.16,1,.3,1)' });
        }
        if (CALM) { ask.textContent = job.ask; job.lines.forEach(line); total(ht); return; }
        total(0); ask.classList.add('typing');
        var step = 650 / job.ask.length;
        job.ask.split('').forEach(function (c, k) { later(function () { ask.textContent += c; }, k * step); });
        later(function () {
            ask.classList.remove('typing');
            job.lines.forEach(function (l, k) { later(function () { line(l); }, k * 170); });
            var t0 = performance.now();
            (function tick(now) {
                var q = Math.min(1, Math.max(0, now - t0) / 800); total(ht * (1 - Math.pow(1 - q, 3)));
                if (q < 1) raf = requestAnimationFrame(tick);
            })(t0);
        }, 700);
    }
    chips.forEach(function (b, i) { b.onclick = function () { run(i); }; });
    run(0);
    return stop;
};

/* ── Berber Candy : le message s'écrit tout seul ────────── */
demos.berbercandy = function (root, t, say) {
    var events = [[t('Mariage', 'Wedding'), t('un mariage', 'a wedding')], [t('Anniversaire', 'Birthday'), t('un anniversaire', 'a birthday')], [t('Entreprise', 'Company'), t('un événement d\'entreprise', 'a company event')]];
    var dishes = [['Classic Smash', 40], [t('Brioches aux crevettes', 'Shrimp brioches'), 0], [t('Pastilla poisson', 'Fish pastilla'), 2], [t('Choux nuage', 'Cloud choux'), 0], [t('Financiers chantilly', 'Financiers with cream'), 30]];
    var ev = 0, guests = 80;
    root.innerHTML = '<div class="d-berber"><div class="form"><div class="chips">'
        + events.map(function (e) { return '<button type="button" class="chip">' + e[0] + '</button>'; }).join('') + '</div>'
        + '<label class="guests"><span></span><input type="range" min="10" max="150" step="5" value="80"></label><div>'
        + dishes.map(function (d, i) { return '<div class="dish"><span>' + d[0] + '</span><button type="button" data-i="' + i + '" data-d="-1" aria-label="' + t('Moins : ', 'Less: ') + d[0] + '">−</button><output></output><button type="button" data-i="' + i + '" data-d="1" aria-label="' + t('Plus : ', 'More: ') + d[0] + '">+</button></div>'; }).join('')
        + '</div></div><div class="msg"><div class="bubble"></div><button type="button" class="act"></button></div></div>';
    var chips = $$('.chip', root), bubble = $('.bubble', root), act = $('.act', root), outs = $$('output', root), g = $('.guests span', root);
    function draw(what) {
        press(chips, chips[ev]);
        g.textContent = guests + t(' invités', ' guests');
        outs.forEach(function (o, i) { o.textContent = dishes[i][1]; });
        function m(k, s) { return what === k ? '<mark>' + s + '</mark>' : s; }
        var picked = dishes.map(function (d, i) { return d[1] ? m('d' + i, '· ' + d[0] + ' × ' + d[1]) : ''; }).filter(Boolean);
        bubble.innerHTML = t('Bonjour Berber Candy\u00a0!\n\nSeriez-vous disponible pour ', 'Hello Berber Candy!\n\nWould you be available for ') + m('ev', events[ev][1]) + t('\u00a0?\nNous serons environ ', '?\nThere will be about ') + m('g', guests + t(' personnes', ' of us')) + '.\n\n'
            + (picked.length ? t('J\'aimerais :\n', 'I would like:\n') + picked.join('\n') : t('Que me conseillez-vous\u00a0?', 'What do you recommend?')) + t('\n\nMerci\u00a0!', '\n\nThank you!');
        act.textContent = t('Copier le message', 'Copy the message');
    }
    chips.forEach(function (b, i) { b.onclick = function () { ev = i; draw('ev'); }; });
    $('input', root).oninput = function () { guests = +this.value; draw('g'); };
    $$('.dish button', root).forEach(function (b) {
        b.onclick = function () {
            var d = dishes[b.dataset.i], step = +b.dataset.i === 2 ? 1 : 10;
            d[1] = Math.max(0, d[1] + step * b.dataset.d); draw('d' + b.dataset.i);
        };
    });
    act.onclick = function () {
        navigator.clipboard.writeText(bubble.textContent).then(function () {
            act.textContent = t('Copié, prêt à coller', 'Copied, ready to paste'); say(act.textContent);
        }, function () { act.textContent = t('Copie refusée par le navigateur', 'Copy blocked by the browser'); });
    };
    draw();
};

/* ── Trieur : chercher dans des images ──────────────────── */
demos.trieur = function (root, t, say) {
    var snaps = [
        ['#1558C0', t('Carte d\'embarquement', 'Boarding pass'), t('Vol XY 1234, Paris vers New York. Porte K22, siège 14C', 'Flight XY 1234, Paris to New York. Gate K22, seat 14C')],
        ['#4A4A58', 'Messages', t('Votre code de vérification est 482 913', 'Your verification code is 482 913')],
        ['#1668D6', 'Wi-Fi', t('Réseau Maison. Mot de passe : Tournesol-2024', 'Home network. Password: Sunflower-2024')],
        ['#B24A00', t('Suivi de colis', 'Parcel tracking'), t('Livraison demain. Code de retrait 4817', 'Delivery tomorrow. Pickup code 4817')],
        ['#1F7A3E', t('Recette', 'Recipe'), t('Gâteau au chocolat : 200 g de chocolat, 3 œufs', 'Chocolate cake: 200 g of chocolate, 3 eggs')],
        ['#8A1FA0', 'Concert', t('Les Étoiles filantes, samedi 14, 20 h. Placement libre', 'The Shooting Stars, Saturday 14, 8 pm. Free seating')],
        ['#33363F', t('Commande', 'Order'), t('Casque sans fil, total 79,99 €. Livraison offerte', 'Wireless headphones, total €79.99. Free delivery')],
        ['#4A4A58', 'Messages', t('On se retrouve au 12 rue des Lilas, à 19 h', 'Let\'s meet at 12 Lilac Street, at 7 pm')]
    ];
    var tries = t(['code', 'chocolat', 'paris'], ['code', 'chocolate', 'paris']);
    root.innerHTML = '<div class="d-trieur"><div class="row"><div><input type="search" autocomplete="off" aria-label="' + t('Chercher dans les captures', 'Search the screenshots') + '" placeholder="' + t('Un mot vu sur une capture…', 'A word seen on a screenshot…') + '"></div><div class="chips">'
        + tries.map(function (w) { return '<button type="button" class="chip">' + w + '</button>'; }).join('') + '</div></div><p class="count"></p><div class="snaps"></div></div>';
    var inp = $('input', root), chips = $$('.chip', root), wall = $('.snaps', root), count = $('.count', root);
    wall.innerHTML = snaps.map(function (s) { return '<div class="snap" style="--k:' + s[0] + '"><b></b><p></p></div>'; }).join('');
    var els = $$('.snap', wall);
    function draw(quiet) {
        var q = inp.value.trim(), n = 0;
        snaps.forEach(function (s, i) {
            var ok = !q || plain(s[1] + ' ' + s[2]).indexOf(plain(q)) >= 0; n += ok;
            els[i].classList.toggle('off', !ok);
            $('b', els[i]).innerHTML = hit(s[1], q); $('p', els[i]).innerHTML = hit(s[2], q);
        });
        chips.forEach(function (c) { c.setAttribute('aria-pressed', c.textContent === q); });
        count.textContent = q ? n + t(n > 1 ? ' captures sur 8 contiennent ce mot' : ' capture sur 8 contient ce mot', n > 1 ? ' of 8 screenshots contain this word' : ' of 8 screenshots contains this word') : t('8 captures d\'exemple, déjà lues', '8 sample screenshots, already read');
        if (q && quiet !== true) say(count.textContent);
    }
    inp.oninput = draw;
    chips.forEach(function (c) { c.onclick = function () { inp.value = c.textContent; draw(); }; });
    inp.value = tries[0]; draw(true);
};

/* ── Trieur PC : un vrai échange chiffré dans la page ───── */
demos.trieurpc = function (root, t, say) {
    var files = [
        [t('facture-internet-octobre.txt', 'internet-invoice-october.txt'), t('Box fibre, montant 29,99 €', 'Fibre plan, amount €29.99')],
        [t('facture-electricite.pdf', 'electricity-invoice.pdf'), t('Novembre, total 84,20 €', 'November, total €84.20')],
        [t('bail-appartement.pdf', 'flat-lease.pdf'), t('Loyer, dépôt de garantie, durée', 'Rent, deposit, duration')],
        [t('garantie-lave-linge.jpg', 'washing-machine-warranty.jpg'), t('Garantie 2 ans, ticket de caisse', '2-year warranty, receipt')]
    ];
    root.innerHTML = '<div class="d-pc"><div><h3>' + t('Le téléphone demande', 'The phone asks') + '</h3><input type="text" maxlength="40" autocomplete="off" aria-label="' + t('Recherche', 'Search') + '" value="' + t('facture', 'invoice') + '"><button type="button" class="act">' + t('Chercher sur le PC', 'Search the PC') + '</button><p class="note">'
        + t('Chiffrement réel, fait par votre navigateur : ECDH P-256 puis AES-256-GCM, comme dans l\'app.', 'Real encryption, done by your browser: ECDH P-256 then AES-256-GCM, as in the app.') + '</p></div>'
        + '<div class="wire"><h3>' + t('Ce que voit le Wi-Fi', 'What the Wi-Fi sees') + '</h3><p class="packet"></p></div>'
        + '<div><h3>' + t('Le PC répond', 'The PC answers') + '</h3><ul class="files"></ul></div></div>';
    var inp = $('input', root), act = $('.act', root), pk = $('.packet', root), ul = $('.files', root), dead = false, busy = false;
    function list(q) {
        ul.innerHTML = files.map(function (f) {
            var ok = q === null || plain(f.join(' ')).indexOf(plain(q)) >= 0;
            return '<li' + (ok ? '' : ' class="off"') + '>' + hit(f[0], q) + '<small>' + hit(f[1], q) + '</small></li>';
        }).join('');
    }
    var S = window.crypto && crypto.subtle, P = { name: 'ECDH', namedCurve: 'P-256' }, keys;
    function pair() { return S.generateKey(P, false, ['deriveKey']); }
    function derive(mine, theirs) { return S.deriveKey({ name: 'ECDH', public: theirs.publicKey }, mine.privateKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); }
    function wait(ms) { return new Promise(function (r) { setTimeout(r, CALM ? 0 : ms); }); }
    async function send() {
        var q = inp.value.trim();
        if (!q || busy) return;
        if (!S) { pk.textContent = t('Chiffrement indisponible dans ce navigateur.', 'Encryption is unavailable in this browser.'); list(q); return; }
        busy = true;
        try {
            if (!keys) { var a = await pair(), b = await pair(); keys = [await derive(a, b), await derive(b, a)]; }
            var iv = crypto.getRandomValues(new Uint8Array(12));
            var msg = new TextEncoder().encode(JSON.stringify({ type: 'search', q: q, limit: 20, sources: ['documents', 'images'] }));
            var enc = new Uint8Array(await S.encrypt({ name: 'AES-GCM', iv: iv }, keys[0], msg));
            var hex = Array.from(iv).concat(Array.from(enc)).map(function (x) { return x.toString(16).padStart(2, '0'); });
            pk.textContent = '';
            for (var i = 0; i < hex.length && !dead; i += 6) { pk.textContent += hex.slice(i, i + 6).join(' ') + ' '; await wait(22); }
            var back = JSON.parse(new TextDecoder().decode(await S.decrypt({ name: 'AES-GCM', iv: iv }, keys[1], enc)));
            if (dead) return;
            list(back.q);
            say(files.length - $$('.off', ul).length + t(' résultat(s) sur le PC', ' result(s) on the PC'));
        } finally { busy = false; }
    }
    act.onclick = send;
    inp.onkeydown = function (e) { if (e.key === 'Enter') send(); };
    list(null); send();
    return function () { dead = true; };
};

/* ── Fait ? : un appui, et la check-list à voix haute ───── */
demos.fait = function (root, t, say) {
    var items = [
        [t('Porte fermée à clé', 'Door locked'), t('Porte fermée à clé ?', 'Is the door locked?')], [t('Plaques éteintes', 'Stove off'), t('Plaques éteintes ?', 'Is the stove off?')],
        [t('Médicaments', 'Medication'), t('Médicaments pris ?', 'Did you take your medication?')], [t('Chat nourri', 'Cat fed'), t('Le chat a mangé ?', 'Has the cat been fed?')]
    ];
    var done = ['', '', '', ''], synth = window.speechSynthesis;
    root.innerHTML = '<div class="d-fait"><button type="button" class="act">' + t('Je sors : tout vérifier à voix haute', 'Heading out: check everything aloud') + '</button><p class="count"></p><div class="todo">'
        + items.map(function (x) { return '<button type="button"><span><b>' + x[0] + '</b><span class="when"></span></span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12.5l5.5 5.5L20 7"/></svg></i></button>'; }).join('')
        + '</div><div class="ask" hidden><h3></h3><div class="chips"><button type="button" class="chip">' + t('Oui, c\'est fait', 'Yes, done') + '</button><button type="button" class="chip">' + t('Non, je vais voir', 'No, let me check') + '</button></div></div></div>';
    var btns = $$('.todo button', root), count = $('.count', root), ask = $('.ask', root), go = $('.act', root), yes = $$('.ask .chip', root), queue = [];
    function draw() {
        btns.forEach(function (b, i) {
            b.setAttribute('aria-pressed', !!done[i]);
            $('.when', b).textContent = done[i] ? t('Fait à ', 'Done at ') + done[i] : t('Pas encore', 'Not yet');
        });
        count.textContent = done.filter(Boolean).length + t(' sur 4 faits', ' of 4 done');
    }
    function hush() { if (synth) synth.cancel(); }
    function speak(s) {
        if (!synth) return;
        hush(); var u = new SpeechSynthesisUtterance(s); u.lang = t('fr-FR', 'en-GB'); synth.speak(u);
    }
    function next() {
        if (!queue.length) {
            ask.hidden = true; draw(); go.focus();
            speak(done.every(Boolean) ? t('Tout est fait. Bonne journée !', 'All done. Have a nice day!') : t('Il reste des choses à vérifier.', 'Some things still need checking.'));
            return;
        }
        ask.hidden = false; $('h3', ask).textContent = items[queue[0]][1]; speak(items[queue[0]][1]); yes[0].focus();
    }
    btns.forEach(function (b, i) { b.onclick = function () { done[i] = done[i] ? '' : clock(t); draw(); }; });
    go.onclick = function () {
        queue = [0, 1, 2, 3].filter(function (i) { return !done[i]; });
        next();
    };
    yes[0].onclick = function () { done[queue.shift()] = clock(t); next(); };
    yes[1].onclick = function () { queue.shift(); next(); };
    draw();
    return hush;
};

/* ── Sortilivres : une vraie partie, toujours faisable ──── */
var CAP = 4;
function movable(from, to) {
    if (!from.length || to.length >= CAP) return 0;
    var k = from[from.length - 1], n = 0;
    if (to.length && to[to.length - 1] !== k) return 0;
    while (n < from.length && from[from.length - 1 - n] === k) n++;
    return Math.min(n, CAP - to.length);
}
function finished(s) { return s.every(function (x) { return !x.length || (x.length === CAP && x.every(function (k) { return k === x[0]; })); }); }
function solvable(start) {
    var seen = {}, stack = [start], budget = 6000;
    while (stack.length && budget--) {
        var s = stack.pop();
        if (finished(s)) return true;
        var id = s.map(function (x) { return x.join(''); }).sort().join('|');
        if (seen[id]) continue;
        seen[id] = 1;
        for (var a = 0; a < s.length; a++) for (var b = 0; b < s.length; b++) {
            var n = a === b ? 0 : movable(s[a], s[b]);
            if (!n) continue;
            var c = s.map(function (x) { return x.slice(); });
            c[b] = c[b].concat(c[a].splice(c[a].length - n)); stack.push(c);
        }
    }
    return false;
}
function deal() {
    for (;;) {
        var books = [];
        for (var i = 0; i < 16; i++) books.push(i % 4);
        for (i = 15; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = books[i]; books[i] = books[j]; books[j] = x; }
        var s = [0, 1, 2, 3].map(function (n) { return books.slice(n * 4, n * 4 + 4); }).concat([[], []]);
        if (!s.slice(0, 4).some(function (r) { return finished([r]); }) && solvable(s)) return s;
    }
}
demos.sortilivres = function (root, t, say) {
    var schools = [
        ['#FF7A45', t('feu', 'fire'), '<path d="M12 2c1 5 6 7 6 13a6 6 0 0 1-12 0c0-3 2-4 3-7 1 1 2 2 2 3 1-2 1-5 1-9z"/>'],
        ['#7FD4FF', t('givre', 'frost'), '<path d="M12 3v18M4.200 7.500l15.600 9M4.200 16.500l15.600-9"/>'],
        ['#FFD84D', t('foudre', 'thunder'), '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>'],
        ['#7FDB8A', t('nature', 'nature'), '<path d="M5 19C5 10 10 5 20 4c0 10-6 15-15 15zM3 21l3-3"/>']
    ];
    var s, picked, past, t0, timer;
    root.innerHTML = '<div class="d-sorti"><div class="bar"><p></p><span class="time"></span><button type="button" class="undo">' + t('Annuler', 'Undo') + '</button><button type="button" class="new">' + t('Nouvelle partie', 'New game') + '</button></div><div class="shelves">'
        + '<button type="button" class="shelf"></button>'.repeat(6) + '</div></div>';
    var shelves = $$('.shelf', root), msg = $('.bar p', root), time = $('.time', root), undo = $('.undo', root);
    function secs() { return t0 ? Math.floor((Date.now() - t0) / 1000) : 0; }
    function mmss() { return Math.floor(secs() / 60) + ':' + String(secs() % 60).padStart(2, '0'); }
    function full(x) { return x.length === CAP && finished([x]); }
    function draw() {
        shelves.forEach(function (el, i) {
            var x = s[i], lift = picked === i ? movable(x, []) : 0;
            el.innerHTML = x.map(function (k, n) { return '<span class="book' + (n >= x.length - lift ? ' up' : '') + '" style="--k:' + schools[k][0] + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + schools[k][2] + '</svg></span>'; }).join('');
            el.classList.toggle('full', full(x));
            if (x.length) el.style.setProperty('--k', schools[x[0]][0]);
            el.setAttribute('aria-pressed', picked === i);
            el.setAttribute('aria-label', t('Étagère ', 'Shelf ') + (i + 1) + t(' : ', ': ') + (x.length ? x.map(function (k) { return schools[k][1]; }).join(', ') : t('vide', 'empty')));
        });
        undo.disabled = !past.length;
        time.textContent = mmss();
    }
    function burst(i) {
        if (CALM) return;
        for (var n = 0; n < 22; n++) {
            var p = document.createElement('span'), a = Math.random() * 6.28, d = 50 + Math.random() * 110;
            p.className = 'spark'; shelves[i].appendChild(p);
            p.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + (Math.sin(a) * d - 40) + 'px) scale(0)', opacity: 0 }], { duration: 700 + Math.random() * 500, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' });
        }
    }
    function start() {
        clearInterval(timer); s = deal(); picked = -1; past = []; t0 = 0;
        msg.textContent = t('Une seule école de magie par étagère. Touchez une étagère, puis une autre.', 'One school of magic per shelf. Tap a shelf, then another.');
        draw();
    }
    shelves.forEach(function (el, i) {
        el.onclick = function () {
            if (finished(s)) return;
            if (picked < 0) {
                if (!s[i].length || full(s[i])) return;
                picked = i;
                if (!t0) { t0 = Date.now(); timer = setInterval(function () { time.textContent = mmss(); }, 1000); }
                draw(); return;
            }
            var n = picked === i ? 0 : movable(s[picked], s[i]);
            if (!n) { picked = picked !== i && s[i].length && !full(s[i]) ? i : -1; draw(); return; }
            past.push(JSON.stringify(s));
            s[i] = s[i].concat(s[picked].splice(s[picked].length - n)); picked = -1; draw();
            if (full(s[i])) burst(i);
            if (finished(s)) {
                clearInterval(timer); past = []; undo.disabled = true;
                msg.textContent = t('Bibliothèque rangée en ', 'Library sorted in ') + mmss() + t('. Le vrai jeu a 12 écoles.', '. The real game has 12 schools.');
                say(msg.textContent);
            }
        };
    });
    undo.onclick = function () { s = JSON.parse(past.pop()); picked = -1; draw(); };
    $('.new', root).onclick = start;
    start();
    return function () { clearInterval(timer); };
};

/* ── Sens : scores réels du modèle de l'app ─────────────── */
demos.sens = function (root, t, say) {
    // Similarités cosinus (× 100) calculées avec le modèle MiniLM multilingue de l'app : une ligne par recherche
    var notes = t([
        'Carbonara : pancetta, jaunes d\'œufs, pecorino. Surtout pas de crème.', 'Le double des clés est chez la voisine du deuxième étage.', 'Rendez-vous chez le dentiste mardi à 9 h 30.',
        'Idée cadeau pour maman : un cours de poterie.', 'La voiture passe au contrôle technique avant fin mars.', 'Séance jambes : squats, fentes, dix minutes de vélo.'
    ], [
        'Carbonara: pancetta, egg yolks, pecorino. Absolutely no cream.', 'The spare keys are with the neighbour on the second floor.', 'Dentist appointment on Tuesday at 9:30.',
        'Gift idea for mum: a pottery class.', 'The car needs its inspection before the end of March.', 'Leg day: squats, lunges, ten minutes on the bike.'
    ]);
    var asks = t([
        ['un truc à manger ce soir', [41, 16, 23, 36, 0, 8]], ['je suis enfermé dehors', [5, 30, 29, 11, 5, 22]], ['j\'ai mal aux dents', [11, 2, 53, 8, 3, 7]],
        ['son anniversaire approche', [9, 5, 24, 25, 8, 2]], ['faire du sport', [10, -4, 11, 21, 4, 38]], ['réparer mon auto', [3, 23, 19, 12, 49, 13]]
    ], [
        ['something to eat tonight', [30, 10, -3, 25, 2, 5]], ['I\'m locked out', [6, 25, 13, -2, 6, 11]], ['my tooth hurts', [5, 1, 45, -3, 8, 10]],
        ['her birthday is coming up', [8, -6, 5, 34, 7, 2]], ['work out', [14, -2, 1, 10, 4, 43]], ['fix my vehicle', [4, 21, 5, -5, 46, 11]]
    ]);
    root.innerHTML = '<div class="d-sens"><p><strong>' + t('Choisissez une recherche. Aucun de ses mots importants n\'est dans la note.', 'Pick a search. None of its key words are in the note.') + '</strong></p><div class="chips">'
        + asks.map(function (a) { return '<button type="button" class="chip">' + a[0] + '</button>'; }).join('') + '</div><ol>'
        + notes.map(function (n) { return '<li><span>' + n + '</span><b></b></li>'; }).join('') + '</ol><p class="note">'
        + t('Scores réels, calculés à l\'avance avec le modèle de l\'app.', 'Real scores, computed in advance with the app\'s own model.') + '</p></div>';
    var chips = $$('.chip', root), ol = $('ol', root), lis = $$('li', root);
    function run(i, quiet) {
        press(chips, chips[i]);
        var sc = asks[i][1], from = lis.map(function (l) { return l.getBoundingClientRect().top; });
        var order = [0, 1, 2, 3, 4, 5].sort(function (a, b) { return sc[b] - sc[a]; });
        order.forEach(function (k, rank) {
            var l = lis[k]; ol.appendChild(l);
            l.classList.toggle('best', rank === 0);
            l.style.setProperty('--s', Math.max(0, sc[k]) / 100);
            $('b', l).textContent = Math.max(0, sc[k]) + '\u00a0%';
        });
        if (!CALM) lis.forEach(function (l, k) {
            var d = from[k] - l.getBoundingClientRect().top;
            if (d) l.animate([{ transform: 'translateY(' + d + 'px)' }, { transform: 'none' }], { duration: 550, easing: 'cubic-bezier(.16,1,.3,1)' });
        });
        if (!quiet) say(notes[order[0]]);
    }
    chips.forEach(function (c, i) { c.onclick = function () { run(i); }; });
    run(1, true);
};

window.DEMOS = demos;
window.SORTI = { deal: deal, solvable: solvable, finished: finished, movable: movable };   // pour le test
})();
