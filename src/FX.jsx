import {useEffect,useRef} from 'react'
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
export function Background(){const r=useRef()
 useEffect(()=>{const c=r.current,x=c.getContext('2d');let w,h,id,mx=-999,my=-999
  const P=Array.from({length:innerWidth<768?40:90},()=>({x:Math.random(),y:Math.random(),z:.3+Math.random()}))
  const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight}
  const move=e=>{mx=e.clientX;my=e.clientY;const t=e.target.closest?.('.btn,.stage,.tile');if(!t||calm())return
   const b=t.getBoundingClientRect(),dx=(mx-b.left)/b.width-.5,dy=(my-b.top)/b.height-.5,big=!t.classList.contains('btn')
   t.style.transform=big?`perspective(800px) rotateY(${dx*10}deg) rotateX(${-dy*10}deg)`:`translate(${dx*10}px,${dy*8}px)`}
  const out=e=>{const t=e.target.closest?.('.btn,.stage,.tile');if(t&&!t.contains(e.relatedTarget))t.style.transform=''}
  const draw=()=>{x.clearRect(0,0,w,h)
   const Q=P.map(p=>{if(!calm())p.y=(p.y+.00025*p.z)%1;return[p.x*w,((p.y*h-scrollY*.15*p.z)%h+h)%h,p.z]})
   Q.forEach(([a,b,z],i)=>{x.fillStyle=i%2?'#9b8cff':'#6ee7f0';x.globalAlpha=.6;x.beginPath();x.arc(a,b,z*1.5,0,7);x.fill()
    for(const [d,e] of [...Q.slice(i+1),[mx,my]]){const l=Math.hypot(a-d,b-e);if(l<120){x.globalAlpha=(1-l/120)*.3;x.strokeStyle='#9b8cff';x.beginPath();x.moveTo(a,b);x.lineTo(d,e);x.stroke()}}})
   if(!calm())id=requestAnimationFrame(draw)}
  size();draw();addEventListener('resize',size);addEventListener('pointermove',move);addEventListener('pointerout',out)
  return()=>{cancelAnimationFrame(id);removeEventListener('resize',size);removeEventListener('pointermove',move);removeEventListener('pointerout',out)}},[])
 return <><canvas ref={r} className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true"/><div className="progress" aria-hidden="true"/></>}
export function Sphere({words,group,skills}){const r=useRef()
 useEffect(()=>{const el=[...r.current.children],n=el.length;let a=0,b=.3,va=.004,vb=.001,id,drag=null
  const pts=el.map((_,i)=>{const y=1-2*(i+.5)/n,q=Math.sqrt(1-y*y),t=i*2.39996;return[Math.cos(t)*q,y,Math.sin(t)*q]})
  const tick=()=>{a+=va;b+=vb;if(!drag){va+=(.004-va)*.02;vb+=(.001-vb)*.02}
   const R=Math.min(r.current.offsetWidth/2-50,210)
   pts.forEach(([x,y,z],i)=>{const X=x*Math.cos(a)+z*Math.sin(a),Z=z*Math.cos(a)-x*Math.sin(a),Y=y*Math.cos(b)-Z*Math.sin(b),D=y*Math.sin(b)+Z*Math.cos(b),s=(D+2)/3
    el[i].style.transform=`translate(-50%,-50%) translate(${X*R}px,${Y*R}px) scale(${.5+s*.7})`;el[i].style.zIndex=Math.round(s*10);el[i].dataset.o=.25+s*.75;el[i].style.opacity=el[i].dataset.dim?.1:el[i].dataset.o})
   id=requestAnimationFrame(tick)}
  tick();if(calm()){cancelAnimationFrame(id)}
  const box=r.current,down=e=>drag=[e.clientX,e.clientY],up=()=>drag=null,move=e=>{if(!drag)return;va=(e.clientX-drag[0])*.001;vb=(e.clientY-drag[1])*-.001;drag=[e.clientX,e.clientY]}
  box.addEventListener('pointerdown',down);addEventListener('pointerup',up);addEventListener('pointercancel',up);addEventListener('pointermove',move)
  return()=>{cancelAnimationFrame(id);box.removeEventListener('pointerdown',down);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);removeEventListener('pointermove',move)}},[group])
 return <div ref={r} className="sphere">{words.map(w=><span key={w} data-dim={group&&!skills[group].includes(w)?1:undefined} className="font-display">{w}</span>)}</div>}
export const Letters=({text})=><span aria-label={text}>{text.split(' ').map((w,i)=><span key={i} aria-hidden="true"><span className="inline-block whitespace-nowrap">{[...w].map((c,j)=><span key={j} className="letter" style={{transitionDelay:(i*5+j)*35+'ms'}}>{c}</span>)}</span> </span>)}</span>
export const Marquee=({words})=><div className="marquee" aria-hidden="true"><div>{[...words,...words].map((w,i)=><span key={i} className="font-display">{w}</span>)}</div></div>
