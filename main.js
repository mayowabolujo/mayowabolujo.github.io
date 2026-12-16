const $=id=>document.getElementById(id), all=s=>Array.from(document.querySelectorAll(s))
const format=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Toronto',hour:'2-digit',minute:'2-digit',hour12:false})
function time(){ $('clock').textContent=format.format(new Date())+' ET' }
time();setInterval(time,15000)
function menu(on){$('mobile').hidden=!on;$('menu').setAttribute('aria-expanded',String(on));$('menu').innerHTML=on?'Close <span>−</span>':'Menu <span>＋</span>'}
$('menu').onclick=()=>menu($('mobile').hidden)
$('mobile').onclick=()=>menu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('mobile').hidden){menu(false);$('menu').focus()}})
const reduced=matchMedia('(prefers-reduced-motion:reduce)'),portrait=document.querySelector('.portrait'),cities=document.querySelector('.skyline img'),stops=all('.route li'),date=['2025','25–26','2026'],city=['01 &nbsp; Lagos','02 &nbsp; Lagos','03 &nbsp; Toronto']
let queued=false,stop=-1
function scene(){
 const h=innerHeight,y=scrollY
 if(!reduced.matches){
  if(y<h*1.6)portrait.style.transform='translateY('+Math.min(y*.1,80)+'px)'
  const top=cities.parentElement.getBoundingClientRect().top
  if(top<h&&top>-h)cities.style.transform='scale(1.08) translateX('+Math.max(-3,Math.min(3,6*(top/h-.35)))+'%)'
 }else{portrait.style.transform=cities.style.transform=''}
 const n=Math.max(0,stops.filter(x=>x.getBoundingClientRect().top<h*.5).length-1)
 if(n!==stop){stop=n;$('year').textContent=date[n];$('city').innerHTML=city[n];document.querySelector('.track b').style.width=(n+1)*100/3+'%'}
 queued=false
}
const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(scene)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',()=>{if(innerWidth>760)menu(false);schedule()});reduced.addEventListener('change',schedule);scene()
const projects=all('.choose button')
function selectProject(i){
 projects.forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));$(b.getAttribute('aria-controls')).hidden=i!==j})
}
projects.forEach((b,i)=>b.onclick=()=>selectProject(i))
const experiments=[
 ['K-means clustering',[['Cluster 0',31],['Cluster 1',33],['Cluster 2',39]],'103 penguin records grouped by their measurements. A cluster number is not a species label. We’d need a separate comparison to check how well they line up.'],
 ['Diabetes classification',[['Logistic regression','78.9%'],['Decision forest','93.0%']],'Test accuracy on the held-out 30% of our class dataset. The decision forest did better on this split. This exercise has no clinical use.'],
 ['Mushroom classification',[['Logistic regression','100%'],['Decision forest','100%']],'Both models classified 2,437 validation records correctly at a 0.5 threshold. That tie can’t establish how either model will perform on new data or whether a real mushroom is safe.']
]
const ds=all('.datasets button')
ds.forEach((button,i)=>button.onclick=()=>{
 ds.forEach(b=>b.setAttribute('aria-pressed',String(button===b)))
 const [title,rows,description]=experiments[i]
 document.querySelector('#experiment h4').textContent=title
 document.querySelector('.bars').innerHTML=rows.map(([label,value])=>'<div style="--w:'+(i?value:value/103*100+'%')+'">'+label+'<span>'+value+'</span></div>').join('')
 document.querySelector('#experiment p').textContent=description
})
ds[0].click()
const cost=$('cost'),money=v=>(v<0?'−':'')+'$'+Math.abs(v)
function calc(){
 const v=+cost.value,d=220-v
 $('bill').textContent=money(v);$('net').textContent=money(360-v)
 $('verdict').textContent=d?(d>0?'Repair':'Parts')+' leads by '+money(Math.abs(d)):'Equal net value'
 cost.setAttribute('aria-valuetext',money(v))
}
cost.oninput=calc;$('even').onclick=()=>{cost.value=220;calc()};calc()
const flags=all('.receipt input')
flags.forEach(c=>c.onchange=()=>{
 const tax=13*(10*flags[0].checked+5*flags[1].checked)
 $('tax').textContent='$'+(tax/100).toFixed(2);$('total').textContent='Total $'+((1500+tax)/100).toFixed(2)
})
const current=samples.map(r=>r[5]),min=Math.min(...current),max=Math.max(...current),sample=$('sample')
$('wave').setAttribute('d',current.map((v,i)=>(i?'L':'M')+(i*1000/999).toFixed(2)+' '+(222-(v-min)*210/(max-min)).toFixed(2)).join(''))
sample.oninput=()=>{
 const n=+sample.value,row=samples[n]
 $('probe').setAttribute('d','M'+n*1000/999+' 0V234');$('number').textContent=(n+1)+' / 1,000';$('time').textContent=(row[0]*1000).toFixed(1)+' ms'
 all('.meters b').forEach((el,i)=>el.textContent=row[i+2].toFixed(4)+' A')
 sample.setAttribute('aria-valuetext','Sample '+(n+1)+', total '+row[5].toFixed(4)+' amperes')
}
sample.oninput()
const requested = new URLSearchParams(location.search).get('demo')
const selected = projects.findIndex(b => b.getAttribute('aria-controls') === requested)
if (selected >= 0) selectProject(selected)
