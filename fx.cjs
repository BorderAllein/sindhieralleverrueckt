// Bewegung für alle Seiten: Lesebalken, Einblenden, Themenband, Pegel, ruhiger Bildzoom. Aus bei "weniger Bewegung".
const css = `
main section{overflow-x:clip}
.fxp{position:fixed;left:0;top:0;height:3px;width:100%;background:linear-gradient(90deg,var(--mag),var(--yel));transform-origin:0 50%;transform:scaleX(0);z-index:200;pointer-events:none}
.tick{overflow:hidden;border-bottom:1px solid var(--line);background:var(--yel);color:var(--ink);padding:.7rem 0;white-space:nowrap}
.tick>div{display:inline-flex;animation:tick 38s linear infinite}.tick:hover>div{animation-play-state:paused}
.tick span{font:700 1.15rem/1 Oswald,sans-serif;text-transform:uppercase;letter-spacing:.08em;padding:0 1.4rem}.tick span:after{content:"?";margin-left:2.8rem;color:#a3155e}
@keyframes tick{to{transform:translateX(-50%)}}
.eq{display:inline-flex;gap:3px;align-items:flex-end;height:1.1rem;margin-left:.6rem;vertical-align:middle}.eq b{width:4px;height:100%;background:var(--mag);transform-origin:50% 100%;animation:eq 1s ease-in-out infinite alternate}
.eq b:nth-child(2){animation-delay:-.6s;background:var(--yel)}.eq b:nth-child(3){animation-delay:-.25s}.eq b:nth-child(4){animation-delay:-.8s;background:var(--yel)}.eq b:nth-child(5){animation-delay:-.4s}
@keyframes eq{from{transform:scaleY(.18)}to{transform:scaleY(1)}}
.hero-photo img,.hh-photo img{animation:kb 18s ease-in-out infinite alternate;transform-origin:65% 30%}
@keyframes kb{from{transform:scale(1)}to{transform:scale(1.07)}}
.mlist a,.gem>div,.paar,.stimme,.comm a{transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,border-color .35s,opacity .7s}
.js .mlist a.rev.in:hover,.js .gem>div.rev.in:hover,.js .paar.rev.in:hover,.js .stimme.rev.in:hover,.js .comm a.rev.in:hover{transform:translateY(-7px);box-shadow:0 18px 36px rgba(0,0,0,.45)}
.col figure img,.gal figure img{transition:transform .9s cubic-bezier(.2,.8,.2,1)}.col figure:hover img{transform:scale(1.07)}
.js .col figure.rev{transform:translate(-60px,20px) rotate(-3deg);transition:opacity .9s ease,transform .9s cubic-bezier(.2,.8,.2,1)}
.js .col figure.rev:nth-child(2){transform:translate(60px,40px) rotate(3deg);transition-delay:.2s}
.js .col figure.rev.in{transform:none}
.js .stimmen .stimme.rev{transform:translateX(-50px)}.js .stimmen .stimme.rev+.stimme.rev{transform:translateX(50px)}.js .stimmen .stimme.rev.in{transform:none}
@media(prefers-reduced-motion:reduce){.tick>div,.eq b,.hero-photo img,.hh-photo img{animation:none!important}.fxp{display:none}}
`;

// läuft VOR dem Einblend-Skript der Seite, damit dieses die neuen .rev-Elemente mitnimmt
const js = `<script>(function(){var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var h=document.querySelector('.hero,.hh');if(h){var t=['Muster','Beziehungen','Ruhe','Ordnung','Glück','Loslassen','Grenzen','Nähe'].map(function(w){return '<span>'+w+'</span>'}).join('');var k=document.createElement('div');k.className='tick';k.setAttribute('aria-hidden','true');k.innerHTML='<div>'+t+t+'</div>';h.after(k)}
document.querySelectorAll('.drop').forEach(function(n){n.insertAdjacentHTML('beforeend','<span class="eq" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b></span>')});
if(still)return;
var p=document.createElement('div');p.className='fxp';p.setAttribute('aria-hidden','true');document.body.appendChild(p);
function s(){var m=document.documentElement.scrollHeight-innerHeight;p.style.transform='scaleX('+(m>0?Math.min(1,scrollY/m):0)+')'}addEventListener('scroll',s,{passive:true});s();
document.querySelectorAll('main section .h2,main section .mlist a,main section .mk>a,main section .gem>div,main section .stimme,main section .col figure,main section .cards>*,main section .kurz,main section .wer>div:not(.col)').forEach(function(n){if(!n.classList.contains('rev')){n.classList.add('rev');var i=[].indexOf.call(n.parentNode.children,n);if(i>0&&i<6&&!n.matches('figure,.h2'))n.style.transitionDelay=(i*.08)+'s'}});
})();</script>`;

module.exports = { css, js };
