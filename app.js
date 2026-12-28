const qs=s=>document.querySelector(s),query=new URLSearchParams(location.search),page=document.body.dataset.page
function setup(){enhance()
if(page==='contact'){
const form=qs('form')
if(['Role','Project','Brand collaboration'].includes(query.get('type')))form.kind.value=query.get('type')
form.onsubmit=e=>{e.preventDefault();location.href='mailto:'+form.dataset.mail+'?subject='+encodeURIComponent(form.kind.value+' — '+form.person.value)+'&body='+encodeURIComponent(form.brief.value+'\n\n'+form.person.value)}
qs('#copy').onclick=async e=>{try{await navigator.clipboard.writeText(e.target.dataset.mail);e.target.textContent='Copied!'}catch{e.target.textContent='Select email to copy'}}
}}
document.onclick=e=>{
const b=e.target.closest('[data-filter]')
if(b){document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('[data-cat]').forEach(x=>x.hidden=b.dataset.filter!=='all'&&b.dataset.filter!==x.dataset.cat)}
qs('#menu').setAttribute('aria-expanded',qs('nav').classList.toggle('open',!!e.target.closest('#menu')&&!qs('nav').classList.contains('open')))
}
document.onkeydown=e=>{if(e.key==='Escape')qs('#menu').setAttribute('aria-expanded',qs('nav').classList.toggle('open',false))}
function update(data){
let r=render(data,page,document.body.dataset.id||query.get('id'))
document.title=r.title;qs('[name=description]').content=r.desc;qs('#site').innerHTML=r.html;setup()
}
if(['project','post'].includes(page))update(snapshot);else setup()
if(location.protocol!=='file:')fetch('content.json',{cache:'no-cache'}).then(r=>r.json()).then(data=>{if(JSON.stringify(data)!==JSON.stringify(snapshot))update(data)}).catch(()=>{})

function enhance(){
 const pause=qs('.pause'),box=qs('dialog')
 if(pause)pause.onclick=()=>{
   const frozen=qs('.belt').classList.toggle('paused')
   pause.title=frozen?'Resume scrolling':'Pause scrolling'
   pause.setAttribute('aria-label',pause.title)
   pause.textContent=frozen?'▶':'Ⅱ'
 }
 if(box){
   const screen=qs('#screen')
   let active
   const visible=()=>Array.from(document.querySelectorAll('.shot:not([hidden])'))
   function show(tile){
     active=tile
     const movie=tile.dataset.cat==='video'
     const item=document.createElement(movie?'video':'img')
     if(movie){item.controls=true;item.playsInline=true;item.loop=true;item.poster=tile.querySelector('img').src}
     else item.alt=tile.querySelector('img').alt
     item.src=tile.dataset.src
     screen.replaceChildren(item)
     qs('#caption').textContent=tile.dataset.title
     const list=visible()
     qs('#info').textContent=(list.indexOf(tile)+1)+' / '+list.length+' · '+tile.dataset.note
     box.querySelectorAll('[data-move]').forEach(b=>b.hidden=list.length<2)
     if(!box.open)box.showModal()
     if(movie)item.play().catch(()=>{})
   }
   function step(n){let list=visible();show(list[(list.indexOf(active)+n+list.length)%list.length])}
   visible().forEach(tile=>tile.onclick=()=>show(tile))
   box.onclick=e=>{
     if(e.target===box||e.target.closest('.close'))box.close()
     if(e.target.dataset.move)step(Number(e.target.dataset.move))
   }
   box.onkeydown=e=>{if(e.target.tagName!=='VIDEO'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}}
   box.onclose=()=>screen.replaceChildren()
   let start
   screen.ontouchstart=e=>start=e.touches[0].clientX
   screen.ontouchend=e=>{let d=e.changedTouches[0].clientX-start;if(Math.abs(d)>65&&e.target.tagName==='IMG')step(d>0?-1:1)}
 }
 if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
     if(entry.isIntersecting){entry.target.classList.add('appeared');observer.unobserve(entry.target)}
   }),{rootMargin:'0px 0px 35px'})
   document.querySelectorAll('.card,.entry,.shot,.bio,.stats,.line').forEach(node=>observer.observe(node))
 }
}
