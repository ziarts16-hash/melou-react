
// Revolved bottles and a chrome flower under strip lighting
const modelParts={
 velvet:[['ruby',.78,-2.95,-.3,.14],['gold',.786,-.64,-.58,.02],['gold',.76,-.33,-.25,.04],['gold',.69,-.25,.95,.06],['ruby',.57,.95,1.05,.02],['tint',.53,.99,2.60,.12]],
 halo:[['tint',.75,-2.96,.54,.15],['gold',.74,.54,.71,.04],['ruby',.75,.71,2.97,.21]],
 glaze:[['tint',.75,-2.86,.61,.09],['metal',.75,.64,2.84,.16]],
 blush:[['tint',1.13,-2.53,.32,.22],['metal',.95,.30,.86,.12],['peach',1.17,.25,2.59,1.17]],
 mist:[['snow',.91,-2.98,.85,.2],['metal',.91,.85,.91,.02],['lilac',.91,.91,2.98,.15]],
 silk:[['cream',1.98,-1.62,.33,.25],['metal',1.88,.33,.5,.04],['snow',1.97,.5,1.5,.25]],
 balm:[['pink',.78,-2.68,.6,.1],['metal',.66,.6,1.78,.03],['tint',.58,1.78,2.57,.16]],
 dew:[['gold',1.1,-2.82,.5,.2],['metal',.7,.5,1.67,.06],['snow',.38,1.67,2.82,.36]],
 kiss:[['tint',.89,-2.72,.81,.14],['metal',.7,.83,.96,.04],['pink',.89,.96,2.66,.4]],
 melt:[['honey',.99,-3.03,.98,.21],['metal',.74,.98,1.2,.06],['cream',.86,1.2,2.89,.18]]
}
const inks={ruby:'#710e2c',metal:'#fff4f1',lilac:'#cabbe5',snow:'#f9ece7',peach:'#ffbd9f',pink:'#ffb5c9',gold:'#ffb456',honey:'#d69975',cream:'#ffddcb'}
const shadeHex=id=>colours[id]?.[index(id)]?.[1]||'#fca277'
const webgl=(()=>{try{const gl=document.createElement('canvas').getContext('webgl2');if(!gl)return false;gl.getExtension('WEBGL_lose_context')?.loseContext();return !!window.THREE}catch{return false}})()
function label(id,reverse=false){
 const c=document.createElement('canvas'),ctx=c.getContext('2d'),dark=!['glaze','halo','velvet','blush','kiss'].includes(id)
 c.width=1024;c.height=1024
 ctx.translate(512,512)
 if(['glaze','halo','velvet','kiss','mist','balm'].includes(id))ctx.rotate(-Math.PI/2)
 ctx.fillStyle=dark?'#50152a':'#fffbe9'
 ctx.textAlign='center'
 if(!reverse){
 ctx.drawImage($('.logo img'),-425,-164,850,264)
 ctx.globalCompositeOperation='source-in';ctx.fillRect(-512,-512,1024,1024)
 ctx.globalCompositeOperation='source-over';ctx.font='500 43px DM';ctx.letterSpacing='6px'
 ctx.fillText(get(id).name.toUpperCase(),0,207)
 }else{
 ctx.font='540 63px DM';ctx.fillText('MÉLOU BEAUTY',0,-100)
 ctx.font='400 50px DM';ctx.fillText(get(id).type,0,10)
 ctx.fillText(get(id).size,0,110)
 }
 return c
}
function latheProfile(r,b,t,e,T){
 let a=[new T.Vector2(0,b)]
 for(let i=0;i<=14;i++){let q=i*Math.PI/28;a.push(new T.Vector2(r-e+e*Math.sin(q),b+e-e*Math.cos(q)))}
 for(let i=0;i<=14;i++){let q=i*Math.PI/28;a.push(new T.Vector2(r-e+e*Math.cos(q),t-e+e*Math.sin(q)))}
 a.push(new T.Vector2(0,t));return a
}
function stage3D(parent,id){
 const T=THREE,isFlower=!id
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-4,4,4,-4,.1,50)
 cam.position.z=13
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
 const can=renderer.domElement;parent.append(can)
 renderer.setPixelRatio(Math.min(2,devicePixelRatio))
 const group=new T.Group();scene.add(group)
 const tex=document.createElement('canvas');tex.width=1024;tex.height=512;const dc=tex.getContext('2d')
 const bg=dc.createLinearGradient(0,0,0,512)
 ;['#f8d8d6','#fff','#fffffa','#ffd6d6','#4f2630','#190d19','#ca929b','#fff4eb','#ecc0c5'].forEach((c,i)=>bg.addColorStop(i/8,c))
 dc.fillStyle=bg;dc.fillRect(0,0,1024,512)
 for(const a of [[60,52,'#351425'],[300,55,'#fff'],[434,86,'#39131d'],[560,102,'#ffffff'],[685,40,'#271722'],[740,17,'#fff'],[819,30,'#1e101f'],[864,60,'#fff']]){dc.fillStyle=a[2];dc.fillRect(a[0],44,a[1],425)}
 const env=new T.CanvasTexture(tex);env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace
 scene.environment=env
 scene.add(new T.HemisphereLight(0xfffafa,0xffdbdb,1.25))
 const l=new T.DirectionalLight(0xfffcf4,1.8);l.position.set(-3,5,6);scene.add(l)
 const mats={}
 function material(k){
  if(!mats[k])mats[k]=new T.MeshStandardMaterial({color:k==='tint'?shadeHex(id):inks[k],metalness:k==='metal'?1:.085,roughness:k==='metal'?.095:.23,envMapIntensity:k==='metal'?1.5:.81})
  return mats[k]
 }
 function addMesh(geo,m){let mesh=new T.Mesh(geo,m);group.add(mesh);return mesh}
 if(isFlower){
  for(let i=0;i<6;i++){
   const a=i*Math.PI/3,p=addMesh(new T.SphereGeometry(1,48,32),material('metal'))
   p.position.set(1.54*Math.sin(a),1.54*Math.cos(a),0);p.scale.set(.88,1.53,.72);p.rotation.z=-a
  }
  for(const z of [-.25,.25])addMesh(new T.SphereGeometry(.82,48,32),material('metal')).position.z=z
 }else{
  for(const [k,r,b,t,e] of modelParts[id]){
   const geo=new T.LatheGeometry(latheProfile(r,b,t,e,T),100)
   if(id==='velvet'&&k==='tint'){
    const pos=geo.attributes.position
    for(let i=0;i<pos.count;i++)if(pos.getY(i)>2)pos.setY(i,pos.getY(i)+.78*pos.getX(i))
    geo.computeVertexNormals()
   }
   addMesh(geo,material(k))
  }
  const [,r,b,t]=modelParts[id][0]
  const w=Math.min(2.68,r*2.17),height=Math.min(t-b-.16,w)
  const vert=['glaze','halo','velvet','mist','balm','kiss'].includes(id)
  for(const back of [0,1]){
   const logo=new T.CanvasTexture(label(id,back))
   logo.colorSpace=T.SRGBColorSpace
   const ang=(vert?1.55:w/r)
   const obj=addMesh(new T.CylinderGeometry(r+.004,r+.004,vert?t-b-.23:height,96,1,true,-ang/2+back*Math.PI,ang),new T.MeshBasicMaterial({map:logo,transparent:true,depthWrite:false}))
   obj.position.y=(t+b)/2
  }
 }
 let a=0,b=0
 function size(){const w=parent.clientWidth,h=parent.clientHeight;if(!h)return
  renderer.setSize(w,h,false);cam.top=(isFlower?3.24:3.51)*Math.max(1,h/w);cam.bottom=-cam.top;cam.left=-cam.top*w/h;cam.right=-cam.left;cam.updateProjectionMatrix();draw(a,b)}
 function draw(x,y){a=x;b=y;group.rotation.set(y,x,isFlower?.08:-.055,'XYZ');renderer.render(scene,cam)}
 const watch=new ResizeObserver(size);watch.observe(parent);size()
 return {draw,shade:()=>{mats.tint?.color.set(shadeHex(id));draw(a,b)},destroy:()=>{watch.disconnect();group.children.forEach(o=>{o.geometry.dispose();o.material.map?.dispose();o.material.dispose()});env.dispose();renderer.dispose();renderer.forceContextLoss();can.remove()}}
}
// Cylindrical label projection for browsers without GPU acceleration
function software(parent,id){
 const can=document.createElement('canvas');parent.append(can)
 const ctx=can.getContext('2d'),parts=modelParts[id],labels=[label(id),label(id,true)]
 let last=[0,0]
 function draw(a,b){
  last=[a,b]
  const h=parent.clientHeight,w=parent.clientWidth,s=Math.min(h,w)/7
  if(can.width!=w*2||can.height!=h*2){can.width=w*2;can.height=h*2}ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,can.width,can.height)
  ctx.scale(2,2);ctx.translate(w/2,h/2);ctx.rotate(.06+.13*b);ctx.scale(s,s*Math.cos(b*.55))
  parts.forEach(([key,r,lo,hi,e],i)=>{
   const grad=e===r?ctx.createRadialGradient(-r*.38,-hi+r*.4,0,0,-hi+r,1.16*r):ctx.createLinearGradient(-r,0,r,0),metal=key==='metal',base=key==='tint'?shadeHex(id):inks[key]
   ctx.fillStyle=base;ctx.beginPath();if(id==='velvet'&&key==='tint'){const slope=.78*r*Math.cos(a);ctx.moveTo(-r,-lo);ctx.lineTo(-r,-hi+slope);ctx.lineTo(r,-hi-slope);ctx.lineTo(r,-lo);ctx.closePath()}else ctx.roundRect(-r,-hi,2*r,hi-lo,e);ctx.fill()
   const colors=metal?['#66514e','#ffeae4','#542d3e','#ffe9e9','#fff','#170c0e','#f1ded5','#503031','#ffe8db']:e===r?['#ffffffff','#ffffff80','#fff4','#fff1','#6b183846','#5e380e6b','#fff5']:['#5c312a62','#fff8','#fff2','#fff0','#fff0','#512a2344','#fff3','#3a00186b']
   colors.forEach((v,j)=>grad.addColorStop(j/(colors.length-1),v));ctx.fillStyle=grad;ctx.fill()
   if(i===0){
    const vert=['glaze','halo','velvet','mist','balm','kiss'].includes(id)
    const arc=vert?1.55:Math.min(2.68/r,2.1),labelH=vert?hi-lo-.25:Math.min(hi-lo-.1,2*r)
    labels.forEach((tex,k)=>{for(let j=0;j<96;j++){
     let angle=(j/96-.5)*arc+a+k*Math.PI
     if(Math.cos(angle)<=0)continue
     ctx.drawImage(tex,j*1024/96,0,11,1024,r*Math.sin(angle),-(hi+lo+labelH)/2,r*(Math.sin(angle+arc/96)-Math.sin(angle))+.008,labelH)
    }})
   }
  })
 }
 return {draw,shade:()=>draw(...last),destroy:()=>can.remove()}
}
function rotateObject(el,draw,flower=false){
 let didDrag=false,start=null,target=flower?.11:-.66,pitch=-.11,a=target,b=pitch,frame=0,visible=true,clock=0,alive=true
 function loop(){
  if(!alive||!visible)return
  a+=(target-a)*.17;b+=(pitch-b)*.17
  if(!reduced.matches&&!start)clock+=.012
  draw(a+(flower?.55:.19)*Math.sin(clock),b+.06*Math.sin(clock*.78))
  if((flower&&!reduced.matches)||Math.abs(target-a)+Math.abs(pitch-b)>.001)frame=requestAnimationFrame(loop)
  else frame=0
 }
 const kick=()=>{if(!frame&&visible)frame=requestAnimationFrame(loop)}
 const obs=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(!visible){cancelAnimationFrame(frame);frame=0}else kick()})
 obs.observe(el)
 el.onpointerdown=e=>{if(e.isPrimary){didDrag=false;start=[e.clientX,e.clientY,target,pitch];el.setPointerCapture(e.pointerId)}}
 el.onpointermove=e=>{if(!start)return;if(Math.abs(e.clientX-start[0])+Math.abs(e.clientY-start[1])>5)didDrag=true;target=start[2]+(e.clientX-start[0])*6.28/el.clientWidth;pitch=Math.max(-.88,Math.min(.88,start[3]+(e.clientY-start[1])*2.8/el.clientHeight));kick()}
 el.onlostpointercapture=()=>{start=null;kick()}
 el.onclick=e=>{if(!e.detail||!didDrag){target+=Math.PI;pitch=-.12;kick()}}
 el.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){target+=e.key==='ArrowLeft'?-.65:.65;kick()}}
 if(!flower&&!reduced.matches)target=0
 kick()
 return ()=>{alive=false;cancelAnimationFrame(frame);obs.disconnect();el.onpointermove=el.onpointerdown=el.onlostpointercapture=el.onclick=el.onkeydown=null}
}
function toggleModel(p){
 const el=$('#viewer'),btn=$('.view3d')
 if(!el.hidden){window.closeModel();return}
 el.hidden=false;el.tabIndex=0;el.role='button';el.setAttribute('aria-label','Rotate '+p.name+'. Drag or use arrow keys.')
 $('.itemImage>img').hidden=true
 let viewer
 try{if(webgl)viewer=stage3D(el,p.id)}catch{el.innerHTML=''}
 if(!viewer)viewer=software(el,p.id)
 const off=rotateObject(el,viewer.draw)
 window.recolour=viewer.shade
 btn.innerHTML=icon('cube')+' Photo'
 window.closeModel=()=>{off();viewer.destroy();el.hidden=true;$('.itemImage>img').hidden=false;btn.innerHTML=icon('cube')+' View in 3D';window.closeModel=window.recolour=null}
}
const spin=$('#spin')
const initFlower=new IntersectionObserver(([e])=>{
 if(!e.isIntersecting)return
 initFlower.disconnect()
 try{if(webgl){
  const f=stage3D(spin,null)
  $('#spin img').hidden=true
  rotateObject(spin,f.draw,true);return
 }}catch{spin.querySelector('canvas')?.remove()}
 rotateObject(spin,(a,b)=>$('#spin img').style.transform=`rotateX(${b}rad) rotateY(${a}rad) rotateZ(${a*.52}rad)`,true)
},{rootMargin:'200px'})
initFlower.observe(spin)

