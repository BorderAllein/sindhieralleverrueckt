// Border-Allein-Folgenseiten fuer die Folgen eines Tages (volle Seite, Canonical auf sindhieralleverrueckt.de). Aufruf: node build-ba-today.cjs 2026-12-17 [pfad-zu-p3072.json]
const fs=require('fs'),path=require('path');
const date=process.argv[2]||'2026-12-17';
const eps=JSON.parse(fs.readFileSync(path.join(__dirname,'content','episodes.json'),'utf8')).filter(x=>x.date===date);
const tpl=JSON.parse(fs.readFileSync(process.argv[3]||path.join(process.env.TEMP,'p3072.json'),'utf8')).content.rendered;
const css=tpl.slice(0,tpl.indexOf('</style>')+8);
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
for(const e of eps){
 const main='https://sindhieralleverrueckt.de/folgen/'+e.slug+'/';
 const html=`<!-- wp:html -->
${css}
<div class="ba3 alignfull">
  <section class="b3-hero b3-page-hero b3-ep-hero"><div class="b3-wrap b3-ep-grid"><div class="b3-hero__content">
    <p class="b3-eyebrow"><a href="https://borderallein.de/podcast/">Sind hier alle verrückt? (früher Border Allein)</a> · Folge vom ${esc(e.dateLabel)}</p>
    <h1 class="b3-ep-title">${esc(e.title)}</h1>
    <p class="b3-ep-meta"><span>Sven</span></p>
    <div class="b3-btns"><a class="b3-btn b3-btn--gold" href="${e.spotify}" target="_blank" rel="noopener">Auf Spotify hören</a><a class="b3-btn b3-btn--line" href="${main}">Zur Folge auf sindhieralleverrueckt.de</a></div>
  </div>
  <div class="b3-player b3-ep-player"><a href="${e.spotify}" target="_blank" rel="noopener"><img loading="lazy" decoding="async" class="b3-player__cover" src="https://borderallein.de/wp-content/uploads/2026/09/border-allein-podcast-cover-915x1024.webp" alt="Podcast-Cover Sind hier alle verrückt?" width="915" height="1024"></a></div></div></section>
  <section class="b3-sec" style="padding-top:clamp(2rem,4vw,3rem)"><div class="b3-wrap b3-ep-layout"><article class="b3-ep-notes">
    <p class="b3-eyebrow">Worum es in der Folge geht</p>${e.body||''}
    ${(e.chapters||[]).length?'<p><strong>Kapitel</strong></p><ul>'+e.chapters.map(c=>'<li>'+esc(c)+'</li>').join('')+'</ul>':''}
    ${e.transcript?'<details class="b3-transcript"><summary>Transkript der Folge lesen</summary><p class="b3-transcript__note"><small>Automatisch erstellt und leicht bereinigt. Kleine Hörfehler sind möglich.</small></p>'+e.transcript+'</details>':''}
    <p>Die Folge mit Einordnung findest Du auch hier: <a href="${main}">sindhieralleverrueckt.de</a>.</p>
  </article></div></section>
</div>
<!-- /wp:html -->`;
 const out={title:e.title,slug:e.slug,parent:530,template:'no-title',menu_order:+e.date.replace(/-/g,''),status:'publish',content:html,meta:{slim_seo:{title:e.title+' | Sind hier alle verrückt?',description:(e.intro||e.title).slice(0,155),facebook_image:'https://borderallein.de/wp-content/uploads/2026/09/border-allein-podcast-cover-915x1024.webp',canonical:main}}};
 fs.writeFileSync(path.join(__dirname,'ba-'+e.slug+'.json'),JSON.stringify(out));console.log('ok',e.slug,out.menu_order);
}
