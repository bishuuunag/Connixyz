const {useState,useEffect,useRef}=React,h=htm.bind(React.createElement),C=window.CONFIG,sb=supabase.createClient(C.url,C.key,{auth:{detectSessionInUrl:false}});
const CATS=["Talking Head","Real Estate","Podcast","Fashion","Documentary","Other Edits"],slug=c=>c.toLowerCase().replace(/ /g,'-');
const yt=u=>{const m=(u||'').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);return m&&m[1]};
const thumb=v=>v.thumb_url||(v.source==='embed'&&yt(v.video_url)?'https://img.youtube.com/vi/'+yt(v.video_url)+'/hqdefault.jpg':'');
const embed=u=>{let m;if(m=yt(u))return"https://www.youtube-nocookie.com/embed/"+m+"?rel=0&autoplay=1";if(m=u.match(/vimeo\.com\/(\d+)/))return"https://player.vimeo.com/video/"+m[1]+"?autoplay=1";if(m=u.match(/drive\.google\.com\/file\/d\/([\w-]+)/))return"https://drive.google.com/file/d/"+m[1]+"/preview";return u};
function Rv({children}){const r=useRef();useEffect(()=>{const o=new IntersectionObserver(e=>e[0].isIntersecting&&(r.current.classList.add('in'),o.disconnect()),{threshold:.1});o.observe(r.current);return()=>o.disconnect()},[]);return h`<div class="rv" ref=${r}>${children}</div>`}
function Num({n}){const[x,setX]=useState(0);useEffect(()=>{let f,s=null;const st=t=>{s=s||t;const p=Math.min((t-s)/1200,1);setX(Math.round(n*p));if(p<1)f=requestAnimationFrame(st)};f=requestAnimationFrame(st);return()=>cancelAnimationFrame(f)},[n]);return x}
function Card({v,open}){const mv=e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--x',(e.clientX-r.left)+'px');e.currentTarget.style.setProperty('--y',(e.clientY-r.top)+'px')},t=thumb(v);
return h`<div class="card" onClick=${open} onMouseMove=${mv}>${t&&h`<img src=${t} alt=${v.title} loading="lazy" draggable="false"/>`}<div class="c">${v.category}</div>${v.featured&&h`<div class="fs">★</div>`}<div class="p"><svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></div><div class="t">${v.title}</div></div>`}
function Player({list,i,go,close}){const v=list[i];
useEffect(()=>{const k=e=>{if(e.key==='Escape')close();if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)});
return h`<div class="modal" onClick=${close}><div class="box" onClick=${e=>e.stopPropagation()} onContextMenu=${e=>e.preventDefault()}>
<button class="x" onClick=${close}>✕</button>
${v.source==='upload'?h`<video key=${v.id} src=${v.video_url} poster=${v.thumb_url||''} controls autoPlay playsInline controlsList="nodownload noplaybackrate" disablePictureInPicture onContextMenu=${e=>e.preventDefault()}></video>`:h`<iframe key=${v.id} src=${embed(v.video_url)} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen></iframe>`}
<h3>${v.title}</h3><p>${v.description||''}</p>
${list.length>1&&h`<div class="nvb"><button class="btn o sm" onClick=${()=>go(-1)}>← Prev</button><span>${i+1} / ${list.length}</span><button class="btn o sm" onClick=${()=>go(1)}>Next →</button></div>`}</div></div>`}
function Home(){const[vs,setVs]=useState([]),[p,setP]=useState(null);
useEffect(()=>{sb.from('videos').select('*').order('created_at',{ascending:false}).then(r=>setVs(r.data||[]))},[]);
const open=(list,i)=>setP({list,i}),go=d=>setP(q=>({list:q.list,i:(q.i+d+q.list.length)%q.list.length})),fe=vs.filter(v=>v.featured),ig='https://ig.me/m/'+C.instagram;
return h`<div class="pg"></div><nav><a class="logo" href="#">CONNIXYZ</a><div class="l">${CATS.map(c=>h`<a key=${c} href=${'#'+slug(c)}>${c}</a>`)}<a href="#contact">Contact</a></div></nav>
<header class="hero"><div class="eyebrow">Video Editing Agency</div><h1 class="grad">CONNIXYZ</h1>
<p>Cinematic edits that hold attention. We craft stories for creators, brands and businesses.</p>
<div class="b"><a class="btn" href="#talking-head">View Our Work</a><a class="btn o" href="#contact">Work With Us</a></div></header>
<div class="mq"><div>${[0,1,2,3].flatMap(k=>CATS.map(c=>h`<span key=${k+c}>${c}<i>✦</i></span>`))}</div></div>
${vs.length>0&&h`<div class="stats"><div><b class="grad"><${Num} n=${vs.length}/></b><span>Projects Showcased</span></div><div><b class="grad">${CATS.length}</b><span>Niches Covered</span></div></div>`}
${fe.length>0&&h`<section id="featured"><${Rv}><div class="no">★ FEATURED</div><h2>Featured Reels</h2><div class="fe">${fe.map((v,j)=>h`<${Card} key=${v.id} v=${v} open=${()=>open(fe,j)}/>`)}</div></${Rv}></section>`}
${CATS.map((c,i)=>{const l=vs.filter(v=>v.category===c);return h`<section id=${slug(c)} key=${c}><${Rv}><div class="no">0${i+1}</div><h2>${c}</h2>
${l.length?h`<div class="grid">${l.map((v,j)=>h`<${Card} key=${v.id} v=${v} open=${()=>open(l,j)}/>`)}</div>`:h`<div class="empty">New work coming soon.</div>`}</${Rv}></section>`})}
<section id="contact"><${Rv}><div class="ct"><div class="no">LET'S CREATE</div><h2 class="grad">Ready to level up your videos?</h2><p>Send us a DM on Instagram and let's talk about your project.</p>
<a class="btn" target="_blank" rel="noopener" href=${ig}>DM us on Instagram</a></div></${Rv}></section>
<footer><div class="wm">CONNIXYZ</div>© ${new Date().getFullYear()} CONNIXYZ · <a href="#admin">Admin</a></footer>
<a class="fab" target="_blank" rel="noopener" href=${ig}>💬 DM us</a>
${p&&h`<${Player} list=${p.list} i=${p.i} go=${go} close=${()=>setP(null)}/>`}`}
