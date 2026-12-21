import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'

export async function start($,all,reduced){
 const canvas=$('#world'),renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-8,8,5,-5,.1,65)
 camera.position.z=22
 const pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment()
 scene.environment=pm.fromScene(room,.04).texture;room.dispose();pm.dispose()
 scene.environmentIntensity=.59
 const key=new T.DirectionalLight(0xffeed7,1.74),rim=new T.DirectionalLight(0xfff0c7,2.2)
 key.position.set(-5,8,4);rim.position.set(4,2,-4);scene.add(key,rim,new T.HemisphereLight(0xfff6e9,0xd4a87a,.55))
 const pi=Math.PI,tau=pi*2,S=Math.sin,C=Math.cos,clamp=t=>Math.min(1,Math.max(0,t)),mix=(a,b,t)=>a+(b-a)*t
 function ease(a,b,v){let t=clamp((v-a)/(b-a));return t*t*(3-2*t)}
 function place(obj,parent,x=0,y=0,z=0){parent.add(obj);obj.position.set(x,y,z);return obj}
 const group=(...a)=>place(new T.Group(),...a)
 function mesh(parent,geo,mat,...xyz){return place(new T.Mesh(geo,mat),parent,...xyz)}
 const mat=(color,roughness=.48,metalness=0,props={})=>new T.MeshStandardMaterial({color,roughness,metalness,...props})
 const cylinder=(p,r,t,h,m,y=0,x=0,z=0)=>mesh(p,new T.CylinderGeometry(r,t,h,80,1,false,pi),m,x,y,z)
 const ring=(p,r,t,m,y)=>{let o=mesh(p,new T.TorusGeometry(r,t,12,96),m,0,y,0);o.rotation.x=pi/2;return o}
 const box=(p,w,h,d,r,m,x,y,z)=>mesh(p,new RoundedBoxGeometry(w,h,d,3,r),m,x,y,z)
 const ivory=mat('#e3d3b8',.66),green=mat('#153e30'),black=mat('#191611'),steel=mat('#e9e2d7',.21,.95),brass=mat('#e0a653',.28,.78),java=mat('#512509',.2),milk=mat('#fff1ce',.23)
 function paint(w,h,fn){
  let el=document.createElement('canvas');el.width=w;el.height=h
  fn(el.getContext('2d'),w,h)
  let tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex
 }
 const print=paint(2048,1024,(c,w,h)=>{
  c.fillStyle='#114534';c.fillRect(0,0,w,h)
  c.translate(w/2,h/2);c.fillStyle=c.strokeStyle='#fff4d5';c.textAlign='center'
  c.font='900 240px Fraunces';c.letterSpacing='-19px';c.fillText('bao’s',-6,55,575)
  c.font='bold 28px sans-serif';c.letterSpacing='6px';c.fillText('FRANKFURT AM MAIN',0,322)
  c.font='bold 34px sans-serif';c.letterSpacing='7px';c.fillText('CAFÉ   ✳   BAR',0,155)
  c.lineWidth=8;c.lineCap='round';c.lineJoin='round'
  c.stroke(new Path2D('M-92 -278L75 -278 Q65 -163 -9 -164 Q-80 -164 -92 -278 M76 -265C164 -290 118 -196 56 -208 M-108 -153Q-15 -132 95 -153 M-29 -309C-62 -345 -6 -339 -35 -380 M10 -309C-19 -345 37 -339 6 -380 M-34 -213Q-9 -186 17 -213 M-35 -242v7 M18 -242v7'))
  for(let x of [-1,1]){c.save();c.scale(x,1);for(let i=0;i<3;i++){c.beginPath();c.moveTo(155,-250);c.lineTo(192,-250);c.stroke();c.translate(155,-250);c.rotate(.5);c.translate(-155,250)}c.restore()}
  for(let i=0;i<70000;i++){c.fillStyle=Math.random()<.5?'#fff1':'#0002';c.fillRect(Math.random()*w-1024,Math.random()*h-512,2,2)}
 })
 const cup=group(scene),lid=group(cup,0,1.69),body=mat('white',.76,0,{map:print})
 cylinder(cup,1.37,1.02,3.32,body)
 ring(cup,1.35,.05,ivory,1.65);ring(cup,1.012,.032,green,-1.65)
 cylinder(cup,1.33,1.33,.035,black,1.66)
 const profile=[[0,-.08],[1.4,-.08],[1.46,-.04],[1.465,.035],[1.44,.06],[1.425,.16],[1.39,.2],[1.31,.22],[1.27,.26],[1.2,.47],[1.16,.49],[.99,.49],[.96,.46],[.93,.37],[.88,.33],[.05,.33],[0,.33]]
 mesh(lid,new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),112),ivory)
 ring(lid,1.44,.025,ivory,.045);ring(lid,1.36,.017,ivory,.2)
 box(lid,.35,.02,.1,.01,black,.14,.49,1.06)
 const shadowMap=paint(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#30190188');g.addColorStop(1,'#30190100');c.fillStyle=g;c.fillRect(0,0,128,128)})
 const shadow=mesh(scene,new T.PlaneGeometry(4.7,.54),new T.MeshBasicMaterial({transparent:true,map:shadowMap,depthWrite:false}),0,-3,-4)
 // Sculpt the groove, flanks and wrinkled surface of a roasted bean.
 const geo=new T.SphereGeometry(1,40,26),pos=geo.attributes.position,colors=[]
 for(let i=0;i<pos.count;i++){
  let x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),d=Math.abs(x+.085*S(4*y)),f=clamp(z*4),crease=Math.exp(-d*d*290)*f,noise=.018*S(22*x+5*y)*C(27*y+2*z)+.008*S(62*z+31*x)
  pos.setXYZ(i,x*.69*(1+noise+.05*y),y*(1+noise),(.56*z-.18*clamp(z*2)+.11*Math.sin(Math.min(d*6,pi)) *f-.19*crease+noise))
  let l=.61+noise*5-.77*crease
  colors.push(l,l*.89,l*.8)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
 const roast=mat('#6e381c',.37,0,{vertexColors:true}),beans=[]
 const batch=new T.InstancedMesh(geo,roast,36)
 batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
 batch.frustumCulled=false
 scene.add(batch)
 const layout=[[-.27,1.22,.31],[-.175,-1.7,.39],[.295,-2.36,.4],[.38,1.36,.25],[-.4,-2.27,.24],[.155,-1.29,.205],[-.135,.42,.205],[.37,-1.42,.14]]
 for(let i=0;i<36;i++){
  let bean=new T.Object3D()
  bean.userData=layout[i]||[.46*S(i*9),5+i*.31,.125+.06*C(i)];beans.push(bean)
 }
 // Hopper and espresso group share one vertical axis with the glass.
 const machine=group(scene),metal=group(machine)
 box(metal,3.6,1.55,2.6,.25,green,0,0,0)
 box(metal,3.64,.14,2.63,.06,brass,0,-.61,0)
 cylinder(metal,1.1,1.19,.2,steel,.83)
 const glass=mat('#cde2da',.09,.18,{transparent:true,opacity:.24,depthWrite:false,side:T.DoubleSide})
 cylinder(metal,1.46,.92,1.87,glass,1.87)
 ring(metal,1.46,.045,steel,2.8)
 cylinder(metal,.79,.7,.44,steel,-.93)
 cylinder(metal,.69,.67,.18,brass,-1.2)
 cylinder(metal,.16,.14,.29,steel,-1.4)
 const handle=group(metal,.55,-1.05,.2);handle.rotation.z=-1.68
 cylinder(handle,.14,.14,1,steel,.44);cylinder(handle,.255,.19,1.67,black,1.6);ring(handle,.23,.03,brass,2.37)
 function dial(r,material,z){let disk=cylinder(metal,r,r,.1,material,.03,0,z);disk.rotation.x=pi/2}
 dial(.55,steel,1.3);dial(.47,ivory,1.36)
 for(let i=-5;i<=5;i++){let tick=box(metal,.027,.087,.03,.01,black,.39*S(i*.41),.03+.39*C(i*.41),1.42);tick.rotation.z=-i*.41}
 const needle=group(metal,0,.03,1.46);box(needle,.036,.38,.04,.018,java,0,.15,0)
 for(let x of [-1.14,1.14]){let k=cylinder(metal,.21,.2,.18,steel,0,x,1.31);k.rotation.x=pi/2}
 const drink=group(scene),liquid=mat('#7c3210',.19),fluid=cylinder(drink,.97,.77,1,liquid),cream=cylinder(drink,.98,.97,.15,milk)
 cylinder(drink,1.05,.83,2.63,glass)
 ring(drink,1.04,.035,ivory,1.31);ring(drink,.838,.047,steel,-1.31)
 const swirl=paint(1024,512,(ctx,w,h)=>{
  const img=ctx.createImageData(w,h)
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const u=i/w*tau,y=j/h,x=u+.17*S(10*y+3*u)+.13*C(8*u-6*y)+.04*S(24*y+11*u)
   const v=clamp(1.03-y+.18*S(9*x+3*y)+.07*C(23*x+11*y)+.035*S(66*x-6*y)+.028*Math.random())
   img.data.set([54+198*v,15+165*v,4+119*v,255],(j*w+i)*4)
  }
  ctx.putImageData(img,0,0)
 })
 liquid.map=swirl
 const logo=paint(1024,512,(c,w,h)=>{
  c.textAlign='center';c.fillStyle='#fff2cc'
  c.font='900 290px Fraunces';c.letterSpacing='-19px';c.fillText('bao’s',495,310)
  c.font='bold 42px sans-serif';c.letterSpacing='10px';c.fillText('CAFÉ  ✳  BAR',512,410)
 })
 const mark=mesh(drink,new T.CylinderGeometry(.98,.91,.8,50,1,true,-.91,1.82),new T.MeshBasicMaterial({map:logo,transparent:true,depthWrite:false}),0,.04,0)
 mark.renderOrder=4
 const beads=new T.InstancedMesh(new T.SphereGeometry(1,7,6),mat('#f2d8b5',.06,.45,{transparent:true,opacity:.57}),150)
 const dummy=new T.Object3D()
 for(let i=0;i<150;i++){
  let a=3*S(i*23),y=1.2*C(i*1.41),r=.949+.084*y
  dummy.position.set(S(a)*r,y,C(a)*r)
  dummy.scale.setScalar(.007+.018*Math.random());dummy.scale.y*=1.44;dummy.updateMatrix();beads.setMatrixAt(i,dummy.matrix)
 }
 drink.add(beads)
 const iceMat=mat('#efcfa6',.045,.36,{transparent:true,opacity:.47})
 const ice=Array.from({length:6},()=>box(drink,.61,.62,.57,.105,iceMat,0,0,0))
 const jet=cylinder(scene,.055,.035,1,java),foam=group(scene)
 const jug=group(scene)
 cylinder(jug,.64,.79,1.7,steel);ring(jug,.65,.035,steel,.85)
 const loop=mesh(jug,new T.TorusGeometry(.47,.075,8,32),steel,.69,0,0)
 const streamGeo=new T.TubeGeometry(new T.LineCurve3(new T.Vector3(),new T.Vector3(0,-1,0)),30,.08,10,false)
 const stream=mesh(scene,streamGeo,milk)
 const drops=Array.from({length:21},()=>mesh(foam,new T.SphereGeometry(.066,9,7),milk))

 const latte=new T.Color('#fff7df'),warm=new T.Color('#faf4e2'),sage=new T.Color('#d6e3b6'),tan=new T.Color('#ecc397'),tone=new T.Color(),stage=$('.stage')
// A folding storefront vignette, using the same renderer to avoid a second WebGL context.
 const house=new T.Scene(),view=new T.OrthographicCamera(-4,4,3.6,-3.6,.1,100)
 view.position.set(0,1.9,18);view.lookAt(0,0,0)
 house.environment=scene.environment;house.environmentIntensity=.47
 house.add(key.clone(),rim.clone(),new T.HemisphereLight(0xfff8d8,0xc18746,1.18))
 const base=group(house,0,-2.27),wall=group(base,0,.05,-.52)
 const butter=mat('#ffdc91'),pine=mat('#16503d'),mint=mat('#87a974'),wood=mat('#ae6534'),chalk=mat('#f4e6c2')
 box(base,6.85,.24,3.25,.09,green,0,-.12,.18)
 for(let i=0;i<12;i++)box(base,.56,.06,3.2,.02,chalk,-3.08+i*.56,.02,.18)
 box(wall,6.14,4.5,.45,.06,pine,0,2.23,-.25)
 for(let x of [-2.95,1.01,2.95]){
  box(wall,.24,4.48,.29,.035,green,x,2.24,.05)
  box(wall,.29,.49,.36,.03,green,x,.27,.05)
 }
 const pic=new T.TextureLoader().load('./cafe/57.jpg',()=>{if(inShop)request()});pic.colorSpace=T.SRGBColorSpace
 mesh(wall,new T.PlaneGeometry(3.65,2.46),new T.MeshBasicMaterial({map:pic}),-.96,2.05,.015)
 for(let x of [-2.8,-1.38,.88])box(wall,.068,2.6,.1,.01,green,x,2,.08)
 box(wall,3.86,.12,.49,.02,wood,-.96,.85,.15)
 for(let i=0;i<14;i++)box(wall,.22,.62,.07,.01,pine,-2.67+i*.26,.43,.04)
 box(wall,1.54,3.23,.18,.02,wood,1.98,1.66,.08)
 box(wall,1.32,2.28,.07,.02,butter,1.98,1.98,.18)
 box(wall,.065,2.32,.1,.01,wood,1.98,1.97,.21)
 box(wall,1.36,.07,.1,.01,wood,1.98,2.32,.21)
 box(wall,.07,.4,.16,.035,brass,1.31,1.47,.22)
 function board(parent,text,w,h,x,y,z,bg,fg){
  const map=paint(768,256,(ctx,W,H)=>{ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);ctx.fillStyle=fg;ctx.textAlign='center';ctx.font='900 199px Fraunces';ctx.fillText(text,384,193,686)})
  mesh(parent,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}),x,y,z)
 }
 board(wall,'bao’s',2.45,.89,0,4.09,.17,'#103e2c','#fff2ca')
 board(wall,'10',.75,.52,2.24,4.13,.18,'#103e2c','#fff2ca')
 const canopy=group(wall,0,3.67,.19)
 for(let i=0;i<15;i++){
  const m=i%2?pine:chalk,x=(i-7)*.421
  box(canopy,.423,.07,1.29,.015,m,x,0,.64)
  const trim=cylinder(canopy,.211,.211,.095,m,-.055,x,1.26);trim.rotation.x=pi/2
 }
 const props=group(base,0,.06,0)
 for(let i=0;i<4;i++)box(props,2.21,.12,.13,.025,wood,-1.43,.52,.12+i*.144)
 for(let x of [-2.26,-.6])box(props,.12,.54,.44,.03,green,x,.25,.35)
 for(let x of [-2.87,.36,2.89]){
  cylinder(props,.29,.21,.54,wood,.27,x,.58)
  ring(group(props,x,0,.58),.284,.044,wood,.52)
  for(let j=0;j<10;j++){
   const leaf=mesh(props,new T.SphereGeometry(1,10,9),j%2?mint:pine,x+.19*C(j*2.4),.76+.14*C(j),.58+.19*S(j*2.4))
   leaf.scale.set(.112,.38+.14*C(j),.075);leaf.rotation.z=-.75*C(j*2.4);leaf.rotation.x=.7*S(j*2.4)
  }
 }
 const table=group(props,-.24,0,1.24)
 cylinder(table,.48,.48,.09,butter,.85);cylinder(table,.052,.052,.87,green,.43);cylinder(table,.24,.24,.07,green,.03)
 for(let x of [-.16,.16]){cylinder(table,.093,.068,.19,chalk,1,x,0);cylinder(table,.08,.08,.01,java,1.1,x,0)}
 let inShop=false,look=0
 const holder=$('.shop'),visit=$('#visit'),slot=canvas.parentNode
 function showShop(){
  const v=clamp((innerHeight-holder.getBoundingClientRect().top)/(holder.clientHeight*.87))
  const progress=reduced.matches?1:v
  wall.rotation.x=-pi*.5*(1-ease(.02,.64,progress))
  canopy.rotation.x=1.52-1.28*ease(.48,.94,progress)
  props.scale.setScalar(Math.max(.001,ease(.57,1,progress)))
  base.rotation.y=-.43+.64*progress+look*.34
  renderer.render(house,view)
 }
 holder.addEventListener('pointermove',e=>{if(reduced.matches)return;look=(e.clientX-holder.getBoundingClientRect().left)/holder.clientWidth*2-1;request()})
 holder.addEventListener('pointerleave',()=>{look=0;request()})
 // Prepare materials for the later chapters before the first scroll.
 await renderer.compileAsync(scene,camera)
 renderer.initTexture(swirl)
 renderer.initTexture(logo)
 const root=$('.journey'),opening=$('.opening'),bands=$('.bands'),steps=$('.steps'),copies=all('.copy'),links=all('.steps a'),ribbons=all('.bands div')
 let lastProgress=-1,W,mobile,p=0,target=0,mx=0,my=0,tx=0,ty=0,raf=0,last=0,dirty=true,active=-1
 function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight
  mobile=matchMedia('(max-aspect-ratio:4/5),(max-width:650px)').matches
  W=10*w/h;camera.left=-W/2;camera.right=W/2;camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(1480000/(w*h))));renderer.setSize(w,h,false)
  dirty=true;lastProgress=-1;scroll()
 }
 function draw(t){
  const e=(a,b)=>ease(a,b,p),start=e(.045,.225),exit=e(.665,.875),move=e(.34,.59)
  const X=mobile?0:W*.181,Y=mobile?.95:-.22,unit=mobile?Math.min(.72,W/6.3):Math.min(1,W/12)
  const s=mobile?Math.min(.76,W*.159):Math.min(1.1,W*.083)
  const dx=mx*.10,dy=my*.074
  cup.visible=p<.22
  cup.position.set(dx+X*start,(mobile?.065:-.73)+dy+.055*S(t*1.9)-8*start,0)
  cup.scale.setScalar(s);cup.rotation.set(.22+dy+.075*start,dx+.055*S(t)+start*2.7,-.198+dx*.32+start*.4)
  lid.position.y=1.69+e(.035,.175)*16;lid.rotation.z=.38*start
  shadow.position.set(mix(0,X,move),mix((mobile?.065:-.73)-s*2.25,Y-2.1*unit,move),-4)
  shadow.material.opacity=.56*(1-start)+exit*.72
  shadow.scale.x=mix(s,unit,move)
  let machineY=Y+unit*(mix(-9,-.96,e(.095,.3))+4.88*move+6*exit)
  machine.position.set(X,machineY,0);machine.scale.setScalar(unit);machine.rotation.x=.125;machine.rotation.y=-.13+.07*mx
  machine.visible=p>.08&&p<.87;needle.rotation.z=1.4-2.5*e(.29,.55)+.095*S(150*p)
  batch.count=0
  for(let i=0;i<beans.length;i++){
   const b=beans[i],[x,y,r]=b.userData,drop=e(.06+(i%7)*.011,.316+i*.004),a=i*2.4
   b.visible=p<.83&&(!mobile||i>7||i===0||i===5||i===4||i===2)
   if(!b.visible)continue
   if(i>7&&drop===0){b.visible=false;continue}
   const radius=Math.sqrt(i%9)*.303
   const bx=mobile?Math.sign(x)*W*.382:x*W,by=mobile?(i===5?.28:y*.7+.25):y
   const finish=machineY+unit*(1.16+Math.floor(i/9)*.32-.36*move+.12*S(a))
   b.position.set(mix(bx+dx*S(i),X+radius*C(a)*unit,drop),mix(by+.09*S(t*1.5+i)+dy,finish,drop)+S(pi*drop)*2.7,mix(i%2?2:-2,(radius*S(a)+.24)*unit,drop))
   b.scale.setScalar(mix(r*(mobile?.53:1),.258*unit,drop))
   b.rotation.set(.34*S(i+1)+drop*i,.65*C(a)+dx+drop*4,-.82+i*1.59+.12*S(t+i)+drop*7)
   b.updateMatrix()
   batch.setMatrixAt(batch.count++,b.matrix)
  }
  batch.visible=batch.count>0
  if(batch.visible)batch.instanceMatrix.needsUpdate=true
  const rise=e(.365,.57),fill=e(.54,.81),add=e(.704,.849)
  const dY=Y+unit*(-.42-9*(1-rise)+.42*exit),ds=unit*(1+.49*exit)
  drink.position.set(X,dY,0);drink.visible=p>.36;drink.scale.setScalar(ds);drink.rotation.x=.16;drink.rotation.y=(1-exit)*-.85;mark.visible=exit>.03;mark.material.opacity=exit;beads.visible=fill>.2
  const height=.01+fill*2.27
  fluid.scale.y=height;fluid.position.y=-1.27+height*.5;liquid.color.set('#994411').lerp(latte,add);fluid.rotation.y=add*1.7;fluid.scale.x=fluid.scale.z=.83+.17*fill
  cream.position.y=height-1.27;cream.scale.y=.16+add*1.56;cream.visible=fill>.02
  ice.forEach((cube,i)=>{
   let land=e(.61+.018*i,.729+.018*i)
   cube.visible=p>.6&&land>0
   cube.position.set(.57*S(i*2.4),mix(6,height-1.22+.14*C(i),land),.59*C(i*2.4))
   cube.rotation.set(i*land,.8*i+land,land*i*2)
  })
  const surface=dY+(height-1.26)*ds,spout=machineY-1.48*unit
  jet.visible=p>.515&&p<.72
  const len=Math.max(0,spout-surface)*e(.515,.56)
  jet.scale.set(unit,len,unit);jet.position.set(X,spout-len*.5,.15*unit)
  jug.visible=p>.63&&p<.885;let tilt=e(.63,.722)-e(.803,.885)
  jug.scale.setScalar(unit*.83);jug.rotation.z=tilt*1.172
  jug.position.set(X+unit*(1.26+4*(1-tilt)),Y+unit*(3.15+2*(1-tilt)),0)
  stream.visible=p>.704&&p<.819
  if(stream.visible){
   const arr=streamGeo.attributes.position
   for(let i=0;i<=30;i++){
    const f=i/30,v=mix(e(.798,.819),1,f)*e(.704,.74)
    const rad=(.085+.06*(1-v)+.018*S(24*v+180*p))*unit
    for(let j=0;j<=10;j++)arr.setXYZ(11*i+j,X+unit*(.43-.63*v)+rad*C(tau*j/10),mix(Y+unit*2.99,surface,v*v),rad*S(tau*j/10)+.14)
   }
   arr.needsUpdate=true;streamGeo.computeVertexNormals();stream.frustumCulled=false
  }
  foam.visible=p>.726&&p<.93
  drops.forEach((b,i)=>{const v=clamp((p-.728-.003*i)*7.5);b.scale.setScalar(ds*S(pi*v)*(.5+.5*(i%3)));b.position.set(X+(1.33*v+.22)*S(i*7)*ds,surface+S(v*pi)*(.5+i%4*.25)*ds,ds*C(i*7)*v)})
  if(p!==lastProgress){
  lastProgress=p
  stage.style.backgroundColor=tone.copy(warm).lerp(sage,start).lerp(tan,move).lerp(warm,exit).getStyle()
  stage.style.setProperty('--circle',start*(.96+.04*move))
  const fade=1-e(.015,.125)
  opening.style.opacity=fade;opening.style.transform='translateY('+(-13*(1-fade))+'%)'
  opening.inert=fade<.55;bands.style.transform='translateY('+(-900*e(0,.2)+900*e(.958,1))+'%)';bands.style.opacity=Math.max(fade,e(.958,1))
  if(fade>0||p>.95)ribbons.forEach((b,i)=>b.style.transform='translate3d('+((i?1:-1)*p*10)+'%,0,0) rotate('+(i?-2:3)+'deg)')
  let idx=p<.165?-1:p<.47?0:p<.78?1:2
  if(idx!==active){active=idx;steps.hidden=idx<0;links.forEach((a,i)=>a.classList.toggle('active',i===idx+1))}
  copies.forEach((c,i)=>{
   const a=[.165,.47,.78][i],alpha=e(a,a+.075)*(1-e(a+.28,a+.32))
   c.inert=alpha<.55;c.style.opacity=alpha;c.style.pointerEvents=alpha>.55?'auto':'none'
   c.style.transform='translateY('+(38*(1-alpha))+'px)'
  })
  }
  renderer.render(scene,camera)
 }
 function tick(now){
  raf=0
  const delta=Math.min(64,now-last);last=now
  let k=reduced.matches?1:1-Math.exp(-delta/33)
  p+=k*(target-p);mx+=k*(tx-mx);my+=k*(ty-my)
  if(Math.abs(target-p)<.00022)p=target
  if(inShop){showShop();return}
  draw(reduced.matches?0:Math.min(5,now*.001))
  if(p!==target||Math.abs(tx-mx)+Math.abs(ty-my)>.002||(!reduced.matches&&now<5000&&target===0))request()
 }
 function request(){if(!raf)raf=requestAnimationFrame(tick)}
 function scroll(){
  const near=visit.getBoundingClientRect().top<innerHeight*1.3
  if(near!==inShop){inShop=near;(near?holder:slot).append(canvas);resize();return}
  if(inShop){request();return}
  target=reduced.matches?0:clamp(-root.getBoundingClientRect().top/(root.offsetHeight-canvas.clientHeight))
  if(dirty){p=target;dirty=false}
  if(reduced.matches||target===0||target!==p||lastProgress!==p)request()
 }
 function motion(){document.body.classList.toggle('static',reduced.matches);all('[href="#brew"],nav a:first-child,.scroll').forEach(a=>a.href=reduced.matches?'#menu':'#brew');resize()}
 reduced.addEventListener('change',motion);motion()
 addEventListener('resize',resize);addEventListener('scroll',scroll,{passive:true})
 addEventListener('pointermove',ev=>{if(p>.12||reduced.matches||ev.pointerType==='touch')return;tx=2*ev.clientX/innerWidth-1;ty=1-2*ev.clientY/innerHeight;request()})
}
