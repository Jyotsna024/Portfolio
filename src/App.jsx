import {lazy,Suspense,useEffect,useRef,useState,Component} from 'react'
import {X,Box,LayoutList} from 'lucide-react'
import {Background} from './FX'
import Sections,{Resume} from './Sections'
const Room=lazy(()=>import('./Room'))
const nav=['home','about','education','skills','projects','experience','certifications','contact']
const spots={computer:['Projects','projects','EduEval, urban mobility research, plant disease classification and ArtiSoul.'],bookshelf:['Skills','skills','Languages, web frameworks, data and AI libraries, and tools.'],notebook:['About me','about','A CSE (AI & ML) student who likes building working things.'],certificates:['Certifications','certifications','Microsoft, Oracle and NPTEL certifications.'],window:['Experience','experience','AirKrit India and two virtual internships.'],phone:['Contact','contact','Email, phone, LinkedIn and GitHub.']}
const media=q=>matchMedia(q).matches
const webgl=(()=>{try{return !!document.createElement('canvas').getContext('webgl2')}catch{return false}})()
class Safe extends Component{state={bad:false};static getDerivedStateFromError(){return{bad:true}}render(){return this.state.bad?<p className="p-24">The 3D room could not load. Everything is available below.</p>:this.props.children}}
export default function App(){
 const calm=media('(prefers-reduced-motion: reduce)'),small=media('(max-width: 767px)')
 const [three,setThree]=useState(webgl&&!small),[entered,setEntered]=useState(false),[focus,setFocus]=useState(null),[active,setActive]=useState(true),[free,setFree]=useState(false)
 const hero=useRef(),dot=useRef(),[here,setHere]=useState('')
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setHere(e.target.id)),{rootMargin:'-45% 0px -50%'});document.querySelectorAll('section[id]').forEach(x=>o.observe(x));return()=>o.disconnect()},[])
 useEffect(()=>{document.body.style.overflow=entered?'':'hidden'},[entered])
 useEffect(()=>{const io=new IntersectionObserver(([e])=>setActive(e.isIntersecting));io.observe(hero.current)
  const rv=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('seen')),{threshold:0});document.querySelectorAll('.reveal').forEach(x=>rv.observe(x))
  const key=e=>e.key==='Escape'&&setFocus(null),move=e=>{if(dot.current)dot.current.style.transform=`translate(${e.clientX}px,${e.clientY}px)`}
  addEventListener('keydown',key);addEventListener('pointermove',move)
  return()=>{io.disconnect();rv.disconnect();removeEventListener('keydown',key);removeEventListener('pointermove',move)}},[])
 const go=id=>{setEntered(true);setFocus(null);document.getElementById(id).scrollIntoView({behavior:calm?'auto':'smooth'})}
 return <>
  <Background/>
  {media('(pointer: fine)')&&!calm&&<div ref={dot} className="cursor" aria-hidden="true"/>}
  <header className="fixed top-0 inset-x-0 z-40 flex items-center gap-5 px-6 py-4 bg-[#070a16]/80 backdrop-blur">
   <button className="font-display text-xl mr-auto whitespace-nowrap" onClick={()=>{setFocus(null);scrollTo({top:0})}}>Jyotsna G</button>
   <nav className="flex gap-5 overflow-x-auto text-sm max-w-[70vw]">{nav.map(n=><button key={n} className={'capitalize hover:text-cyan-300 '+((here||'home')===n?'text-cyan-300 underline underline-offset-8':'')} onClick={()=>go(n)}>{n}</button>)}</nav><span className="hidden lg:block"><Resume/></span></header>
  <section ref={hero} id="home" className="relative h-screen min-h-[600px] overflow-hidden">
   {three?<Safe><Suspense fallback={<p className="p-24">Loading the room</p>}><Room on={entered} focus={focus} pick={id=>{setFree(false);setFocus(id)}} free={free&&!focus} calm={calm} active={active}/></Suspense></Safe>
   :<div className="pt-36 px-6 grid grid-cols-2 gap-3 max-w-xl mx-auto">{Object.values(spots).map(([l,id])=><button key={id} className="tile font-display" onClick={()=>go(id)}>{l}</button>)}</div>}
   <div className="pointer-events-none absolute left-6 right-4 md:left-12 bottom-8"><h1 className="font-display text-4xl md:text-6xl max-w-xl">HEY, I’M JYOTSNA.</h1><p className="mt-2 text-slate-300">I BUILD AT THE INTERSECTION OF AI, CODE &amp; CREATIVITY.</p><div className="pointer-events-auto mt-4 flex flex-wrap gap-3"><button className="btn btn-on" onClick={()=>go('projects')}>View Projects</button><Resume/>{three&&<button className="btn" onClick={()=>{setFocus(null);setFree(!free)}}>{free?'Guided view':'Free look'}</button>}</div><p className="hidden"></p></div>
   {webgl&&<button className="btn absolute right-5 top-20 z-20" onClick={()=>{setFocus(null);setThree(!three)}}>{three?<LayoutList size={16}/>:<Box size={16}/>}{three?'Simple view':'3D room'}</button>}
   {focus&&<aside className="panel" role="dialog" aria-label={spots[focus][0]}><button aria-label="Close" className="float-right" onClick={()=>setFocus(null)}><X/></button><h2 className="font-display text-3xl">{spots[focus][0]}</h2><p className="my-4 text-slate-300">{spots[focus][2]}</p><button className="btn btn-on" onClick={()=>go(spots[focus][1])}>Open {spots[focus][0].toLowerCase()}</button></aside>}
  </section>
  <main><Sections/></main>
  {!entered&&<div className="intro" role="dialog" aria-label="Welcome"><p className="font-display text-5xl md:text-7xl">HEY, I’M JYOTSNA.</p><p className="mt-4 px-6 text-center text-slate-300">I BUILD AT THE INTERSECTION OF AI, CODE &amp; CREATIVITY.</p>
   <button autoFocus className="btn btn-on enter mt-10" onClick={()=>setEntered(true)}>Explore My World</button>
   <button className="mt-5 text-sm underline text-slate-400" onClick={()=>go('projects')}>View Projects</button></div>}
 </>}
