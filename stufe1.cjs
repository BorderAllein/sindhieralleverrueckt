// Ausbaustufe 1 (Konzept vom 27.12.2026): Momente "Sie sagt, er sagt", "Hier anfangen", Folgen-Zusätze.
// Zitate stammen aus den Aufnahmen. Keine erfundenen Stimmen.
const EP_DATE = '2026-12-31'; // Folge, aus der die Momente stammen; Link erscheint, sobald sie online ist

const MOMENTE = [
  { slug: 'ruhe', foto: '/assets/wir/sven-fenster.webp', pos: '62% 30%', hook: 'Einer von uns beiden hält sie kaum aus. Und nennt das auch noch Stillstand.', name: 'Ruhe', clip: ['sucher', 'Der Sucher', 'Sven über das ewige Weitersuchen'],
    frage: 'Warum halte ich Ruhe nicht aus?', thema: 'muster',
    titel: 'Ruhe nicht aushalten: Sie sagt, er sagt',
    desc: 'Für den einen ist Ruhe Stillstand, die andere hat sie längst gefunden. Sven und Angie erzählen, wie verschieden sie Ruhe erleben.',
    szene: 'Zum Jahresende sitzen wir zusammen und schauen zurück. Viel ist geklärt, eigentlich könnte Ruhe einkehren. Genau da wird es schwierig.',
    angie: ['Kehrt vielleicht Ruhe ein, und Du nimmst sie nicht wahr?', 'Dank dir weiß ich aber mittlerweile, dass ich ganz viel Ruhe schon in mir habe.'],
    sven: ['Ich unterscheide Ruhe von Stille. Ruhe finde ich nicht.', 'Wenn irgendwo Ruhe einkehrt, dann habe ich sofort das Gefühl, ich muss etwas tun.'],
    daraus: 'Angie ist aufgefallen, dass Sven Ruhe mit Stillstand verbindet. Stille beim Spazierengehen kann er inzwischen genießen. Ruhe bleibt seine offene Baustelle.' },
  { slug: 'ordnung', foto: '/assets/wir/angie-sofa.webp', pos: '50% 18%', hook: 'Er serviert stolz das Frühstück. Sie fragt: „Hast Du auch gelüftet?“', name: 'Ordnung', clip: ['mitte', 'Deine Mitte', 'Angie darüber, warum die Ruhe fehlt'],
    frage: 'Was tun, wenn die Routinen des Partners zum Streit führen?', thema: 'beziehungen',
    titel: 'Streit um Ordnung: Sie sagt, er sagt',
    desc: 'Ihre Abläufe geben ihr Halt, für ihn klingen sie nach Regeln. Sven und Angie über Ordnung, Routinen und Zusammenleben.',
    szene: 'Er hat Frühstück gemacht und ist stolz darauf. Ihre erste Frage: Hast Du auch gelüftet? Zwei Menschen, ein Morgen, zwei völlig verschiedene Erlebnisse.',
    angie: ['Ich darf Ordnung lieben. Ich darf meinen Ablauf lieben.'],
    sven: ['Ich habe natürlich ein großes Problem damit gehabt und teilweise immer noch, dass hier Regeln herrschen.'],
    daraus: 'Angie hat sich ihren Ablauf hart erarbeitet, mit ihm kommt sie zur Ruhe. Sven lernt, dass eine vergessene Kleinigkeit diesen Ablauf stört, und dass sein Ärger auch mit seinem Ego zu tun hat.' },
  { slug: 'glueck', foto: '/assets/wir/angie-abendlicht.webp', pos: '50% 22%', hook: 'Er sagt: „Ich bin nicht auf der Welt, um dich glücklich zu machen.“ Darf man das sagen?', name: 'Glück', clip: ['glueck', 'Dein Glück', 'Was wir uns in der Partnerschaft schulden'],
    frage: 'Ist mein Partner dafür da, mich glücklich zu machen?', thema: 'beziehungen',
    titel: 'Wer macht wen glücklich? Sie sagt, er sagt',
    desc: 'Er sagt: Dein Glück hängt nicht an mir. Sie freut sich trotzdem, wenn sie ihn glücklich machen darf. Zwei Sichtweisen.',
    szene: 'Am Ende eines langen Gesprächs über Grenzen kommt die Frage, was wir uns in der Partnerschaft eigentlich schulden.',
    angie: ['Ich freue mich, wenn ich den anderen auch glücklich machen darf.'],
    sven: ['Dein Glück hängt nicht an mir und umgekehrt.', 'Ich bin nicht auf der Welt, um dich glücklich zu machen.'],
    daraus: 'Wir sind uns näher, als es klingt: Jeder sorgt zuerst für sich. Und dann darf man sich freuen, wenn es dem anderen mit einem gut geht.' },
  { slug: 'eisschuessel', foto: '/assets/img/hosts-hero.webp', pos: '50% 30%', hook: 'Kurz vor Mitternacht fehlt in der Spülmaschine genau ein Teil.', name: 'Die Eisschüssel', clip: ['eisschuessel', 'Die Eisschüssel', 'Angie erzählt, was kurz vor Mitternacht passiert ist'],
    frage: 'Warum streiten Paare über Kleinigkeiten?', thema: 'beziehungen',
    titel: 'Streit um Kleinigkeiten: die Eisschüssel',
    desc: 'Kurz vor Mitternacht, eine Schüssel Eis und eine Spülmaschine. Sven und Angie erzählen denselben Abend verschieden.',
    szene: 'Kurz vor Mitternacht. Er liegt im Bett und isst Eis. Sie sitzt daneben und wartet, denn die Spülmaschine soll noch laufen, und darin fehlt genau ein Teil: seine Schüssel.',
    angie: ['Eine Eisschüssel hat nichts in meinem Schlafzimmer verloren.', 'Das geht in meiner Welt nicht.'],
    sven: ['Aber es ist doch ein Nachttisch.'],
    daraus: 'Klingt nach Kleinkram. Es ist aber der Punkt, an dem ihre Mitte auf seine Mitte trifft. Darüber haben wir geredet, statt recht zu behalten.' },
];

// Kurzantwort je Folge (drei Sätze)
const KURZ = {
  'einsam-an-weihnachten-obwohl-alle-da-sind': 'Einsam kann man auch am vollen Tisch sein, etwa wenn das, was einem wichtig ist, bei niemandem ankommt. In der Familie rutschen viele schnell wieder in alte Rollen, und ein Abend allein kann sich dann wie Frieden anfühlen. Eine Frage hilft: Was würdest Du für einen Menschen tun, den Du liebst, und was davon kannst Du heute für Dich tun?',
  'wann-faengst-du-an-dein-eigenes-leben-zu': 'Vieles halten wir fest, obwohl es uns längst festhält: Beziehungen, Dinge, alte Namen. Sven erzählt, was er losgelassen hat, von der Leere nach dem ersten Marathon bis zum Abschied von „Border Allein“. Das Gleichnis vom Floß stellt die Frage, ob Du noch trägst, was Dich einmal getragen hat.',
  'nochmal-adios-ni-mucho-menos-mis-amigos': 'Aus „Border Allein“ wird „Sind hier alle verrückt?“. Der alte Name ist für Sven zu eng geworden, denn er will auch über Politik, Gesellschaft und Beziehungen sprechen. Die früheren Folgen bleiben erreichbar.',
};

const css = `<style>
.stimmen{display:grid;grid-template-columns:1fr 1fr;gap:1.4rem;margin:2rem 0}
.stimme{background:var(--card);border-top:4px solid var(--yel);padding:1.6rem}.stimme.a{border-top-color:var(--mag)}
.stimme h2{font-size:1.5rem;margin:0 0 1rem}.stimme blockquote{margin:0 0 1rem;font-size:1.15rem;line-height:1.55}
.mclip{max-width:300px;margin:2rem 0}.mclip video{width:100%;aspect-ratio:9/16;background:var(--card);display:block}
.kurz{border-left:4px solid var(--yel);padding:.2rem 0 .2rem 1.2rem;margin:0 0 2.2rem;font-size:1.15rem;line-height:1.6}
.kurz b{display:block;font:700 .8rem/1 Oswald,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--yel);margin-bottom:.6rem}
.vid{margin:0 0 2.2rem}.vid button{width:100%;aspect-ratio:16/9;background:var(--card);border:1px solid var(--line);color:var(--chalk);font:700 1.1rem Inter,sans-serif;cursor:pointer}.vid button:hover{border-color:var(--yel)}.vid iframe{width:100%;aspect-ratio:16/9;border:0;display:block}.vid p{color:var(--mute);font-size:.9rem;margin:.6rem 0 0}
.mlist{display:grid;grid-template-columns:repeat(2,1fr);gap:1.4rem}.mlist a{background:var(--card);border:1px solid var(--line);padding:1.6rem;text-decoration:none;display:block}.mlist a:hover{border-color:var(--yel)}.mlist b{display:block;font:700 1.35rem/1.2 Oswald,sans-serif;text-transform:uppercase;margin-bottom:.5rem}.mlist span{color:#d6d1c5}
.mk{display:grid;grid-template-columns:repeat(auto-fit,minmax(245px,1fr));gap:1.2rem;margin-top:1.6rem}
.mk a{position:relative;isolation:isolate;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;min-height:420px;padding:1.5rem;text-decoration:none;border:1px solid var(--line);background:#100f0d;transition:transform .4s cubic-bezier(.2,.8,.2,1),box-shadow .4s,border-color .3s}
.mk img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;filter:grayscale(1) brightness(.62);transition:transform .9s cubic-bezier(.2,.8,.2,1),filter .5s}
.mk a:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,transparent 30%,rgba(16,15,13,.82) 62%,#100f0d)}
.mk i{position:absolute;right:1rem;top:.6rem;font:700 5rem/1 Oswald,sans-serif;font-style:normal;color:transparent;-webkit-text-stroke:2px var(--yel);animation:wackel 3.2s ease-in-out infinite}
.mk a:nth-child(2) i{animation-delay:.8s}.mk a:nth-child(3) i{animation-delay:1.6s}.mk a:nth-child(4) i{animation-delay:2.4s}
@keyframes wackel{0%,70%,100%{transform:none}76%{transform:rotate(-13deg) scale(1.12)}84%{transform:rotate(11deg) scale(1.12)}92%{transform:rotate(-5deg)}}
.mk .nr{font:700 .75rem/1 Oswald,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--mag);margin-bottom:.5rem}
.mk b{font:700 2.1rem/1.05 Oswald,sans-serif;text-transform:uppercase;margin-bottom:.6rem}.mk .hk{color:#e8e3d7;line-height:1.5;min-height:4.5em}
.mk .go{align-self:flex-start;margin-top:1.1rem;background:var(--yel);color:var(--ink);font:700 .95rem/1 Oswald,sans-serif;text-transform:uppercase;letter-spacing:.06em;padding:.75rem 1.1rem}
.mk .go em{display:inline-block;font-style:normal;margin-left:.4rem;animation:stups 1.4s ease-in-out infinite}@keyframes stups{50%{transform:translateX(6px)}}
.js .mk a.rev.in:hover,.mk a:hover,.mk a:focus-visible{transform:translateY(-10px);border-color:var(--yel);box-shadow:0 22px 44px rgba(0,0,0,.55)}.mk a:hover img,.mk a:focus-visible img{filter:none;transform:scale(1.08)}
@media(hover:none){.mk img{filter:brightness(.75)}}
@media(prefers-reduced-motion:reduce){.mk i,.mk .go em{animation:none}}
@media(max-width:700px){.stimmen,.mlist{grid-template-columns:1fr}.mk a{min-height:380px}}
</style>`;

const crisis = '<p class="note">Was wir erzählen, ist unser eigenes Erleben und ersetzt keine Therapie. Wenn es Dir gerade schlecht geht, erreichst Du die TelefonSeelsorge kostenfrei unter 0800 111 0 111.</p>';

function crumbs(SITE, list) {
  return { '@type': 'BreadcrumbList', itemListElement: list.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })) };
}

const mList = (skip) => `<div class="mk">${MOMENTE.map((m, i) => (m.slug === skip ? '' : `<a href="/sie-sagt-er-sagt/${m.slug}/"><img src="${m.foto}" style="object-position:${m.pos}" alt="" loading="lazy"><i aria-hidden="true">?</i><span class="nr">Moment ${i + 1} von ${MOMENTE.length}</span><b>${m.name}</b><span class="hk">${m.hook}</span><span class="go">Aufdecken <em aria-hidden="true">→</em></span></a>`)).join('')}</div>`;

// Video lädt erst nach Klick
function video(e, esc) {
  const id = (String(e.youtube || '').match(/(?:v=|youtu\.be\/)([\w-]{11})/) || [])[1];
  if (!id) return '';
  return `${css}<div class="vid" data-yt="${id}" data-title="${esc(e.title)}"><button type="button">▶ Folge als Video ansehen</button><p>Mit Klick lädst Du den Player von YouTube. Dabei werden Daten an Google übertragen.</p></div><script>(function(){var v=document.querySelector('.vid');if(!v)return;v.querySelector('button').addEventListener('click',function(){var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+v.getAttribute('data-yt')+'?autoplay=1';f.title=v.getAttribute('data-title');f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;v.innerHTML='';v.appendChild(f)})})();</script>`;
}

const kurz = (e) => (KURZ[e.slug] || e.kurz ? `${css}<div class="kurz"><b>Kurz gesagt</b>${KURZ[e.slug] || e.kurz}</div>` : '');

// Collage-Bilder für "Hier anfangen"
const bild = (cls, name, alt, w, h, eager) => `<figure class="${cls}"><img src="/assets/wir/${name}.webp" alt="${alt}" width="${w}" height="${h}"${eager ? '' : ' loading="lazy"'}></figure>`;

const hcss = `<style>
.hx{display:grid;grid-template-columns:1fr 1fr;gap:3.5rem;align-items:center}
.hh{position:relative;overflow:hidden;background:#100f0d;min-height:640px;display:flex;align-items:center}
.hh .wrap{width:100%;position:relative;z-index:2}.hh-photo{position:absolute;top:0;bottom:0;right:0;width:66%;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 26%);mask-image:linear-gradient(90deg,transparent 0,#000 26%)}
.hh-photo img{width:100%;height:100%;object-fit:cover;object-position:50% 20%}
.hh-copy{max-width:460px;padding:3rem 0}.hh h1{font-size:clamp(3.4rem,9vw,7rem);line-height:.98;margin:.4rem 0 1.4rem}
.hh h1 span{display:block;animation:rv .8s cubic-bezier(.2,.8,.2,1) both}.hh h1 span+span{color:var(--yel);animation-delay:.14s}
.hh-copy>p{color:#e8e3d7;font-size:1.15rem}.hh-cta{display:flex;flex-wrap:wrap;gap:.9rem}
@media(max-width:860px){.hh{display:block;min-height:0}.hh-photo{position:relative;width:auto;height:min(68vw,460px);-webkit-mask-image:linear-gradient(180deg,#000 65%,transparent);mask-image:linear-gradient(180deg,#000 65%,transparent)}.hh-copy{padding:0 0 2.2rem;margin-top:-1.4rem;position:relative}.hh-cta .btn{width:100%}}
@media(prefers-reduced-motion:reduce){.hh h1 span{animation:none!important}}.hx p,.wer p,.gem p{color:#e4dfd3}.hx .big{font-size:1.3rem;line-height:1.55;color:var(--chalk)}
.col figure,.gal figure{margin:0;overflow:hidden;box-shadow:0 18px 40px rgba(0,0,0,.45)}
.col img,.gal img{width:100%;height:100%;object-fit:cover;display:block}
.col{display:grid;grid-template-columns:repeat(12,1fr);grid-template-rows:repeat(12,44px);position:relative}
.c1{grid-area:1/1/10/8;border-bottom:4px solid var(--mag)}.c2{grid-area:4/7/13/13;border-top:4px solid var(--yel);position:relative;z-index:2}
.wer{display:grid;grid-template-columns:1fr 1fr;gap:3.5rem;align-items:center}.wer.r .col{order:2}
.wer .col{grid-template-rows:repeat(12,48px)}
.wer .g{grid-area:1/1/11/9}.wer .k{grid-area:6/8/13/13;position:relative;z-index:2;border:6px solid var(--bg,#111);border-color:var(--ink)}
.wer.r .g{grid-area:1/5/11/13}.wer.r .k{grid-area:6/1/13/6}
.wer .zit{font-size:1.2rem;color:var(--chalk);border-left:3px solid var(--mag);padding-left:1rem;margin:1.6rem 0}.wer.r .zit{border-color:var(--yel)}
.gem{display:grid;grid-template-columns:repeat(3,1fr);gap:1.4rem;margin-top:2rem}.gem>div{background:var(--card);border-top:4px solid var(--yel);padding:1.6rem}.gem h3{margin:0 0 .8rem;color:var(--yel)}
@media(max-width:860px){.hx,.wer{grid-template-columns:1fr;gap:2rem}.wer.r .col{order:0}.gem{grid-template-columns:1fr}.col,.wer .col{grid-template-rows:repeat(12,8vw)}}
</style>`;

function hier(start, esc) {
  return `${css}${hcss}
<div class="hh"><div class="hh-photo"><img src="/assets/img/hosts-hero.webp" alt="Angie und Sven an ihren Podcast-Mikrofonen" width="1100" height="666" fetchpriority="high"></div><div class="wrap"><div class="hh-copy"><p class="eyebrow">Neu hier?<span class="eq" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b></span></p><h1><span>Hier</span><span>anfangen</span></h1><p>Zwei Stimmen, zwei Köpfe, ein Küchentisch voller Fragen. Schön, dass Du da bist.</p><p class="hh-cta"><a class="btn" href="#einstieg">Womit starten?</a> <a class="btn ghost" href="#wir">Wer wir sind</a></p></div></div></div>
<section id="wir"><div class="wrap hx"><div><p class="eyebrow">Wir zwei</p><h2 class="h2">Sven und Angie</h2>
<p class="big">Wir sind Sven und Angie. Kennengelernt haben wir uns über das Podcasten. Heute coachen wir zusammen, leben zusammen, lieben und streiten zusammen.</p>
<p>Wir reden über Muster, Beziehungen und die Regeln, nach denen wir leben. Wir sind oft verschiedener Meinung und sprechen aus eigenem Erleben. Neue Folge jeden Donnerstag um 18 Uhr.</p>
</div>
<div class="col">${bild('c1', 'angie-mikro', 'Angie mit Kopfhörern am Podcast-Mikrofon', 375, 490)}${bild('c2', 'sven-anzug', 'Sven im dunklen Anzug vor einer Glasfassade', 1086, 1448)}</div></div></section>
<section class="alt"><div class="wrap wer"><div class="col">${bild('g', 'angie-abendlicht', 'Angie lächelt im warmen Abendlicht', 362, 493)}${bild('k', 'angie-sofa', 'Angie mit einer Tasse auf dem Sofa', 421, 530)}</div>
<div><p class="eyebrow">Sie</p><h2 class="h2">Angie</h2>
<p>Ich weiß, wie es ist, sich jahrelang zu fragen, warum man nicht einfach so funktioniert wie andere. Gedankenchaos, Überforderung, das Gefühl, zu viel wahrzunehmen.</p>
<p>Ich liebe Ordnung, weil ich mir meinen Ablauf hart erarbeitet habe. Ich brauche Stille, gern mit Räucherstäbchen. Und ich sage, wenn ich etwas anders sehe.</p>
<p class="zit">„Du bist nicht zu viel. Vielleicht war nur zu lange zu wenig Platz für Dich.“</p>
<p>Mehr von mir hörst Du in meinem Podcast <a href="https://gedankenkotze.de/" rel="noopener">Gedankenkotze</a>. Bei CoGether bin ich Wegbegleiterin und Mentorin.</p></div></div></section>
<section><div class="wrap wer r"><div class="col">${bild('g', 'sven-fenster', 'Sven im Sessel am Fenster über der Stadt', 1100, 825)}${bild('k', 'sven-telefon', 'Sven telefoniert auf der Rückbank eines Wagens', 1086, 1448)}</div>
<div><p class="eyebrow">Er</p><h2 class="h2">Sven</h2>
<p>Ich war lange ein Suchender. Immer weiter, immer noch etwas anpacken, bloß kein Stillstand. Ruhe habe ich nicht gekannt, und wenn sie doch mal da war, habe ich sie für ein Problem gehalten.</p>
<p>Ich rede direkt, brauche Logik und will wissen, warum wir tun, was wir tun. Ich bin Vater, Gründer von CoGether und systemischer Coach.</p>
<p class="zit">„Dein Glück hängt nicht an mir und umgekehrt. Machen uns gemeinsam aber glücklich.“</p>
<p>Angefangen hat alles mit <a href="https://borderallein.de/" rel="noopener">Border Allein</a>, wo ich offen über Borderline, Beziehungen und Selbstführung gesprochen habe.</p></div></div></section>
<section class="alt"><div class="wrap"><p class="eyebrow">Wir zwei</p><h2 class="h2">Was Dich bei uns erwartet</h2>
<div class="gem"><div><h3>Zwei Wahrnehmungen</h3><p>Derselbe Morgen, derselbe Abend, zwei Erlebnisse. Beides darf nebeneinander stehen, ohne dass einer gewinnen muss.</p></div>
<div><h3>Echter Alltag</h3><p>Ordnung, Ruhe, Glück und eine Eisschüssel im Schlafzimmer. Was nach Kleinkram klingt, ist oft das eigentliche Thema.</p></div>
<div><h3>Klare Kennzeichnung</h3><p>Erlebtes und Meinung sagen wir als solche. Tatsachen belegen wir mit Quellen. Ein Ersatz für Therapie sind wir nicht.</p></div></div>
<p style="margin-top:1.8rem"><a class="tl" href="/ueber/">Unsere ganze Geschichte →</a></p></div></section>
<section id="einstieg"><div class="wrap"><h2 class="h2">Drei Folgen zum Einstieg</h2><div class="mlist">${start.map((e) => `<a href="/folgen/${e.slug}/"><b>${esc(e.title)}</b><span>${esc((e.intro || '').slice(0, 140))}</span></a>`).join('')}</div></div></section>
<section class="alt"><div class="wrap"><h2 class="h2">Lieber erst ein kurzer Moment?</h2>${mList()}</div></section>`;
}

function pages({ layout, write, esc, SITE, episodes }) {
  const src = episodes.find((e) => e.date === EP_DATE);
  write('sie-sagt-er-sagt/index.html', layout({
    title: 'Sie sagt, er sagt: ein Moment, zwei Sichtweisen', url: '/sie-sagt-er-sagt/', cur: '/sie-sagt-er-sagt/',
    desc: 'Sven und Angie erleben denselben Moment und erzählen ihn verschieden: Ruhe, Ordnung, Glück und eine Eisschüssel.',
    ld: { '@context': 'https://schema.org', '@graph': [crumbs(SITE, [['Start', '/'], ['Sie sagt, er sagt', '/sie-sagt-er-sagt/']])] },
    body: `${css}<div class="page-h"><div class="wrap"><p class="eyebrow">Zwei Wahrnehmungen</p><h1>Sie sagt. Er sagt.</h1><p>Wir sitzen am selben Tisch und erleben trotzdem zwei verschiedene Abende. Hier steht beides nebeneinander. Deck eine Karte auf.</p></div></div><section><div class="wrap">${mList()}</div></section>`,
  }));
  for (const m of MOMENTE) {
    const url = `/sie-sagt-er-sagt/${m.slug}/`;
    const q = (list) => list.map((z) => `<blockquote>„${z}“</blockquote>`).join('');
    write(`sie-sagt-er-sagt/${m.slug}/index.html`, layout({
      title: `${m.titel} | Sven und Angie`, desc: m.desc, url, cur: '/sie-sagt-er-sagt/',
      ld: { '@context': 'https://schema.org', '@graph': [crumbs(SITE, [['Start', '/'], ['Sie sagt, er sagt', '/sie-sagt-er-sagt/'], [m.name, url]])] },
      body: `${css}<div class="page-h"><div class="wrap"><p class="eyebrow">Sie sagt. Er sagt: ${m.name}</p><h1>${m.frage}</h1><p>${m.szene}</p></div></div>
<section style="padding-top:1rem"><div class="wrap" style="max-width:900px"><div class="stimmen"><div class="stimme a"><h2>Angie sagt</h2>${q(m.angie)}</div><div class="stimme"><h2>Sven sagt</h2>${q(m.sven)}</div></div>
<div class="prose"><h2>Was wir daraus machen</h2><p>${m.daraus}</p>
${m.clip ? `<div class="mclip"><video controls playsinline preload="none" poster="/assets/clips/${m.clip[0]}.jpg" aria-label="${m.clip[1]}: ${m.clip[2]}"><source src="/assets/clips/${m.clip[0]}.mp4" type="video/mp4"></video><p>${m.clip[2]}</p></div>` : ''}
<p>${src ? `Aus der Folge <a href="/folgen/${src.slug}/">${esc(src.title)}</a>` : 'Aus unserer ersten gemeinsamen Folge, sie erscheint am 31. Dezember um 18 Uhr.'}</p>${crisis}</div></div></section>
<section class="alt"><div class="wrap"><h2 class="h2">Weitere Momente</h2>${mList(m.slug)}</div></section>`,
    }));
  }
  const start = episodes.slice(0, 3);
  write('hier-anfangen/index.html', layout({
    title: 'Hier anfangen | Sind hier alle verrückt?', url: '/hier-anfangen/', cur: '/hier-anfangen/',
    desc: 'Neu hier? Wer Sven und Angie sind, worüber der Podcast spricht und welche Folgen und Momente sich zum Einstieg eignen.',
    ld: { '@context': 'https://schema.org', '@graph': [crumbs(SITE, [['Start', '/'], ['Hier anfangen', '/hier-anfangen/']])] },
    body: hier(start, esc),
  }));
}

const urls = ['/hier-anfangen/', '/sie-sagt-er-sagt/'].concat(MOMENTE.map((m) => `/sie-sagt-er-sagt/${m.slug}/`));

module.exports = { pages, video, kurz, urls, MOMENTE };
