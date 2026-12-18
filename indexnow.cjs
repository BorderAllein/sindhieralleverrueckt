// IndexNow: neue/geaenderte URLs bei Bing und Partnern melden. Aufruf (erst NACH Livegang): node indexnow.cjs /folgen/slug/ /
// Schluesseldatei liegt im Webroot (69034af4729c81947ceb1415b1420ca9.txt).
const key='69034af4729c81947ceb1415b1420ca9',host='sindhieralleverrueckt.de';
const urls=process.argv.slice(2).map((u)=>'https://'+host+u);
if(!urls.length){console.log('Keine URLs angegeben');process.exit(1)}
fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({host,key,keyLocation:'https://'+host+'/'+key+'.txt',urlList:urls})}).then((r)=>console.log('IndexNow',r.status,urls.length+' URLs')).catch((e)=>{console.error(e.message);process.exit(1)});
