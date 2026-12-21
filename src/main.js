import './style.css';
import defaults from './content.default.js';
import heroHTML from './components/hero.js';
import footer from './components/footer.js';
import logo from './components/logos.js';
const $=id=>document.getElementById(id);
const e=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tags=a=>`<div class="tags">${(a||[]).map(t=>`<span>${e(t)}</span>`).join('')}</div>`;
const ul=a=>`<ul>${(a||[]).map(x=>`<li>${e(x)}</li>`).join('')}</ul>`;
const fill=(id,a,fn)=>{$(id).innerHTML=(a||[]).map(fn).join('')};
const CATS=['HR','Data Analytics','Business Intelligence','Technology'];
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
async function load(){try{const r=await fetch('/api/content');if(r.ok)return{...defaults,...await r.json()}}catch{}return defaults}
const mesh=el=>{if(!el||calm)return;const m=document.createElement('div');m.className='mesh';m.innerHTML='<i></i><i></i><i></i>';el.prepend(m)};

function eco(g){const W=900,H=700,cx=450,cy=350,col=['#B3CFE5','#7FB0DA','#E4EEF7','#9FC3E0','#CFE0EF'],n=g.length;let N='';
g.forEach((x,i)=>{const a=(-90+360/n*i)*Math.PI/180,hx=cx+120*Math.cos(a),hy=cy+120*Math.sin(a),k=(x.skills||[]).length;let s='',ps='';
(x.skills||[]).forEach((t,j)=>{const b=a+((k>1?j/(k-1)-.5:0)*130)*Math.PI/180,rr=j%2?235:150,px=hx+rr*Math.cos(b),py=hy+rr*Math.sin(b),w=t.length*6.8+24;
s+=`<line x1="${hx}" y1="${hy}" x2="${px}" y2="${py}"/>`;
ps+=`<g transform="translate(${px.toFixed(1)} ${py.toFixed(1)})"><g class="nd fl" style="animation-delay:${j*.5}s"><rect x="${-w/2}" y="-14" width="${w}" height="28" rx="14"/><text y="4.5" text-anchor="middle">${e(t)}</text></g></g>`});
const hw=x.name.length*8.5+34;
N+=`<g class="grp" style="--c:${col[i%5]}"><line class="hl" x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}"/>${s}<g transform="translate(${hx.toFixed(1)} ${hy.toFixed(1)})"><rect class="hub" x="${-hw/2}" y="-18" width="${hw}" height="36" rx="18"/><text class="ht" y="5" text-anchor="middle">${e(x.name)}</text></g>${ps}</g>`});
return `<svg class="ecosvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Network connecting HR, analytics and technology skills">${N}<g transform="translate(${cx} ${cy})"><circle r="40" class="core"/><text class="ct" y="9" text-anchor="middle">AI</text></g></svg><div class="ecolist g">${g.map(x=>`<div class="c"><h3>${e(x.name)}</h3>${tags(x.skills)}</div>`).join('')}</div>`}

(async function init(){
const C0=await load(),D=defaults;
const C={...C0,hero:{...D.hero,...C0.hero},contact:Object.fromEntries(Object.entries({...D.contact,...C0.contact}).map(([k,v])=>[k,v||D.contact[k]])),about:{...D.about,...C0.about}};
const U=s=>{s=String(s||'').trim();return s&&!/^([a-z][a-z0-9+.-]*:|\/|#)/i.test(s)?'https://'+s:s};
C.contact.linkedin=U(C.contact.linkedin);C.contact.github=U(C.contact.github);C.contact.formEndpoint=U(C.contact.formEndpoint);
(C.projects||[]).forEach(p=>{p.github=U(p.github);p.docUrl=U(p.docUrl);p.liveUrl=U(p.liveUrl)});(C.tools||[]).forEach(t=>{t.demo=U(t.demo)});
$('hero').outerHTML=heroHTML(C.hero);
$('site-footer').outerHTML=footer;
$('yr').textContent=new Date().getFullYear();
['.herowrap','#journey','#toolkit','#ecosystem'].forEach(s=>mesh(document.querySelector(s)));

const w=C.hero.words||[];
if(w.length>1&&!calm){let i=0;const el=$('word');setInterval(()=>{el.classList.add('out');setTimeout(()=>{i=(i+1)%w.length;el.textContent=w[i];el.classList.remove('out')},350)},2400)}

$('menu').innerHTML=['Home','About','Services','Expertise','Projects','Insights','Contact'].map(n=>`<a href="#${n.toLowerCase()}">${n}</a>`).join('');
$('burger').onclick=()=>$('burger').setAttribute('aria-expanded',$('menu').classList.toggle('open'));
$('menu').onclick=()=>{$('menu').classList.remove('open');$('burger').setAttribute('aria-expanded',false)};

$('aboutp').innerHTML=C.about.paragraphs.map(p=>`<p>${e(p)}</p>`).join('<br>');
fill('phil',C.points,x=>`<div class="line"><b>${e(x.title)}</b><p>${e(x.text)}</p></div>`);
fill('sv',C.services,x=>`<article class="c"><span class="ic" aria-hidden="true">${e(x.icon)}</span><h3>${e(x.title)}</h3><p>${e(x.desc)}</p>${tags(x.items)}</article>`);
fill('ex',C.expertise,x=>`<div class="c"><h3>${e(x.title)}</h3>${tags(x.tags)}</div>`);
$('eco').innerHTML=eco(C.ecosystem||[]);
fill('tk',C.tools,(t,i)=>`<button class="c tool" data-t="${i}"><span class="tlogo">${logo(t)}</span><b>${e(t.name)}</b></button>`);

const cnt=c=>c==='All'?C.projects.length:C.projects.filter(p=>(p.category||'HR')===c).length;
$('pf').innerHTML=['All',...CATS].map((c,i)=>`<button class="fb${i?'':' on'}" data-f="${c}">${c} (${cnt(c)})</button>`).join('');
fill('pj',C.projects,(p,i)=>`<article class="c pc" data-cat="${e(p.category||'HR')}"><div class="cover">${p.image?`<img src="${e(p.image)}" alt="${e(p.title)} cover" loading="lazy" data-px=".06">`:`<span>${String(i+1).padStart(2,'0')}</span>`}</div><div class="pb"><span class="chip">${e(p.category||'HR')}</span><h3>${e(p.title)}</h3><p>${e(p.overview)}</p>${tags(String(p.tools||'').split(',').map(s=>s.trim()).filter(Boolean))}<div class="row2"><button class="btn p" data-p="${i}">View case study</button>${p.github?`<a class="btn" href="${e(p.github)}" target="_blank" rel="noopener">GitHub ↗</a>`:''}</div></div></article>`);
$('pf').onclick=ev=>{const b=ev.target.closest('[data-f]');if(!b)return;[...$('pf').children].forEach(x=>x.classList.toggle('on',x===b));let n=0;document.querySelectorAll('#pj .pc').forEach(c=>{const s=b.dataset.f==='All'||c.dataset.cat===b.dataset.f;c.hidden=!s;if(s){n++;c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}});$('pe').hidden=n>0};

fill('ap',C.approach,x=>`<div class="line"><h3>${e(x.title)}</h3><p>${e(x.text)}</p></div>`);
fill('jr',C.experience,x=>`<article class="ti"><span class="per">${e(x.period)}</span><h3>${e(x.role)}</h3><p class="org">${e(x.org)}</p>${ul(x.points)}${tags(x.skills)}</article>`);
fill('in',C.insights,(a,i)=>`<article class="c"><h3>${e(a.title)}</h3><br><button class="btn" data-a="${i}">Read article</button></article>`);

const K=C.contact,ext=(K.linkedin?`<a class="btn" href="${e(K.linkedin)}" target="_blank" rel="noopener">LinkedIn profile</a>`:'')+(K.github?`<a class="btn" href="${e(K.github)}" target="_blank" rel="noopener">GitHub profile</a>`:'');
$('li').innerHTML=ext;
const mail=K.email?`<a href="mailto:${e(K.email)}">${e(K.email)}</a>`:'Available via the form',lk=K.linkedin?`<a href="${e(K.linkedin)}" target="_blank" rel="noopener">LinkedIn profile</a>`:'Available on request',gh=K.github?`<a href="${e(K.github)}" target="_blank" rel="noopener">GitHub profile</a>`:'Available on request';
$('info').innerHTML=[['✉','Email',K.email,K.email&&'mailto:'+K.email],['in','LinkedIn',K.linkedin&&'View LinkedIn profile ↗',K.linkedin],['gh','GitHub',K.github&&'View GitHub profile ↗',K.github]].filter(r=>r[2]).map(r=>{const t=`<span class="ic">${r[0]}</span><div><small>${r[1]}</small><b>${e(r[2])}</b></div>`;return r[3]?`<a class="irow" href="${e(r[3])}"${r[3].startsWith('http')?' target="_blank" rel="noopener"':''}>${t}</a>`:`<div class="irow">${t}</div>`}).join('');

/* live demo inside case study */
let emp=[];
const sample=()=>[['Sample employee 1','Operations'],['Sample employee 2','Recruitment'],['Sample employee 3','Finance'],['Sample employee 4','Admin'],['Sample employee 5','Marketing']].map(([n,d],i)=>({n,d,al:20,t:[2,0,5,1,3][i]}));
const demo=()=>{const tot=emp.reduce((s,x)=>s+x.t,0),rem=emp.reduce((s,x)=>s+x.al-x.t,0);
$('live').innerHTML=`<div class="stats"><div><small>Employees</small><b>${emp.length}</b></div><div><small>Leave days taken</small><b>${tot}</b></div><div><small>Average days remaining</small><b>${(rem/emp.length).toFixed(1)}</b></div></div>`+emp.map((x,i)=>`<div class="tr"><div><b>${x.n}</b><small>${x.d}</small></div><div class="bar" aria-hidden="true"><i style="width:${x.t/x.al*100}%"></i></div><div class="ctl"><button class="step" data-i="${i}" data-d="-1" aria-label="Remove a leave day for ${x.n}">−</button><span>${x.t} / ${x.al}</span><button class="step" data-i="${i}" data-d="1" aria-label="Add a leave day for ${x.n}">+</button></div></div>`).join('')+'<div class="note"><p>Sample data only. Use + and − to log leave; totals update instantly.</p></div>'};
const caseHTML=x=>{const tl=String(x.tools||'').split(',').map(s=>s.trim()).filter(Boolean);
const S=[['Project overview',x.overview],['Business problem',x.problem],['Objectives',x.objective],['My approach',x.approach],['Results and learnings',x.results]].filter(r=>r[1]).map(r=>`<section class="cs"><h4>${r[0]}</h4><p>${e(r[1])}</p></section>`).join('');
const shots=(x.screenshots||[]).length?`<h4 class="lh">Screenshots</h4><div class="shots">${x.screenshots.map(u=>`<img src="${e(u)}" alt="${e(x.title)} screenshot" loading="lazy">`).join('')}</div>`:'';
const lk=[[x.github,'GitHub repository'],[x.docUrl,'Documentation'],[x.liveUrl,'Live project']].filter(r=>r[0]).map(r=>`<a class="btn" href="${e(r[0])}" target="_blank" rel="noopener">${r[1]} ↗</a>`).join('');
return `<span class="chip">${e(x.category||'Project')}</span><h2 class="ch">${e(x.title)}</h2>${tags(tl)}<div class="cgrid">${S}</div>${(x.deliverables||[]).length?`<h4 class="lh">Deliverables</h4>${tags(x.deliverables)}`:''}${shots}${lk?`<h4 class="lh">Links</h4><div class="row">${lk}</div>`:''}<h4 class="lh">Live project showcase</h4><div id="live"></div>`};
const d=$('d');
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-p],[data-a],[data-t]');if(!b)return;const k=b.dataset;
if(k.p!==undefined){const x=C.projects[k.p];d.className='case';$('db').innerHTML=caseHTML(x);
if(x.demo==='leave'){emp=sample();demo()}else $('live').innerHTML=x.liveUrl?'<p>See this project running live using the link above.</p>':'<p>A live preview has not been added for this project yet.</p>'}
else if(k.t!==undefined){const t=C.tools[k.t];d.className='pop';
const rel=(t.projects||[]).map(n=>{const j=C.projects.findIndex(p=>p.title===n);return j>=0?`<button class="btn" data-p="${j}">${e(n)}</button>`:`<span>${e(n)}</span>`}).join('');
$('db').innerHTML=`<div class="tp"><span class="tlogo big">${logo(t)}</span><h3>${e(t.name)}</h3></div>${t.use?`<h4 class="lh">What I use it for</h4><p>${e(t.use)}</p>`:''}${rel?`<h4 class="lh">Related projects</h4><div class="tags">${rel}</div>`:''}${(t.concepts||[]).length?`<h4 class="lh">Tools and concepts learned</h4>${tags(t.concepts)}`:''}<h4 class="lh">Practical demonstration</h4>${t.demo?`<a class="btn p" href="${e(t.demo)}" target="_blank" rel="noopener">View demonstration ↗</a>`:'<p>A demonstration link has not been added yet.</p>'}`}
else{const a=C.insights[k.a];d.className='pop';$('db').innerHTML=`<h3>${e(a.title)}</h3>`+String(a.body).split('\n').filter(Boolean).map(t=>`<br><p>${e(t)}</p>`).join('')}
if(!d.open)d.showModal();d.scrollTop=0});
d.addEventListener('click',ev=>{if(ev.target===d)return d.close();const b=ev.target.closest('.step');if(!b)return;const i=+b.dataset.i,s=+b.dataset.d,m=emp[i];m.t=Math.min(m.al,Math.max(0,m.t+s));demo();$('live').querySelector(`.step[data-i="${i}"][data-d="${s}"]`).focus()});

/* contact form */
const f=$('f'),st=$('st');
f.onsubmit=async ev=>{ev.preventDefault();
const bad=[...f.querySelectorAll('input,textarea')].filter(el=>{const x=!el.validity.valid||!el.value.trim();el.classList.toggle('bad',x);return x});
if(bad.length){st.textContent='Please complete the highlighted fields with a valid email and a message of 10 or more characters.';bad[0].focus();return}
st.textContent='Sending…';
const v=Object.fromEntries(new FormData(f));let r=null;
try{r=await fetch(K.formEndpoint||'/api/contact',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)})}catch{}
if(r&&r.ok){st.textContent='Thank you. Your message has been sent.';f.reset();return}
const why=r&&r.status===502?'Your message could not be delivered by email right now.':!r||r.status>=500||r.status===404?'The contact service is not responding. If you run the site yourself, make sure the server is running (npm run dev starts it).':r.status===429?'Too many messages were sent. Please try again later.':(await r.json().catch(()=>({}))).error||'Please check the form and try again.';
st.textContent=why+' ';
if(K.email){const a=document.createElement('a');a.href='mailto:'+K.email+'?subject='+encodeURIComponent(v.subject)+'&body='+encodeURIComponent(v.message+'\n\n'+v.name+' ('+v.email+')');a.textContent='Send this by email instead';st.append(a)}};

/* scroll reveal */
if(!calm){
const sel='section h2,.sub,.g>*,.line,.ti,.tools>*,#pf,#pj>*,.info>*,.two>*,.ecosvg,.form,#in>*';
const els=[...new Set(document.querySelectorAll(sel))].filter(el=>!el.closest('[data-px]')&&!el.hasAttribute('data-px'));
const ro=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const el=en.target;el.classList.add('in');ro.unobserve(el);setTimeout(()=>{el.style.transitionDelay=''},1400)}),{threshold:.1,rootMargin:'0px 0px -5% 0px'});
els.forEach(el=>{el.classList.add('rv');el.style.transitionDelay=([...el.parentElement.children].indexOf(el)%6)*90+'ms';ro.observe(el)});
}
/* interactions */
if(fine&&!calm){
const cur=document.createElement('i');cur.id='cur';document.body.append(cur);let x=0,y=0,cx=0,cy=0;
addEventListener('mousemove',ev=>{x=ev.clientX;y=ev.clientY;cur.classList.add('on');cur.classList.toggle('big',!!ev.target.closest('a,button,.c,.ti,.tags span,input,textarea,label'))});
document.addEventListener('mouseleave',()=>cur.classList.remove('on'));
(function fr(){cx+=(x-cx)*.2;cy+=(y-cy)*.2;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(fr)})();
document.querySelectorAll('.btn').forEach(b=>{b.addEventListener('mousemove',ev=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',(ev.clientX-r.left-r.width/2)*.22+'px');b.style.setProperty('--my',(ev.clientY-r.top-r.height/2)*.3+'px')});b.addEventListener('mouseleave',()=>{b.style.removeProperty('--mx');b.style.removeProperty('--my')})});
document.querySelectorAll('#pj .c').forEach(c=>{c.addEventListener('mousemove',ev=>{const r=c.getBoundingClientRect(),a=(ev.clientX-r.left)/r.width-.5,b=(ev.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateX(${-b*7}deg) rotateY(${a*9}deg) translateY(-6px)`});c.addEventListener('mouseleave',()=>c.style.transform='')});
}
if(!calm){const px=[...document.querySelectorAll('[data-px]')];let tk=0;
const par=()=>{tk=0;px.forEach(el=>{const r=el.parentElement.getBoundingClientRect();el.style.setProperty('--py',((r.top+r.height/2-innerHeight/2)*-el.dataset.px)+'px')})};
addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(par)}},{passive:true});par()}
const links=[...document.querySelectorAll('#menu a')];
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+en.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
['home','about','services','expertise','projects','insights','contact'].forEach(i=>{const el=$(i);el&&io.observe(el)});
})();
