/* Walid Koujdal — portfolio : carrousel des projets, langue, mini-démos, détails, contact.
   Le français est dans index.html (attributs data-key) ; seul l'anglais est déclaré ici.
   Ajouter un projet : un <article class="slide"> dans index.html, ses captures dans SHOTS,
   ses textes anglais dans EN, sa démo dans demos.js. */
(function () {
'use strict';

var EN = {
    skip: 'Skip to projects', nav_projects: 'Projects', nav_offers: 'Prices', nav_profile: 'About', nav_contact: 'Contact me',
    h1: 'I build your website or your&nbsp;app.',
    lead: 'Web and mobile developer, I handle everything, from design to launch.',
    cta_contact: 'Describe my project', cta_cv: 'My resume', cta_offers: 'See prices',
    name_sorti: 'Spellshelf',
    k_berber: 'Website for a caterer', k_prestly: 'Online software for craftspeople', k_trieur: 'Android app', k_fait: 'Android app', k_pc: 'Windows software', k_sens: 'Android app', k_sorti: 'Android game',
    try: 'Try the mini demo', more: 'Details and screenshots', demo_note: 'Simplified version: the real product does more.', visit: 'Visit the site', code: 'View the code', play: 'Play on Android', close: 'Close',
    big_h: 'My biggest project', big_web: '<b>82</b> web pages', big_app: '<b>27</b> mobile screens', big_git: '<b>472</b> commits',
    prestly_n: 'My biggest project, started in May 2026: 82 web pages, a 27-screen mobile app, 472 commits (saved changes to the code) and 51 automated test files.',
    prestly_h: 'A craftsman\'s quote, written in seconds',
    prestly_d: 'Management SaaS for independent building trade craftsmen: AI-generated quotes with pricing rules for 8 trades, e-signature, payment tracking, automated client reviews and a mobile app. 10 sign-ups in December 2026.',
    prestly_t: 'Under the hood: isolated multi-tenant architecture (Postgres RLS), strict CSP, AES-256-GCM encrypted backups.',
    berber_h: 'A complete Instagram order, ready in one minute',
    berber_d: 'Website for an artisan caterer who only takes orders by message. The client picks the event and the dishes, the message writes itself, one click copies it and opens Instagram. The caterer gets a complete brief instead of ten back-and-forths.',
    berber_t: 'Zellige-inspired art direction, AVIF/WebP photos, full SEO (structured data, Search Console, IndexNow), mobile accessibility.',
    trieur_h: 'Find a screenshot by the text inside it',
    trieur_d: 'Android app that searches screenshots, photos and PDFs. Text reading (OCR) runs entirely on the phone: nothing goes online. Automatic sorting by category and guided cleanup of expired codes, duplicates and old screenshots.',
    trieur_t: 'MIT license, unit tests, encrypted exchanges between devices on the same Wi-Fi (ECDH P-256 + AES-256-GCM). In French and English.',
    pc_h: 'Search your PC from your phone',
    pc_d: 'Trieur\'s Windows companion: the phone searches the PC\'s files, and vice versa, over the same Wi-Fi. Shipped as a single standalone .exe, no browser needed.',
    pc_t: 'MIT license, pairing by code, encrypted exchanges, protection against DNS rebinding and CSRF.',
    fait_h: 'Stop wondering “did I lock the door?”',
    fait_d: 'Android app: one tap logs that it\'s done, with a proof photo kept out of the gallery. Reminders only ring if it isn\'t done yet, even on silent. The “Heading out” checklist is read aloud.',
    fait_t: 'Born from user requests on Reddit. Free, no ads, no Internet, 2.3 MB.',
    sorti_h: 'An enchanted library to put back in order',
    sorti_d: 'Android puzzle game: a single school of magic per shelf, out of 12. Every completed shelf frees its creature (phoenix, frost bear, thunder eagle…). Endless levels, all checked by a solver, and a daily challenge.',
    sorti_t: 'On Google Play, free, no account, with a small ad banner. 3.1 MB.',
    sens_h: 'Find a note by its meaning, without the right words',
    sens_d: 'Android notes app with 100% on-device semantic search: each note becomes a vector, computed on the phone by a MiniLM model, with no cloud API. Voice dictation, AI-suggested tags, bulk import and trash.',
    sens_t: 'An FFI bridge connects Flutter, Rust and ONNX Runtime.',
    offers_h: 'Prices',
    o1_n: 'Small website', o1_p: '<small>from</small> €300', o1_d: 'One mobile-friendly page, with a form or an Instagram link. Launch, 2 rounds of changes and 1 month of follow-up included (fixes, small changes).', o1_a: 'Ask for a small website',
    o2_n: 'Full website', o2_p: '<small>from</small> €700', o2_d: '4 to 5 pages, more elaborate content and Google SEO. Launch, 2 rounds of changes and 1 month of follow-up included (fixes, small changes, design tweaks).', o2_a: 'Ask for a full website',
    o3_n: 'Custom app', o3_p: 'On request', o3_d: 'Android app or web tool with accounts, payments or data. We talk it through, then I send you a price.', o3_a: 'Ask for a quote',
    offers_fine: 'Domain name and hosting not included.', offers_malt: 'Book me on Malt',
    malt_h: 'I also freelance on Malt', malt_d: 'The quote, invoice and payment go through the platform.', malt_a: 'See my Malt profile',
    bio_h: 'Simple, useful, well thought-out.',
    bio_1: 'Web and mobile developer with a Bachelor in Computer Science, a French state-registered qualification (RNCP level 6) in IT project coordination. I build your website or application end to end, from Argenteuil, near Paris, and remotely all over France.',
    inspect: '&lt;/&gt; Inspect',
    s1_t: 'Get found', s1_d: 'A clear website, fast on mobile and ready for Google.',
    s2_t: 'Receive complete requests', s2_d: 'A form that asks the right questions for you, as on Berber Candy.',
    s3_t: 'Spend less time on paperwork', s3_d: 'Quotes, signatures and payment tracking in one place, as in Prestly.',
    s4_t: 'Put AI to work', s4_d: 'Tools that write, sort and find information for you.',
    contact_h: 'Tell me about your project', contact_d: 'Three questions, then your contact details. I reply by email, usually within the day.',
    back: 'Back', t_you: 'Who should I reply to?', l_name: 'Your name', l_email: 'Your email', l_msg: 'Your project in a few words (optional)', l_send: 'Send my request',
    t_done: 'Your request has been sent, thank you!', done_d: 'I will reply by email, usually within the day.', raw: '&lt;/&gt; View my request as code',
    t_need: 'What do you want to do?', need_0: 'create a small website', need_1: 'create a full website', need_2: 'create an app', need_3: 'redo my current website', need_4: 'create a custom tool', need_5: 'add AI to my website', need_6: 'I don\'t know yet',
    t_for: 'Who is this project for?', for_0: 'a shop', for_1: 'a restaurant', for_2: 'a craftsperson', for_3: 'a company', for_4: 'a non-profit', for_5: 'me, for personal use', for_6: 'someone else',
    t_when: 'When do you need it?', when_0: 'as soon as possible', when_1: 'within a month', when_2: 'within three months', when_3: 'within a year', when_4: 'I have no set date',
    copy: 'Copy the address', review: 'Leave a Google review'
};

// [fichier dans Img/, légende fr, légende en]
var SHOTS = {
    prestly: [['prestly', 'Page d\'accueil', 'Landing page'], ['prestly-mobile', 'Accueil mobile', 'Mobile home'], ['prestly-etape-devis', 'Le devis se remplit', 'The quote fills itself in'], ['prestly-etape-facture', 'La facture part', 'The invoice goes out'], ['prestly-bureau', 'Relances et photos avant / après', 'Reminders and before / after photos'], ['prestly-dashboard', 'Tableau de bord', 'Dashboard'], ['prestly-devis-ia', 'Devis généré par IA', 'AI-generated quote'], ['prestly-devis-detail', 'Détail d\'un devis', 'Quote detail'], ['prestly-factures', 'Factures', 'Invoices']],
    berbercandy: [['berbercandy', 'Page d\'accueil', 'Home page'], ['berbercandy-formulaire', 'Le message s\'écrit tout seul', 'The message writes itself'], ['berbercandy-mobile-1', 'Accueil mobile', 'Mobile home'], ['berbercandy-mobile-2', 'Choix des plats', 'Choosing dishes'], ['berbercandy-mobile-3', 'Message prêt à envoyer', 'Message ready to send']],
    trieur: [['trieur-tri', 'Tri automatique', 'Sorted automatically'], ['trieur-recherche', 'Recherche dans les images', 'Search inside images'], ['trieur-detail', 'Mots surlignés, contacts cliquables', 'Words highlighted, contacts tappable'], ['trieur-nettoyage', 'Nettoyage en un appui', 'One-tap cleanup']],
    trieurpc: [['trieurpc-recherche', 'Recherche dans les fichiers du PC', 'Searching the PC\'s files']],
    fait: [['fait-bienvenue', 'Choisir ses tâches', 'Pick your tasks'], ['fait-accueil', 'Un appui, c\'est noté', 'One tap, it\'s logged'], ['fait-je-sors', 'Check-list « Je sors »', '“Heading out” checklist']],
    sortilivres: [['grimoires-accueil', 'Accueil, bestiaire et niveaux', 'Home, bestiary and levels'], ['grimoires-partie', 'Le phénix se libère', 'The phoenix breaks free']],
    sens: [['mesnotes-liste', 'Mes notes', 'Notes list'], ['mesnotes-recherche', 'Recherche sémantique', 'Semantic search'], ['mesnotes-corbeille', 'Corbeille', 'Trash']]
};

function $(s, c) { return (c || document).querySelector(s); }
function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
var CALM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var root = document.documentElement, live = $('#live'), lang = 'fr';
function t(fr, en) { return lang === 'en' ? en : fr; }
function say(s) { live.textContent = s; }

/* ── Carrousel : il tourne en boucle ────────────────────── */
var reel = $('.reel'), track = $('.track'), slides = $$('.slide'), N = slides.length, dotBox = $('.dots'), now = 0;
function mod(i) { return ((i % N) + N) % N; }
function nameOf(i) { return $('h2', slides[mod(i)]).textContent; }
slides.forEach(function (s, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.onclick = function () { go(i); }; dotBox.appendChild(b);
    s.setAttribute('role', 'group');
});
var dots = $$('button', dotBox);
// pos peut être fractionnaire pendant le glissement
function place(pos) {
    slides.forEach(function (s, i) {
        var d = mod(i - pos); if (d > N / 2) d -= N;
        s.style.setProperty('--d', d); s.style.setProperty('--a', Math.abs(d));
        s.style.zIndex = 10 - Math.round(Math.abs(d));
        s.classList.toggle('far', Math.abs(d) > 1.6);
    });
}
function label() {
    slides.forEach(function (s, i) { s.setAttribute('aria-label', nameOf(i) + ', ' + (i + 1) + t(' sur ', ' of ') + N); });
    dots.forEach(function (b, i) { b.setAttribute('aria-label', nameOf(i)); b.setAttribute('aria-current', i === now); });
    $('#prev b').textContent = nameOf(now - 1); $('#next b').textContent = nameOf(now + 1);
}
function go(i, quiet) {
    now = mod(i); place(now);
    slides.forEach(function (s, k) { s.inert = k !== now; });
    var tint = slides[now].style.getPropertyValue('--tint');
    root.style.setProperty('--tint', tint); $('meta[name="theme-color"]').content = tint;
    // Les deux voisins sont visibles : leurs images ne doivent pas attendre
    [now - 1, now, now + 1, now + 2].forEach(function (k) { $$('img', slides[mod(k)]).forEach(function (im) { im.loading = 'eager'; }); });
    label();
    if (!quiet) say(nameOf(now) + ', ' + (now + 1) + t(' sur ', ' of ') + N);
}
$('#prev').onclick = function () { go(now - 1); };
$('#next').onclick = function () { go(now + 1); };
reel.addEventListener('keydown', function (e) {
    var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    var inSlide = slides[now].contains(document.activeElement);
    go(now + d);
    if (inSlide) $('.try-btn', slides[now]).focus({ preventScroll: true });
});

// Glisser au doigt ou à la souris ; un simple clic sur un voisin l'amène au centre
var grab = null, moved = false;
track.addEventListener('pointerdown', function (e) {
    if (e.button || !e.isPrimary) return;
    grab = { x: e.clientX, t: e.timeStamp }; moved = false;
});
window.addEventListener('pointermove', function (e) {
    if (!grab || !e.isPrimary) return;
    var dx = e.clientX - grab.x;
    if (!moved && Math.abs(dx) < 8) return;
    if (!moved) { moved = true; track.classList.add('drag'); track.setPointerCapture(e.pointerId); }
    grab.d = Math.max(-1.2, Math.min(1.2, -dx / (slides[now].offsetWidth * .87)));
    place(now + grab.d);
});
function drop(e) {
    if (!grab || !e.isPrimary) return;
    var g = grab; grab = null; track.classList.remove('drag');
    if (!moved) return;
    var quick = Math.abs(g.d) > .04 && e.timeStamp - g.t < 350;
    go(e.type === 'pointerup' && (quick || Math.abs(g.d) > .22) ? now + Math.sign(g.d) : now);
}
window.addEventListener('pointerup', drop); window.addEventListener('pointercancel', drop);
track.addEventListener('click', function (e) {
    if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; return; }
    if (slides[now].contains(e.target)) return;
    go(now + (e.clientX > window.innerWidth / 2 ? 1 : -1));
}, true);
// Pavé tactile : un geste horizontal = un projet
var wheel = 0;
track.addEventListener('wheel', function (e) {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    if (e.timeStamp - wheel > 650 && Math.abs(e.deltaX) > 12) { wheel = e.timeStamp; go(now + Math.sign(e.deltaX)); }
}, { passive: false });

// Les écrans s'inclinent légèrement vers la souris
if (!CALM && window.matchMedia('(hover: hover)').matches) slides.forEach(function (s) {
    var shot = $('.shot', s), tilt = $('.tilt', s);
    function lean(x, y) { tilt.style.setProperty('--mx', x); tilt.style.setProperty('--my', y); }
    shot.addEventListener('pointermove', function (e) { var r = shot.getBoundingClientRect(); lean((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1); });
    shot.addEventListener('pointerleave', function () { lean(0, 0); });
});

/* ── Fenêtres ───────────────────────────────────────────── */
var demo = $('#demo'), detail = $('#detail'), cleanup = null, gi = 0, gl = [];
[demo, detail].forEach(function (d) {
    $('.x', d).onclick = function () { d.close(); };
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
});
demo.addEventListener('close', function () { if (cleanup) cleanup(); cleanup = null; $('.demo', demo).innerHTML = ''; });
function shot(d) {
    gi = (gi + d + gl.length) % gl.length;
    var s = gl[gi], cap = t(s[1], s[2]);
    $('#g-img').src = 'Img/' + s[0] + '.webp'; $('#g-img').alt = cap;
    $('#g-cap').textContent = cap + (gl.length > 1 ? ', ' + (gi + 1) + t(' sur ', ' of ') + gl.length : '');
    $('#g-prev').hidden = $('#g-next').hidden = gl.length < 2;
}
$('#g-prev').onclick = function () { shot(-1); };
$('#g-next').onclick = function () { shot(1); };
detail.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') shot(-1); if (e.key === 'ArrowRight') shot(1); });
slides.forEach(function (s, i) {
    $('.try-btn', s).onclick = function () {
        $('#demo-t').textContent = t('Mini-démo de ', 'Mini demo of ') + nameOf(i) + '.';
        demo.showModal();   // avant la démo : elle mesure sa place
        cleanup = window.DEMOS[s.id]($('.demo', demo), t, say) || null;
        demo.scrollTop = 0;
    };
    $('.more-btn', s).onclick = function () {
        $('#det-t').textContent = nameOf(i); $('#det-k').textContent = $('.kind', s).textContent;
        $('.det-text').innerHTML = $('.more', s).innerHTML;
        detail.style.setProperty('--stage', s.style.getPropertyValue('--stage'));
        gl = SHOTS[s.id]; gi = 0; shot(0); detail.showModal(); detail.scrollTop = 0;
    };
});

/* ── Langue ─────────────────────────────────────────────── */
var FR = {}, langBtn = $('#lang');
$$('[data-key]').forEach(function (el) { FR[el.dataset.key] = el.innerHTML; });
function setLang(l) {
    lang = l; root.lang = l;
    var dict = l === 'en' ? EN : FR;
    $$('[data-key]').forEach(function (el) { el.innerHTML = dict[el.dataset.key]; });
    langBtn.textContent = t('EN', 'FR'); langBtn.lang = t('en', 'fr');
    langBtn.setAttribute('aria-label', t('Switch to English', 'Passer en français'));
    $('.brand').setAttribute('aria-label', t('Walid Koujdal, accueil', 'Walid Koujdal, home'));
    reel.setAttribute('aria-label', t('Projets', 'Projects'));
    reel.setAttribute('aria-roledescription', t('carrousel', 'carousel'));
    $('#g-prev').setAttribute('aria-label', t('Capture précédente', 'Previous screenshot'));
    $('#g-next').setAttribute('aria-label', t('Capture suivante', 'Next screenshot'));
    paint();
    label();
    try { localStorage.lang = l; } catch (e) { /* navigation privée : on n'enregistre pas */ }
}
langBtn.onclick = function () { setLang(t('en', 'fr')); };

/* ── Clin d'œil : la présentation s'inspecte comme dans les outils de développement ── */
var face = $('.portrait img'), inspect = $('#inspect');
new ResizeObserver(function () { $('#size').textContent = Math.round(face.offsetWidth) + ' × ' + Math.round(face.offsetHeight); }).observe(face);
inspect.onclick = function () { inspect.setAttribute('aria-pressed', $('.profile').classList.toggle('inspect')); };

/* ── Contact ────────────────────────────────────────────── */
// Le formulaire avance une question à la fois. Sans JavaScript, il reste nom, e-mail et précisions, et l'envoi marche quand même.
var ask = $('#ask'), sent = $('#sent'), src = $('#src'), steps = $$('.step', ask), asks = steps.slice(0, 3), at = 0;
ask.noValidate = true;   // les oublis sont signalés en bas du formulaire, dans la langue de la page
function answer(s) { return $('[aria-pressed="true"]', s); }
function out(s, kind) { sent.textContent = s; sent.dataset.kind = kind || ''; }
function paint() {
    $('#step').textContent = at < 4 ? t('Étape ', 'Step ') + (at + 1) + t(' sur ', ' of ') + 4 : '';
    $$('.bars i').forEach(function (b, i) { b.classList.toggle('on', i <= at); });
    $('#back').style.visibility = at && at < 4 ? '' : 'hidden';
    $('#raw').hidden = at !== 3;   // rien à montrer avant les réponses, ni après l'envoi
    if (at !== 3) { src.hidden = true; $('#raw').setAttribute('aria-expanded', 'false'); }
    $('.recap').textContent = '';
    asks.forEach(function (s, i) {
        var a = answer(s); $('input', s).value = a ? a.textContent : '';
        if (!a) return;
        var b = document.createElement('button');   // toucher une réponse permet de la changer
        b.type = 'button'; b.textContent = [t('Projet : ', 'Project: '), t('Pour : ', 'For: '), t('Délai : ', 'Timing: ')][i] + a.textContent;
        b.setAttribute('aria-label', t('Modifier, ', 'Change, ') + b.textContent);
        b.onclick = function () { show(i, true); };
        $('.recap').appendChild(b);
    });
    code();
}
function show(i, focus) {
    at = i; steps.forEach(function (s, k) { s.hidden = k !== i; }); out(''); paint();
    if (focus) $('h3', steps[i]).focus({ preventScroll: true });
}
function next(focus) { var i = asks.findIndex(function (s) { return !answer(s); }); show(i < 0 ? 3 : i, focus); }
function set(s, key) { $$('.keys button', s).forEach(function (k) { k.setAttribute('aria-pressed', k === key); }); }
asks.forEach(function (s) {
    var keys = $$('.keys button', s);
    s.style.setProperty('--count', keys.length - 1);
    keys.forEach(function (k, i) {
        k.style.setProperty('--i', i);
        // Les accolades se referment sur la réponse, puis la question suivante s'ouvre
        k.onclick = function () {
            if (s.classList.contains('closing')) return;
            k.classList.add('chosen'); s.classList.add('closing');
            setTimeout(function () { k.classList.remove('chosen'); s.classList.remove('closing'); set(s, k); next(true); }, CALM ? 0 : 620);
        };
    });
    s.addEventListener('keydown', function (e) { var k = keys[e.key - 1]; if (k) k.click(); });   // 1 à 7 au clavier
});
$('#back').onclick = function () { show(at - 1, true); };
// Clin d'œil : les réponses, écrites en JavaScript
function code() {
    var row = function (k, v) { return '  ' + k + ': ' + JSON.stringify(v || '') + ',\n'; }, v = function (n) { return ask.elements[n].value; };
    src.textContent = 'const ' + t('projet', 'project') + ' = {\n' + row(t('besoin', 'need'), v('besoin')) + row(t('pour', 'for'), v('pour')) + row(t('délai', 'timing'), v('delai'))
        + row(t('nom', 'name'), v('name')) + row('email', v('email')) + row(t('détails', 'details'), v('message')) + '};\n' + t('envoyer(projet, "Walid");', 'send(project, "Walid");');
}
$('#raw').onclick = function () { src.hidden = !src.hidden; this.setAttribute('aria-expanded', !src.hidden); };
ask.addEventListener('input', function (e) { e.target.removeAttribute('aria-invalid'); if (sent.dataset.kind === 'bad') out(''); code(); });
ask.onsubmit = function (e) {
    e.preventDefault();
    if (at !== 3) return;
    var name = $('#f-name'), email = $('#f-email'), send = $('.go', ask), miss = [];
    if (!name.value.trim()) miss.push([name, t('votre nom', 'your name')]);
    if (!email.value || !email.validity.valid) miss.push([email, t('un e-mail valide', 'a valid email')]);
    if (miss.length) {
        miss.forEach(function (m) { m[0].setAttribute('aria-invalid', 'true'); });
        miss[0][0].focus();
        return out(t('Il manque ', 'Missing: ') + miss.map(function (m) { return m[1]; }).join(t(' et ', ' and ')) + '.', 'bad');
    }
    send.disabled = true; out(t('Envoi en cours…', 'Sending…'));
    fetch(ask.action, { method: 'POST', body: new FormData(ask), headers: { Accept: 'application/json' } }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        ask.reset(); asks.forEach(function (s) { set(s); }); show(4, true);
    }).catch(function () {
        out(t('L\'envoi a échoué. Réessayez, ou écrivez-moi à l\'adresse e-mail ci-dessous.', 'Sending failed. Try again, or write to the email address below.'), 'bad');
    }).then(function () { send.disabled = false; });
};
// « Demander… » mène au formulaire, première question déjà répondue (mêmes offres, même ordre)
$$('.offer .btn').forEach(function (b, i) { b.addEventListener('click', function () { set(asks[0], $$('.keys button', asks[0])[i]); next(); }); });
show(0);
var copy = $('#copy');
copy.onclick = function () {
    navigator.clipboard.writeText('walidkoujdal2003@gmail.com').then(function () {
        copy.textContent = t('Adresse copiée', 'Address copied'); say(copy.textContent);
        setTimeout(function () { copy.innerHTML = (lang === 'en' ? EN : FR).copy; }, 2000);
    }, function () { copy.textContent = t('Copie refusée', 'Copy blocked'); });
};

/* ── Départ ─────────────────────────────────────────────── */
// Liens directs : …/#sens ouvre le carrousel sur Sens
function fromHash() { return slides.findIndex(function (s) { return '#' + s.id === location.hash; }); }
window.addEventListener('hashchange', function () { var i = fromHash(); if (i >= 0) go(i); });
var saved; try { saved = localStorage.lang; } catch (e) { /* idem */ }
if (saved === 'en') setLang('en');
if (!CALM) track.classList.add('pre');
go(Math.max(0, fromHash()), true);
// Les cartes se déploient quand le logo quitte le centre (1,5 s, voir « wk-pose »)
var pose = $('wk-logo').getAnimations()[0];
setTimeout(function () { track.classList.remove('pre'); }, pose ? Math.max(50, 1650 - (pose.currentTime || 0)) : 50);
})();
