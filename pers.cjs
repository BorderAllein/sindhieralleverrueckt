// Persönliche Inhalte: Über uns und die Magazin-Abschnitte der Startseite
const CG = 'https://cogether.de/coaching/';
const CLIPS = [
  ['loslassen', 'Loslassen', 'Sven über den Auszug seines Sohnes', '0:28'],
  ['glueck', 'Dein Glück', 'Was wir uns in der Partnerschaft schulden', '0:29'],
  ['sucher', 'Der Sucher', 'Sven über das ewige Weitersuchen', '0:34'],
  ['mitte', 'Deine Mitte', 'Angie darüber, warum die Ruhe fehlt', '0:35'],
];
const PAARE = [
  ['Ruhe', 'Angie', 'Kehrt vielleicht Ruhe ein, und Du nimmst sie nicht wahr?', 'Sven', 'Ich unterscheide Ruhe von Stille. Ruhe finde ich nicht.'],
  ['Ordnung', 'Angie', 'Ich darf Ordnung lieben.', 'Sven', 'Ich habe ein großes Problem damit gehabt, dass hier Regeln herrschen.'],
  ['Glück', 'Sven', 'Dein Glück hängt nicht an mir und umgekehrt.', 'Angie', 'Ich freue mich, wenn ich den anderen auch glücklich machen darf.'],
];

const css = `<style>
.paare{display:grid;grid-template-columns:repeat(3,1fr);gap:1.4rem;margin-top:2.2rem}
.paar{background:var(--card);border:1px solid var(--line);border-top:4px solid var(--mag);padding:1.7rem 1.6rem}
.paar h3{margin:0 0 1.2rem;color:var(--yel)}.paar blockquote{margin:0 0 1.1rem;font-size:1.12rem;line-height:1.5;color:var(--chalk)}
.paar blockquote cite{display:block;font-style:normal;font:700 .8rem/1 Oswald,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--mute);margin-top:.55rem}
.clips{display:grid;grid-template-columns:repeat(4,1fr);gap:1.2rem;margin-top:2.2rem}
.clip video{width:100%;aspect-ratio:9/16;background:var(--card);display:block}.clip b{display:block;margin-top:.8rem;font:700 1.1rem/1.2 Oswald,sans-serif;text-transform:uppercase}.clip span{color:var(--mute);font-size:.95rem}
.story{max-width:760px}.story p,.kolumne p{color:#e4dfd3;margin:0 0 1.2rem}.story .big{font-size:1.35rem;line-height:1.55;color:var(--chalk)}
.wir{list-style:none;padding:0;margin:2rem 0;display:flex;flex-wrap:wrap;gap:.7rem}.wir li{border:1px solid var(--line);padding:.55rem 1.1rem;font:700 1rem/1 Oswald,sans-serif;text-transform:uppercase;color:var(--yel)}
.zwei{display:grid;grid-template-columns:1fr 1fr;gap:1.4rem}.zwei>div{background:var(--card);border-top:4px solid var(--yel);padding:2rem 1.8rem}.zwei h2{margin-top:0}.zwei p{color:#e4dfd3}.zwei .zit{font-size:1.2rem;color:var(--chalk);border-left:3px solid var(--mag);padding-left:1rem}
@media(max-width:980px){.paare{grid-template-columns:1fr}.clips{grid-template-columns:1fr 1fr}.zwei{grid-template-columns:1fr}}
</style>`;

const paare = `<section class="alt"><div class="wrap"><p class="eyebrow rev">Zwei Wahrnehmungen</p><h2 class="h2 rev">Sie sagt. Er sagt.</h2><p class="sub rev">Wir sitzen am selben Tisch und erleben trotzdem zwei verschiedene Abende.</p><div class="paare">${PAARE.map(([t, n1, z1, n2, z2]) => `<div class="paar rev"><h3>${t}</h3><blockquote>„${z1}“<cite>${n1}</cite></blockquote><blockquote>„${z2}“<cite>${n2}</cite></blockquote></div>`).join('')}</div></div></section>`;

const clips = `<section id="momente"><div class="wrap"><p class="eyebrow rev">Kurz und ehrlich</p><h2 class="h2 rev">Momente zum Ansehen</h2><p class="sub rev">Eine halbe Minute, ein Gedanke.</p><div class="clips">${CLIPS.map(([f, t, s, d]) => `<div class="clip rev"><video controls playsinline preload="none" poster="/assets/clips/${f}.jpg" aria-label="${t}: ${s}"><source src="/assets/clips/${f}.mp4" type="video/mp4"></video><b>${t}</b><span>${s} · ${d}</span></div>`).join('')}</div></div></section>`;

const kolumne = `<section class="dispute"><div class="wrap"><span class="lab">Aus unserem Alltag</span><h2>Die <em>Eisschüssel</em></h2><div class="story kolumne">
<p>Kurz vor Mitternacht. Er liegt im Bett, die Augen halb zu, und isst Eis. Sie sitzt im Schneidersitz daneben und wartet. Denn die Spülmaschine soll noch laufen, und in der fehlt genau ein Teil: seine Schüssel.</p>
<p>Er findet: Dafür gibt es einen Nachttisch. Sie findet: Nicht in meinem Schlafzimmer.</p>
<p>Klingt nach Kleinkram. Ist aber genau das, worüber wir reden: Was für den einen Ruhe ist, ist für den anderen die Störung. Ihre Mitte trifft seine Mitte. Und dann?</p><div class="mclip" style="max-width:320px;margin:2rem auto 0"><video controls playsinline preload="none" poster="/assets/clips/eisschuessel.jpg" aria-label="Die Eisschüssel: Angie erzählt, was kurz vor Mitternacht passiert ist" style="width:100%;aspect-ratio:9/16;display:block"><source src="/assets/clips/eisschuessel.mp4" type="video/mp4"></video></div><p style="text-align:center;margin-top:1.2rem"><a class="tl" href="/sie-sagt-er-sagt/eisschuessel/">Sie sagt, er sagt: die ganze Eisschüssel →</a></p></div></div></section>`;

const anderswo = `<section class="alt"><div class="wrap"><p class="eyebrow rev">Auch von uns</p><h2 class="h2 rev">Wenn Du mehr willst</h2><div class="comm rev"><a href="https://gedankenkotze.de/" rel="noopener" target="_blank"><b>Gedankenkotze</b><span>Angies Podcast über ADHS und Hochsensibilität: echt, nah, roh.</span></a><a href="https://borderallein.de/" rel="noopener" target="_blank"><b>Border Allein</b><span>Svens Weg und die früheren Folgen.</span></a><a href="${CG}" rel="noopener" target="_blank"><b>CoGether</b><span>Unsere Begleitung für Dich. Ein eigenes Angebot, getrennt vom Podcast.</span></a></div></div></section>`;

const wirTeaser = `<section><div class="wrap about"><div class="pic duo"><img src="/assets/img/cover-sven-angie.webp" alt="Cover: Sind hier alle verrückt? mit Sven und Angie" width="900" height="900" loading="lazy"></div><div><p class="eyebrow">Über uns</p><h2 class="h2">Erst Mikrofon. Dann alles.</h2>
<p>Kennengelernt haben wir uns über das Podcasten. Heute coachen wir zusammen, leben zusammen, lieben und streiten zusammen. Und nehmen auf, was dabei hängen bleibt.</p>
<p><a class="btn" href="/ueber/">Unsere Geschichte</a></p></div></div></section>`;

const ueber = (spotify) => `${css}<div class="page-h"><div class="wrap"><p class="eyebrow">Über uns</p><h1>Wir zwei. <span class="mg">Sven</span> und Angie.</h1></div></div>
<section><div class="wrap about"><div class="pic duo"><img src="/assets/img/cover-sven-angie.webp" alt="Cover: Sind hier alle verrückt? mit Sven und Angie" width="900" height="900"></div><div class="story">
<p class="big">Es fing mit einem Mikrofon an. Wir haben uns über das Podcasten kennengelernt, zwei Menschen, die lieber ehrlich reden als gut dastehen.</p>
<p>Aus Gesprächen wurde Nähe. Aus Nähe wurde ein gemeinsames Leben. Heute coachen wir zusammen, wohnen unter einem Dach, lachen über Dinge, die man besser nicht sendet, und streiten über Dinge, die wir dann doch senden.</p>
<ul class="wir"><li>Wir podcasten</li><li>Wir coachen</li><li>Wir leben</li><li>Wir lieben</li><li>Wir streiten</li></ul>
<p>Wir sind kein Paar aus dem Bilderbuch. Wir sind zwei Köpfe, die sehr unterschiedlich ticken, mit Vorgeschichte, mit Macken und mit harten Zeiten im Gepäck. Was uns hält, ist nicht, dass immer alles passt. Es ist, dass wir aufeinander achten und weiterreden, auch wenn es unbequem wird.</p></div></div></section>
<section class="alt"><div class="wrap"><div class="zwei">
<div><h2>Sven</h2><p>Ich war lange ein Suchender. Immer weiter, immer noch etwas anpacken, bloß kein Stillstand. Ruhe habe ich nicht gekannt, und wenn sie doch mal da war, habe ich sie für ein Problem gehalten.</p><p>Mit Border Allein habe ich angefangen, offen über Borderline, Beziehungen und Selbstführung zu sprechen. Ich bin Vater, Gründer von CoGether und systemischer Coach. Ich rede direkt, brauche Logik und will wissen, warum wir tun, was wir tun.</p><p class="zit">„Dein Glück hängt nicht an mir und umgekehrt. Machen uns gemeinsam aber glücklich.“</p></div>
<div><h2>Angie</h2><p>Ich weiß, wie es ist, sich jahrelang zu fragen, warum man nicht einfach so funktioniert wie andere. Gedankenchaos, Überforderung, das Gefühl, zu viel wahrzunehmen: Davon erzähle ich in meinem Podcast <a href="https://gedankenkotze.de/" rel="noopener">Gedankenkotze</a>.</p><p>Bei CoGether bin ich Wegbegleiterin und Mentorin. Ich liebe Ordnung, weil ich mir meinen Ablauf hart erarbeitet habe. Ich brauche Stille, gern mit Räucherstäbchen, und ich sage, wenn ich etwas anders sehe.</p><p class="zit">„Du bist nicht zu viel. Vielleicht war nur zu lange zu wenig Platz für Dich.“</p></div>
</div></div></section>
<section><div class="wrap"><div class="prose"><h2>Wie wir streiten</h2><p>Er vergisst, in ihrem Ablauf zu denken. Sie fragt nach dem Lüften, während er noch auf Applaus für das Frühstück wartet. Dann kracht es kurz, dann lachen wir, und irgendwann reden wir darüber, was eigentlich darunter lag: Er will gesehen werden. Sie braucht Verlässlichkeit.</p>
<h2>Warum wir das erzählen</h2><p>Weil viele glauben, bei allen anderen laufe es glatt. Tut es nicht. Und weil ein Gespräch, in dem zwei Wahrnehmungen nebeneinander stehen dürfen, mehr hilft als jeder kluge Spruch. ADHS, Borderline, Nähe, Grenzen, Alltag: Wir reden aus eigenem Erleben und kennzeichnen es als solches. Wir sind kein Ersatz für Therapie.</p>
<h2>Unsere Haltung</h2><p>Wir sagen klar, wo wir stehen, auch wenn wir es verschieden sehen. Die Redaktion bleibt überparteilich: Wer widerspricht, bekommt Raum. Aussagen über andere, Zahlen und Tatsachen müssen belastbar sein und stehen mit Quellen unter jeder Folge. Erlebtes und Meinung kennzeichnen wir als solche.</p>
<h2>Border Allein und CoGether</h2><p>Der Podcast ist aus <a href="https://borderallein.de/" rel="noopener">Border Allein</a> gewachsen. Die früheren Folgen bleiben dort erreichbar, neue Folgen erscheinen hier und zeitgleich bei Border Allein. Wenn Du ein persönliches Anliegen hast, findest Du Begleitung bei <a href="${CG}" rel="noopener">CoGether</a>. Das ist ein eigenes Angebot, getrennt vom Podcast.</p>
<p><a class="btn" href="${spotify}" rel="noopener" target="_blank">Podcast folgen</a></p></div></div></section>`;

module.exports = { css, paare, clips, kolumne, anderswo, wirTeaser, ueber };
