import speech from './speech.json'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const scene = new T.Scene()
const camera = new T.OrthographicCamera(-3.3,3.3,2.75,-2.75,.1,60)
const renderer = new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
renderer.setSize(864,720)
document.body.appendChild(renderer.domElement)
scene.background=new T.Color(0xe7e3ff)
scene.add(new T.HemisphereLight(0xfffaff,0xffdad0,1.8))
function light(x,y,z,color,strength){
  const l=new T.DirectionalLight(color,strength)
  l.position.set(x,y,z)
  scene.add(l)
}
light(-4,7,5,0xfff2de,2.2)
light(3,3,-4,0xffdfb3,3)
function place(parent,obj,x,y,z){
  obj.position.set(x,y,z)
  parent.add(obj)
  return obj
}
const group=(p,x=0,y=0,z=0)=>place(p,new T.Group(),x,y,z)
function mesh(p,geo,c,x,y,z){
  return place(p,new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.72})),x,y,z)
}
function ball(p,c,x,y,z,w,h=w,d=w){
  const o=mesh(p,new T.SphereGeometry(1,24,18),c,x,y,z)
  o.scale.set(w,h,d)
  return o
}
function box(p,c,x,y,z,w,h,d,r=.04){
  return mesh(p,new RoundedBoxGeometry(w,h,d,2,r),c,x,y,z)
}
function rod(p,c,a,b,r,s=r){
  const v=new T.Vector3(...a),u=new T.Vector3(...b)
  const obj=mesh(p,new T.CylinderGeometry(s,r,v.distanceTo(u),16),c,...v.clone().lerp(u,.5).toArray())
  obj.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),u.sub(v).normalize())
  return obj
}
function shade(p,x,z,w,d){
  const o=ball(p,0x64559e,x,.008,z,w,.009,d)
  o.material.transparent=true
  o.material.opacity=.16
  o.material.depthWrite=false
}
const ink=0x22233c, white=0xfffafd, wood=0xdb9056, orange=0xf87535, blue=0x6851ce
const hair=0x211a26,skin=0xbb7047,coat=0x26273d,slate=0x353750
const desk=group(scene,1.15,0,-.65)
desk.rotation.y=-.56
shade(desk,0,0,1.55,.9)
box(desk,wood,0,1.22,0,2.42,.13,1.12,.06)
for(const x of [-1,1])for(const z of [-.39,.39])rod(desk,ink,[x,.03,z],[x*.91,1.2,z],.045,.07)
box(desk,slate,0,1.31,.02,1,.055,.68)
for(let i=0;i<4;i++)box(desk,ink,0,1.341,i*.07-.22,.83,.012,.048)
const lid=group(desk,0,1.33,.34)
lid.rotation.x=.2
box(lid,0x646382,0,.345,0,1.02,.7,.05)
ball(lid,white,0,.34,.031,.07,.07,.008)
rod(desk,white,[.84,1.29,.18],[.84,1.61,.18],.125,.15)
rod(desk,0x4a241a,[.84,1.605,.18],[.84,1.616,.18],.13)
mesh(desk,new T.TorusGeometry(.088,.025,10,24),white,1,1.45,.18)
const pot=group(desk,-.92,1.29,.03)
rod(pot,orange,[0,0,0],[0,.28,0],.115,.16)
for(let i=-2;i<=2;i++)ball(pot,0x277866+i*0x050400,i*.065,.44,.02*i,.063,.24,.06).rotation.z=-i*.38
const chair=group(scene,.48,0,-1.65)
box(chair,blue,0,.77,0,.9,.14,.87)
box(chair,blue,0,1.28,-.4,.92,1,.14,.12)
rod(chair,ink,[0,.1,0],[0,.78,0],.07)
for(let i=0;i<5;i++)rod(chair,ink,[0,.11,0],[.44*Math.cos(i*1.257),.05,.44*Math.sin(i*1.257)],.036)
const person=group(scene)
shade(person,0,0,.72,.39)
const hips=group(person)
const body=group(hips)
ball(body,coat,0,.47,0,.455,.642,.305)
box(body,coat,0,.41,0,.84,.91,.54,.17)
ball(body,white,0,.77,.204,.21,.37,.103)
for(const side of [-1,1]){
  box(body,slate,side*.208,.77,.275,.13,.59,.046).rotation.z=-side*.4
  box(body,white,side*.111,.99,.288,.195,.16,.054).rotation.z=side*.59
}
for(let i=0;i<2;i++)ball(body,0xbab5c5,0,.2+i*.19,.3,.029)
rod(body,skin,[0,.94,0],[0,1.36,0],.17)
const head=group(body,0,1.59,0)
ball(head,skin,0,0,0,.554,.607,.515)
ball(head,skin,0,-.23,.065,.475,.397,.438)
const eyes=[]
for(const side of [-1,1]){
  ball(head,skin,.53*side,-.08,0,.102,.148,.097)
  ball(head,0x994532,.561*side,-.08,.066,.052,.081,.036)
  const eye=group(head,.206*side,.003,.478)
  eye.rotation.y=side*.38
  ball(eye,white,0,0,0,.11,.095,.046)
  ball(eye,0x35202b,0,0,.034,.066,.08,.032)
  ball(eye,0x120e1b,0,0,.054,.044,.058,.02)
  ball(eye,white,-.02,.034,.074,.017)
  ball(eye,hair,0,.16,-.01,.132,.032,.029).rotation.z=-side*.13
  eyes.push(eye)
  ball(head,hair,side*.48,.216,-.05,.09,.31,.25)
  ball(head,0x502c28,side*.079,-.225,.491,.106,.019,.021).rotation.z=-side*.16
}
ball(head,skin,0,-.112,.513,.076,.079,.066)
const lips=group(head,0,-.297,.482)
ball(lips,0x441529,0,0,0,.145,.06,.026)
const teeth=ball(lips,white,0,.029,.019,.117,.018,.012)
const tongue=ball(lips,0xe67c77,0,-.034,.018,.079,.016,.009)
ball(head,hair,0,.385,-.09,.603,.36,.531)
for(let i=0;i<15;i++){
  const x=(i%8-3.5)*.136
  ball(head,hair,x,.488+.076*Math.cos(i*2)+.08*(i>7)-x*x*.55,i<8?.258:.025,.146,.184,.2).rotation.z=-.57
}
const limbs=[]
for(const s of [-1,1]){
  const thigh=group(hips,.218*s,0,0)
  rod(thigh,ink,[0,0,0],[0,-.62,0],.197,.141)
  const shin=group(thigh,0,-.61,0)
  ball(shin,ink,0,0,0,.145)
  rod(shin,ink,[0,0,0],[0,-.58,0],.139,.112)
  const shoe=group(shin,0,-.58,0)
  box(shoe,white,0,-.044,.085,.294,.206,.51,.085)
  box(shoe,0xbac0dc,0,-.125,.085,.3,.064,.52)
  const arm=group(body,s*.42,.86,0)
  ball(arm,coat,0,0,0,.159)
  rod(arm,coat,[0,0,0],[0,-.477,0],.156,.119)
  const fore=group(arm,0,-.47,0)
  ball(fore,coat,0,0,0,.12)
  rod(fore,coat,[0,0,0],[0,-.443,0],.118,.096)
  rod(fore,white,[0,-.44,0],[0,-.49,0],.09)
  const hand=group(fore,0,-.55,0)
  ball(hand,skin,0,0,0,.106,.131,.078)
  for(let j=0;j<4;j++)ball(hand,skin,(j-1.5)*.048,-.125,0,.028,.085-.013*Math.abs(j-1.5),.036)
  ball(hand,skin,-s*.1,-.03,0,.046,.09,.046).rotation.z=-s*.6
  limbs.push({s,thigh,shin,shoe,arm,fore,hand})
}
function ramp(a,b,t){
  const x=T.MathUtils.clamp((t-a)/(b-a),0,1)
  return x*x*(3-2*x)
}
window.draw=t=>{
  const rise=ramp(1.1,2.05,t),sit=1-rise,walk=ramp(1.95,2.35,t)*(1-ramp(4,4.5,t))
  const step=(t-2)*Math.PI*2.46,turn=ramp(.65,1.38,t)
  const wave=ramp(4.2,4.85,t)*(1-ramp(6.25,7,t))
  const talk=ramp(.95,1.4,t)*(1-ramp(18.2,18.7,t))
  chair.position.z=-1.65-.45*rise
  person.position.set(.48-1.24*ramp(1.95,3.16,t)+.44*ramp(3.33,4.52,t),0,-1.65+1.18*ramp(2.15,3.3,t)+1.88*ramp(3.16,4.6,t))
  person.rotation.y=.55-1.41*turn+1.08*ramp(2.55,3.65,t)-.22*ramp(4.03,4.6,t)
  hips.position.y=1.345-.39*sit+.055*Math.abs(Math.sin(step))*walk
  body.rotation.x=.13*sit+.2*Math.sin(Math.PI*rise)+.012*Math.sin(t*3)
  body.rotation.y=.084*walk*Math.sin(step)
  head.rotation.set(.16*sit*(1-turn)-.1*turn+.035*Math.sin(4*t),turn*(-person.rotation.y*.75+.07*Math.sin(t*2)),.045*Math.sin(t*2.6))
  for(const eye of eyes)eye.scale.y=1-.94*Math.pow(Math.max(0,Math.cos(t*2.3+2)),80)
  const frame=Math.round(t*20)
  const open=(speech[frame]||0)*.78+(speech[frame+1]||0)*.22
  lips.scale.y=.22+open*1.25
  lips.scale.x=1.04-.26*open
  lips.position.y=-.289-.036*open
  teeth.visible=open>.12
  tongue.visible=open>.38
  for(const {s,thigh,shin,shoe,arm,fore,hand} of limbs){
    const stride=s*Math.sin(step)*walk
    thigh.rotation.x=-1.49*sit-.46*stride
    shin.rotation.x=1.49*sit+.57*Math.max(0,s*Math.cos(step))*walk
    shoe.rotation.x=-thigh.rotation.x-shin.rotation.x
    const greet=s===1?wave:0
    arm.rotation.set(-.48*sit+.39*stride-.22*greet,s*.08,s*(.105+.06*Math.sin(3*t)+1.08*greet))
    fore.rotation.set(-1.18*sit+.084*sit*Math.sin(16*t+s)-.13-.37*Math.max(0,Math.sin(t*2+s))*talk,-s*.19,s*greet*(1.86+.31*Math.sin(t*9)))
    hand.rotation.z=.24*greet*Math.sin(t*9)
  }
  const zoom=ramp(2.4,5.25,t)
  const close=ramp(4.4,6.4,t)*(1-.42*ramp(16.9,18.9,t))
  camera.zoom=1+.215*zoom+1.21*close
  camera.updateProjectionMatrix()
  camera.position.set(-3.7*(1-zoom),4.5-.78*close,12)
  camera.lookAt(.49-.19*zoom-.59*close,1.63+.04*zoom+1.03*close,1.35*close)
  renderer.render(scene,camera)
}
window.draw(0)
