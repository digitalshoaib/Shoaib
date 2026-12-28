(async function(){
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s)
const root=document.documentElement
$('#th').onclick=()=>{const c=root.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');root.dataset.theme=c==='dark'?'light':'dark'}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1})
$$('.rv').forEach(n=>io.observe(n))
let C;try{C=await(await fetch('content.json',{cache:'no-store'})).json()}catch(e){return}
$$('[data-t]').forEach(n=>{if(C.text[n.dataset.t]!=null)n.innerHTML=C.text[n.dataset.t]})
$$('a[href^="mailto:"]').forEach(a=>{a.href='mailto:'+C.email;a.innerHTML=C.email+' <span>→</span>'})
const embed=u=>{const y=u.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/),v=u.match(/vimeo\.com\/(\d+)/),d=u.match(/drive\.google\.com\/file\/d\/([\w-]+)/)
 const s=y?'https://www.youtube-nocookie.com/embed/'+y[1]:v?'https://player.vimeo.com/video/'+v[1]:d?'https://drive.google.com/file/d/'+d[1]+'/preview':''
 return s?`<iframe src="${s}" title="Video" allow="autoplay; fullscreen" allowfullscreen></iframe>`:`<video src="${u}" controls playsinline></video>`}
const media=p=>!p.src?'<p style="padding:40px;text-align:center">No file added yet.</p>':p.type==='video'?embed(p.src):`<img src="${p.src}" alt="${p.title}">`
if(C.showreel&&$('#reel')){$('#reel').innerHTML=embed(C.showreel);$('#reel').hidden=false}
const card=p=>{const img=p.cover||(p.type==='photo'?p.src:''),tag=p.type==='campaign'?`a href="project.html?id=${p.id}"`:`button type="button" data-open="${p.id}"`
 return `<figure class="wk ${p.type==='video'?'a169':p.type==='campaign'?'a11':'a45'}" data-c="${p.category}"><${tag}><div class="fr">${img?`<img src="${img}" alt="${p.title}" loading="lazy">`:'<div class="still" style="--p:#5b21b6;--q:#ff6a3d"></div>'}${p.type==='video'?'<span class="pi">▶</span>':''}</div><h3>${p.title}</h3><p>${p.note}</p></${p.type==='campaign'?'a':'button'}></figure>`}
const wall=$('.wall')
if(wall){wall.innerHTML=C.projects.slice(0,+wall.dataset.limit||999).map(card).join('')
 const tabs=$('.tabs');tabs.innerHTML=['all',...new Set(C.projects.map(p=>p.category))].map((c,i)=>`<button data-f="${c}" aria-pressed="${!i}">${c}</button>`).join('')
 tabs.onclick=e=>{const f=e.target.dataset.f;if(!f)return;tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));wall.innerHTML=C.projects.filter(p=>f==='all'||p.category===f).slice(0,+wall.dataset.limit||999).map(card).join('')}
 const d=document.body.appendChild(document.createElement('dialog'))
 d.onclose=()=>d.innerHTML=''
 wall.onclick=e=>{const b=e.target.closest('[data-open]');if(!b)return;const p=C.projects.find(x=>x.id===b.dataset.open);d.innerHTML='<form method="dialog"><button class="btn">Close</button></form>'+media(p);d.showModal()}}
const posts=$('.posts')
if(posts)posts.innerHTML=C.posts.slice(0,+posts.dataset.limit||999).map(p=>`<a class="tile" href="post.html?id=${p.id}"><small>${p.date}</small><h3>${p.title}</h3><p>${p.summary}</p></a>`).join('')
const det=$('#detail')
if(det){const isPost=location.pathname.includes('post'),list=isPost?C.posts:C.projects,x=list.find(i=>i.id===new URLSearchParams(location.search).get('id'))
 if(!x){det.innerHTML='<h2>Not found</h2>';return}
 document.title=x.title+' | Shoaib Akhtar'
 det.innerHTML=`<div class="read"><div class="k">${isPost?x.date:x.note}</div><h2>${x.title}</h2>${x.cover?`<img src="${x.cover}" alt="">`:''}`+(isPost?x.body.split(/\n\s*\n/).map(t=>`<p>${t}</p>`).join(''):(x.src?media(x):'')+['brief','idea','execution','result'].filter(k=>x[k]).map(k=>`<h3>${k[0].toUpperCase()+k.slice(1)}</h3><p>${x[k]}</p>`).join(''))+`<a class="btn o" href="${isPost?'blog':'projects'}.html">Back</a></div>`}
const f=$('#f')
if(f)f.onsubmit=e=>{e.preventDefault();location.href='mailto:'+C.email+'?subject='+encodeURIComponent('Project enquiry: '+$('#fs').value)+'&body='+encodeURIComponent('Hi Shoaib,\n\nI’m '+$('#fn').value+'.\n\n'+$('#fm').value)}
})()
