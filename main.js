const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
let de=false,current=0
const items=[
['Coffee','Kaffee','#e7e8c3','40.png','Cà phê muối','Espresso|2.70,Doppio|3.50,Americano|3.50,Cortado|3.60,Cappuccino|3.70,Latte|4.70,Flat white|4.20,Espresso tonic|4.20,Thai tea coffee|5.50,Cà phê muối|5.50,Cà phê sữa|4.90'],
['Matcha','Matcha','#cddcad','4.jpg','Earl Grey matcha','Matcha latte|5.90,Earl Grey matcha|6.90,Strawberry matcha|6.90,Matcha tonic|5.90,Matcha muối|7.50'],
['Brunch','Brunch','#f5d0bc','34.png','Tomato no. 1','Tomato no. 1|12.80,Avo smash|12.80,Melted bread · tomato|13.50,Melted bread · kimchi|14.50,Melted bread · tuna|14.50,Avo pancakes 3.0|14.50,Chú bao’s|15.80,Cô bao’s|14.90'],
['Sweet','Süßes','#ffdf9c','8.jpg','Pancakes','Apple cinnamon oats/Bratapfel-Zimt-Oats|7.90,Earl Grey yoghurt/Earl Grey Joghurt|6.90,Lotus pancakes|12.80,Yuzu pancakes|13.80'],
['Drinks','Drinks','#f2d4db','9.jpg','Yuzu & Earl Grey','Yuzu lemonade/Yuzu Limonade|5.50,Bao’s iced tea/Bao’s Eistee|5.50,Chai latte|5.50,Hot chocolate/Heiße Schokolade|4.90,Zinos spritz|8.50,Yuzu spritz|9.50,Espresso martini|10.50,Matcha martini|11.50,Saigon haiball|10.50']
]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function select(n){
 current=(n+items.length)%items.length
 let [en,ger,color,file,label,prices]=items[current]
 $('#menu').style.setProperty('--tone',color)
 $('#feature').src='./cafe/'+file;$('#feature').alt=label
 if(!reduced.matches)$('#feature').animate([{transform:'rotate(13deg) scale(.8)',opacity:.45},{transform:'rotate(-4deg)',opacity:1}],{duration:500,easing:'ease-out'})
 $('figcaption').textContent=label
 all('#tabs button').forEach((button,i)=>{button.textContent=items[i][+de];button.setAttribute('aria-pressed',i===current)})
 $('#prices').innerHTML=prices.split(',').map(item=>{let [name,price]=item.split('|'),[en,ger]=name.split('/');return '<div><strong>'+(de&&ger||en)+'</strong><span>'+(de?price.replace('.',','):price)+'&nbsp;€</span></div>'}).join('')
}
items.forEach((_,i)=>{$('#tabs').append(document.createElement('button'));$('#tabs').lastChild.onclick=()=>select(i)})
select(0)
$('#next').onclick=()=>select(current+1);$('#prev').onclick=()=>select(current-1)
let x
$('figure').ontouchstart=e=>x=e.touches[0].clientX
$('figure').ontouchend=e=>{let dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>40)select(current+Math.sign(dx))}
all('[data-de]').forEach(el=>el.dataset.en=el.textContent)
$('#lang').onclick=()=>{de=!de;document.documentElement.lang=de?'de':'en';all('[data-de]').forEach(el=>el.textContent=el.dataset[de?'de':'en']);select(current)}
function nav(open){$('nav').classList.toggle('on',open);$('#toggle').setAttribute('aria-expanded',open);$('#toggle').textContent=open?'×':'☰'}
$('#toggle').onclick=()=>nav(!$('nav').classList.contains('on'))
document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))nav(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('on')){nav(false);$('#toggle').focus()}})
$('.gallery').innerHTML=['65.png','72.jpg','75.jpg','67.jpg'].map((url,i)=>'<img alt="'+['Shared plates','Café window','Artwork','Drinks'][i]+'" loading="lazy" src="./cafe/'+url+'">').join('')
all('.bands div').forEach((b,i)=>b.innerHTML=Array(6).fill((i?['Vietnamese coffee','Sourdough','Good music','Fresh cakes','Pop-up bar']:['Frankfurt am Main','Coffee','Food','Art','Events']).map(t=>'<span>'+t+'<i></i></span>').join('')).join(''))
new IntersectionObserver(([e])=>{if(e.isIntersecting)e.target.classList.add('reveal')}).observe($('#visit'))
function reveal(){
 const body=document.body
 if(body.classList.contains('ready'))return
 if(!reduced.matches && scrollY<3){
  body.classList.add('arriving')
  const finish=()=>body.classList.remove('arriving')
  setTimeout(finish,1150)
 }
 body.classList.add('ready')
}
function simple(){
 reveal()
 document.body.classList.remove('live');document.body.classList.add('static');$('#world').hidden=true
 all('[href="#brew"]').forEach(a=>a.href='#menu');$('.scroll').style.display='none'
}
$('#world').addEventListener('webglcontextlost',simple)
const entrance=Promise.allSettled([$('#poster').decode(),document.fonts.load('400 24px Anton')]).then(reveal)
try{
 const [module]=await Promise.all([import('./scene.js'),document.fonts.load('900 100px Fraunces'),entrance])
 await module.start($,all,reduced)
 requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add('live')))
}catch(error){console.warn(error);simple()}
