const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const link=(u,t,c='btn')=>u?`<a class="${c}" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`:'';
const sec=(id,h,b)=>b?`<section id="${id}"><h2>${h}</h2>${b}</section>`:'';
const chips=a=>`<p class="row">${a.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</p>`;
const time=a=>(a||[]).map(([t,d,x])=>`<div class="time"><h3>${esc(t)}</h3><p>${esc(d)}<br>${esc(x)}</p></div>`).join('');
let saved;try{saved=localStorage.getItem('theme')}catch(e){}
const theme=t=>document.documentElement.dataset.theme=t;
theme(saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
fetch('data/portfolio.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(render).catch(()=>$('#main').innerHTML='<section><h2>Content could not load</h2><p>Please refresh. When running locally, use a local server.</p></section>');
function render(d){
const cv=`<a class="btn main" href="${esc(d.resume)}" download>Download Résumé</a>`;
const social=link(d.github,'GitHub')+link(d.linkedin,'LinkedIn')+`<a class="btn" href="mailto:${esc(d.email)}">Email</a>`;
const c=d.capstone,ids=['home','about','skills','projects','capstone','contact'];
$('#nav').innerHTML=`<nav><b>${esc(d.initials)}</b><button id="menu" aria-label="Menu" aria-expanded="false">☰</button><div id="links" class="row">${ids.map(i=>`<a href="#${i}">${i[0].toUpperCase()+i.slice(1)}</a>`).join('')}</div>${cv}<button id="mode" aria-label="Toggle dark mode">◐</button></nav>`;
const domains=['All',...new Set(d.projects.map(p=>p.domain))];
$('#main').innerHTML=`<section id="home" class="hero"><img src="${esc(d.photo)}" alt="Portrait of ${esc(d.name)}"><div><h1>${esc(d.name)}</h1><p class="role" id="role">${esc(d.role)}</p><p>${esc(d.value)}</p>${d.availability?`<p class="chip">${esc(d.availability)}</p>`:''}<p class="row"><a class="btn" href="#projects">View Projects</a>${cv}</p><p class="row">${social}</p></div></section>`
+sec('projects','Featured projects',`<div class="row">${domains.map(x=>`<button data-f="${esc(x)}" aria-pressed="${x=='All'}">${esc(x)}</button>`).join('')}<input id="q" type="search" placeholder="Search projects" aria-label="Search projects"></div><div class="grid" id="cards" style="margin-top:1rem"></div>`)
+sec('about','About me',d.about.map(p=>`<p>${esc(p)}</p>`).join(''))
+sec('skills','Technical skills',`<div class="grid">${Object.entries(d.skills).map(([k,v])=>`<div class="card"><h3>${esc(k)}</h3>${chips(v)}</div>`).join('')}</div>`)
+sec('capstone','Flagship capstone',c&&`<div class="card"><h3>${esc(c.title)}</h3><p>${esc(c.problem)}</p><p class="row">${c.architecture.map(x=>`<span class="chip">${esc(x)}</span>`).join('→')}</p><p>${esc(c.stack)}</p>${link(c.github,'GitHub')}</div>`)
+sec('experience','Internships',time(d.experience))+sec('training','Training journey',time(d.training))+sec('education','Education',time(d.education))
+sec('achievements','Certifications and achievements',d.achievements?.length&&`<ul>${d.achievements.map(a=>`<li>${esc(a)}</li>`).join('')}</ul>`)
+`<section id="repos" hidden><h2>Latest on GitHub</h2><div class="grid"></div></section>`
+sec('contact','Contact',`<form><input name="name" required aria-label="Name" placeholder="Name"><input name="email" type="email" required aria-label="Email" placeholder="Email"><textarea name="message" required minlength="10" rows="4" aria-label="Message" placeholder="Message"></textarea><button class="main">Send message</button><p role="status" id="status"></p></form>`);
$('footer').innerHTML=`<p class="row">${social}</p><p>© ${new Date().getFullYear()} ${esc(d.name)} · Last updated ${esc(d.lastUpdated)}</p>`;
let f='All';const draw=()=>{const q=$('#q').value.toLowerCase();$('#cards').innerHTML=d.projects.map((p,i)=>(f=='All'||p.domain==f)&&JSON.stringify(p).toLowerCase().includes(q)?`<article class="card">${p.image?`<img loading="lazy" style="width:100%" src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}">`:''}<span class="chip">${esc(p.domain)}</span><h3>${esc(p.title)}</h3><p>${esc(p.problem)}</p><p>${esc(p.solution)}</p>${chips(p.stack)}<p class="row">${link(p.demo,'Live Demo')}${link(p.github,'GitHub')}<button data-case="${i}">View Case Study</button></p></article>`:'').join('')||'<p>No matching projects.</p>'};draw();
$('#q').oninput=draw;
document.onclick=e=>{const t=e.target;
if(t.dataset.f){f=t.dataset.f;$$('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b==t));draw()}
if(t.dataset.case){const p=d.projects[t.dataset.case],m=$('#case');m.innerHTML=`<h2>${esc(p.title)}</h2>`+[['Problem',p.problem],['Solution',p.solution],['Stack',p.stack.join(', ')],['Evaluation',p.evaluation],['My contribution',p.contribution],['Limitations',p.limitations]].filter(x=>x[1]).map(([h,x])=>`<h3>${h}</h3><p>${esc(x)}</p>`).join('')+'<form method="dialog"><button>Close</button></form>';m.showModal()}
if(t.id=='menu')t.setAttribute('aria-expanded',$('#links').classList.toggle('open'));
if(t.closest('#links a'))$('#links').classList.remove('open');
if(t.id=='mode'){const n=document.documentElement.dataset.theme=='dark'?'light':'dark';theme(n);try{localStorage.setItem('theme',n)}catch(e){}}
if(t.id=='top')scrollTo(0,0)};
$('#contact form').onsubmit=async e=>{e.preventDefault();const data=new FormData(e.target),s=$('#status');
if(d.formspree){const r=await fetch(d.formspree,{method:'POST',body:data,headers:{Accept:'application/json'}}).catch(()=>0);s.textContent=r&&r.ok?'Message sent. Thank you!':'Could not send. Please email me directly.'}
else{location.href=`mailto:${d.email}?subject=${encodeURIComponent('Portfolio enquiry from '+data.get('name'))}&body=${encodeURIComponent(data.get('message')+'\n\nReply to: '+data.get('email'))}`;s.textContent='Your email app should open with the message ready to send.'}};
const io=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&x.target.classList.add('in')));document.body.classList.add('js');$$('main section').forEach(s=>io.observe(s));
const spy=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)$$('#links a').forEach(a=>a.classList.toggle('on',a.hash=='#'+x.target.id))}),{rootMargin:'-40% 0px -55%'});$$('main section').forEach(s=>spy.observe(s));
onscroll=()=>$('#top').hidden=scrollY<500;
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let n=0;const el=$('#role'),tick=setInterval(()=>{el.textContent=d.role.slice(0,++n);if(n>=d.role.length)clearInterval(tick)},90)}
const user=d.github?.split('/').filter(Boolean).pop();
if(user)fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=4`).then(r=>r.ok?r.json():[]).then(a=>{if(!a.length)return;$('#repos .grid').innerHTML=a.map(r=>`<div class="card">${link(r.html_url,esc(r.name),'')}<p>${esc(r.language||'')} ★ ${r.stargazers_count}</p></div>`).join('');$('#repos').hidden=false}).catch(()=>{});
}
