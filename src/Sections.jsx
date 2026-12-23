import {useState} from 'react'
import {Phone,Copy,Github,ExternalLink,Mail,Linkedin,FileText,Award} from 'lucide-react'
import {projects,skills,about,experience,achievements,contact,education,} from './data'
export function Resume({className='btn'}){const [no,set]=useState(false)
 const get=async()=>{const r=await fetch('/resume.pdf',{method:'HEAD'}).catch(()=>null);if(!r?.headers.get('content-type')?.includes('pdf'))return set(true);const a=document.createElement('a');a.href='/resume.pdf';a.download='Jyotsna_G_Resume.pdf';a.click()}
 return <button className={className} onClick={get}><FileText size={16}/>{no?'Resume not added yet':'Download Resume'}</button>}
import {Letters,Marquee} from './FX'
const Link=({href,icon:I,children})=>href?<a className="btn" href={href} target="_blank" rel="noreferrer"><I size={16}/>{children}</a>:null
const S=({id,title,children})=><section id={id} className="reveal mx-auto max-w-6xl px-6 py-24"><h2 className="font-display text-4xl md:text-6xl mb-12"><Letters text={title}/></h2>{children}</section>
function Projects(){return <S id="projects" title="Selected work">{projects.map((p,n)=><article key={p.name} className={'case reveal '+(n<2?'hero-case':'')} style={{'--h':p.hue}}>
  <div><p className="kind">0{n+1} · {p.kind}</p><h3 className="font-display text-3xl md:text-5xl mt-2">{p.name}</h3>
   <p className="mt-5 text-slate-300"><b>Problem. </b>{p.problem}</p><p className="mt-3 text-cyan-100/80">{p.tech.join(' · ')}</p>
   <details className="mt-4"><summary className="btn">Read the case study</summary><p className="mt-4"><b>Solution. </b>{p.solution}</p>{p.mine&&<p className="mt-3"><b>My part. </b>{p.mine}</p>}</details>{p.shots.map(x=><img key={x} src={x} alt={p.name+' screenshot'} loading="lazy" className="mt-4 rounded-xl"/>)}
   <div className="mt-4 flex gap-3"><Link href={p.github} icon={Github}>View code</Link><Link href={p.live} icon={ExternalLink}>Live demo</Link></div></div>
  <ol className="flow" aria-label="Workflow">{p.flow.map((f,i)=><li key={f} style={{'--i':i}}>{f}</li>)}</ol></article>)}</S>}
function Skills(){return <S id="skills" title="My whole toolkit"><div className="bento">{Object.entries(skills).map(([k,v],n)=><div key={k} className="glass reveal" style={{'--h':190+n*27}}><h3 className="font-display text-2xl">{k}</h3><ul>{v.map((s,i)=><li key={s} style={{transitionDelay:i*40+'ms'}}>{s}</li>)}</ul></div>)}</div></S>}
function Contact(){const [done,set]=useState('')
 const copy=async t=>{try{await navigator.clipboard.writeText(t);set(t+' copied')}catch{set('Copy this: '+t)}}
 const rows=[[Mail,contact.email,'https://mail.google.com/mail/?view=cm&fs=1&to='+contact.email,'Write in Gmail'],[Phone,contact.phone,'tel:+91'+contact.phone,'Call']]
 return <S id="contact" title="Let’s build something meaningful.">{rows.map(([I,v,href,label])=><div key={v} className="glass mb-4 flex flex-wrap items-center gap-4"><I className="text-cyan-300"/><span className="font-display text-xl md:text-3xl flex-1 break-all">{v}</span><Link href={href} icon={I}>{label}</Link><button className="btn" onClick={()=>copy(v)}><Copy size={16}/>Copy</button></div>)}
  <p className="text-cyan-200 min-h-6" role="status">{done}</p><div className="mt-4 flex flex-wrap gap-3"><Link href={contact.linkedin} icon={Linkedin}>LinkedIn</Link><Link href={contact.github} icon={Github}>GitHub</Link><Resume/></div></S>}
const Line=({items})=><ol className="timeline">{items.map(x=><li key={x.a} className="reveal glass"><p className="text-cyan-200 text-sm">{x.when}</p><h3 className="font-display text-2xl">{x.a}</h3><p className="text-violet-200">{x.b}</p>{x.c&&<p className="mt-2 text-slate-300">{x.c}</p>}</li>)}</ol>
export default function Sections(){return <>
 <S id="about" title="About me"><p className="font-display text-3xl md:text-5xl max-w-3xl">{about.lead}</p><p className="mt-6 max-w-2xl text-lg text-slate-300">{about.story}</p><p className="mt-6 text-cyan-200">{about.interests.join(' · ')}</p></S>
 <S id="education" title="Education"><Line items={education.map(e=>({when:e.years,a:e.title,b:e.place,c:e.note}))}/></S>
 <Marquee words={Object.values(skills).flat()}/><Skills/><Projects/>
 <S id="experience" title="Experience and internships"><Line items={experience.map(x=>({when:x.period,a:x.role,b:x.org,c:x.points.join(' ')}))}/></S>
 <S id="certifications" title="Certifications and awards"><ul className="grid gap-5 md:grid-cols-3">{achievements.map(a=><li key={a.title} className="cert reveal">{a.image?<img src={a.image} alt={a.title} loading="lazy" className="rounded-lg"/>:<Award className="text-amber-300"/>}<h3 className="font-display text-xl mt-4">{a.title}</h3><p className="mt-2 text-slate-400">{[a.by,a.date,a.score].filter(Boolean).join(' · ')}</p><Link href={a.url} icon={ExternalLink}>Verify</Link></li>)}</ul></S>
 <Contact/>
 <footer className="border-t border-white/10 px-6 py-10 text-center text-slate-400">Jyotsna G · Bengaluru</footer></>}
