// Gemeinsamer Release-Schritt (Portal-Seite). Quelle = derselbe Feed wie Border Allein; Schluessel = Feed-GUID.
// Aufruf: node release.cjs [--publish]   (ohne Flag: Entwurf, nichts oeffentlich). Wiederholbar, keine Duplikate.
const fs = require('fs'), path = require('path');
const cfgF = path.join(__dirname, 'content', 'config.json'), epF = path.join(__dirname, 'content', 'episodes.json');
const cfg = JSON.parse(fs.readFileSync(cfgF, 'utf8'));
const eps = JSON.parse(fs.readFileSync(epF, 'utf8'));
const pub = process.argv.includes('--publish');
const tag = (x, t) => { const m = x.match(new RegExp('<' + t + '[^>]*>([\\s\\S]*?)</' + t + '>')); return m ? m[1].replace(/^<!\[CDATA\[|\]\]>$/g, '').trim() : ''; };
const slug = (s) => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);
(async () => {
  if (!cfg.restartFrom) { console.log('restartFrom nicht gesetzt: nichts importiert (Leerzustand bleibt).'); return; }
  const xml = await (await fetch(cfg.feed)).text();
  const items = xml.split('<item>').slice(1);
  let added = 0, changed = 0;
  for (const it of items) {
    const guid = tag(it, 'guid'), title = tag(it, 'title'), d = new Date(tag(it, 'pubDate')).toISOString().slice(0, 10);
    if (!guid || d < cfg.restartFrom) continue;
    let e = eps.find((x) => x.guid === guid);
    if (!e) { e = { guid, slug: slug(title), title, date: d, dateLabel: new Date(d).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }), intro: tag(it, 'itunes:summary').replace(/<[^>]+>/g, '').slice(0, 260), status: 'draft', sources: [], borderAllein: null }; eps.push(e); added++; }
    if (pub && e.status !== 'live' && e.sources && e.sources.length) { e.status = 'live'; changed++; }
  }
  fs.writeFileSync(epF, JSON.stringify(eps, null, 2));
  console.log(`neu: ${added}, veroeffentlicht: ${changed}, gesamt: ${eps.length}. Status 'live' nur mit Quellen.`);
})().catch((e) => { console.error('FEHLER:', e.message); process.exit(1); });
