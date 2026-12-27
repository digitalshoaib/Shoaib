const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s)
const socials=()=>Object.entries(SITE.socials).filter(s=>s[1]).map(([n,u])=>`<a href="${u}">${n}</a>`).join('')+`<a href="mailto:${SITE.email}">Email</a>`
$('#nav').innerHTML=`<a class="logo" href="index.html">Shoaib Akhtar</a><nav><a href="index.html#about">About</a><a href="projects.html">Projects</a><a href="blog.html">Blog</a><a href="index.html#contact">Contact</a></nav>`
$('#footer').innerHTML=`<p class="end">That's a wrap.</p><p><a href="index.html#contact">Start the next scene</a></p><p class="socials"></p><p>Shoaib Akhtar, independent creative professional.</p>`
$$('.socials').forEach(e=>e.innerHTML=socials())
const tile=p=>`<a class="tile ${p.size}" data-group="${p.group}" href="project.html?id=${p.id}">${p.image?`<img src="${p.image}" alt="${p.title}" loading="lazy">`:''}<span><small>${p.type}</small><b>${p.title}</b></span></a>`
const card=(x,page)=>`<a class="card" href="${page}.html?id=${x.id}"><div class="thumb">${x.image?`<img src="${x.image}" alt="${x.title}" loading="lazy">`:x.title}</div><h3>${x.title}</h3><p><small>${x.type||x.date}</small></p><p>${x.summary}</p></a>`
$$('[data-list]').forEach(e=>e.innerHTML=e.dataset.list==='projects'?PROJECTS.map(tile).join(''):POSTS.map(p=>card(p,'post')).join(''))
function detail(page,id){
 const list=page==='project'?PROJECTS:POSTS,x=list.find(i=>i.id===id)||list[0],next=list[(list.indexOf(x)+1)%list.length]
 document.title=x.title+' | Shoaib Akhtar'
 const body=page==='post'?x.body.map(t=>`<p>${t}</p>`).join(''):
  (x.video?`<iframe src="${x.video}" title="${x.title}" allowfullscreen></iframe>`:`<div class="thumb">${x.image?`<img src="${x.image}" alt="${x.title}">`:'Add your image or video'}</div>`)+['brief','idea','execution','result'].map(k=>`<h2>${k[0].toUpperCase()+k.slice(1)}</h2><p>${x[k]}</p>`).join('')
 $(`[data-view="${page}"] .read, body[data-page="${page}"] .read`).innerHTML=`<p><small>${x.type||x.date}</small></p><h1>${x.title}</h1><p>${x.summary}</p>${body}<p><a class="btn" href="${page}.html?id=${next.id}">Next: ${next.title}</a></p>`
}
const bar=$('.filters')
if(bar){bar.innerHTML=['All',...new Set(PROJECTS.map(p=>p.group))].map((g,i)=>`<button aria-pressed="${!i}">${g}</button>`).join('')
 bar.onclick=e=>{const g=e.target.closest('button')?.textContent;if(!g)return
  bar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===g))
  const box=bar.nextElementSibling;box.classList.toggle('filtered',g!=='All');box.querySelectorAll('.tile').forEach(t=>{t.hidden=g!=='All'&&t.dataset.group!==g;t.classList.remove('wait')})}}
const here=document.body.dataset.page
if(here==='project'||here==='post')detail(here,new URLSearchParams(location.search).get('id'))
const band=$('.band')
if(band)band.innerHTML=['Stories ✦ Campaigns ✦ Films ✦ Ideas ✦ ','Design ✦ Search ✦ Content ✦ Motion ✦ '].map(t=>`<div><p>${t.repeat(4)}</p><p>${t.repeat(4)}</p></div>`).join('')
const form=$('form')
if(form)form.onsubmit=async e=>{e.preventDefault();const out=form.querySelector('[role=status]');out.textContent='Sending…'
 try{const r=await fetch('https://formsubmit.co/ajax/'+SITE.email,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});const d=await r.json();if(String(d.success)!=='true')throw 0;form.reset();out.textContent='Message sent.'}catch{out.textContent='Message not sent. Please email me directly.'}}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');o.unobserve(e.target)}}))
 $$('h2,.tile,.card,.cards article,.why li').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('wait');o.observe(el)}})}
