import {Canvas,useFrame} from '@react-three/fiber'
import {Html,RoundedBox,Sparkles,OrbitControls,MeshReflectorMaterial,useGLTF} from '@react-three/drei'
import {Suspense,useEffect,useRef,useState} from 'react'
import * as THREE from 'three'
import {EffectComposer,DepthOfField,Bloom,Vignette} from '@react-three/postprocessing'
import gsap from 'gsap'
import {models} from './data'
export const spots={computer:{label:'Projects',at:[0,2.25,-2]},bookshelf:{label:'Skills',at:[-3.3,2,-2.4]},notebook:{label:'About me',at:[-1.25,1.6,-1.3],top:1},certificates:{label:'Achievements',at:[-1.6,3.35,-2.9]},window:{label:'Experience',at:[1.9,3.2,-2.9]},phone:{label:'Contact',at:[1.35,1.6,-1.3],top:1}}
const M=({c,e,i=1})=><meshStandardMaterial color={c} emissive={e||'#000'} emissiveIntensity={i} roughness={.65}/>
const B=({p,s,c,e,i,r})=><RoundedBox args={s} radius={Math.min(...s)*.3} smoothness={3} position={p} rotation={r} castShadow receiveShadow><M c={c} e={e} i={i}/></RoundedBox>
function Glb({url,at}){return <primitive object={useGLTF(url).scene} position={at}/>}
function Spot({id,on,pick,children}){
 const g=useRef(),[h,setH]=useState(false),{at,label}=spots[id]
 useFrame(()=>g.current.position.y=THREE.MathUtils.lerp(g.current.position.y,h?.07:0,.12))
 return <group ref={g} onClick={e=>{e.stopPropagation();on&&pick(id)}} onPointerOver={e=>{e.stopPropagation();setH(true);document.body.classList.add('hot')}} onPointerOut={()=>{setH(false);document.body.classList.remove('hot')}}>
  {models[id]?<Glb url={models[id]} at={at}/>:children}
  {on&&<Html position={[at[0],at[1]+.75,at[2]]} center zIndexRange={[10,0]}><button className={'tag '+(h?'tag-on':'')} onClick={()=>pick(id)}>{label}</button></Html>}
 </group>}
function Rig({focus,calm,on,free}){
 const v=useRef(calm?{x:0,y:3.3,z:6.4,tx:0,ty:2.2,tz:-1.8}:{x:-8,y:7,z:12,tx:0,ty:1,tz:-1})
 useEffect(()=>{if(!on)return;const s=focus&&spots[focus]
  const to=s?{x:s.at[0]+.7,y:s.at[1]+(s.top?1.7:.4),z:s.at[2]+(s.top?1.9:3.2),tx:s.at[0]+.7,ty:s.at[1],tz:s.at[2]}:{x:0,y:3.3,z:6.4,tx:0,ty:2.2,tz:-1.8}
  const t=gsap.to(v.current,{...to,duration:calm?0:v.current.z>10?3.2:1.4,ease:'power3.inOut'});return()=>t.kill()},[focus,calm,on])
 useFrame(({camera,pointer,size})=>{if(free)return;const c=v.current,far=Math.max(0,1.6-size.width/size.height)*3,k=calm||focus?0:1
  camera.position.set(c.x+pointer.x*.3*k,c.y+pointer.y*.15*k,c.z+(focus?0:far));camera.lookAt(c.tx,c.ty,c.tz)})
 return null}
function Lights({on}){
 const a=useRef(),l=useRef(),s=useRef()
 useFrame((_,d)=>{const f=(r,t,k)=>r.current.intensity=THREE.MathUtils.damp(r.current.intensity,t,k,d)
  f(a,on?.75:.12,1.5);f(l,on?14:0,3);f(s,on?6:0,.8)})
 return <><ambientLight ref={a} color="#8c94d8" intensity={.12}/><pointLight ref={l} position={[-1.8,3,-1.4]} color="#ffb86b" intensity={0} castShadow/><pointLight ref={s} position={[0,2.3,-1.2]} color="#6ee7f0" intensity={0}/><directionalLight position={[3,5,3]} intensity={.5} color="#9b8cff"/></>}
function Life({calm}){
 const code=useRef(),cars=useRef(),star=useRef(),steam=useRef()
 useFrame(({clock})=>{if(calm)return;const t=clock.elapsedTime
  code.current.children.forEach((m,i)=>{const k=Math.min(1,Math.max(0,(t*.8+i*.23)%1.6));m.scale.x=k||.01;m.position.x=-.68+m.geometry.parameters.width*k/2})
  cars.current.children.forEach((m,i)=>m.position.x=1.1+((t*(.25+i*.12)+i*.6)%1.6))
  const s=(t%5)/.8;star.current.visible=s<1;star.current.position.set(1.1+s*1.2,3.9-s*.5,-2.96)
  steam.current.children.forEach((m,i)=>{const k=(t*.4+i/4)%1;m.position.set(.75+Math.sin(k*8+i)*.05,1.75+k*.6,-1.5);m.scale.setScalar(.4+k);m.material.opacity=(1-k)*.25})})
 return <>
  <group ref={code}>{[.32,.21,.1,-.01,-.12,-.23,-.34].map((y,i)=>{const w=[.7,1.1,.5,.9,1.2,.6,.8][i];return <mesh key={y} position={[-.68+w/2,2.25+y,-1.915]}><boxGeometry args={[w,.035,.005]}/><meshBasicMaterial color={['#6ee7f0','#9b8cff','#ffb86b'][i%3]}/></mesh>})}</group>
  <group ref={cars}>{[0,1,2].map(i=><mesh key={i} position={[1.2,2.48+i*.04,-2.95]}><boxGeometry args={[.09,.02,.01]}/><meshBasicMaterial color={i%2?'#ff6b8a':'#ffd9a0'}/></mesh>)}</group>
  <mesh ref={star} rotation={[0,0,-.4]}><boxGeometry args={[.3,.012,.01]}/><meshBasicMaterial color="#fff"/></mesh>
  <mesh position={[.75,1.6,-1.5]}><cylinderGeometry args={[.1,.09,.22,24]}/><meshStandardMaterial color="#9b8cff"/></mesh>
  <group ref={steam}>{[0,1,2,3].map(i=><mesh key={i}><sphereGeometry args={[.05,8,8]}/><meshBasicMaterial transparent color="#fff" depthWrite={false}/></mesh>)}</group></>}
const Cy=({p,a,c,r,e})=><mesh position={p} rotation={r} castShadow><cylinderGeometry args={a}/><M c={c} e={e}/></mesh>
const Ball=({p,r,c,s})=><mesh position={p} scale={s} castShadow><sphereGeometry args={[r,24,24]}/><M c={c}/></mesh>
function Decor(){return <>
 <mesh rotation={[-Math.PI/2,0,0]} position={[0,.005,0]}><planeGeometry args={[12,9]}/><MeshReflectorMaterial resolution={512} blur={[300,100]} mixBlur={1} mixStrength={3} color="#10121f" roughness={.8} metalness={.4}/></mesh>
 {Array.from({length:90},(_,i)=>{const c=i%6,h=[.5,.8,.4,.65,.35,.55][c];return <mesh key={'w'+i} position={[1.03+c*.32+(i*7%3)*.07,2.46+(i*13%17)/17*(h-.08),-2.962]}><planeGeometry args={[.028,.035]}/><meshBasicMaterial color={i%4?'#ffd9a0':'#6ee7f0'}/></mesh>})}
 <group position={[2.55,0,-.5]} rotation={[0,-.7,0]}><RoundedBox args={[.8,.14,.75]} radius={.06} position={[0,.9,0]}><M c="#343a68"/></RoundedBox><RoundedBox args={[.75,1.05,.13]} radius={.06} position={[0,1.55,.38]}><M c="#343a68"/></RoundedBox><Cy p={[0,.45,0]} a={[.05,.05,.8,12]} c="#777"/><Cy p={[0,.08,0]} a={[.45,.45,.06,5]} c="#222"/></group>
 <group position={[1.45,2.1,-2.05]} rotation={[0,-.4,0]}><RoundedBox args={[.95,.65,.07]} radius={.03}><M c="#090b14"/></RoundedBox>{[.15,.28,.2,.4,.33].map((h,i)=><B key={i} p={[-.3+i*.15,-.22+h/2,.045]} s={[.09,h,.01]} c="#9b8cff" e="#9b8cff" i={.6}/>)}<B p={[0,-.45,0]} s={[.08,.3,.06]} c="#333852"/></group>
 {Array.from({length:30},(_,i)=><B key={i} p={[-.4+(i%10)*.09,1.56,-1.43+Math.floor(i/10)*.085]} s={[.07,.02,.065]} c="#596090" e={i%7?'#000':'#6ee7f0'}/>)}<Ball p={[.66,1.53,-1.25]} r={.08} c="#596090" s={[1,.5,1.4]}/>
 <mesh position={[-1.65,1.63,-1.3]}><torusGeometry args={[.17,.035,12,32,Math.PI]}/><M c="#9b8cff"/></mesh><Ball p={[-1.82,1.57,-1.3]} r={.08} c="#222"/><Ball p={[-1.48,1.57,-1.3]} r={.08} c="#222"/>
 <Cy p={[3.6,.3,-2.2]} a={[.3,.22,.6,24]} c="#b8664a"/>{Array.from({length:11},(_,i)=><group key={i} position={[3.6,.6,-2.2]} rotation={[0,i*2.4,.25+(i%3)*.2]}><Ball p={[0,.45+(i%4)*.1,0]} r={.14} c={i%2?'#2f8f6b':'#3fae7e'} s={[.6,2.2,.2]}/></group>)}
 {[[-.25,'#ff6b8a'],[.55,'#6ee7f0']].map(([x,c])=><group key={x} position={[x,3.55,-3]}><B p={[0,0,0]} s={[.62,.85,.05]} c="#efeaff"/><B p={[0,0,.035]} s={[.52,.75,.01]} c="#171a35"/><mesh position={[0,.08,.05]}><torusGeometry args={[.14,.03,8,c==='#ff6b8a'?3:32]}/><meshBasicMaterial color={c}/></mesh></group>)}
 <Cy p={[0,.02,.1]} a={[2,2,.02,48]} c="#262a52"/></>}
export default function Room({on,focus,pick,calm,active,free}){
 const books=['#9b8cff','#6ee7f0','#ffb86b','#e7e3ff','#5661a8'],S={on,pick}
 return <Canvas shadows dpr={[1,1.5]} frameloop={active?'always':'never'} camera={{fov:45}}>
  <color attach="background" args={['#070a16']}/><Lights on={on}/><Rig focus={focus} calm={calm} on={on} free={free}/>{free&&<OrbitControls target={[0,2,-1.8]} enablePan={false} minDistance={3} maxDistance={9} minAzimuthAngle={-.9} maxAzimuthAngle={.9} minPolarAngle={.8} maxPolarAngle={1.55}/>}{on&&<Life calm={calm}/>}<Decor/>
  {!calm&&<Sparkles count={70} scale={[9,4,5]} position={[0,2.5,-.5]} size={1.6} speed={.25} color="#b9b0ff"/>}
  <Suspense fallback={null}>
  <B p={[0,-.1,0]} s={[12,.2,9]} c="#15172b"/><B p={[0,3,-3.15]} s={[12,6.2,.2]} c="#1b1f3c"/>
  <B p={[0,1.4,-1.7]} s={[3.8,.16,1.5]} c="#5a3d4e"/>{[-1.75,1.75].map(x=><B key={x} p={[x,.66,-1.7]} s={[.12,1.32,1.3]} c="#10121f"/>)}
  <mesh position={[-1.75,1.85,-2.1]}><coneGeometry args={[.24,.3,24,1,true]}/><meshStandardMaterial color="#ffb86b" emissive="#ffb86b" emissiveIntensity={on?.8:0} side={2}/></mesh><B p={[-1.75,1.6,-2.1]} s={[.05,.3,.05]} c="#888"/>
  <Spot id="computer" {...S}><RoundedBox args={[1.7,1,.09]} radius={.04} position={[0,2.25,-2]}><M c="#090b14"/></RoundedBox>
   <B p={[0,2.25,-1.95]} s={[1.56,.87,.01]} c="#0d1430" e={on?'#1d4b73':'#000'}/>
   <B p={[0,1.62,-2]} s={[.12,.3,.08]} c="#333852"/><B p={[0,1.52,-1.35]} s={[1,.05,.34]} c="#2b2f4d"/></Spot>
  <Spot id="bookshelf" {...S}><B p={[-3.3,1.7,-2.85]} s={[1.5,3.2,.1]} c="#2a1f33"/>
   {[.3,1.25,2.2,3.2].map(y=><B key={y} p={[-3.3,y,-2.5]} s={[1.55,.08,.7]} c="#5a3d4e"/>)}
   {[.34,1.29,2.24].flatMap((y,r)=>Array.from({length:7},(_,n)=>{const h=.5+((n*3+r)%4)*.09;return <B key={y+'-'+n} p={[-3.88+n*.19,y+h/2,-2.45]} s={[.13,h,.45]} c={books[(n+r)%5]}/>}))}</Spot>
  <Spot id="notebook" {...S}><B p={[-1.25,1.52,-1.3]} s={[.55,.08,.7]} c="#9b8cff" r={[0,.25,0]}/><B p={[-1.25,1.57,-1.3]} s={[.46,.02,.62]} c="#efeaff" r={[0,.25,0]}/><B p={[-.9,1.54,-1.25]} s={[.04,.04,.55]} c="#ffb86b"/></Spot>
  <Spot id="phone" {...S}><B p={[1.35,1.52,-1.3]} s={[.34,.05,.66]} c="#05060c" r={[0,-.3,0]}/><B p={[1.35,1.55,-1.3]} s={[.28,.01,.58]} c="#122" e={on?'#3aa9b4':'#000'} r={[0,-.3,0]}/></Spot>
  <Spot id="certificates" {...S}>{[-2.05,-1.55,-1.05].map((x,n)=><group key={x} position={[x,3.35+(n%2)*.14,-2.99]}><B p={[0,0,0]} s={[.42,.56,.06]} c="#c89b5c"/><B p={[0,0,.04]} s={[.34,.47,.01]} c="#efeaff"/><mesh position={[0,-.11,.06]}><circleGeometry args={[.06,20]}/><M c="#9b8cff"/></mesh></group>)}</Spot>
  <Spot id="window" {...S}><B p={[1.9,3.2,-3.02]} s={[1.9,1.6,.05]} c="#0b1c45" e="#0b1c45"/>
   <mesh position={[2.45,3.65,-2.97]}><circleGeometry args={[.17,32]}/><meshBasicMaterial color="#e9e6ff"/></mesh>
   {[.5,.8,.4,.65,.35,.55].map((h,n)=><B key={n} p={[1.1+n*.32,2.42+h/2,-2.98]} s={[.26,h,.02]} c="#070a16" e={n%2?'#1c1740':'#000'}/>)}
   {[[0,.83,2,.09],[0,-.83,2,.14],[0,0,.05,1.6],[-.97,0,.09,1.7],[.97,0,.09,1.7]].map(([x,y,w,h],n)=><B key={n} p={[1.9+x,3.2+y,-2.94]} s={[w,h,.1]} c="#5a3d4e"/>)}</Spot>
  </Suspense>
  <EffectComposer><DepthOfField target={focus?spots[focus].at:[0,2.2,-2]} focalLength={.03} bokehScale={focus?2.5:0}/><Bloom mipmapBlur intensity={.8} luminanceThreshold={.35}/><Vignette darkness={.65}/></EffectComposer></Canvas>}
