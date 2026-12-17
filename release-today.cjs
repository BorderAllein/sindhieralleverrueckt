// Folgen eines Tages aus dem Feed auf sindhieralleverrueckt.de bauen (volle Folgenseite). Aufruf: node release-today.cjs --date=2026-12-17 [--srt=<titelteil>=<datei> ...]
// Exit 2 = keine Folge dieses Datums im Feed. Idempotent ueber Feed-GUID. Kein Inhalt ausser Feed-Beschreibung, Kapitel, optional Transkript.
const fs=require('fs'),path=require('path'),cp=require('child_process');
const arg=(n,d)=>((process.argv.find(a=>a.startsWith('--'+n+'='))||'').slice(n.length+3))||d;
const date=arg('date','2026-12-17');
const srts=process.argv.filter(a=>a.startsWith('--srt=')).map(a=>a.slice(6).split('='));
const known={'Wann fängst du an, dein eigenes Leben zu leben?':'4ssQgHep4EZyf60uYefseN','Nochmal Adios? Ni mucho menos mis amigos':'7dOSYODc1vV9ldyXlm1Ee4'}; // Creator-Folgen-IDs = Spotify-IDs, Stand 17.12.
const cfg=JSON.parse(fs.readFileSync(path.join(__dirname,'content','config.json'),'utf8'));
const epF=path.join(__dirname,'content','episodes.json');const eps=JSON.parse(fs.readFileSync(epF,'utf8'));
const tag=(x,t)=>{const m=x.match(new RegExp('<'+t+'[^>]*>([\\s\\S]*?)</'+t+'>'));return m?m[1].replace(/^<!\[CDATA\[|\]\]>$/g,'').trim():''};
const slugify=(s)=>s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const AD=/bryght|academy|akademie|calendly|patreon|verticalsync|vertical sync|potenzialanalyse|opt in|opt-in/i;
(async()=>{
 const xml=await(await fetch(cfg.feed)).text();
 const items=xml.split('<item>').slice(1).filter(i=>new Date(tag(i,'pubDate')).toISOString().slice(0,10)===date);
 if(!items.length){console.log('KEINE FOLGE IM FEED fuer '+date);process.exit(2)}
 for(const it of items){
  const title=tag(it,'title'),guid=tag(it,'guid'),d=date;
  const dh=tag(it,'description').replace(/<(?!\/?(p|br|ul|ol|li|strong|em|a)\b)[^>]*>/g,'');
  const paras=dh.split(/<\/p>/).map(x=>x.trim()).filter(Boolean).map(x=>x.endsWith('</p>')?x:x+'</p>').filter(x=>!AD.test(x));
  let chapters=[];const keep=[];
  for(const p of paras){const t=p.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();if(/^Kapitel\b/i.test(t))chapters=t.replace(/^Kapitel:?/i,'').split(/(?=\b\d{1,2}:\d{2}\b)/).map(x=>x.trim()).filter(Boolean);else keep.push(p)}
  let transcript;const m=srts.find(([k])=>title.toLowerCase().includes(k.toLowerCase()));
  if(m&&fs.existsSync(m[1])){const ep='C:/Users/borde/OneDrive/Desktop/Webseite Claude/border-allein-v3/episodes';const cur=process.cwd();process.chdir(ep);const {srtText,fix,paras:pp}=require(path.join(ep,'clean.cjs'));const e2=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');transcript=pp(fix(srtText(fs.readFileSync(m[1],'utf8').replace(/Co-Gether/g,'CoGether')))).map(x=>'<p>'+e2(x)+'</p>').join(' ');process.chdir(cur)}
  const emb=await(await fetch('https://open.spotify.com/embed/show/7gD3SMHN2wPgTtEMyp7XQi')).text();
  const sid=known[title]||[...new Set([...emb.matchAll(/spotify:episode:([A-Za-z0-9]+)/g)].map(x=>x[1]))][0];
  const slug=slugify(title).split('-').slice(0,8).join('-');
  const rec={guid,spotifyId:sid,chapters,transcript,slug,title,date:d,dateLabel:new Date(d).toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'}),intro:(keep[0]||'').replace(/<[^>]+>/g,'').slice(0,300),body:keep.join(''),sources:[],spotify:sid?'https://open.spotify.com/episode/'+sid:undefined,borderAllein:'https://borderallein.de/podcast/'+slug+'/',status:'live'};
  const e=eps.find(x=>x.guid===guid);if(e)Object.assign(e,rec);else eps.unshift(rec);
  console.log('FOLGE',title,'|',slug,'|',rec.spotify,'| Kapitel',chapters.length,'| Transkript',transcript?'ja':'NEIN');
 }
 eps.sort((a,b)=>b.date.localeCompare(a.date));
 fs.writeFileSync(epF,JSON.stringify(eps,null,2));
 console.log(cp.execSync('node gen.cjs',{cwd:__dirname}).toString().trim());
})().catch(e=>{console.error('FEHLER',e.message);process.exit(1)});
