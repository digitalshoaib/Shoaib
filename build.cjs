const fs=require('fs'),render=require('./render.js'),data=require('./content.json'),url=process.argv[2]||'https://digitalshoaib.github.io/Shoaib/'
const write=fs.writeFileSync
const schema={"@context":"https://schema.org","@type":"Person",name:"Shoaib Akhtar",jobTitle:"Creative Digital Marketer",url,sameAs:["https://www.linkedin.com/in/shoaibakhtar-digitalmarketing/","https://dev.to/shoa1bdev"],address:{"@type":"PostalAddress",addressLocality:"Kolkata",addressCountry:"IN"},knowsAbout:["SEO","Performance marketing","Creative strategy","Video editing"]}
for(const [kind,list] of [['project',data.projects],['post',data.posts]])for(const x of list){
if(!/^[a-z0-9-]+$/.test(x.id))throw Error('Invalid id')
x.file=kind+'-'+x.id+'.html'}
write('content.json',JSON.stringify(data,null,2))
write('snapshot.js','const snapshot='+JSON.stringify(data))
let urls=[]
for(let page of ['index','gallery','projects','about','contact','blog','services','resume','project','post']){
let items=page==='project'?data.projects:page==='post'?data.posts:[{}]
for(let p of items){
const path=p.file||page+'.html',route=page==='index'?'':path,r=render(data,page,p.id)
urls.push(url+route)

write(path,`<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${r.title}</title><meta name="description" content="${r.desc}"><meta property="og:title" content="${r.title}"><meta property="og:description" content="${r.desc}"><meta property="og:image" content="${url}hero.webp">${false?'':'<link rel="canonical" href="'+url+route+'">'}<link rel="icon" href="mark.svg"><link rel="stylesheet" href="style.css"><script type="application/ld+json">${JSON.stringify(schema)}</script></head><body id="top" data-page="${page}" data-id="${p.id||''}"><div id="site">${r.html}</div><script src="snapshot.js"></script><script src="render.js"></script><script src="app.js"></script></body></html>`)
}
if(items[0]?.file)write(page+'.html',fs.readFileSync(items[0].file,'utf8').replace(/data-id="[^"]+"/,'data-id=""').replace(/<link rel="canonical"[^>]+>/,'<meta name="robots" content="noindex">'))
}
write('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(x=>'<url><loc>'+x+'</loc></url>').join('')+'</urlset>')
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+url+'sitemap.xml')
