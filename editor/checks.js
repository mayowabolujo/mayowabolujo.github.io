// An on-demand same-origin check for the published GitHub Pages files.
// No accounts, logging service or API keys. Never sends any user input.
document.querySelector('#audit').onclick=async function(){
 const display=document.querySelector('output')
 this.disabled=true
 display.style.whiteSpace='pre-wrap'
 display.textContent='Reading the published sitemap…'
 const root=new URL('../',location.href)
 const report=[],assets=new Set(),errors=[],titles=new Set(),descriptions=new Set(),visited=new Set()
 const mark=(pass,error)=>{if(!pass)errors.push(error)}
 const get=async url=>{
  const r=await fetch(url,{cache:'no-store',credentials:'omit'})
  mark(r.ok&&!r.redirected,url+' returned '+r.status+(r.redirected?' after redirect':''))
  return r
 }
 try{
  const xml=await (await get(new URL('sitemap.xml',root))).text()
  const parse=(s,t='text/html')=>new DOMParser().parseFromString(s,t)
  const urls=[...parse(xml,'application/xml').querySelectorAll('loc')].map(n=>n.textContent)
  mark(urls.length>0&&new Set(urls).size===urls.length,'Missing or duplicate URLs')
  for(const url of urls){
   const u=new URL(url)
   if(u.origin!==root.origin||u.protocol!=='https:'||!['/', '/work/'].some(x=>u.pathname===x||x==='/work/'&&u.pathname.startsWith(x))){errors.push('Unexpected sitemap entry');continue}
   const response=await get(url),html=await response.text(),doc=parse(html)
   const canon=doc.querySelector('link[rel=canonical]')?.href,desc=doc.querySelector('meta[name=description]')?.content
   const robots=doc.querySelector('meta[name=robots]')?.content||''
   const obj=JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent)
   const id=(obj.mainEntity||obj.author)['@id']
   mark(canon===url&&id===root.href+'#mayowa','Canonical or entity mismatch '+url)
   mark(!/noindex|none/i.test(robots+' '+(response.headers.get('x-robots-tag')||'')),'Indexing excluded '+url)
   mark(doc.title&&desc&&!titles.has(doc.title)&&!descriptions.has(desc),'Page metadata '+url)
   mark(doc.querySelectorAll('h1').length===1&&doc.body.textContent.includes('Mayowa Bolujo'),'Missing name or heading '+url)
   titles.add(doc.title);descriptions.add(desc)
   for(const el of doc.querySelectorAll('img,script[src],link[rel=stylesheet],link[rel=icon],a[href],meta[property="og:image"]')){
    if(el.tagName==='IMG')mark(el.hasAttribute('alt'),'Missing alt '+url)
    let target=new URL(el.getAttribute('src')||el.getAttribute('href')||el.content,url)
    if(target.origin!==root.origin)continue
    target.hash='';target.search=''
    if(!urls.includes(target.href))assets.add(target.href)
    else if(url===root.href)visited.add(target.href)
   }
   report.push(response.status+' '+u.pathname+' · '+obj['@type']+' · '+doc.title)
  }
  urls.forEach(u=>mark(u===root.href||visited.has(u),'Orphan '+u))
  const links=await get(new URL('links/',root))
  mark(/noindex/.test(parse(await links.text()).querySelector('meta[name=robots]')?.content),'Calling card index control')
  mark((await (await get(new URL('robots.txt',root))).text()).includes('Sitemap: '+root.href+'sitemap.xml'),'robots.txt')
  for(const file of ['assets/roman.woff','assets/slant.woff','assets/sans.woff','assets/mono.woff','assets/mayowa-bolujo.jpg','assets/up-right.svg'])assets.add(new URL(file,root).href)
  await Promise.all([...assets].map(async a=>{const r=await get(a);mark((await r.blob()).size>0,'Empty '+a)}))
  report.push(assets.size+' resources checked · '+links.status+' /links/ · '+errors.length+' issues',...errors)
  display.textContent=report.join('\n')
 }catch(e){display.textContent=report.join('\n')+' Check incomplete. '+e.message}
 finally{this.disabled=false}
}
