// Ausbaustufe 1 (Konzept vom 27.12.2026): Momente "Sie sagt, er sagt", "Hier anfangen", Folgen-Zusätze.
// Zitate stammen aus den Aufnahmen. Keine erfundenen Stimmen.
const EP_DATE = '2026-12-31'; // Folge, aus der die Momente stammen; Link erscheint, sobald sie online ist

const MOMENTE = [
  { slug: 'ruhe', name: 'Ruhe', clip: ['sucher', 'Der Sucher', 'Sven über das ewige Weitersuchen'],
    frage: 'Warum halte ich Ruhe nicht aus?', thema: 'muster',
    titel: 'Ruhe nicht aushalten: Sie sagt, er sagt',
    desc: 'Für den einen ist Ruhe Stillstand, die andere hat sie längst gefunden. Sven und Angie erzählen, wie verschieden sie Ruhe erleben.',
    szene: 'Zum Jahresende sitzen wir zusammen und schauen zurück. Viel ist geklärt, eigentlich könnte Ruhe einkehren. Genau da wird es schwierig.',
    angie: ['Kehrt vielleicht Ruhe ein, und Du nimmst sie nicht wahr?', 'Dank dir weiß ich aber mittlerweile, dass ich ganz viel Ruhe schon in mir habe.'],
    sven: ['Ich unterscheide Ruhe von Stille. Ruhe finde ich nicht.', 'Wenn irgendwo Ruhe einkehrt, dann habe ich sofort das Gefühl, ich muss etwas tun.'],
    daraus: 'Angie ist aufgefallen, dass Sven Ruhe mit Stillstand verbindet. Stille beim Spazierengehen kann er inzwischen genießen. Ruhe bleibt seine offene Baustelle.' },
  { slug: 'ordnung', name: 'Ordnung', clip: ['mitte', 'Deine Mitte', 'Angie darüber, warum die Ruhe fehlt'],
    frage: 'Was tun, wenn die Routinen des Partners zum Streit führen?', thema: 'beziehungen',
    titel: 'Streit um Ordnung: Sie sagt, er sagt',
    desc: 'Ihre Abläufe geben ihr Halt, für ihn klingen sie nach Regeln. Sven und Angie über Ordnung, Routinen und Zusammenleben.',
    szene: 'Er hat Frühstück gemacht und ist stolz darauf. Ihre erste Frage: Hast Du auch gelüftet? Zwei Menschen, ein Morgen, zwei völlig verschiedene Erlebnisse.',
    angie: ['Ich darf Ordnung lieben. Ich darf meinen Ablauf lieben.'],
    sven: ['Ich habe natürlich ein großes Problem damit gehabt und teilweise immer noch, dass hier Regeln herrschen.'],
    daraus: 'Angie hat sich ihren Ablauf hart erarbeitet, mit ihm kommt sie zur Ruhe. Sven lernt, dass eine vergessene Kleinigkeit diesen Ablauf stört, und dass sein Ärger auch mit seinem Ego zu tun hat.' },
  { slug: 'glueck', name: 'Glück', clip: ['glueck', 'Dein Glück', 'Was wir uns in der Partnerschaft schulden'],
    frage: 'Ist mein Partner dafür da, mich glücklich zu machen?', thema: 'beziehungen',
    titel: 'Wer macht wen glücklich? Sie sagt, er sagt',
    desc: 'Er sagt: Dein Glück hängt nicht an mir. Sie freut sich trotzdem, wenn sie ihn glücklich machen darf. Zwei Sichtweisen.',
    szene: 'Am Ende eines langen Gesprächs über Grenzen kommt die Frage, was wir uns in der Partnerschaft eigentlich schulden.',
    angie: ['Ich freue mich, wenn ich den anderen auch glücklich machen darf.'],
    sven: ['Dein Glück hängt nicht an mir und umgekehrt.', 'Ich bin nicht auf der Welt, um dich glücklich zu machen.'],
    daraus: 'Wir sind uns näher, als es klingt: Jeder sorgt zuerst für sich. Und dann darf man sich freuen, wenn es dem anderen mit einem gut geht.' },
  { slug: 'eisschuessel', name: 'Die Eisschüssel', clip: null,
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
@media(max-width:700px){.stimmen,.mlist{grid-template-columns:1fr}}
</style>`;

const crisis = '<p class="note">Was wir erzählen, ist unser eigenes Erleben und ersetzt keine Therapie. Wenn es Dir gerade schlecht geht, erreichst Du die TelefonSeelsorge kostenfrei unter 0800 111 0 111.</p>';

function crumbs(SITE, list) {
  return { '@type': 'BreadcrumbList', itemListElement: list.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })) };
}

const mList = () => `<div class="mlist">${MOMENTE.map((m) => `<a href="/sie-sagt-er-sagt/${m.slug}/"><b>${m.name}</b><span>${m.frage}</span></a>`).join('')}</div>`;

// Video lädt erst nach Klick
function video(e, esc) {
  const id = (String(e.youtube || '').match(/(?:v=|youtu\.be\/)([\w-]{11})/) || [])[1];
  if (!id) return '';
  return `${css}<div class="vid" data-yt="${id}" data-title="${esc(e.title)}"><button type="button">▶ Folge als Video ansehen</button><p>Mit Klick lädst Du den Player von YouTube. Dabei werden Daten an Google übertragen.</p></div><script>(function(){var v=document.querySelector('.vid');if(!v)return;v.querySelector('button').addEventListener('click',function(){var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+v.getAttribute('data-yt')+'?autoplay=1';f.title=v.getAttribute('data-title');f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;v.innerHTML='';v.appendChild(f)})})();</script>`;
}

const kurz = (e) => (KURZ[e.slug] || e.kurz ? `${css}<div class="kurz"><b>Kurz gesagt</b>${KURZ[e.slug] || e.kurz}</div>` : '');

function pages({ layout, write, esc, SITE, episodes }) {
  const src = episodes.find((e) => e.date === EP_DATE);
  write('sie-sagt-er-sagt/index.html', layout({
    title: 'Sie sagt, er sagt: ein Moment, zwei Sichtweisen', url: '/sie-sagt-er-sagt/', cur: '/sie-sagt-er-sagt/',
    desc: 'Sven und Angie erleben denselben Moment und erzählen ihn verschieden: Ruhe, Ordnung, Glück und eine Eisschüssel.',
    ld: { '@context': 'https://schema.org', '@graph': [crumbs(SITE, [['Start', '/'], ['Sie sagt, er sagt', '/sie-sagt-er-sagt/']])] },
    body: `${css}<div class="page-h"><div class="wrap"><p class="eyebrow">Zwei Wahrnehmungen</p><h1>Sie sagt. Er sagt.</h1><p>Wir sitzen am selben Tisch und erleben trotzdem zwei verschiedene Abende. Hier steht beides nebeneinander.</p></div></div><section><div class="wrap">${mList()}</div></section>`,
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
<section class="alt"><div class="wrap"><h2 class="h2">Weitere Momente</h2><div class="mlist">${MOMENTE.filter((x) => x.slug !== m.slug).map((x) => `<a href="/sie-sagt-er-sagt/${x.slug}/"><b>${x.name}</b><span>${x.frage}</span></a>`).join('')}</div></div></section>`,
    }));
  }
  const start = episodes.slice(0, 3);
  write('hier-anfangen/index.html', layout({
    title: 'Hier anfangen | Sind hier alle verrückt?', url: '/hier-anfangen/', cur: '/hier-anfangen/',
    desc: 'Neu hier? Wer Sven und Angie sind, worüber der Podcast spricht und welche Folgen und Momente sich zum Einstieg eignen.',
    ld: { '@context': 'https://schema.org', '@graph': [crumbs(SITE, [['Start', '/'], ['Hier anfangen', '/hier-anfangen/']])] },
    body: `${css}<div class="page-h"><div class="wrap"><p class="eyebrow">Neu hier?</p><h1>Hier anfangen</h1><p>Wir sind Sven und Angie. Wir reden über Muster, Beziehungen und die Regeln, nach denen wir leben. Wir sind oft verschiedener Meinung und sprechen aus eigenem Erleben. Neue Folge jeden Donnerstag um 18 Uhr.</p><p><a class="tl" href="/ueber/">Unsere Geschichte</a></p></div></div>
<section><div class="wrap"><h2 class="h2">Drei Folgen zum Einstieg</h2><div class="mlist">${start.map((e) => `<a href="/folgen/${e.slug}/"><b>${esc(e.title)}</b><span>${esc((e.intro || '').slice(0, 140))}</span></a>`).join('')}</div></div></section>
<section class="alt"><div class="wrap"><h2 class="h2">Lieber erst ein kurzer Moment?</h2>${mList()}</div></section>`,
  }));
}

const urls = ['/hier-anfangen/', '/sie-sagt-er-sagt/'].concat(MOMENTE.map((m) => `/sie-sagt-er-sagt/${m.slug}/`));

module.exports = { pages, video, kurz, urls, MOMENTE };
