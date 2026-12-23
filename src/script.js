/* Walid Koujdal — portfolio : langue, onglets des projets, captures, contact.
   Le français est dans index.html (attributs data-key) ; seul l'anglais est déclaré ici.
   Ajouter un projet : un onglet + un <article> dans index.html, ses captures dans SHOTS,
   ses textes anglais dans EN, sa démo dans demos.js. */
(function () {
'use strict';

var EN = {
    skip: 'Skip to projects', nav_offers: 'Prices', nav_profile: 'Profile', nav_contact: 'Contact',
    h1: 'I build websites and apps. Try&nbsp;them.',
    lead: 'Web and mobile developer. Websites for shops and craftspeople, SaaS, Android apps: I handle everything, from design to launch.',
    cta_contact: 'Talk about your project', cta_cv: 'My resume',
    st_prestly: 'Live SaaS', st_berber: 'Client website', name_sorti: 'Spellshelf',
    shots: 'View screenshots', visit: 'Visit the site', code: 'View the code', play: 'Play on Android', close: 'Close',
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
    offers_h: 'What it costs',
    o1_n: 'Small website', o1_p: '€390', o1_d: 'One mobile-friendly page, with a form or an Instagram link. Launch and one round of changes included.', o1_a: 'Ask for a small website',
    o2_n: 'Full website', o2_p: '<small>from</small> €700', o2_d: 'Several pages, more elaborate content and Google SEO. Launch included.', o2_a: 'Ask for a full website',
    o3_n: 'Custom app', o3_p: 'On request', o3_d: 'Android app or web tool with accounts, payments or data. We talk it through, then I send you a price.', o3_a: 'Ask for a quote',
    offers_fine: 'Domain name not included.', offers_malt: 'Book me on Malt',
    bio_h: 'Simple, useful, well thought-out.',
    bio_1: 'I started out of curiosity, with HTML, CSS and JavaScript. Today I build complete applications, from the back-end to the interface, with care for accessibility, performance and aesthetics.',
    bio_2: 'I hold an IT Project Coordinator qualification: I can scope a project as well as code it.',
    sk_t: 'Method', sk_d: 'Git / GitHub, project management (PMBOK), architecture, API testing, cloud (basics)',
    contact_h: 'An idea, a project?', contact_d: 'Tell me about it in two lines. I usually reply within 24 to 48 hours.',
    copy: 'Copy the address', review: 'Leave a Google review'
};

// [fichier dans Img/, légende fr, légende en, 1 si capture de téléphone]
var SHOTS = {
    prestly: [['prestly', 'Page d\'accueil', 'Landing page'], ['prestly-dashboard', 'Tableau de bord', 'Dashboard'], ['prestly-devis-ia', 'Devis généré par IA', 'AI-generated quote'], ['prestly-devis-detail', 'Détail d\'un devis', 'Quote detail'], ['prestly-factures', 'Factures', 'Invoices']],
    berbercandy: [['berbercandy', 'Page d\'accueil', 'Home page'], ['berbercandy-formulaire', 'Le message s\'écrit en direct', 'The message writes itself'], ['berbercandy-mobile-1', 'Accueil mobile', 'Mobile home', 1], ['berbercandy-mobile-2', 'Plats et quantités', 'Dishes and quantities', 1], ['berbercandy-mobile-3', 'Message prêt à envoyer', 'Message ready to send', 1], ['berbercandy-mobile-4', 'Les plateaux', 'The platters', 1]],
    trieur: [['trieur-tri', 'Tri automatique', 'Sorted automatically', 1], ['trieur-recherche', 'Recherche dans les images', 'Search inside images', 1], ['trieur-detail', 'Mots surlignés, contacts cliquables', 'Words highlighted, contacts tappable', 1], ['trieur-nettoyage', 'Nettoyage en un appui', 'One-tap cleanup', 1]],
    trieurpc: [['trieurpc-recherche', 'Recherche dans les fichiers du PC', 'Searching the PC\'s files']],
    fait: [['fait-bienvenue', 'Choisir ses tâches', 'Pick your tasks', 1], ['fait-accueil', 'Un appui, c\'est noté', 'One tap, it\'s logged', 1], ['fait-je-sors', 'Check-list « Je sors »', '“Heading out” checklist', 1]],
    sortilivres: [['grimoires-accueil', 'Accueil, bestiaire et niveaux', 'Home, bestiary and levels', 1], ['grimoires-partie', 'Le phénix se libère', 'The phoenix breaks free', 1]],
    sens: [['mesnotes-liste', 'Mes notes', 'Notes list', 1], ['mesnotes-recherche', 'Recherche sémantique', 'Semantic search', 1], ['mesnotes-corbeille', 'Corbeille', 'Trash', 1]]
};

function $(s, c) { return (c || document).querySelector(s); }
function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
var CALM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var root = document.documentElement, live = $('#live'), lang = 'fr';
function t(fr, en) { return lang === 'en' ? en : fr; }
function say(s) { live.textContent = s; }

/* ── Projets ────────────────────────────────────────────── */
var bench = $('.bench'), tabs = $$('[role="tab"]'), strip = $('.tabs'), current = null, cleanup = null;
function idOf(tab) { return tab.getAttribute('aria-controls'); }
// Le vrai produit d'abord : captures larges en fondu, captures de téléphone côte à côte.
// La mini-démo s'ouvre par-dessus, à la demande.
var playing = false, fade = 0;
function mount() {
    if (cleanup) cleanup();
    cleanup = null; clearInterval(fade);
    var stage = $('#' + current + ' .demo'), shots = SHOTS[current], name = $('#tab-' + current + ' b').textContent;
    function img(s, cls) { return '<img class="' + cls + '" src="Img/' + s[0] + '.webp" alt="' + name + t(' : ', ': ') + t(s[1], s[2]).replace(/"/g, '&quot;') + '">'; }
    var wide = shots.filter(function (s) { return !s[3]; }), tall = shots.filter(function (s) { return s[3]; });
    stage.innerHTML = '<div class="real"><div class="pics">' + wide.map(function (s) { return img(s, 'wide'); }).join('')
        + (tall.length ? '<div class="phones' + (wide.length ? ' beside' : '') + '">' + tall.slice(wide.length ? 1 : 0, wide.length ? 2 : 4).map(function (s) { return img(s, 'tall'); }).join('') + '</div>' : '')
        + '</div><div class="tag"><p></p><button type="button" class="try-btn">' + t('Essayer la mini-démo', 'Try the mini demo') + '</button></div></div>'
        + '<div class="try" hidden><div class="strip"><p>' + t('Mini-démo simplifiée, le vrai produit est derrière', 'Simplified mini demo, the real product is behind') + '</p><button type="button" class="back">' + t('Fermer', 'Close') + '</button></div><div class="win"></div></div>';
    var slides = $$('.wide', stage), cap = $('.tag p', stage), i = 0, turns = 0;
    function show() {
        slides.forEach(function (el, k) { el.classList.toggle('on', k === i); el.setAttribute('aria-hidden', k !== i); });
        cap.innerHTML = '<b>' + name + t(' en vrai', ', for real') + '</b>' + (wide.length ? ' ' + t(wide[i][1], wide[i][2]) : '');
    }
    show();
    // Un seul tour de fondu, puis retour à la première image : rien ne bouge sans fin
    if (slides.length > 1 && !CALM) fade = setInterval(function () {
        i = (i + 1) % slides.length; show();
        if (++turns >= slides.length) clearInterval(fade);
    }, 2800);
    function open(focus) {
        playing = true; stage.classList.add('play'); $('.try', stage).hidden = false; $('.tag', stage).inert = true;
        cleanup = window.DEMOS[current]($('.win', stage), t, say) || null;
        if (focus) $('.back', stage).focus({ preventScroll: true });
    }
    $('.try-btn', stage).onclick = function () { open(true); };
    $('.back', stage).onclick = function () {
        if (cleanup) cleanup();
        cleanup = null; playing = false; stage.classList.remove('play'); $('.try', stage).hidden = true; $('.win', stage).innerHTML = '';
        $('.tag', stage).inert = false; $('.try-btn', stage).focus({ preventScroll: true });
    };
    if (playing) open(false);
}
function select(tab, animate) {
    var id = idOf(tab), panel = $('#' + id);
    if (id === current) return;
    if (current) { if (cleanup) cleanup(); cleanup = null; $('#' + current).classList.remove('on'); $('#' + current + ' .demo').innerHTML = ''; }
    current = id; playing = false; $('#' + id + ' .demo').classList.remove('play');
    tabs.forEach(function (b) { var on = b === tab; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    var old = getComputedStyle(bench).backgroundColor;
    ['--bg', '--ink', '--pop'].forEach(function (v) { root.style.setProperty(v, panel.style.getPropertyValue(v)); });
    $('meta[name="theme-color"]').content = panel.style.getPropertyValue('--bg');
    panel.classList.add('on');
    mount();
    // Après l'élargissement du nom : c'est là que sa position est définitive
    setTimeout(function () { strip.scrollTo({ left: tab.offsetLeft - 20, behavior: CALM ? 'auto' : 'smooth' }); }, animate && !CALM ? 480 : 0);
    if (!animate || CALM) return;
    // La nouvelle couleur part de l'onglet et inonde l'établi
    var b = bench.getBoundingClientRect(), r = tab.getBoundingClientRect(), f = document.createElement('div');
    var x = r.left - b.left + 30, y = r.top - b.top + r.height / 2;
    $$('.flood', bench).forEach(function (e) { e.remove(); });
    f.className = 'flood'; f.style.background = panel.style.getPropertyValue('--bg');
    bench.style.background = old; bench.appendChild(f);
    f.animate([{ clipPath: 'circle(0 at ' + x + 'px ' + y + 'px)' }, { clipPath: 'circle(' + Math.hypot(b.width, b.height) + 'px at ' + x + 'px ' + y + 'px)' }], { duration: 750, easing: 'cubic-bezier(.4,0,.2,1)' })
        .onfinish = function () { if (f.isConnected) { bench.style.background = ''; f.remove(); } };
    panel.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
}
function pick(tab) {
    select(tab, true);
    history.replaceState(null, '', '#' + idOf(tab));
    // Mobile : si la barre d'onglets est collée en haut, on revient au début de la démo
    var p = $('.panels');
    if (p.getBoundingClientRect().top < 0) p.scrollIntoView();
}
tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { pick(tab); });
    tab.addEventListener('keydown', function (e) {
        var n = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault();
        var to = tabs[(n + tabs.length) % tabs.length];
        to.focus({ preventScroll: true }); pick(to);
    });
});
function fromHash() { return tabs.filter(function (b) { return '#' + idOf(b) === location.hash; })[0]; }
window.addEventListener('hashchange', function () { var b = fromHash(); if (b) select(b, true); });

/* ── Langue ─────────────────────────────────────────────── */
var FR = {}, langBtn = $('#lang');
$$('[data-key]').forEach(function (el) { FR[el.dataset.key] = el.innerHTML; });
function setLang(l) {
    lang = l; root.lang = l;
    var dict = l === 'en' ? EN : FR;
    $$('[data-key]').forEach(function (el) { el.innerHTML = dict[el.dataset.key]; });
    langBtn.textContent = t('EN', 'FR'); langBtn.lang = t('en', 'fr');
    langBtn.setAttribute('aria-label', t('Switch to English', 'Passer en français'));
    strip.setAttribute('aria-label', t('Projets', 'Projects'));
    $('#g-prev').setAttribute('aria-label', t('Capture précédente', 'Previous screenshot'));
    $('#g-next').setAttribute('aria-label', t('Capture suivante', 'Next screenshot'));
    try { localStorage.lang = l; } catch (e) { /* navigation privée : on n'enregistre pas */ }
}
langBtn.addEventListener('click', function () { setLang(t('en', 'fr')); mount(); });

/* ── Captures ───────────────────────────────────────────── */
var dlg = $('#gallery'), gi = 0, gl = [];
function show(d) {
    gi = (gi + d + gl.length) % gl.length;
    var s = gl[gi], cap = t(s[1], s[2]);
    $('#g-img').src = 'Img/' + s[0] + '.webp'; $('#g-img').alt = cap;
    $('#g-cap').textContent = cap + (gl.length > 1 ? ', ' + (gi + 1) + t(' sur ', ' of ') + gl.length : '');
    $('#g-prev').hidden = $('#g-next').hidden = gl.length < 2;
}
$$('[data-shots]').forEach(function (b) {
    b.addEventListener('click', function () { gl = SHOTS[b.dataset.shots]; gi = 0; show(0); dlg.showModal(); });
});
$('#g-prev').addEventListener('click', function () { show(-1); });
$('#g-next').addEventListener('click', function () { show(1); });
$('#g-close').addEventListener('click', function () { dlg.close(); });
dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(-1); if (e.key === 'ArrowRight') show(1); });
var sx = 0;
dlg.addEventListener('touchstart', function (e) { sx = e.changedTouches[0].clientX; }, { passive: true });
dlg.addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 40) show(d < 0 ? 1 : -1); }, { passive: true });

/* ── Contact ────────────────────────────────────────────── */
var copy = $('#copy');
copy.addEventListener('click', function () {
    navigator.clipboard.writeText('walid.koujdal@gmail.com').then(function () {
        copy.textContent = t('Adresse copiée', 'Address copied'); say(copy.textContent);
        setTimeout(function () { copy.innerHTML = (lang === 'en' ? EN : FR).copy; }, 2000);
    }, function () { copy.textContent = 'walid.koujdal@gmail.com'; });
});

var saved; try { saved = localStorage.lang; } catch (e) { /* idem */ }
if (saved === 'en') setLang('en');
select(fromHash() || tabs[0], false);
})();
