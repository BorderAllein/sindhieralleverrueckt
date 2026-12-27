// Generator: Portal "Sind hier alle verrückt?" (statisch, GitHub Pages). Aufruf: node gen.cjs
// Folgen: content/episodes.json (leer = Leerzustand). Keine Platzhalterfolge veröffentlichen.
const fs = require('fs');
const path = require('path');
const ROOT = __dirname;
const SITE = 'https://sindhieralleverrueckt.de';
const ACC = (process.env.ACCENT || '#FFDB19').toLowerCase(); // Akzentfarbe: Standard Gelb; Variante per ACCENT=#ec3e1f
const mix = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
const ACC_H = mix(ACC, '#ffffff', 0.22), ACC_D = mix(ACC, '#141311', 0.88);
const BUILD = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);
const FORM_ENDPOINT = 'https://cogether.de/wp-json/cogether/v1/sv01-gast';
const SHOW = { // zentral gepflegt: Podcast-Show (derselbe Feed wie Border Allein)
  spotify: 'https://open.spotify.com/show/7gD3SMHN2wPgTtEMyp7XQi',
  feed: 'https://anchor.fm/s/fe7025e8/podcast/rss',
  archiv: 'https://borderallein.de/podcast/',
  youtube: 'https://www.youtube.com/@sindhieralleverr%C3%BCckt',
};
const idn = (d) => require('url').domainToASCII(d);
const NETWORK = { // Domainliste, einmal zentral pflegen (Ziele einzeln geprüft)
  portale: [
    ['Border Allein', 'https://borderallein.de/'],
    ['CoGether', 'https://cogether.de/'],
    ['CoGether Software', 'https://cogether-software.de/'],
    ['CoGether für Organisationen', 'https://business.cogether.de/'],
    ['Selbstfokus', 'https://selbstfokus.de/'],
    ['ADHS Begleitung', 'https://adhsbegleitung.de/'],
    ['Borderline für alle', 'https://' + idn('borderlinefüralle.de') + '/'],
    ['Ziele umsetzen', 'https://zieleumsetzen.de/'],
    ['Podcast Gedankenkotze', 'https://gedankenkotze.de/'],
  ],
  social: [
    ['Spotify', SHOW.spotify],
    ['YouTube', 'https://www.youtube.com/@sindhieralleverr%C3%BCckt'],
    ['Instagram', 'https://www.instagram.com/borderallein_official'],
    ['TikTok', 'https://www.tiktok.com/@borderallein_official'],
  ],
};
const THEMES = [
  { key: 'muster', name: 'Muster und Selbstführung', text: 'Warum wir immer wieder gleich reagieren, was wir festhalten und wie wir anfangen, uns selbst zu führen.' },
  { key: 'beziehungen', name: 'Beziehungen und Nähe', text: 'Erwartungen, Grenzen, Verlust und Nähe: das, was zwischen Menschen wirklich entscheidet.' },
  { key: 'gesellschaft', name: 'Regeln und Gesellschaft', text: 'Wer bestimmt, was normal ist? Gesetze, Erwartungen und Debatten und was sie mit Menschen machen.' },
];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const episodes = JSON.parse(fs.readFileSync(path.join(ROOT, 'content', 'episodes.json'), 'utf8'))
  .filter((e) => e.status === 'live' && e.date <= BUILD)
  .sort((a, b) => b.date.localeCompare(a.date));

const QMARK = '<svg class="qm" viewBox="0 0 64 96" aria-hidden="true"><path d="M8 30C8 12 20 4 33 4c14 0 25 8 25 22 0 11-6 16-14 21-6 4-9 7-9 15v4H21v-6c0-11 5-16 13-21 5-3 8-6 8-12 0-6-4-9-9-9-7 0-11 4-11 11H8z" fill="currentColor"/><rect x="21" y="76" width="16" height="16" fill="currentColor"/></svg>';
const FAV = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#141311"/><g transform="translate(18 6) scale(.46)"><path d="M8 30C8 12 20 4 33 4c14 0 25 8 25 22 0 11-6 16-14 21-6 4-9 7-9 15v4H21v-6c0-11 5-16 13-21 5-3 8-6 8-12 0-6-4-9-9-9-7 0-11 4-11 11H8z" fill="${ACC}"/><rect x="21" y="76" width="16" height="16" fill="${ACC}"/></g></svg>`;

const CSS = `
@font-face{font-family:Oswald;src:url(/assets/fonts/oswald-700.woff2) format("woff2");font-weight:700;font-display:swap}
@font-face{font-family:Oswald;src:url(/assets/fonts/oswald-600.woff2) format("woff2");font-weight:600;font-display:swap}
@font-face{font-family:Inter;src:url(/assets/fonts/inter-variable.woff2) format("woff2");font-weight:100 900;font-display:swap}
:root{--ink:#141311;--ink2:#1c1b18;--card:#24231f;--card2:#2d2c27;--chalk:#F4F0E7;--mute:#b9b4a8;--yel:${ACC};--mag:#F34FA5;--line:#3a3832;--max:1180px}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--ink);color:var(--chalk);font:400 1.0625rem/1.65 Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block}a{color:inherit}
.skip{position:absolute;left:-999px;top:0;background:var(--yel);color:var(--ink);padding:.7rem 1rem;z-index:100}.skip:focus{left:0}
:focus-visible{outline:3px solid var(--yel);outline-offset:3px}
.wrap{max-width:var(--max);margin:0 auto;padding:0 clamp(1.1rem,4vw,2.5rem)}
h1,h2,h3,.disp{font-family:Oswald,Impact,sans-serif;font-weight:700;text-transform:uppercase;line-height:1.02;letter-spacing:.005em;margin:0}
.eyebrow{font:600 .8rem/1 Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--yel);margin:0 0 1.1rem;display:flex;align-items:center;gap:.7rem}
.eyebrow:before{content:"";width:1.6rem;height:2px;background:var(--yel)}
.qm{height:1em;width:.667em;display:inline-block;vertical-align:-.08em;color:var(--yel)}
/* Header */
header.top{position:sticky;top:0;z-index:50;background:rgba(20,19,17,.92);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.bar{display:flex;align-items:center;justify-content:space-between;height:68px;gap:1rem}
.logo{display:flex;align-items:center;gap:.65rem;text-decoration:none;font:700 1.05rem/1 Oswald,sans-serif;text-transform:uppercase;letter-spacing:.02em}
.logo .wmk{height:46px;width:auto;display:block}.logo .qm{font-size:1.7rem}.logo span{display:block;line-height:.98}
nav.main ul{display:flex;gap:2rem;list-style:none;margin:0;padding:0}
nav.main a{text-decoration:none;font-weight:500;font-size:.98rem;padding:.4rem 0;border-bottom:2px solid transparent;color:var(--chalk)}
nav.main a:hover,nav.main a[aria-current]{border-color:var(--mag)}
.cta-top{display:none}
details.burger{display:none}
@media(max-width:860px){nav.main{display:none}details.burger{display:block;position:relative}
details.burger summary{list-style:none;cursor:pointer;font:600 .85rem/1 Inter;letter-spacing:.12em;text-transform:uppercase;padding:.8rem .9rem;border:1.5px solid var(--chalk);min-height:44px;display:flex;align-items:center}
details.burger summary::-webkit-details-marker{display:none}
details.burger ul{position:absolute;right:0;top:calc(100% + .6rem);list-style:none;margin:0;padding:.6rem;background:var(--card);border:1px solid var(--line);min-width:230px;box-shadow:0 24px 50px rgba(0,0,0,.5)}
details.burger li a{display:block;padding:.95rem 1rem;text-decoration:none;font-weight:600}
details.burger li a:hover{background:var(--card2)}}
/* Buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.6rem;min-height:56px;padding:.9rem 1.7rem;font:700 1rem/1.1 Inter,sans-serif;letter-spacing:.02em;text-decoration:none;border:2px solid var(--yel);background:var(--yel);color:var(--ink);cursor:pointer;transition:transform .15s,background .15s,color .15s}
.btn:hover{background:${ACC_H};border-color:${ACC_H};transform:translateY(-2px)}
.btn.ghost{background:transparent;color:var(--chalk);border-color:var(--chalk)}
.btn.ghost:hover{background:var(--chalk);color:var(--ink);border-color:var(--chalk)}
.btn[disabled]{opacity:.6;cursor:progress;transform:none}
.tl{display:inline-block;padding:.45rem 0;font-weight:600;text-decoration:underline;text-underline-offset:5px;text-decoration-color:var(--yel);text-decoration-thickness:2px}
.tl:hover{color:var(--yel)}
/* Hero */
.hero{position:relative;overflow:hidden;border-bottom:1px solid var(--line);isolation:isolate;min-height:min(calc(100svh - 120px),760px)}
.hero .wrap{position:relative;z-index:3;min-height:min(calc(100svh - 120px),760px);display:flex;align-items:center}
.hero-photo{position:absolute;top:0;bottom:0;right:0;width:max(62%,calc(50% + 160px));z-index:0}
.hero-photo img{position:absolute;right:0;top:0;height:100%;width:100%;object-fit:cover;object-position:50% 8%;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 34%),linear-gradient(180deg,#000 62%,transparent 98%);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent 0,#000 34%),linear-gradient(180deg,#000 62%,transparent 98%);mask-composite:intersect}
.hero-photo img{object-fit:contain;object-position:100% 30%}.hero-photo .oq{display:none}@media(min-width:861px){.hero-photo{width:55%}.hero-photo img{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 16%),linear-gradient(180deg,#000 72%,transparent 90%);mask-image:linear-gradient(90deg,transparent 0,#000 16%),linear-gradient(180deg,#000 72%,transparent 90%);-webkit-mask-composite:source-in;mask-composite:intersect;object-position:100% 50%}}@media(max-width:860px){.hero-photo{height:auto}.hero-photo img{position:relative;height:auto;width:100%;object-fit:cover}}
.hero-photo:after{content:"";position:absolute;inset:0;background:radial-gradient(60% 50% at 62% 38%,rgba(243,79,165,.10),transparent 70%);mix-blend-mode:screen;pointer-events:none}
.oq{position:absolute;z-index:1;font:700 clamp(7rem,13.5vw,12.5rem)/.8 Oswald,sans-serif;color:transparent;-webkit-text-stroke:2.5px var(--yel);pointer-events:none;opacity:0;animation:qin .9s cubic-bezier(.2,.8,.2,1) forwards;left:calc(6% + 190px);top:2%}
.oq.o2{transform:translate(-44px,36px);animation-delay:.25s;--o:.55}.oq.o3{transform:translate(-88px,72px);animation-delay:.5s;--o:.28}.oq.o1{animation-delay:0s;--o:1}
@keyframes qin{from{opacity:0;translate:60px 0}to{opacity:var(--o,1);translate:0 0}}
.hero-copy{position:relative;z-index:3;width:min(100%,640px);padding:clamp(2rem,5vw,4rem) 0 clamp(2.4rem,5vw,4rem)}
.wm{font-size:clamp(3rem,9.2vw,9rem);line-height:.9;margin:0 0 1.5rem;text-shadow:0 2px 40px rgba(20,19,17,.9)}
.wm .l1{display:block;font-size:.5em;letter-spacing:.03em;color:var(--chalk);animation:rv .7s cubic-bezier(.2,.8,.2,1) both}
.wm .l2{display:block;color:var(--chalk);padding-top:.2em;white-space:nowrap;animation:rv .8s .1s cubic-bezier(.2,.8,.2,1) both}
.wm .l2 .q{color:var(--yel)}
@keyframes rv{from{clip-path:inset(0 0 100% 0);transform:translateY(.3em)}to{clip-path:inset(0 0 -25% 0);transform:none}}
.mg{font-style:normal;color:var(--mag)}
.lead2{font:600 clamp(1.1rem,2vw,1.4rem)/1.3 Inter,sans-serif;color:var(--chalk);margin:-.4rem 0 .9rem;max-width:30rem;padding-left:1rem;border-left:4px solid var(--yel)}
.tag{font:600 .85rem/1 Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--chalk);margin:-.6rem 0 1.6rem;display:flex;gap:.7rem;align-items:center}.tag:before{content:"";width:1.6rem;height:2px;background:var(--yel)}
.lead{font:600 clamp(1.2rem,2.2vw,1.6rem)/1.25 Oswald,sans-serif;text-transform:uppercase;letter-spacing:.02em;margin:0 0 1rem;max-width:26rem}
.hero-copy p.txt{max-width:30rem;font-size:1.05rem;color:#e8e3d7;margin:0 0 1.4rem}
.hero-cta{display:flex;flex-wrap:wrap;gap:1rem 1.6rem;align-items:center}
@media(max-width:860px){.hero{min-height:0}.hero .wrap{display:block}
.hero-photo{position:relative;width:auto;height:min(100vw,452px);margin:0}.hero .wrap{min-height:0}
.hero-photo img{object-position:50% 6%;-webkit-mask-image:linear-gradient(180deg,#000 55%,transparent 99%);mask-image:linear-gradient(180deg,#000 55%,transparent 99%)}
.oq{font-size:9rem;left:3%;top:4%}.oq.o2{transform:translate(-26px,22px)}.oq.o3{transform:translate(-52px,44px)}
.hero-copy{width:auto;margin-top:calc(-1*min(34vw,150px));padding:0 0 2.2rem}.wm{font-size:clamp(3.1rem,16.5vw,5.6rem)}
.tag{margin-top:-.4rem}.hero-cta .btn{width:100%}}
@media(prefers-reduced-motion:reduce){.wm .l1,.wm .l2,.oq{animation:none!important;opacity:var(--o,1)!important}}
/* Sections */
section{padding:clamp(3.2rem,8vw,6rem) 0}
section.alt{background:var(--ink2);border-block:1px solid var(--line)}
.h2{font-size:clamp(2.1rem,5vw,3.6rem);margin-bottom:1.2rem}
.sub{max-width:40rem;color:var(--mute);font-size:1.1rem;margin:0 0 2.4rem}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:1.4rem}
.pillar{background:var(--card);border:1px solid var(--line);padding:1.9rem 1.7rem 2rem;border-top:4px solid var(--yel)}
.pillar h3{font-size:1.5rem;margin-bottom:.7rem}.pillar p{margin:0;color:#dcd7cb}
@media(max-width:860px){.grid3{grid-template-columns:1fr}}
.rules{display:grid;grid-template-columns:repeat(3,1fr);gap:1.4rem;margin-top:2.4rem;padding-top:2.2rem;border-top:1px solid var(--line)}
.rules div b{display:block;font:700 1.15rem/1.1 Oswald,sans-serif;text-transform:uppercase;margin-bottom:.4rem;color:var(--yel)}
.rules div{color:#d6d1c5;font-size:1rem}
@media(max-width:860px){.rules{grid-template-columns:1fr}}
/* Folgen */
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:1.4rem}
@media(max-width:980px){.cards{grid-template-columns:repeat(2,1fr)}}@media(max-width:620px){.cards{grid-template-columns:1fr}}
.card{background:var(--card);border:1px solid var(--line);text-decoration:none;display:flex;flex-direction:column;transition:transform .2s,border-color .2s}
.card:hover{transform:translateY(-4px);border-color:var(--yel)}
.card .img{aspect-ratio:1/1;background:var(--card2);overflow:hidden}.card .img img{width:100%;height:100%;object-fit:cover}
.card .meta{padding:1.3rem 1.4rem 1.6rem}.card .d{font:600 .78rem/1 Inter;letter-spacing:.14em;text-transform:uppercase;color:var(--yel);margin-bottom:.7rem}
.card h3{font-size:1.45rem;margin-bottom:.6rem}.card p{margin:0;color:#d6d1c5;font-size:.98rem}
.empty{display:grid;grid-template-columns:auto 1fr;gap:2rem;align-items:center;background:var(--card);border:1px solid var(--line);padding:clamp(1.6rem,4vw,3rem)}
.empty .qm{font-size:clamp(4rem,9vw,7rem)}
.empty h3{font-size:clamp(1.7rem,3.6vw,2.6rem);margin-bottom:.8rem}.empty p{margin:0 0 1.3rem;color:#d6d1c5;max-width:36rem}
@media(max-width:620px){.empty{grid-template-columns:1fr;gap:1rem}}
/* Über */
.about{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(1.6rem,5vw,4.5rem);align-items:center}
.about .pic{aspect-ratio:4/5;overflow:hidden;background:var(--card);position:relative}
.about .pic img{width:100%;height:100%;object-fit:cover;object-position:50% 20%;filter:grayscale(1) contrast(1.06)}
.about .pic:after{content:"";position:absolute;left:0;bottom:0;width:100%;height:6px;background:var(--yel)}
.about .pic.duo{aspect-ratio:1/1}.about .pic.duo img{filter:none;object-position:50% 50%}
.about p{color:#e4dfd3;margin:0 0 1.2rem}
@media(max-width:860px){.about{grid-template-columns:1fr}.about .pic{aspect-ratio:4/4.4}}
/* Gast-Teaser */
.band{background:var(--yel);color:var(--ink);padding:clamp(2.6rem,6vw,4.2rem) 0}
.band .wrap{display:grid;grid-template-columns:1.4fr auto;gap:2rem;align-items:center}
.band h2{font-size:clamp(2rem,4.8vw,3.4rem)}.band p{margin:.8rem 0 0;max-width:36rem;font-weight:500}
.band .btn{background:var(--ink);color:var(--chalk);border-color:var(--ink)}.band .btn:hover{background:#000;color:var(--yel)}
@media(max-width:860px){.band .wrap{grid-template-columns:1fr}.band .btn{width:100%}}
/* Seiten */
.page-h{padding:clamp(2.8rem,7vw,5.2rem) 0 clamp(1.8rem,4vw,2.6rem);border-bottom:1px solid var(--line)}
.page-h h1{font-size:clamp(2.7rem,8vw,6rem)}
.page-h h1.gh{font-size:clamp(2rem,4.6vw,3.6rem);max-width:22ch;line-height:1.04}
.page-h.cp{padding:clamp(1.8rem,4vw,2.8rem) 0 1.4rem}.page-h.cp p{font-size:1.05rem;margin-top:.8rem;max-width:46rem}
.page-h p{max-width:42rem;font-size:1.2rem;color:#e0dbcf;margin:1.2rem 0 0}
.prose{max-width:46rem}.prose h2{font-size:1.9rem;margin:2.4rem 0 .8rem}.prose h3{font-size:1.35rem;margin:1.8rem 0 .5rem}
.prose p,.prose li{color:#e4dfd3}.prose a{text-decoration-color:var(--yel);text-underline-offset:4px}
.note{border-left:4px solid var(--yel);background:var(--card);padding:1.1rem 1.3rem;margin:1.6rem 0;color:#e4dfd3}
/* Formular */
.fgrid{display:grid;grid-template-columns:1fr 1fr;gap:1.3rem 1.5rem}.fgrid .full{grid-column:1/-1}
@media(max-width:700px){.fgrid{grid-template-columns:1fr}}
label{display:block;font-weight:600;margin-bottom:.45rem;font-size:.98rem}label .req{color:var(--yel)}
.hint{display:block;font-weight:400;color:var(--mute);font-size:.88rem;margin-top:.1rem}
input[type=text],input[type=email],input[type=url],textarea{width:100%;background:var(--ink);color:var(--chalk);border:2px solid #57544b;padding:.95rem 1rem;font:inherit;border-radius:0;min-height:54px}
textarea{min-height:150px;resize:vertical}
input:hover,textarea:hover{border-color:#8b877b}
input:focus,textarea:focus{outline:3px solid var(--yel);outline-offset:2px;border-color:var(--yel)}
.fld.err input,.fld.err textarea{border-color:#ff7a6b}
.msg{color:#ff9c90;font-weight:600;font-size:.92rem;margin-top:.45rem;display:none}.fld.err .msg{display:block}
.chk{display:flex;gap:.9rem;align-items:flex-start}.chk input{width:24px;height:24px;margin-top:.2rem;accent-color:var(--yel);flex:none}
.hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.status{margin-top:1.4rem;padding:1.2rem 1.4rem;border:2px solid var(--line);display:none}
.status.ok{display:block;border-color:var(--yel);background:${ACC_D}}.status.bad{display:block;border-color:#ff7a6b;background:#2b1815}
.formcard{background:var(--card);border:1px solid var(--line);padding:clamp(1.4rem,4vw,2.6rem)}
/* Folge */
.ep-h{padding:clamp(2.6rem,6vw,4.4rem) 0 2rem}.ep-h .d{color:var(--yel);font:600 .85rem/1 Inter;letter-spacing:.14em;text-transform:uppercase;margin-bottom:1rem}
.sources{counter-reset:s;padding:0;list-style:none}.sources li{counter-increment:s;padding:.9rem 0 .9rem 2.6rem;border-top:1px solid var(--line);position:relative}
.sources li:before{content:counter(s);position:absolute;left:0;top:.9rem;font:700 1.1rem Oswald;color:var(--yel)}
/* Footer */
footer.foot{background:#0e0d0c;border-top:4px solid var(--yel);padding:3.2rem 0 2rem;margin-top:0}
.btn.magb{background:var(--mag);border-color:var(--mag);color:var(--ink)}.btn.magb:hover{background:var(--chalk);border-color:var(--chalk)}
.fcols{display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;gap:2rem}
.fcols h3{font:600 .8rem/1 Inter;letter-spacing:.16em;color:var(--mag);margin-bottom:1rem;text-transform:uppercase}
.fcols ul{list-style:none;margin:0;padding:0}.fcols li{margin:0}.fcols a{display:inline-block;padding:.35rem 0;text-decoration:none;color:#d6d1c5}.fcols a:hover{color:var(--yel);text-decoration:underline}
.fine{margin-top:2.4rem;padding-top:1.4rem;border-top:1px solid var(--line);color:var(--mute);font-size:.9rem}
@media(max-width:860px){.fcols{grid-template-columns:1fr 1fr}.fcols>div:first-child{grid-column:1/-1}}
@media(max-width:480px){.fcols{grid-template-columns:1fr}.fcols a{padding:.65rem 0}}

::selection{background:var(--yel);color:var(--ink)}
.tl:hover{color:var(--yel)}.card:hover{border-color:var(--yel)}
.txtlink{display:inline-block;padding:.4rem 0;font-weight:600;text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:2px;text-decoration-color:var(--chalk)}.txtlink:hover{color:var(--yel)}.dispute .txtlink{text-decoration-color:var(--mag)}.dispute .txtlink:hover{color:var(--mag)}
.dispute{position:relative;overflow:hidden;padding:clamp(2.6rem,6vw,4.6rem) 0;background:var(--ink);border-bottom:1px solid var(--line)}
.dispute:before{content:"?";position:absolute;right:-9%;top:-18%;font:700 clamp(22rem,52vw,48rem)/.8 Oswald,sans-serif;color:transparent;-webkit-text-stroke:2px rgba(243,79,165,.22);pointer-events:none}
.dispute .wrap{position:relative}
.dispute .lab{display:inline-block;background:var(--mag);color:var(--ink);font:700 .8rem/1 Inter;letter-spacing:.18em;text-transform:uppercase;padding:.6rem .9rem;margin-bottom:1.8rem}
.dispute h2{font-size:clamp(1.9rem,4.6vw,3.9rem);line-height:1.04;max-width:26ch;margin-bottom:1.6rem}
.small2{margin:1.4rem 0 0;color:var(--mute)}
.dispute h2 em{font-style:normal;color:var(--mag)}
.pos{display:grid;grid-template-columns:1fr 1fr;gap:1.4rem;max-width:880px;margin-bottom:2.4rem}
.pos p{margin:0;padding:1.5rem 1.6rem;font:600 clamp(1.15rem,2.2vw,1.55rem)/1.25 Oswald,sans-serif;text-transform:uppercase;letter-spacing:.01em;background:var(--card);border-top:4px solid var(--chalk)}
.pos p+p{border-top-color:var(--mag);transform:translateY(1.6rem)}
.pos small{display:block;font:600 .75rem/1 Inter;letter-spacing:.16em;color:var(--mute);margin-bottom:.8rem}
@media(max-width:700px){.pos{grid-template-columns:1fr}.pos p+p{transform:none}}
.stagger{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(1.2rem,3vw,2.6rem);align-items:start}
.stagger>div:nth-child(2){margin-top:3.4rem}.stagger>div:nth-child(3){margin-top:6.8rem}
.stagger .no{font:700 clamp(4.5rem,9vw,8rem)/.8 Oswald,sans-serif;color:transparent;-webkit-text-stroke:2px var(--yel);display:block;margin-bottom:1rem}
.stagger h3{font-size:1.7rem;margin-bottom:.7rem}.stagger p{margin:0;color:#e0dbcf}
@media(max-width:860px){.stagger{grid-template-columns:1fr}.stagger>div:nth-child(n){margin-top:0}}
.js .rev{opacity:0;transform:translateY(26px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.8,.2,1)}.js .rev.in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){.js .rev{opacity:1;transform:none;transition:none}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
/* Podcast-Heimat */
.nowp{display:flex;gap:.7rem;align-items:baseline;margin:0 0 1.3rem;max-width:30rem;text-decoration:none;font-weight:600;line-height:1.3}
.nowp span{flex:none;font:700 .7rem/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;background:var(--chalk);color:var(--ink);padding:.35rem .5rem}
.nowp:hover{text-decoration:underline;text-decoration-color:var(--yel);text-underline-offset:4px}
.cgnote{margin:2.6rem 0 0;padding-top:1.4rem;border-top:1px solid var(--line);color:var(--mute);font-size:.98rem}.cgnote span{color:var(--mute)}
[hidden]{display:none!important}
.sr{position:absolute;left:-9999px}
.btn.sm{min-height:48px;padding:.7rem 1.2rem;font-size:.95rem}
.drop{display:inline-flex;align-items:center;gap:.7rem;font:600 .82rem/1 Inter,sans-serif;letter-spacing:.18em;text-transform:uppercase;margin:0 0 1.5rem;color:var(--chalk)}
.drop i{width:.6rem;height:.6rem;border-radius:50%;background:var(--mag);animation:pulse 2.4s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(243,79,165,.55)}70%{box-shadow:0 0 0 .8rem rgba(243,79,165,0)}100%{box-shadow:0 0 0 0 rgba(243,79,165,0)}}
@media(prefers-reduced-motion:reduce){.drop i{animation:none}}
@media(max-width:860px){.hero-cta{column-gap:1rem}.hero-cta .btn.sm{width:calc(50% - .5rem)}}
.noimg{width:100%;height:100%;display:grid;place-items:center;background:var(--card2)}.noimg .qm{font-size:4rem}
.feat{background:var(--ink2);border-block:1px solid var(--line)}
.feat-g{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(1.8rem,5vw,4.5rem);align-items:center}
.feat-cover{display:block;position:relative;aspect-ratio:1;overflow:hidden;border:1px solid var(--line);box-shadow:0 30px 70px rgba(0,0,0,.55)}
.feat-cover img{width:100%;height:100%;object-fit:cover;transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.feat-cover:hover img{transform:scale(1.03)}
.feat-cover:after{content:"";position:absolute;left:0;bottom:0;height:6px;width:100%;background:var(--yel)}
.feat .d{font:600 .85rem/1 Inter;letter-spacing:.14em;text-transform:uppercase;color:var(--yel);margin-bottom:1rem}
.next{margin:1.8rem 0 0;color:var(--mute);font-size:1rem}.next b{color:var(--chalk)}
.chips{display:flex;flex-wrap:wrap;gap:.5rem;margin:0 0 1.1rem}
.chip{display:inline-block;padding:.45rem .8rem;border:1.5px solid var(--line);font:600 .78rem/1 Inter;letter-spacing:.08em;text-transform:uppercase;text-decoration:none;color:var(--chalk)}
.chip:hover{border-color:var(--yel);color:var(--yel)}
.themes{display:grid;grid-template-columns:repeat(3,1fr);gap:1.4rem}
.theme{background:var(--card);border:1px solid var(--line);border-top:4px solid var(--yel);padding:1.9rem 1.7rem 1.7rem;display:flex;flex-direction:column}
.theme:nth-child(2){border-top-color:var(--mag)}.theme:nth-child(3){border-top-color:var(--chalk)}
.theme h3{font-size:1.6rem;margin-bottom:.8rem}.theme p{margin:0 0 1.1rem;color:#dcd7cb}
.theme ul{list-style:none;margin:0 0 1.1rem;padding:0}.theme li a{display:block;padding:.7rem 0;border-top:1px solid var(--line);text-decoration:none;font-weight:600}.theme li a:hover{color:var(--yel)}
.theme .none{color:var(--mute);font-size:.95rem}.theme .tl{margin-top:auto;align-self:flex-start}
@media(max-width:980px){.themes{grid-template-columns:1fr}.feat-g{grid-template-columns:1fr}.feat-cover{max-width:440px}}
.comm{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:1.2rem;margin-top:2rem}
.comm a,.comm button.tile{display:flex;flex-direction:column;gap:.5rem;text-align:left;background:var(--card);border:1px solid var(--line);padding:1.5rem;text-decoration:none;color:inherit;font:inherit;cursor:pointer;transition:transform .2s,border-color .2s}
.comm a:hover,.comm button.tile:hover{border-color:var(--yel);transform:translateY(-3px)}
.comm b{font:700 1.25rem/1.1 Oswald,sans-serif;text-transform:uppercase}.comm span{color:var(--mute);font-size:.95rem}
.ep-g{display:grid;grid-template-columns:minmax(0,340px) 1fr;gap:clamp(1.4rem,4vw,3.2rem);align-items:center}
.ep-cover{aspect-ratio:1;overflow:hidden;border:1px solid var(--line);box-shadow:0 24px 60px rgba(0,0,0,.5)}.ep-cover img{width:100%;height:100%;object-fit:cover}
.ept{font-size:clamp(2.2rem,5vw,4.2rem)}
@media(max-width:760px){.ep-g{grid-template-columns:1fr}.ep-cover{max-width:340px}}
.filters{display:flex;flex-wrap:wrap;gap:.6rem;margin:0 0 2rem}
.chipb{font:600 .85rem/1 Inter;letter-spacing:.06em;text-transform:uppercase;padding:.8rem 1.1rem;min-height:44px;border:1.5px solid var(--line);background:transparent;color:var(--chalk);cursor:pointer}
.chipb[aria-pressed=true]{background:var(--yel);border-color:var(--yel);color:var(--ink)}.chipb:hover{border-color:var(--yel)}
input[type=search]{width:100%;max-width:26rem;background:var(--ink);color:var(--chalk);border:2px solid #57544b;padding:.9rem 1rem;font:inherit;min-height:52px}
`;

const NAV = [['Folgen', '/folgen/'], ['Über uns', '/ueber/'], ['Gast werden', '/gast-werden/'], ['Kontakt', '/kontakt/']];
const li = (items, cur) => items.map(([t, h]) => `<li><a href="${h}"${cur === h ? ' aria-current="page"' : ''}>${t}</a></li>`).join('');
const ext = (items) => items.map(([t, h]) => `<li><a href="${h}" rel="noopener" target="_blank">${esc(t)}</a></li>`).join('');

function layout({ title, desc, url, body, cur, ogImage, ld, noindex }) {
  const canon = SITE + url;
  const img = ogImage || SITE + '/assets/img/og-sven-angie.png';
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
${noindex?'':`<link rel="canonical" href="${canon}">`}${noindex ? '<meta name="robots" content="noindex">' : ''}
${url === '/' ? '<meta name="msvalidate.01" content="118642E522EEAD3DF19BCEB36450DF2E" />' : ''}<link rel="icon" href="/favicon.svg" type="image/svg+xml"><meta name="theme-color" content="#141311">
<meta property="og:type" content="website"><meta property="og:site_name" content="Sind hier alle verrückt?"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${canon}"><meta property="og:image" content="${img}"><meta property="og:locale" content="de_DE">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/assets/fonts/oswald-700.woff2" as="font" type="font/woff2" crossorigin>
<style>${CSS}</style>${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}</head><body>
<a class="skip" href="#main">Zum Inhalt springen</a>
<header class="top"><div class="wrap bar"><a class="logo" href="/" aria-label="Sind hier alle verrückt? – Startseite"><img class="wmk" src="/assets/img/wortmarke.webp" alt="Sind hier alle verrückt?" width="305" height="120"></a>
<nav class="main" aria-label="Hauptnavigation"><ul>${li(NAV, cur)}</ul></nav>
<details class="burger"><summary>Menü</summary><ul>${li([['Start', '/']].concat(NAV), cur)}</ul></details></div></header>
<main id="main">${body}</main><script>(function(){var d=document.documentElement;if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;d.classList.add('js');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});document.querySelectorAll('.rev').forEach(function(n){io.observe(n)})})();</script><script>(function(){var b=document.querySelectorAll('[data-share]');if(!b.length)return;var ok=navigator.share||(navigator.clipboard&&navigator.clipboard.writeText);if(!ok)return;b.forEach(function(x){x.hidden=false;x.addEventListener('click',function(){var d={title:x.dataset.title,url:x.dataset.url};if(navigator.share){navigator.share(d).catch(function(){})}else{navigator.clipboard.writeText(d.url).then(function(){var o=x.innerHTML;x.textContent='Link kopiert';setTimeout(function(){x.innerHTML=o},2200)})}})})})();</script>
<footer class="foot"><div class="wrap"><div class="fcols">
<div><a class="logo" href="/"><img class="wmk" src="/assets/img/wortmarke.webp" alt="Sind hier alle verrückt?" width="305" height="120"></a><p style="color:#b9b4a8;max-width:22rem;margin-top:1rem">Der Podcast mit Sven und Angie über Muster, Beziehungen und die Regeln, nach denen wir leben. Jeden Donnerstag um 18 Uhr.</p></div>
<div><h3>Weitere Portale</h3><ul>${ext(NETWORK.portale)}</ul></div>
<div><h3>Podcast &amp; Social</h3><ul><li><a href="/folgen/">Folgen</a></li><li><a href="${SHOW.archiv}" rel="noopener">Frühere Folgen (Border Allein)</a></li>${ext(NETWORK.social)}</ul></div>
<div><h3>Rechtliches</h3><ul><li><a href="/gast-werden/">Gast werden</a></li><li><a href="/kontakt/">Kontakt</a></li><li><a href="/impressum/">Impressum</a></li><li><a href="/datenschutz/">Datenschutz</a></li></ul></div></div>
<p class="fine">Meinung und Erlebtes sind als solche gekennzeichnet, Tatsachenaussagen mit Quellen belegt. © ${BUILD.slice(0, 4)} BA Entertainment</p></div></footer></body></html>`;
}

function write(rel, html) {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}

const fmtDur = (s) => `${Math.max(1, Math.round(s / 60))} Min.`;
const isoDur = (s) => `PT${Math.floor(s / 3600) ? Math.floor(s / 3600) + 'H' : ''}${Math.floor((s % 3600) / 60)}M${s % 60 ? (s % 60) + 'S' : ''}`;
const fmtDE = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' });
const nextThu = (after) => { const d = new Date(after + 'T12:00:00Z'); do { d.setUTCDate(d.getUTCDate() + 1); } while (d.getUTCDay() !== 4 || d.toISOString().slice(0, 10) < BUILD); return d.toISOString().slice(0, 10); };
const NEXT = episodes.length ? nextThu(episodes[0].date) : null;
const themeOf = (e) => (e.themes || []).map((k) => THEMES.find((t) => t.key === k)).filter(Boolean);
const chips = (e) => (themeOf(e).length ? `<div class="chips">${themeOf(e).map((t) => `<a class="chip" href="/folgen/?thema=${t.key}">${esc(t.name)}</a>`).join('')}</div>` : '');
const epCard = (e) => `<a class="card" href="/folgen/${e.slug}/" data-themes="${(e.themes || []).join(' ')}"><div class="img">${e.image ? `<img src="${esc(e.image)}" alt="Cover der Folge ${esc(e.title)}" loading="lazy" width="450" height="450">` : `<div class="noimg">${QMARK}</div>`}</div><div class="meta"><div class="d">${esc(e.dateLabel || e.date)}${e.durationSec ? ' · ' + fmtDur(e.durationSec) : ''}</div><h3>${esc(e.title)}</h3><p>${esc(e.intro || '')}</p></div></a>`;
const emptyState = `<div class="empty">${QMARK}<div><h3>Hier startet der Podcast mit der nächsten Folge.</h3><p>Neue Folgen erscheinen hier mit Einordnung und überprüfbaren Quellen und gleichzeitig bei Border Allein. Die bisherigen Folgen findest Du weiter dort.</p><a class="tl" href="${SHOW.archiv}" rel="noopener">Frühere Folgen bei Border Allein →</a></div></div>`;

// ---------- Start
const SF = JSON.parse(fs.readFileSync(path.join(ROOT, 'content', 'streitfrage.json'), 'utf8'));
const sfEp = SF.folgeSlug && episodes.find((e) => e.slug === SF.folgeSlug);
const sfCta = sfEp ? `<a class="btn" href="/folgen/${sfEp.slug}/">Folge hören</a>` : `<a class="btn" href="${SHOW.spotify}" rel="noopener" target="_blank">Jetzt reinhören</a>`;
const cur = episodes[0];
const heroBtn = `<a class="btn" href="${cur ? '/folgen/' + cur.slug + '/' : SHOW.spotify}"${cur ? '' : ' rel="noopener" target="_blank"'}>${cur ? 'Aktuelle Folge hören' : 'Podcast auf Spotify folgen'}</a><a class="btn ghost sm" href="${SHOW.spotify}" rel="noopener" target="_blank">Spotify</a><a class="btn ghost sm" href="${SHOW.youtube}" rel="noopener" target="_blank">YouTube</a>`;
const featured = cur ? `<section id="aktuell" class="feat"><div class="wrap"><p class="eyebrow rev">Aktuelle Folge</p><div class="feat-g">
<a class="feat-cover rev" href="/folgen/${cur.slug}/" aria-label="Zur Folge: ${esc(cur.title)}">${cur.image ? `<img src="${esc(cur.image)}" alt="Cover der Folge ${esc(cur.title)}" width="900" height="900">` : ''}</a>
<div class="rev"><div class="d">${esc(cur.dateLabel || cur.date)}${cur.durationSec ? ' · ' + fmtDur(cur.durationSec) : ''}</div>${chips(cur)}<h2 class="h2">${esc(cur.title)}</h2><p class="sub" style="margin-bottom:1.6rem">${esc(cur.intro || '')}</p>
<div class="hero-cta">${cur.spotify ? `<a class="btn" href="${esc(cur.spotify)}" rel="noopener" target="_blank">Auf Spotify hören</a>` : ''}${cur.youtube ? `<a class="btn ghost" href="${esc(cur.youtube)}" rel="noopener" target="_blank">Auf YouTube ansehen</a>` : ''}<a class="tl" href="/folgen/${cur.slug}/">Zur Folge mit Quellen</a></div>
<p class="next">Nächste Folge: <b>${esc(fmtDE(NEXT))}, 18 Uhr</b></p></div></div></div></section>` : `<section id="folgen"><div class="wrap"><p class="eyebrow">Folgen</p><h2 class="h2">Neu im Gespräch</h2>${emptyState}</div></section>`;
const older = episodes.slice(1, 4);
const olderSec = older.length ? `<section id="folgen"><div class="wrap"><p class="eyebrow rev">Davor erschienen</p><h2 class="h2 rev">Neu im Gespräch</h2><div class="cards">${older.map(epCard).join('')}</div><p style="margin-top:2rem"><a class="tl" href="/folgen/">Alle Folgen →</a></p></div></section>` : '';
const themeTiles = THEMES.map((t) => { const list = episodes.filter((e) => (e.themes || []).includes(t.key)); return `<div class="theme rev"><h3>${esc(t.name)}</h3><p>${esc(t.text)}</p>${list.length ? `<ul>${list.slice(0, 3).map((e) => `<li><a href="/folgen/${e.slug}/">${esc(e.title)}</a></li>`).join('')}</ul>` : `<p class="none">Die erste Folge zu diesem Thema folgt.</p>`}<a class="tl" href="/folgen/${list.length ? '?thema=' + t.key : ''}">${list.length ? 'Alle Folgen zum Thema' : 'Alle Folgen'}</a></div>`; }).join('');
const DESC_HOME = 'Warum denken, fühlen und handeln wir so, wie wir es tun? Der Podcast mit Sven und Angie über Muster, Beziehungen und die Regeln, nach denen wir leben. Jeden Donnerstag um 18 Uhr.';
write('index.html', layout({
  title: 'Sind hier alle verrückt? Der Podcast mit Sven und Angie', desc: DESC_HOME, url: '/',
  ld: { '@context': 'https://schema.org', '@type': 'PodcastSeries', '@id': SITE + '/#podcast', name: 'Sind hier alle verrückt?', alternateName: 'Der Podcast mit Sven und Angie', url: SITE + '/', inLanguage: 'de', image: SITE + '/assets/img/og-sven-angie.png', sameAs: [SHOW.spotify, SHOW.youtube, SHOW.archiv], author: [{ '@type': 'Person', name: 'Sven', url: SITE + '/ueber/' }, { '@type': 'Person', name: 'Angie', url: SITE + '/ueber/' }], publisher: { '@type': 'Organization', name: 'BA Entertainment' }, description: DESC_HOME, webFeed: SHOW.feed },
  body: `<div class="hero"><div class="hero-photo"><picture><img src="/assets/img/hosts-hero.webp" alt="Angie und Sven an ihren Podcast-Mikrofonen" width="1100" height="666" fetchpriority="high"></picture><span class="oq o3" aria-hidden="true">?</span><span class="oq o2" aria-hidden="true">?</span><span class="oq o1" aria-hidden="true">?</span></div>
<div class="wrap"><div class="hero-copy"><h1 class="wm disp" aria-label="Sind hier alle verrückt?"><span class="l1">Sind hier alle</span><span class="l2">Verrückt<span class="q">?</span></span></h1>
<p class="lead2">Warum denken, fühlen und handeln wir so, wie wir es tun? Und was passiert, wenn wir das scheinbar Normale hinterfragen?</p>
<p class="txt">Der Podcast mit Sven und Angie über Muster, Beziehungen und die Regeln, nach denen wir leben. Haltung, kein Lärm.</p>
<p class="drop"><i aria-hidden="true"></i>Jeden Donnerstag um 18 Uhr</p>
${cur ? `<a class="nowp" href="/folgen/${cur.slug}/"><span>Neu</span>${esc(cur.title)}</a>` : ''}<div class="hero-cta">${heroBtn}</div></div></div></div>
${featured}
${olderSec}
<section id="themen"><div class="wrap"><p class="eyebrow rev">Themenwelten</p><h2 class="h2 rev">Worüber wir reden</h2><p class="sub rev">Drei Bereiche, ein Maßstab: Was wir sagen, steht auf der Folgenseite nachprüfbar da.</p><div class="themes">${themeTiles}</div></div></section>
<section class="dispute"><div class="wrap"><span class="lab">Die Streitfrage</span><h2>${SF.frage.replace(SF.key, '<em>' + SF.key + '</em>')}</h2>
<div class="hero-cta">${sfCta}<a class="tl" href="${SHOW.archiv}" rel="noopener">Border-Allein-Archiv</a></div>
<p class="small2">Du willst widersprechen? <a class="txtlink" href="/gast-werden/">Gast werden</a></p></div></section>
<section><div class="wrap about"><div class="pic duo"><img src="/assets/img/cover-sven-angie.webp" alt="Cover: Sind hier alle verrückt? mit Sven und Angie" width="900" height="900" loading="lazy"></div><div><p class="eyebrow">Über uns</p><h2 class="h2">Jetzt zu zweit.</h2>
<p>Sven hat den Podcast aus „Border Allein“ weiterentwickelt. Seit Kurzem sitzt Angie fest mit am Mikrofon. Zwei Menschen, zwei Wahrnehmungen: Wir reden über Muster, Beziehungen und die Regeln, nach denen wir leben, und wir sind uns dabei längst nicht immer einig.</p>
<p><a class="tl" href="/ueber/">Mehr über uns</a> &nbsp;·&nbsp; <a class="tl" href="https://borderallein.de/" rel="noopener">Border Allein</a> &nbsp;·&nbsp; <a class="tl" href="https://cogether.de/" rel="noopener">CoGether</a></p></div></div></section>
<section class="alt"><div class="wrap"><p class="eyebrow rev">Redaktion</p><h2 class="h2 rev">Haltung, kein Lärm</h2><p class="sub rev">Wir sagen klar, wo wir stehen. Wer widerspricht, bekommt Raum. Die Redaktion bleibt überparteilich und hält sich an drei Regeln.</p>
<div class="rules"><div><b>Belegt</b>Zahlen und Tatsachen mit Quelle und Datum unter jeder Folge.</div><div><b>Gekennzeichnet</b>Erlebtes und Meinung sind erkennbar als solche benannt.</div><div><b>Korrigiert</b>Fehler werden mit Datum auf der Folgenseite richtiggestellt.</div></div></div></section>
<section id="community"><div class="wrap"><p class="eyebrow rev">Bleib dran</p><h2 class="h2 rev">Hör mit, widersprich, bring etwas mit.</h2>
<div class="comm rev"><a href="${SHOW.spotify}" rel="noopener" target="_blank"><b>Auf Spotify folgen</b><span>Keine Folge verpassen.</span></a><a href="${SHOW.youtube}" rel="noopener" target="_blank"><b>Auf YouTube abonnieren</b><span>Die Folgen zum Ansehen.</span></a><a href="https://cogether.de/newsletter/" rel="noopener" target="_blank"><b>Newsletter</b><span>Kommt von CoGether, einem eigenen Angebot. Die Anmeldung läuft dort.</span></a><a href="mailto:info@cogether.de?subject=Frage%20oder%20These%20f%C3%BCr%20den%20Podcast"><b>Frage oder These</b><span>Schick sie uns per E-Mail. Sie kann in eine Folge einfließen.</span></a><button class="tile" type="button" data-share data-title="Sind hier alle verrückt? Der Podcast mit Sven und Angie" data-url="${SITE}/" hidden><b>Podcast teilen</b><span>Schick ihn weiter an jemanden, der ihn hören sollte.</span></button></div></div></section>
<div class="band"><div class="wrap"><div><h2>Du willst mit uns reden?</h2><p>Dann bring eine These mit. Schreib uns, worüber wir reden sollten und warum jetzt.</p></div><a class="btn" href="/gast-werden/">Gast werden</a></div></div>`,
}));

// ---------- Folgen
const themeCounts = THEMES.map((t) => [t, episodes.filter((e) => (e.themes || []).includes(t.key)).length]).filter(([, n]) => n > 0);
const filterJs = `<script>(function(){var f=document.getElementById('filters'),l=document.getElementById('list');if(!f||!l)return;f.hidden=false;var q=document.getElementById('q');if(q)q.hidden=false;var cur='all';var m=location.search.match(/thema=([a-z]+)/);if(m&&f.querySelector('[data-f="'+m[1]+'"]'))cur=m[1];
function ap(){var n=0,t=q?q.value.toLowerCase():'';l.querySelectorAll('.card').forEach(function(c){var ok=(cur==='all'||(' '+c.dataset.themes+' ').indexOf(' '+cur+' ')>-1)&&(!t||c.textContent.toLowerCase().indexOf(t)>-1);c.hidden=!ok;if(ok)n++});document.getElementById('none').hidden=n>0;f.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.f===cur))})}
f.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;cur=b.dataset.f;ap()});if(q)q.addEventListener('input',ap);ap()})();</script>`;
write('folgen/index.html', layout({
  title: 'Folgen | Sind hier alle verrückt? Der Podcast mit Sven und Angie', desc: 'Alle Folgen von „Sind hier alle verrückt?“ mit Einordnung, Quellen und Kapiteln. Neue Folge jeden Donnerstag um 18 Uhr. Frühere Folgen bei Border Allein.', url: '/folgen/', cur: '/folgen/',
  body: `<div class="page-h"><div class="wrap"><p class="eyebrow">Folgen</p><h1>Die Gespräche</h1><p>Jeden Donnerstag um 18 Uhr eine neue Folge. Neueste zuerst, mit Einordnung, Quellen und, wo freigegeben, Kapiteln und Transkript.</p><div class="hero-cta" style="margin-top:1.6rem"><a class="btn sm" href="${SHOW.spotify}" rel="noopener" target="_blank">Auf Spotify folgen</a><a class="btn ghost sm" href="${SHOW.youtube}" rel="noopener" target="_blank">YouTube</a><a class="tl" href="${SHOW.feed}" rel="noopener">RSS-Feed</a></div></div></div>
<section><div class="wrap">${episodes.length ? `<div class="filters" id="filters" role="group" aria-label="Nach Thema filtern" hidden><button class="chipb" type="button" data-f="all" aria-pressed="true">Alle (${episodes.length})</button>${themeCounts.map(([t, n]) => `<button class="chipb" type="button" data-f="${t.key}" aria-pressed="false">${esc(t.name)} (${n})</button>`).join('')}</div>${episodes.length >= 10 ? '<label class="sr" for="q">Folgen durchsuchen</label><input id="q" type="search" placeholder="Folgen durchsuchen" hidden style="margin-bottom:1.6rem">' : ''}<div class="cards" id="list">${episodes.map(epCard).join('')}</div><p id="none" class="small2" hidden>Zu diesem Thema gibt es noch keine Folge.</p><p style="margin-top:2.4rem"><a class="tl" href="${SHOW.archiv}" rel="noopener">Frühere Folgen bei Border Allein →</a></p>` : emptyState}</div></section>${filterJs}`,
}));

// ---------- Folgenseiten
for (const e of episodes) {
  const src = (e.sources || []).map((s) => `<li>${s.url ? `<a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.text)}</a>` : esc(s.text)}${s.date ? ` <span style="color:var(--mute)">(Stand ${esc(s.date)})</span>` : ''}</li>`).join('');
  const corr = (e.corrections || []).map((c) => `<li><b>${esc(c.date)}:</b> ${esc(c.text)}</li>`).join('');
  const shared = (x) => (x.themes || []).filter((k) => (e.themes || []).includes(k)).length;
  const rel = episodes.filter((x) => x.slug !== e.slug).sort((a, b) => shared(b) - shared(a) || b.date.localeCompare(a.date)).slice(0, 3);
  const url = `${SITE}/folgen/${e.slug}/`;
  const cg = (e.themes || []).some((k) => k === 'muster' || k === 'beziehungen') ? `<p class="cgnote">Wenn Dich das Thema persönlich beschäftigt: <a class="tl" href="https://cogether.de/level-you-up/?utm_source=sindhieralleverrueckt&amp;utm_medium=podcast&amp;utm_campaign=${esc(e.slug)}" rel="noopener" target="_blank">Kostenlosen Gruppenabend erleben</a> <span>(CoGether, ein eigenes Angebot, getrennt vom Podcast)</span></p>` : '';
  const ld = { '@context': 'https://schema.org', '@type': 'PodcastEpisode', '@id': url + '#episode', name: e.title, description: e.intro || e.title, datePublished: e.date, url, inLanguage: 'de', partOfSeries: { '@type': 'PodcastSeries', '@id': SITE + '/#podcast', name: 'Sind hier alle verrückt?', url: SITE + '/' }, author: [{ '@type': 'Person', name: 'Sven', url: SITE + '/ueber/' }, { '@type': 'Person', name: 'Angie', url: SITE + '/ueber/' }], sameAs: [e.spotify, e.youtube].filter(Boolean) };
  if (e.image) ld.image = SITE + (e.ogImage || e.image);
  if (e.durationSec) { ld.duration = isoDur(e.durationSec); ld.timeRequired = ld.duration; }
  if (e.audioUrl) ld.associatedMedia = { '@type': 'AudioObject', contentUrl: e.audioUrl, encodingFormat: 'audio/mpeg', ...(e.durationSec ? { duration: isoDur(e.durationSec) } : {}) };
  if ((e.chapters || []).length) ld.hasPart = e.chapters.map((c) => ({ '@type': 'Clip', name: c }));
  write(`folgen/${e.slug}/index.html`, layout({
    title: `${e.title} | Sind hier alle verrückt?`, desc: e.intro || e.title, url: `/folgen/${e.slug}/`, cur: '/folgen/', ogImage: e.image ? SITE + (e.ogImage || e.image) : undefined, ld,
    body: `<div class="wrap ep-h"><div class="ep-g">${e.image ? `<div class="ep-cover"><img src="${esc(e.image)}" alt="Cover der Folge ${esc(e.title)}" width="900" height="900" fetchpriority="high"></div>` : ''}<div><div class="d">${esc(e.dateLabel || e.date)}${e.durationSec ? ' · ' + fmtDur(e.durationSec) : ''}</div>${chips(e)}<h1 class="h2 ept">${esc(e.title)}</h1><p class="sub" style="margin-top:1rem">${esc(e.intro || '')}</p>
<div class="hero-cta">${e.spotify ? `<a class="btn" href="${esc(e.spotify)}" rel="noopener" target="_blank">Auf Spotify hören</a>` : ''}${e.youtube ? `<a class="btn ghost" href="${esc(e.youtube)}" rel="noopener" target="_blank">Auf YouTube ansehen</a>` : ''}<button class="btn ghost" type="button" data-share data-title="${esc(e.title)} | Sind hier alle verrückt?" data-url="${esc(url)}" hidden>Folge teilen</button><a class="tl" href="${esc(e.borderAlleinLive && e.borderAllein ? e.borderAllein : SHOW.archiv)}" rel="noopener">Auch bei Border Allein</a></div></div></div></div>
<section style="padding-top:1rem"><div class="wrap"><div class="prose">${e.spotifyId ? `<div class="ep-player" data-id="${esc(e.spotifyId)}" style="margin:0 0 2.2rem"><button class="btn ghost" type="button">Folge hier abspielen</button><p style="color:var(--mute);font-size:.9rem;margin-top:.6rem">Mit Klick lädst Du den Player von Spotify. Dabei werden Daten an Spotify übertragen.</p></div><script>(function(){var p=document.querySelector('.ep-player');if(!p)return;p.querySelector('button').addEventListener('click',function(){var f=document.createElement('iframe');f.src='https://open.spotify.com/embed/episode/'+p.getAttribute('data-id')+'?utm_source=generator';f.width='100%';f.height='232';f.style.border='0';f.style.borderRadius='12px';f.title='Spotify-Player';f.allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';f.loading='lazy';p.innerHTML='';p.appendChild(f)})})();</script>` : ''}${e.body || ''}${(e.chapters || []).length ? `<h2>Kapitel</h2><ul>${e.chapters.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}${src ? `<h2>Quellen</h2><ol class="sources">${src}</ol>` : `<h2>Quellen und Einordnung</h2><div class="note">Für diese Folge liegen derzeit keine Quellenangaben vor. Erlebtes und Meinungen sind Svens persönliche Sicht und als solche zu verstehen. Fehlt ein Beleg oder stimmt etwas nicht? <a href="/kontakt/">Schreib uns.</a> Korrekturen erscheinen hier mit Datum.</div>`}${corr ? `<h2>Korrekturen</h2><ul>${corr}</ul>` : ''}${e.transcript ? `<details><summary class="tl" style="cursor:pointer">Transkript der Folge lesen</summary><p style="color:var(--mute);font-size:.9rem">Automatisch erstellt und leicht bereinigt. Kleine Hörfehler sind möglich.</p>${e.transcript}</details>` : ''}${cg}</div></div></section>${rel.length ? `<section class="alt"><div class="wrap"><h2 class="h2">Weitere Folgen</h2><div class="cards">${rel.map(epCard).join('')}</div><p style="margin-top:2rem"><a class="tl" href="/folgen/">Alle Folgen →</a></p></div></section>` : ''}`,
  }));
}

// ---------- Über
write('ueber/index.html', layout({
  title: 'Über uns: Sven und Angie | Sind hier alle verrückt?', ld: { '@context': 'https://schema.org', '@type': 'AboutPage', url: SITE + '/ueber/', mainEntity: [{ '@type': 'Person', name: 'Sven', url: SITE + '/ueber/', sameAs: ['https://borderallein.de/', 'https://www.instagram.com/borderallein_official/', 'https://www.tiktok.com/@borderallein_official'] }, { '@type': 'Person', name: 'Angie', url: SITE + '/ueber/', sameAs: ['https://gedankenkotze.de/'] }] }, desc: 'Sven und Angie, die beiden Stimmen von „Sind hier alle verrückt?“: wer sie sind und wie sie miteinander reden.', url: '/ueber/', cur: '/ueber/',
  body: `<div class="page-h"><div class="wrap"><p class="eyebrow">Über uns</p><h1>Zwei Menschen, <span class="mg">zwei</span> Wahrnehmungen.</h1></div></div>
<section><div class="wrap about"><div class="pic duo"><img src="/assets/img/cover-sven-angie.webp" alt="Cover: Sind hier alle verrückt? mit Sven und Angie" width="900" height="900"></div><div class="prose">
<h2>Sven</h2><p>Mit Border Allein habe ich über psychische Krisen, Beziehungen und Selbstführung gesprochen. Diese Geschichte gehört zu mir. Jetzt nehme ich sie mit in größere Debatten. Mich interessiert, was Entscheidungen, Regeln und Erwartungen mit Menschen machen.</p>
<h2>Angie</h2><p>Angie kennst Du vielleicht aus ihrem eigenen Podcast <a href="https://gedankenkotze.de/" rel="noopener">Gedankenkotze</a>. Bei CoGether ist sie Wegbegleiterin und Mentorin. Hier sitzt sie jetzt fest mit am Mikrofon, fragt nach und hält dagegen.</p>
<h2>Unsere Haltung</h2><p>Wir sagen klar, wo wir stehen, auch wenn wir es verschieden sehen. Die Redaktion bleibt überparteilich: Wer widerspricht, bekommt Raum. Aussagen über andere, Zahlen und Tatsachen müssen belastbar sein und stehen mit Quellen unter jeder Folge. Erlebtes und Meinung kennzeichnen wir als solche.</p>
<h2>Border Allein und CoGether</h2><p>Der Podcast ist aus <a href="https://borderallein.de/" rel="noopener">Border Allein</a> gewachsen. Die früheren Folgen bleiben dort erreichbar, neue Folgen erscheinen hier und zeitgleich bei Border Allein. Wenn Du ein persönliches Anliegen hast, findest Du Begleitung bei <a href="https://cogether.de/coaching/" rel="noopener">CoGether</a>. Das ist ein eigenes Angebot, getrennt vom Podcast.</p>
<p><a class="btn" href="${SHOW.spotify}" rel="noopener" target="_blank">Podcast folgen</a></p></div></div></section>`,
}));

// ---------- Gast werden
write('gast-werden/index.html', layout({
  title: 'Gast werden | Sind hier alle verrückt?', desc: 'Du willst mit Sven und Angie reden? Bring eine These mit. Bewerbung als Gast im Podcast „Sind hier alle verrückt?“.', url: '/gast-werden/', cur: '/gast-werden/',
  body: `<div class="page-h cp"><div class="wrap"><p class="eyebrow">Gast werden</p><h1 class="gh">Du willst mit uns reden? Dann bring eine These mit.</h1><p>Vielleicht hast du etwas erlebt, das deinen Blick verändert hat. Vielleicht widersprichst du uns in einem Punkt, der dir wichtig ist. Schreib uns, worüber wir reden sollten und warum dieses Gespräch gerade jetzt geführt werden sollte.</p></div></div>
<section style="padding-top:1.6rem"><div class="wrap" style="max-width:860px"><div class="formcard">
<form id="gast" novalidate><div class="fgrid">
<div class="fld"><label for="f-name">Name <span class="req" aria-hidden="true">*</span></label><input id="f-name" name="name" type="text" autocomplete="name" required maxlength="120"><div class="msg" id="m-name" role="alert">Bitte sag uns Deinen Namen.</div></div>
<div class="fld"><label for="f-email">E-Mail <span class="req" aria-hidden="true">*</span></label><input id="f-email" name="email" type="email" autocomplete="email" required maxlength="160"><div class="msg" id="m-email" role="alert">Bitte gib eine gültige E-Mail-Adresse an.</div></div>
<div class="fld full"><label for="f-these">Dein Thema oder Deine These <span class="req" aria-hidden="true">*</span><span class="hint">Ein bis drei Sätze: Was willst Du auf den Tisch legen?</span></label><textarea id="f-these" name="these" required maxlength="1200" rows="4"></textarea><div class="msg" id="m-these" role="alert">Bitte beschreibe Dein Thema oder Deine These (mindestens 20 Zeichen).</div></div>
<div class="fld full"><label for="f-persp">Deine Perspektive oder Erfahrung <span class="req" aria-hidden="true">*</span><span class="hint">Was bringst Du mit, das dieses Gespräch besonders macht?</span></label><textarea id="f-persp" name="perspektive" required maxlength="1800" rows="5"></textarea><div class="msg" id="m-persp" role="alert">Bitte schreibe kurz, welche Perspektive oder Erfahrung Du mitbringst (mindestens 20 Zeichen).</div></div>
<div class="fld full"><label for="f-jetzt">Warum jetzt? <span class="req" aria-hidden="true">*</span><span class="hint">Warum sollte dieses Gespräch gerade jetzt geführt werden?</span></label><textarea id="f-jetzt" name="jetzt" required maxlength="1200" rows="4"></textarea><div class="msg" id="m-jetzt" role="alert">Bitte sag, warum das Gespräch jetzt relevant ist (mindestens 20 Zeichen).</div></div>
<div class="fld full"><label for="f-link">Link zu Profil, Artikel oder Arbeitsprobe (optional)</label><input id="f-link" name="link" type="url" inputmode="url" placeholder="https://" maxlength="300"><div class="msg" id="m-link" role="alert">Bitte gib einen vollständigen Link an, der mit https:// beginnt, oder lass das Feld leer.</div></div>
<div class="hp" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
<div class="fld full"><div class="chk"><input id="f-dsgvo" name="consent" type="checkbox" required><label for="f-dsgvo" style="font-weight:400;margin:0">Ich habe die <a class="txtlink" style="padding:.3rem 0" href="/datenschutz/#bewerbung" target="_blank">Hinweise zur Verarbeitung meiner Bewerbung</a> gelesen und bin einverstanden. <span class="req" aria-hidden="true">*</span></label></div><div class="msg" id="m-consent" role="alert">Bitte stimme der Verarbeitung Deiner Bewerbung zu.</div></div>
</div>
<p class="note" style="margin-top:1.6rem">Bitte lass sensible persönliche Angaben (zum Beispiel Gesundheitsdaten oder Diagnosen) und Daten Dritter weg. Das Gespräch klären wir später gemeinsam.</p>
<p style="margin:1.4rem 0 0"><button class="btn magb" id="send" type="submit">Bewerbung senden</button></p>
<div class="status" id="status" role="status" aria-live="polite"></div>
<noscript><p class="note">Für das Formular wird JavaScript benötigt. Alternativ schreib an <a href="mailto:info@cogether.de?subject=Gastbewerbung%20Sind%20hier%20alle%20verr%C3%BCckt%3F">info@cogether.de</a>.</p></noscript>
</form></div>
<div class="prose" style="margin-top:2.4rem"><h2>So geht es weiter</h2><p>Eingang, Sichtung, dann Rückfrage, Einladung oder Absage. Es gibt keine automatische Einladung und kein Newsletter-Abo.</p></div></div></section>
<script>(function(){var f=document.getElementById('gast'),btn=document.getElementById('send'),st=document.getElementById('status'),t0=Date.now(),key='';
try{key=(self.crypto&&crypto.randomUUID)?crypto.randomUUID():String(Date.now())+Math.random().toString(16).slice(2)}catch(e){key=String(Date.now())}
var rules={name:function(v){return v.trim().length>=2},email:function(v){return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(v.trim())},these:function(v){return v.trim().length>=20},perspektive:function(v){return v.trim().length>=20},jetzt:function(v){return v.trim().length>=20},link:function(v){v=v.trim();return v===''||/^https:\\/\\/[^\\s]+\\.[^\\s]+$/.test(v)}};
var map={name:'name',email:'email',these:'these',perspektive:'persp',jetzt:'jetzt',link:'link'};
function chk(n){var el=f.elements[n],ok=rules[n](el.value),w=el.closest('.fld');w.classList.toggle('err',!ok);el.setAttribute('aria-invalid',ok?'false':'true');if(!ok)el.setAttribute('aria-describedby','m-'+map[n]);else el.removeAttribute('aria-describedby');return ok}
Object.keys(rules).forEach(function(n){f.elements[n].addEventListener('blur',function(){chk(n)});f.elements[n].addEventListener('input',function(){if(f.elements[n].closest('.fld').classList.contains('err'))chk(n)})});
f.addEventListener('submit',function(ev){ev.preventDefault();if(btn.disabled)return;var bad=null;Object.keys(rules).forEach(function(n){if(!chk(n)&&!bad)bad=f.elements[n]});var c=f.elements.consent,cw=c.closest('.fld');cw.classList.toggle('err',!c.checked);if(!c.checked&&!bad)bad=c;
if(bad){st.className='status bad';st.textContent='Bitte prüfe die markierten Felder.';bad.focus();return}
btn.disabled=true;btn.textContent='Wird gesendet …';st.className='status';st.textContent='';
var d={name:f.elements.name.value,email:f.elements.email.value,these:f.elements.these.value,perspektive:f.elements.perspektive.value,jetzt:f.elements.jetzt.value,link:f.elements.link.value,website:f.elements.website.value,consent:true,key:key,ms:Date.now()-t0};
var ctl=new AbortController(),to=setTimeout(function(){ctl.abort()},20000);
fetch('${FORM_ENDPOINT}',{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(d),signal:ctl.signal}).then(function(r){return r.json().then(function(j){return{s:r.status,j:j}})}).then(function(x){clearTimeout(to);
if(x.j&&x.j.ok===true&&x.j.accepted===true){f.reset();btn.textContent='Gesendet';st.className='status ok';st.innerHTML='<strong>Deine Bewerbung ist bei der Redaktion angekommen.</strong><br>Wir melden uns bei Dir, wenn wir sie gesichtet haben.';return}
throw new Error((x.j&&x.j.error)||'server')}).catch(function(e){clearTimeout(to);btn.disabled=false;btn.textContent='Bewerbung senden';st.className='status bad';var m=String(e&&e.message||'');
st.innerHTML=m==='ratelimit'?'Zu viele Versuche. Bitte warte einen Moment und sende dann erneut.':'Das Senden hat nicht geklappt. Deine Eingaben sind noch da. Bitte versuche es erneut oder schreib an <a href="mailto:info@cogether.de?subject=Gastbewerbung">info@cogether.de</a>.'})})})();</script>`,
}));

// ---------- Kontakt
write('kontakt/index.html', layout({
  title: 'Kontakt | Sind hier alle verrückt?', desc: 'Hinweise, Korrekturen und Fragen zum Podcast „Sind hier alle verrückt?“.', url: '/kontakt/', cur: '/kontakt/',
  body: `<div class="page-h"><div class="wrap"><p class="eyebrow">Kontakt</p><h1>Hinweise &amp; Korrekturen</h1><p>Du hast einen Fehler gefunden, eine Quelle, die fehlt, oder eine Frage zu einer Folge? Schreib uns. Korrekturen erscheinen mit Datum auf der Folgenseite.</p></div></div>
<section><div class="wrap"><div class="prose"><h2>Redaktion</h2><p><a href="mailto:info@cogether.de?subject=Sind%20hier%20alle%20verr%C3%BCckt%3F">info@cogether.de</a></p>
<h2>Gast werden</h2><p>Für Gesprächsvorschläge nutze bitte das <a href="/gast-werden/">Bewerbungsformular</a>.</p></div></div></section>`,
}));

// ---------- Rechtliches (Angaben wie auf selbstfokus.de / BA Entertainment)
write('impressum/index.html', layout({
  title: 'Impressum | Sind hier alle verrückt?', desc: 'Impressum des Podcastportals „Sind hier alle verrückt?“.', url: '/impressum/',
  body: `<div class="page-h"><div class="wrap"><h1>Impressum</h1></div></div><section><div class="wrap"><div class="prose"><h2>Angaben gemäß § 5 DDG</h2><p>BA Entertainment<br>Alleestraße 15<br>42781 Haan<br>Deutschland</p><h2>Kontakt</h2><p>E-Mail: <a href="mailto:info@cogether.de">info@cogether.de</a><br>Website: sindhieralleverrueckt.de</p><h2>Vertretungsberechtigte Person</h2><p>S. Ulrich</p><h2>Umsatzsteuer-ID</h2><p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: DE352483219</p><h2>Redaktionell verantwortlich</h2><p>Sven Ulrich, Anschrift wie oben.</p></div></div></section>`,
}));
write('datenschutz/index.html', layout({
  title: 'Datenschutz | Sind hier alle verrückt?', desc: 'Datenschutzhinweise des Podcastportals „Sind hier alle verrückt?“.', url: '/datenschutz/',
  body: `<div class="page-h"><div class="wrap"><h1>Datenschutz</h1></div></div><section><div class="wrap"><div class="prose">
<p>Diese Website setzt keine Cookies, nutzt keine Werbe- oder Profil-Tracker und lädt keine Schriften von Drittanbietern. Alle Schriftarten (Oswald, Inter) liegen auf unserem eigenen Server.</p>
<h2>Verantwortliche Stelle</h2><p>BA Entertainment, Alleestraße 15, 42781 Haan, E-Mail: <a href="mailto:info@cogether.de">info@cogether.de</a></p>
<h2>Hosting und Server-Logdaten</h2><p>Die Seite wird als statische Website über GitHub Pages (GitHub, Inc., USA) ausgeliefert. Beim Aufruf verarbeitet der Hoster technisch notwendige Daten (zum Beispiel IP-Adresse, Zeitpunkt, aufgerufene Seite, Browserangaben), um die Seite auszuliefern und die Sicherheit zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Wir haben auf diese Protokolle keinen Zugriff. Informationen: docs.github.com/de/site-policy/privacy-policies.</p>
<h2 id="bewerbung">Gästebewerbung</h2><p>Wenn Du Dich als Gast bewirbst, verarbeiten wir die Angaben aus dem Formular (Name, E-Mail, Thema, Perspektive, Begründung, optionaler Link), um Deine Bewerbung zu sichten und Dich zu kontaktieren. Rechtsgrundlage ist Deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) und die Anbahnung eines Gesprächs (Art. 6 Abs. 1 lit. b DSGVO). Die Übermittlung erfolgt verschlüsselt an einen Server von CoGether (cogether.de, BA Entertainment) und wird per E-Mail an die Redaktion zugestellt. Zum Schutz vor Missbrauch speichern wir kurzzeitig einen anonymisierten Hashwert Deiner IP-Adresse. Es gibt keine automatische Einladung und kein Newsletter-Abo. Bewerbungen löschen wir spätestens sechs Monate nach Abschluss, wenn es nicht zu einem Gespräch kommt. Bitte gib keine sensiblen Angaben (zum Beispiel Gesundheitsdaten) und keine Daten Dritter an.</p>
<h2>Externe Links und Einbettungen</h2><p>Links zu Spotify, YouTube, Instagram und TikTok führen auf fremde Seiten; erst beim Aufruf gelten deren Datenschutzbestimmungen. Player werden nur nach Deinem Klick geladen.</p>
<h2>Deine Rechte</h2><p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch sowie das Recht, eine erteilte Einwilligung jederzeit zu widerrufen und Dich bei einer Aufsichtsbehörde zu beschweren. Schreib dafür an <a href="mailto:info@cogether.de">info@cogether.de</a>.</p></div></div></section>`,
}));
write('404.html', layout({ title: 'Seite nicht gefunden | Sind hier alle verrückt?', desc: 'Seite nicht gefunden.', url: '/404.html', noindex: true,
  body: `<div class="page-h"><div class="wrap"><p class="eyebrow">404</p><h1>Hier ist nichts.</h1><p>Die Seite gibt es nicht (mehr). <a class="tl" href="/">Zur Startseite</a></p></div></div>` }));

// ---------- Technik
const urls = ['/', '/folgen/', '/ueber/', '/gast-werden/', '/kontakt/', '/impressum/', '/datenschutz/'].concat(episodes.map((e) => `/folgen/${e.slug}/`));
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => { const ep = episodes.find((e) => u === `/folgen/${e.slug}/`); return `<url><loc>${SITE}${u}</loc><lastmod>${ep ? ep.date : BUILD}</lastmod></url>`; }).join('\n')}\n</urlset>\n`);
write('robots.txt', `# Oeffentliche Inhalte sind fuer Suche und KI-Suche erreichbar. Bewerbungsdaten liegen nicht auf dieser Domain.\n# Suche/Zitat (laut offizieller Doku, Stand 12.12.2026): Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot\n# Nutzerausgeloeste Abrufe: ChatGPT-User, Perplexity-User, Claude-User\n# Training/Kontroll-Token: GPTBot, Google-Extended, ClaudeBot -> aktuell erlaubt (bestehende Freigabe zur Datennutzung)\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
write('CNAME', 'sindhieralleverrueckt.de\n');
write('favicon.svg', FAV);
write('.nojekyll', '');
write('llms.txt', ['# Sind hier alle verrückt?','','> Deutschsprachiger Podcast von Sven und Angie über Muster und Selbstführung, Beziehungen und die Regeln, nach denen wir leben. Neue Folge jeden Donnerstag um 18 Uhr. Eigenständige Podcast-Marke, getrennt von CoGether.','','## Hören und Ansehen','- Spotify: '+SHOW.spotify,'- YouTube: '+SHOW.youtube,'- RSS-Feed: '+SHOW.feed,'- Frühere Folgen (Border Allein): '+SHOW.archiv,'','## Folgen',...episodes.map((e)=>'- ['+e.title+']('+SITE+'/folgen/'+e.slug+'/): '+(e.intro||'')+' ('+e.date+(e.durationSec?', '+fmtDur(e.durationSec):'')+')'),'','## Seiten','- [Alle Folgen]('+SITE+'/folgen/)','- [Über uns]('+SITE+'/ueber/)','- [Gast werden]('+SITE+'/gast-werden/)','- [Kontakt und Korrekturen]('+SITE+'/kontakt/)','','## Redaktionelle Standards','Belegt: Tatsachenaussagen mit Quelle und Datum unter jeder Folge. Gekennzeichnet: Erlebtes und Meinung sind als solche benannt. Korrigiert: Korrekturen erscheinen mit Datum auf der Folgenseite.','','Stand: '+BUILD,''].join('\n'));
console.log('gebaut:', urls.length, 'Seiten,', episodes.length, 'Folgen');
