
const images={"kiss": "/assets/1847ec164f51378c.webp", "a51": "/assets/c3775055d838f022.webp", "c16": "/assets/7bbc365af0f3052f.webp", "silk": "/assets/0de862fff815c215.webp", "a11": "/assets/4747be58453b0484.webp", "balm": "/assets/cb81932e6bf3e8c8.webp", "bottle": "/assets/8d1c8cdae3a4e304.webp", "glaze": "/assets/53c6e8ac4a5088a7.webp", "drop3": "/assets/c807c28c87fa3c47.webp", "wand": "/assets/0c46bb8beb94ae6d.webp", "a29": "/assets/2bb1c62483b49617.webp", "c22": "/assets/d16b7e75f1d56c27.webp", "c79": "/assets/8b40ffee4f023884.webp", "a2": "/assets/86745830ac3363c7.webp", "a38": "/assets/a04ad8a609ae759b.webp", "a47": "/assets/bb0b4e2874cbf615.webp", "a1": "/assets/dcdfea55a55ccb61.webp", "a17": "/assets/1904d68e6e578a98.webp", "c26": "/assets/95d57b2c2d30fe63.webp", "blush": "/assets/6e66d50d82eaac54.webp", "a7": "/assets/459bed6198a47108.webp", "c102": "/assets/748e7d40054e697f.webp", "a61": "/assets/1bc82d8009459628.webp", "dew": "/assets/f3c24c31927b1a3f.webp", "c57": "/assets/12ad70f4c90050ba.webp", "drop2": "/assets/a200adc06b34211d.webp", "pop": "/assets/43aff3ba5008a2f7.webp", "flower": "/assets/bba579b7b8ed121e.webp", "b64": "/assets/3a07eef43b2aaf88.webp", "cloud": "/assets/a9ba00996602ac12.webp", "halo": "/assets/4deaa06b41ec7bce.webp", "a35": "/assets/47b8f7b6b3e684b8.webp", "drop": "/assets/ebd64b2285145b5f.webp", "melt": "/assets/0d98e36288670428.webp", "velvet": "/assets/3ec758ca0f0c3d8b.webp", "c46": "/assets/77aaeb9bddb70e85.webp", "mist": "/assets/5bad9e50e7e94e8a.webp"};
const $=q=>document.querySelector(q), all=q=>Array.from(document.querySelectorAll(q)),icon=name=>`<svg aria-hidden="true"><use href="#${name}"/></svg>`
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const cash=n=>'Rs. '+n.toLocaleString('en-US')
const art=(id,alt='',props='')=>`<img src="${images[id]}" alt="${alt}" ${props}>`
const colours={
 velvet:[['Scarlet','#b51127','c102','none'],['Tea Rose','#c86973','c26','saturate(.55) brightness(1.23)'],['Mulberry','#70153b','a17','hue-rotate(-27deg) brightness(.8)'],['Cinnamon','#914638','a1','hue-rotate(23deg) saturate(.74)']],
 halo:[['Copper','#c9824c','c26','none'],['Champagne','#e5ba89','a51','brightness(1.13) saturate(.65)'],['Rosé','#cd8887','c22','hue-rotate(-28deg)'],['Espresso','#854b39','c16','brightness(.79)']],
 glaze:[['Rose Jelly','#df6678','a7','none'],['Peach Fizz','#eb9265','a2','hue-rotate(34deg) saturate(1.26)'],['Cherry Crush','#a71e3f','a11','saturate(1.8) brightness(.82)'],['Berry Muse','#884268','a17','hue-rotate(-29deg) brightness(.84)'],['Honey Dip','#b97759','a1','hue-rotate(29deg) saturate(.74) brightness(.83)']],
 blush:[['Apricot','#ec835f','a47','none'],['Petal','#f094a6','a29','hue-rotate(-32deg)'],['Wild Rose','#bc5262','a35','hue-rotate(-28deg) saturate(1.4) brightness(.83)'],['Chai','#af6950','a61','saturate(.72) brightness(.81)']],
 balm:[['Tulip','#f18c99','a7','none'],['Clementine','#f09671','a2','hue-rotate(28deg)'],['Fig','#8d4561','a17','hue-rotate(-30deg) saturate(1.44) brightness(.89)']],
 kiss:[['Jam','#970e37','a11','none'],['Cocoa','#985641','a1','hue-rotate(37deg) saturate(.65)'],['Poppy','#e14d47','a2','hue-rotate(29deg) brightness(1.37)'],['Plum','#682155','a17','hue-rotate(-32deg) brightness(.84)']]
}
const products=[
 ['glaze','Lip Glaze','Lips','Tinted lip oil',2400,'#f9e0e5','8 ml','A sheer lip oil with a cushiony feel and a glass-like finish. Wear it alone for a hint of colour or layer it over your favourite tint.','Sweep the applicator across the centre of your lips and blend towards the edges.','New'],
 ['velvet','Velvet Rouge','Lips','Satin lipstick',3250,'#f3d3d8','3.5 g','Full colour in a satin bullet with a sculpted tip for tracing your lip line. Choose a classic red or go softer with a rose.','Start at the cupid’s bow and draw towards the corners. Press on with a fingertip for a softer edge.','New'],
 ['blush','Cloud Blush','Cheeks','Liquid cheek tint',2950,'#fae4d8','15 ml','A soft veil of colour for your cheeks. The liquid texture blends out to a buildable satin flush.','Start with a tiny dot on each cheek. Tap it out with your fingertips or a soft brush.',''],
 ['halo','Halo Veil','Eyes','Shimmer eye tint',2650,'#f4e3d7','5 ml','A liquid eye colour with a fine pearl shimmer. A little on the inner corner catches the light. A second layer brings out the metallic finish.','Dot onto the centre of the lid and tap gently to blend.',''],
 ['mist','Milk Mist','Skin','Milky face mist',3200,'#ebe6f4','80 ml','A featherlight milky mist with a soft, dewy finish. Tuck it into your bag for a fresh layer of glow.','Shake, close your eyes and spritz lightly from an arm’s length away.','New'],
 ['silk','Skin Silk','Skin','Daily gel cream',3500,'#f3e6dc','50 ml','A lightweight gel cream with a silky finish. Wear it on its own or use it as the first layer in your makeup routine.','Smooth a small amount onto clean skin.',''],
 ['balm','Dew Balm','Lips','Sheer lip balm',1850,'#f9e5e5','4 g','A quick swipe of translucent colour with a soft, balmy finish.','Twist up a little and glide directly onto lips.',''],
 ['dew','Glow Dew','Skin','Illuminating serum',3850,'#f8ead4','30 ml','A luminous serum with a light-catching finish. Go subtle or layer for a little extra sheen.','Press one or two drops onto your cheeks before applying makeup.',''],
 ['kiss','Soft Kiss','Lips','Velvet lip tint',2250,'#ecd9e0','6 ml','A velvety lip tint for soft, blurred colour or a more defined statement lip.','Dab in the middle and tap outwards for a diffused edge.',''],
 ['melt','Melt Oil','Skin','Cleansing oil',3100,'#f7e6d9','80 ml','A silky cleansing oil that turns milky with water. An easy first step for taking off your makeup.','Massage onto dry skin, add a splash of water and rinse.','']
].map(([id,name,cat,type,price,bg,size,desc,use,label])=>({id,name,cat,type,price,bg,size,desc,use,label,shades:colours[id]||[]}))
const get=id=>products.find(p=>p.id===id)
let state={saved:[],bag:[],tones:{}}
try{Object.assign(state,JSON.parse(localStorage.getItem('melou-v1')||'{}'))}catch{}
let {bag,saved,tones}=state
const index=id=>tones[id]||0, tone=id=>colours[id]?.[index(id)]?.[3]||'none', shade=id=>colours[id]?.[index(id)]?.[0]||'', categories=['All','Lips','Cheeks','Eyes','Skin']
function save(){
 try{localStorage.setItem('melou-v1',JSON.stringify(state))}catch{}
 $('#qty').textContent='('+bag.reduce((n,it)=>n+it.n,0)+')'
 $('#heartFlag').hidden=!saved.length
 all('.save').forEach(el=>{let on=saved.includes(el.dataset.id);el.setAttribute('aria-pressed',on);el.setAttribute('aria-label',(on?'Unsave ':'Save ')+get(el.dataset.id).name)})
}
function heart(id){return `<button class="save" data-act="save" data-id="${id}" aria-label="Save ${get(id).name}" aria-pressed="${saved.includes(id)}">${icon('heart')}</button>`}
function swatches(p){return !p.shades.length?'':`<div class="dots" role="group" aria-label="${p.name} shades">${p.shades.map(([name,c],j)=>`<button class="swatch" style="--dot:${c}" aria-label="${name}" title="${name}" data-act="shade" data-i="${j}" data-id="${p.id}" aria-pressed="${index(p.id)===j}"></button>`).join('')}</div>`}
function change(id,i){
 tones[id]=i
 all('[data-id="'+id+'"].swatch').forEach(s=>s.setAttribute('aria-pressed',s.dataset.i==i))
 all('[data-shade="'+id+'"]').forEach(t=>t.textContent=shade(id))
 all('[data-tone="'+id+'"]').forEach(t=>t.style.setProperty('--tone',tone(id)))
 if(id===slides[current][0])paint()
 if($('#viewer canvas'))window.recolour?.(id)
 save()
}
const hero=$('#hero'),stage=$('.stage')
const slides=[
 ['glaze','GLOSS','Fever','A sheer lip oil with a cushiony feel and a mirror-like shine.','c26','#ffdae2','The lip oil edit'],
 ['velvet','ROUGE','Rush','Rich, velvety colour that glides on in a single stroke.','c102','#f5c1c0','The satin lip edit'],
 ['blush','BLUSH','Crush','A liquid cheek tint that blends to a soft, buildable flush.','c46','#f7d2e4','The cheek edit']
]
const mask=[
 'M111 425 Q115 414 140 405 C161 396 176 386 198 397 Q214 405 227 402 C246 398 276 439 282 467 Q263 501 217 498 Q135 493 111 425Z M115 425 Q148 430 182 431 C224 428 242 460 280 467 Q243 459 216 451 C173 445 184 440 115 425Z',
 'M124 609 C144 589 128 521 191 515 C213 515 209 472 252 465 C269 461 300 471 322 451 Q315 465 321 474 C323 507 296 558 271 577 Q233 609 201 625 Q151 643 124 609 Z M125 609 C158 579 158 569 192 551 C226 530 278 499 322 451 C253 528 206 558 172 578Z',
 ''
]
let current=0,drag=null,busy=false
$('.aura').innerHTML=slides.map(([id,,word,,photo],n)=>`<div class="portrait" data-n="${n}" aria-hidden="true"><div class="cover">${art(photo,'',n?'':'fetchpriority="high"')}${n===2?'<div class="cheek"></div>':`<svg viewBox="0 0 520 650"><path fill-rule="evenodd" d="${mask[n]}"/></svg>`}</div></div>`).join('')
stage.innerHTML=slides.map(([id],n)=>`<div class="turntable" data-n="${n}"><button class="flacon" data-id="${id}" data-act="inspect" aria-label="Rotate ${get(id).name} in 3D" data-tone="${id}" style="--tone:${tone(id)}">${art(id)}</button></div>`).join('')
$('.markers').innerHTML=slides.map((s,i)=>`<button data-act="slide" data-i="${i}" aria-label="Show ${get(s[0]).name}"></button>`).join('')
function paint(){
 const id=slides[current][0],s=colours[id][index(id)],portrait=all('.portrait')[current]
 portrait.style.setProperty('--shade',s[1])
 portrait.style.setProperty('--amount',index(id)===0?(current===2?.46:0):.88)
}
function updateHero(){
 const [id,title,word,desc,photo,pink,edit]=slides[current],p=get(id)
 hero.dataset.slide=current
 hero.style.setProperty('--pink',pink)
 $('.pitch').innerHTML=`<small>${icon('star')}${edit}${icon('star')}</small><h1>${title} <i>${word}</i></h1><p>${desc}</p><button class="solid" data-act="view" data-id="${id}">Shop ${p.name}<svg viewBox="0 0 26 20"><path d="M2 10h21m-8-7 8 7-8 7"/></svg></button>`
 $('#palette').innerHTML=`<b>On model <span> / </span> <strong data-shade="${id}">${shade(id)}</strong></b>${swatches(p)}`
 $('.inspect').dataset.id=id
 $('.slideNo').textContent='0'+(1+current)
 all('.markers button').forEach((el,i)=>el.setAttribute('aria-current',i===current))
 all('.flacon').forEach((el,i)=>el.disabled=current!==i)
 paint()
}
const bottles=all('.turntable'),faces=all('.portrait')
function position(v,target=(current+(v>0?1:2))%3){
 const f=Math.abs(v),sign=v<0?-1:1
 for(let j=0;j<3;j++){
  const dist=j===current?-v:j===target?(1-f)*sign:1
  const a=Math.abs(dist)
  bottles[j].style.cssText=`visibility:${a>=1?'hidden':'visible'};opacity:${Math.min(1,1.65*(1-a))};transform:translate3d(${dist*92}%,${a*14}%,${-a*360}px) rotateY(${dist*135}deg) rotateZ(${dist*47}deg)`
  faces[j].style.zIndex=j===current?'0':'1'
  faces[j].style.visibility=a>=1?'hidden':'visible'
  faces[j].style.clipPath=j===current?'none':`inset(0 ${sign<0?a*100:0}% 0 ${sign>0?a*100:0}%)`
  faces[j].firstElementChild.style.setProperty('--dx',((j===current?-v:dist)*16)+'%')
 }
}
function go(i,start=0){
 if(busy)return
 const to=(i+3)%3,dir=to===current?0:((to-current+3)%3===1?1:-1)
 if(!dir&&!start)return
 busy=true
 const begin=performance.now(),duration=reduced.matches?0:dir?780:335
 let changed=false
 function play(now){
  const f=duration?Math.max(0,Math.min(1,(now-begin)/duration)):1
  position(start+(dir-start)*(start?1-(1-f)**3:f*f*(3-2*f)),to===current?(current+(start>0?1:2))%3:to)
  if(f>.4&&!changed&&dir){
   let old=current;current=to;updateHero();current=old;changed=true
   if(!reduced.matches)for(const q of ['.pitch h1','.pitch p','.pitch small','#palette'])$(q).animate([{opacity:.12,translate:'0 15px'},{opacity:1,translate:'0 0'}],{duration:430})
  }
  if(f<1)requestAnimationFrame(play)
  else{current=to;position(0);busy=false;paint()}
 }
 requestAnimationFrame(play)
}
slides.forEach((s,j)=>{current=j;paint()});current=0;position(0);updateHero()
let tx=0,ty=0,px=0,py=0,moving=false
function follow(){
 px+=(tx-px)*.095;py+=(ty-py)*.095
 hero.style.setProperty('--x',px.toFixed(4));hero.style.setProperty('--y',py.toFixed(4))
 moving=Math.abs(tx-px)+Math.abs(ty-py)>.002
 if(moving)requestAnimationFrame(follow)
}
function aim(x,y){if(reduced.matches)return;tx=x;ty=y;if(!moving)follow()}
hero.onpointerdown=e=>{
 if(busy||!e.isPrimary||e.button||e.target.closest('button,#palette,.pageControls'))return
 drag={x:e.clientX,v:0};hero.setPointerCapture(e.pointerId);hero.classList.add('dragging')
}
hero.onpointermove=e=>{
 const r=hero.getBoundingClientRect()
 if(drag){
  drag.v=Math.max(-.99,Math.min(.99,(drag.x-e.clientX)/(.56*r.width)))
  if(!reduced.matches)position(drag.v)
 }else aim((e.clientX/r.width-.5)*2,((e.clientY-r.top)/r.height-.5)*2)
}
function stopDrag(e){
 if(!drag)return
 let v=drag.v;drag=null;hero.classList.remove('dragging')
 if(Math.abs(v)>.005)go(current+(e.type==='pointerup'&&Math.abs(v)>.13?Math.sign(v):0),v)
 else position(0)
 aim(0,0)
}
hero.onpointerup=hero.onpointercancel=hero.onlostpointercapture=stopDrag
hero.onpointerleave=()=>aim(0,0)
hero.onkeydown=e=>{if(e.key==='ArrowLeft')go(current-1);if(e.key==='ArrowRight')go(current+1)}
let cat='All',expanded=false
function card(p){
 const {id,name,bg,price,type,label}=p
 return `<article class="card"><div class="tile" style="--tile:${bg}">
 <button class="photo" data-act="view" data-id="${id}" aria-label="Explore ${name}" data-tone="${id}" style="--tone:${tone(id)}">${art(id,name,'loading="lazy"')}</button>
 ${label?`<span class="label">${label}</span>`:''}${heart(id)}
 <button class="turn" data-act="inspect" data-id="${id}" aria-label="Spin ${name}">${icon("cube")} 3D</button><button class="add" data-act="add" data-id="${id}" aria-label="Add ${name} to bag">${icon('plus')}</button>
 </div><div class="between"><button data-act="view" data-id="${id}" class="name">${name}</button><span class="price">${cash(price)}</span></div>
 <p class="sub">${type}</p>${swatches(p)}</article>`
}
function renderShop(){
 const list=products.filter(p=>cat==='All'||cat===p.cat)
 $('#tabs').innerHTML=categories.map(c=>`<button data-act="tab" data-cat="${c}" aria-pressed="${cat===c}">${c==='All'?'All products':c}</button>`).join('')
 $('#cards').innerHTML=list.slice(0,expanded?products.length:4).map(card).join('')
 $('#more').parentElement.hidden=list.length<=4
 $('#more').textContent=expanded?'Show fewer products':'View all products'
}
renderShop()
const catLinks=categories.map(c=>`<button data-act="cat" data-cat="${c}">${c==='All'?'Shop all':c}</button>`).join('')
$('.catList').innerHTML=catLinks
const looks=[
 ['c22','Pink haze',['halo','glaze'],[[.55,.32],[.72,.74]],[2,0]],
 ['c16','Red velvet',['velvet','halo'],[[.75,.604],[.47,.363]],[0,1]],
 ['c57','Sunlit skin',['dew','blush'],[[.49,.46],[.70,.42]],[0,3]]
]
$('.gallery').innerHTML=looks.map(([photo,name,ids,points],i)=>`<article class="look"><button class="photo" data-act="look" data-i="${i}" aria-label="Shop ${name}">${art(photo,name,'loading="lazy"')}</button><h3>${name}</h3>${points.map(([x,y],j)=>`<button class="pin" data-act="spot" style="left:${x*100-4}%;top:${y*100-5}%" data-i="${i}" data-j="${j}" aria-label="Explore ${get(ids[j]).name}">${icon('plus')}</button>`).join('')}</article>`).join('')
const pair=['mist','silk']
$('.pair').innerHTML=pair.map(id=>art(id,get(id).name,'loading="lazy"')).join('')
const total=ids=>ids.reduce((sum,id)=>sum+get(id).price,0)
$('.pairInfo').innerHTML=`<small>${icon('bloom')}The skin duo</small><h2>Milk & <i>Silk</i></h2><p>Mist first, cream second. Two light layers for mornings when you want to keep it simple.</p>${pair.map(id=>`<button class="between" data-act="view" data-id="${id}">${get(id).name} <span>${get(id).size}</span></button>`).join('')}<button class="solid" data-act="pair">Add both · ${cash(total(pair))}</button>`
document.addEventListener('pointermove',e=>{
 const el=e.target.closest('.tile,.pair')
 if(!el||reduced.matches)return
 let r=el.getBoundingClientRect()
 el.style.setProperty('--tx',2*(e.clientX-r.left)/r.width-1);el.style.setProperty('--ty',2*(e.clientY-r.top)/r.height-1)
})
$('.pair').onpointerleave=()=>{$('.pair').style.cssText=''}
const match=$('#match')
function scrollEffects(){if(!reduced.matches){let r=match.getBoundingClientRect();match.style.setProperty('--s',1-2*(r.top+r.height)/(innerHeight+r.height))}}
addEventListener('scroll',scrollEffects,{passive:true});scrollEffects()
const dlg=$('#drawer'),inside=$('#inside')
let page=null,historyStack=[],focusFrom,toastTimer
function toast(msg){let notice=$('#notice');notice.textContent=msg;notice.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>notice.classList.remove('on'),2000)}
function show(title,html){
 window.closeModel?.()
 $('#drawerName').textContent=title
 $('#back').hidden=!historyStack.length
 inside.innerHTML=html;inside.scrollTop=0
 if(!dlg.open){focusFrom=document.activeElement;dlg.showModal();document.body.classList.add('lock')}
 if(page[0]==='search')$('#term').focus()
 else $('.dbar .circle').focus({preventScroll:true})
 if(!reduced.matches)inside.animate([{opacity:.2},{opacity:1}],{duration:220})
}
function closePanel(){if(dlg.open)dlg.close();window.closeModel?.();historyStack=[];page=null;document.body.classList.remove('lock');focusFrom?.focus({preventScroll:true})}
dlg.oncancel=e=>{e.preventDefault();closePanel()}
dlg.onclick=e=>{if(e.target===dlg&&e.clientX<dlg.getBoundingClientRect().left)closePanel()}
function panel(which,param,replace=false){
 if(!replace&&page)historyStack.push(page)
 page=[which,param]
 screens[which](param)
}
const info=[
 ['Shipping & returns','Standard delivery costs Rs. 200. Shipping is free on orders above Rs. 5,000.','Our sample return policy covers unopened products within 14 days of delivery.','This portfolio store does not ship products or process returns.'],
 ['FAQs','How do I pick a shade?','Take the three-step Shade Finder quiz or compare swatches in any colour product. Photos illustrate the colour family. The actual finish will vary.','Can I change a shade in my bag?','Open the item from your bag, choose a new shade and select Update bag.','Can I place an order?','This is a demo. You can review a sample order without submitting any payment.'],
 ['Contact','How can we help?','Preview a message to our beauty team. This demo does not send or save messages.'],
 ['Privacy','This prototype keeps your bag, selected shades and wishlist in this browser. Clear site data to erase your saved choices.','Forms are for demonstration. Personal details and card information are never submitted.']
]
function line(p,opts={}){
 const i=opts.i??index(p.id),name=p.shades[i]?.[0]
 return `<div class="row productLine"><button class="lineItem" data-act="${opts.cart?'edit':'view'}" data-id="${p.id}" data-i="${opts.j??0}" style="background:${p.bg};--tone:${p.shades[i]?.[3]||'none'}" aria-label="View ${p.name}">${art(p.id)}</button>
 <div class="lineText"><div class="between"><button data-act="${opts.cart?'edit':'view'}" data-i="${opts.j??0}" data-id="${p.id}" class="name">${p.name}</button><span class="price">${cash(p.price*(opts.n||1))}</span></div><div class="sub">${name||p.type} · ${p.size}</div>
 ${opts.cart?`<div class="between"><div class="qty"><button data-act="minus" data-i="${opts.j}" aria-label="Decrease quantity">−</button>${opts.n}<button data-act="plus" data-i="${opts.j}" aria-label="Increase quantity">+</button></div><button class="under" data-act="remove" data-i="${opts.j}">Remove</button></div>`:`<div class="between"><button data-act="add" data-id="${p.id}" class="under">Add to bag</button>${opts.saved?`<button class="under" data-act="save" data-id="${p.id}">Remove</button>`:''}</div>`}</div></div>`
}
const empty=(text)=>`<div class="empty">${icon('bloom')}<h3>${text}</h3><button class="solid" data-act="cat" data-cat="All">Explore products</button></div>`
function searchItems(){
 let q=$('#term').value.toLowerCase().trim()
 const results=products.filter(p=>[p.name,p.cat,p.type,...p.shades.map(v=>v[0])].join(' ').toLowerCase().includes(q))
 $('#results').innerHTML=results.length?results.map(p=>line(p)).join(''):'<p class="spaced">No products found. Try “lip” or “mist”.</p>'
}
function add(id,i=index(id),n=1){const found=bag.find(it=>it.id===id&&it.i===i);if(found)found.n+=n;else bag.push({id,i,n});save()}
function bagTotal(){return bag.reduce((sum,it)=>sum+get(it.id).price*it.n,0)}
function summary(){const val=bagTotal(),ship=val>5000?0:200
 return `<div class="bill"><div class="between">Subtotal<span>${cash(val)}</span></div><div class="between">Shipping<span>${ship?cash(ship):'Free'}</span></div><div class="between"><b>Total</b><b>${cash(val+ship)}</b></div></div>`
}
let editRow=-1,qty=1
function productView(id){
 const p=get(id)
 show(editRow===-1?'Product details':'Edit item',`<div class="itemImage" style="background:${p.bg};--tone:${tone(id)}" data-tone="${id}">${art(p.id,p.name)}<div id="viewer" hidden></div>${heart(id)}<button class="view3d" data-act="spin" data-id="${id}">${icon('cube')} View in 3D</button></div>
 <div class="between pname"><h3>${p.name}</h3><b>${cash(p.price)}</b></div>
 <div class="sub">${p.type} · ${p.size}</div>
 ${p.shades.length?`<div class="shadeRow">Shade <b data-shade="${p.id}">${shade(id)}</b>${swatches(p)}</div>`:''}
 <p>${p.desc}</p>
 <div class="buy"><div class="qty"><button data-act="dq" data-i="-1" aria-label="Decrease quantity">−</button><b id="chooseQty">${qty}</b><button data-act="dq" data-i="1" aria-label="Increase quantity">+</button></div><button class="solid" data-act="commit" data-id="${p.id}">${editRow>=0?'Update bag':'Add to bag'} · <span id="amount">${cash(qty*p.price)}</span></button></div>
 <details><summary>How to use</summary><p>${p.use}</p></details>
 <details><summary>Delivery</summary><p>${info[0][1]}</p></details>`)
}
let step=0,answers=[]
const questions=[
 ['Which colour do you reach for?',['Rose pink','Warm peach','Deep berry','Soft brown'],['#e78c9e','#f79472','#a73958','#ab6954']],
 ['What finish feels like you?',['Glassy shine','Soft velvet','Fresh and balmy']],
 ['How much colour today?',['Just a hint','A soft wash','Make it bold']]
]
function quiz(){
 if(step===3){
  const [c,f,s]=answers,p=get(['glaze','kiss','balm'][f]),i=[[[0,1,3,4],[0,1,3,4],[2,1,2,4]],[[0,2,3,1],[0,2,3,1],[0,2,3,1]],[[0,1,2,2],[0,1,2,2],[0,1,2,2]]][f][s][c]
  change(p.id,i)
  const tip=['Dab a little in the centre and blend out.','One swipe gives your lips a soft wash of colour.','Build up two layers for the richest colour.'][s]
  show('Your match',`<div class="resultPhoto">${art(p.shades[i][2])}${art(p.id,p.name,'style="filter:'+tone(p.id)+'"')}</div><h3>${shade(p.id)}</h3><p>${p.name} · ${cash(p.price)}</p><p>${tip}</p><button class="solid wide" data-act="view" data-id="${p.id}">Explore ${p.name}</button><button class="under" data-act="retry">Start over</button>`)
  return
 }
 const [q,options,c]=questions[step]
 show('Shade Finder',`<div class="quiz"><small>Question ${step+1} of 3</small><div class="track"><div style="width:${(step+1)*100/3}%"></div></div><h3>${q}</h3>${options.map((o,j)=>`<button class="option" data-act="answer" data-i="${j}">${c?`<span style="background:${c[j]}"></span>`:''}${o}</button>`).join('')}${step?'<button class="under" data-act="lastq">Previous question</button>':''}</div>`)
}
const screens={
 menu:()=>show('Menu',`<div class="catList">${catLinks}<button data-act="quiz">Shade Finder</button><button data-act="story">Our Story</button></div>`),
 story:()=>show('Our Story',`<img class="storyImg" src="${images.c79}" alt="Mélou studio portrait"><h3>Meet <i>Mélou</i></h3><p>Mélou started with the idea of a smaller makeup bag. A lip oil you can swipe on between classes. A blush you can tap in with your fingertips. A cream that sits lightly under both.</p><p>We pair simple textures with playful colour, so you can keep your everyday favourites close and still try something new.</p><button class="solid" data-act="cat" data-cat="All">Explore the collection</button>`),
 info:i=>{
  show(info[i][0],`<h3>${info[i][0]}</h3>`+info[i].slice(1).map((s,j)=>i===1&&j%2===0?`<strong>${s}</strong>`:`<p>${s}</p>`).join('')+(i===2?'<form id="message"><textarea rows="5" aria-label="Message" placeholder="Your message" required maxlength="500"></textarea><button class="solid">Preview message</button><output></output></form>':''))
  if(i===2)$('#message').onsubmit=e=>{e.preventDefault();$('#message output').textContent='Draft only · '+$('#message textarea').value}
 },
 view:productView,quiz,
 search:()=>{show('Search',`<input type="search" id="term" aria-label="Search the collection" placeholder="Search by product or shade" maxlength="80"><div id="results" aria-live="polite"></div>`);$('#term').oninput=searchItems;searchItems()},
 saved:()=>show('Wishlist',saved.length?`<h3>Saved for <i>you</i></h3>`+saved.map(id=>line(get(id),{saved:true})).join(''):empty('Your wishlist is empty')),
 look:i=>{const [img,name,ids,,tones]=looks[i];ids.forEach((id,j)=>change(id,tones[j]));show('Get the look',`<img class="storyImg" src="${images[img]}" alt="${name}"><h3>${name}</h3>${ids.map(id=>line(get(id))).join('')}<button data-act="both" data-i="${i}" class="solid wide">Add the pair · ${cash(total(ids))}</button>`)},
 bag:()=>{let v=bagTotal();show('Shopping bag',bag.length?`<p class="ship">${v>5000?'Your order qualifies for free shipping.':'Free shipping on orders over Rs. 5,000.'}</p><div class="track"><div style="width:${Math.min(100,v/50.01)}%"></div></div>${bag.map((it,j)=>line(get(it.id),{...it,cart:true,j})).join('')}${summary()}<button class="solid wide" data-act="checkout">Checkout preview</button><button data-act="close" class="under">Continue shopping</button>`:empty('Your bag is empty'))},
 checkout:()=>show('Checkout preview',`<small>${icon('bloom')}Demo only</small><h3>Order review</h3><p>This is a prototype. No payment or delivery details are needed.</p>${bag.map(({id,n,i})=>`<div class="between review"><span>${n} × ${get(id).name} ${colours[id]?.[i]?.[0]||''}</span><b>${cash(n*get(id).price)}</b></div>`).join('')}${summary()}<button class="solid wide" data-act="finish">Complete demo order</button>`),
 finish:()=>show('Demo complete',`<div class="empty">${icon('bloom')}<h3>Thank you!</h3><p>Preview complete. No order was placed or payment taken.</p><button class="solid" data-act="close">Return to Mélou</button></div>`)
}
function hideMenu(){$('#categories').hidden=true;$('#browse').setAttribute('aria-expanded',false)}
$('#browse').onclick=()=>{const menu=$('#categories');menu.hidden=!menu.hidden;$('#browse').setAttribute('aria-expanded',!menu.hidden)}
addEventListener('keydown',e=>{if(e.key==='Escape')hideMenu()})
document.addEventListener('click',e=>{
 if(!e.target.closest('#browse'))hideMenu()
 const b=e.target.closest('[data-act]');if(!b)return
 const {act:a,id,cat:c}=b.dataset,i=Number(b.dataset.i),j=Number(b.dataset.j)
 switch(a){
 case 'next':go(current+1);break
 case 'prev':go(current-1);break
 case 'slide':go(i);break
 case 'shade':change(id,i);break
 case 'tab':case 'cat':
  if(dlg.open)closePanel();cat=c;expanded=a==='cat';renderShop()
  if(a==='cat')$('#shop').scrollIntoView();else $('#tabs [aria-pressed=true]').focus({preventScroll:true});break
 case 'more':expanded=!expanded;renderShop();if(!expanded)$('#shop').scrollIntoView();break
 case 'save':{
  let add=!saved.includes(id)
  if(add)saved.push(id);else saved.splice(saved.indexOf(id),1)
  save();if(page?.[0]==='saved')screens.saved();if(!dlg.open)toast(add?'Added to wishlist':'Removed from wishlist');break}
 case 'view':editRow=-1;qty=1;panel('view',id);break
 case 'spot':{const l=looks[i],k=l[2][j];editRow=-1;qty=1;change(k,l[4][j]);panel('view',k);break}
 case 'inspect':editRow=-1;qty=1;panel('view',id);toggleModel(get(id));break
 case 'spin':toggleModel(get(id));break
 case 'dq':qty=Math.max(1,qty+i);$('#chooseQty').textContent=qty;$('#amount').textContent=cash(qty*get(page[1]).price);break
 case 'edit':editRow=i;qty=bag[i].n;change(id,bag[i].i);panel('view',id);break
 case 'commit':if(editRow>=0)bag.splice(editRow,1);add(id,index(id),qty);editRow=-1;historyStack=[];panel('bag',null,true);break
 case 'add':add(id);historyStack=[];panel('bag',null,true);break
 case 'pair':case 'both':(a==='pair'?pair:looks[i][2]).forEach(k=>add(k));historyStack=[];panel('bag',null,true);break
 case 'minus':case 'plus':case 'remove':{
  const y=inside.scrollTop
  bag[i].n+=a==='plus'?1:-1;if(a==='remove'||bag[i].n<1)bag.splice(i,1)
  save();screens.bag();inside.scrollTop=y;break}
 case 'finish':bag.length=0;save();historyStack=[];panel('finish',null,true);break
 case 'quiz':step=0;answers=[];panel('quiz');break
 case 'answer':answers[step++]=i;quiz();break
 case 'lastq':step--;quiz();break
 case 'retry':step=0;answers=[];quiz();break
 case 'back':if(historyStack.length)panel(...historyStack.pop(),true);else closePanel();break
 case 'close':closePanel();break
 default:if(screens[a])panel(a,i)
 }
})
$('#news').onsubmit=e=>{e.preventDefault();e.target.reset();$('.emails output').textContent='Preview complete. No email was saved.'}
save()

