import Intro from './Intro'
import { download } from './download'
import { useEffect, useState } from 'react'
import { FiArrowUpRight, FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiMail,  FiMenu, FiX, FiStar } from 'react-icons/fi'
import { pages, projects, awards, skills, credentials, github, linkedin, email } from './content'

const routes = {home:Home, projects:Projects, about:About, skills:Skills, achievements:Awards, certifications:Credentials, contact:Contact}
const name = 'M Rushendra Sai Murali Krishna'

function Resume() {
  return <a className="button" href="./Rushendra-Resume.pdf" download onClick={download}><FiDownload/> Download résumé (PDF)</a>
}

function Home() {
  return <>
    <div className="hero">
      <div><small>Hyderabad, India &nbsp; / &nbsp; Class of 2027</small>
        <h1>M Rushendra<br/><em>Sai Murali</em> <br/>Krishna<span>.</span></h1>
        <p>I’m a computer science student at CMR Engineering College. I build AI tools and web apps for interview practice, shopping and event planning.</p>
        <div className="actions"><a className="button primary" href="#projects">Explore projects <FiArrowRight/></a><Resume/></div>
      </div>
      <Intro/>
    </div>
    <div className="strip">{[['about','9.67/10','B.Tech CGPA'],['projects',projects.length,'GitHub repositories'],['achievements','1st place','National hackathon'],['certifications','Training','Courses & credentials']].map(([url,title,label])=>
      <a key={url} href={'#'+url}><strong>{title}</strong>{label} <FiArrowUpRight/></a>)}</div>

  </>
}
function About() {
  return <div className="split"><div>
    <p>I’m Rushendra, a B.Tech student from Khammam district, Telangana. I live in Hyderabad and study Computer Science and Engineering with a specialization in Data Science.</p>
    <p>My AI Mock Interview Coach grew out of a practical question. How can students rehearse for a specific job and get useful feedback on each answer? The coach uses a résumé and job description to tailor each practice session.</p>
    <p>Outside coding, I represent my class, coordinate technical workshops and take part in hackathons. I’m interested in software engineering, full-stack development and applied AI.</p>
    <h2>Education</h2>
    {[
      ['2023–2027','CMR Engineering College','B.Tech CSE (Data Science) · CGPA 9.67/10'],
      ['2023','Sri Chaitanya Jr. College','Intermediate (MPC) · 951/1000'],
      ['2021','V V Vidyalayam','SSC · GPA 10/10'],
    ].map(([year,title,score])=><article key={year}><small>{year}</small><h3>{title}</h3>{score}</article>)}
  </div><aside>
    <img src="./profile.jpg" alt={name}/><h3>{name}</h3><p>Medchal, Hyderabad, Telangana, India</p>
    <Resume/><br/>
    <a href="https://leetcode.com/u/rushi_2115/">LeetCode ↗</a>
  </aside></div>
}
function Cards({items}) {
  return <div className="grid">{items.map(([title,repo,type,text,stack])=>
    <a className="card" key={repo} href={github+'/'+repo}>
      <small>{type} <FiArrowUpRight/></small><h3>{title}</h3><p>{text}</p><b>{stack}</b>
    </a>)}</div>
}
function Projects() {
  const [filter,setFilter]=useState('All')
  const items=projects.filter(p=>filter==='All'||p[2]===filter)
  return <><div className="actions">{['All','AI','Web','Practice'].map(type=>
    <button key={type} aria-pressed={type===filter} onClick={()=>setFilter(type)}>{type}</button>)}
    <span aria-live="polite">{items.length} repositories</span></div><Cards items={items}/>
    <p><a href={github+'?tab=repositories'}>View the latest repositories on GitHub ↗</a></p></>
}
function List({items}) {
  return <div className="grid">{items.map(([label,title,detail])=>
    <article key={title}><small><FiStar/> {label}</small><h3>{title}</h3><p>{detail}</p></article>)}</div>
}
function Skills(){return <List items={skills}/>}
function Awards(){return <List items={awards}/>}
function Credentials(){return <List items={credentials}/>}
function Contact(){
  const [status,setStatus]=useState('')
  async function send(e){
    e.preventDefault()
    const form=e.currentTarget
    setStatus('Sending…')
    try {
      const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}})
      if(!response.ok) throw Error()
      form.reset()
      setStatus('Thanks! Your message was submitted.')
    } catch {setStatus('Could not send. Please try again or email me directly.')}
  }
  return <div className="split">
    <div><h2>Let’s talk.</h2><p>Have an internship opportunity, a project idea or a question about my work? Send me a message.</p>
      <p><a href={'mailto:'+email}>{email}</a></p>
      <address>Medchal, Hyderabad, Telangana, India<br/>Home district · Khammam, Telangana</address><Resume/>
    </div>
    <form action="https://formspree.io/f/mqedndgr" method="post" onSubmit={send}>
      <label>Your name<input name="name" required autoComplete="name" maxLength="100"/></label>
      <label>Email<input type="email" name="email" required autoComplete="email"/></label>
      <label>Message<textarea name="message" required rows="5" maxLength="4000"/></label>
      <button className="primary" disabled={status==='Sending…'}>Send message <FiArrowRight/></button>
      <p role="status">{status}</p><small>Delivered through Formspree</small>
    </form></div>
}
export default function App(){
  const [open,setOpen]=useState(false)
  const [current,setCurrent]=useState('home')
  useEffect(()=>{
    const sections=[...document.querySelectorAll('main section')]
    const target=location.pathname.split('/').pop().replace('.html','')
    if(target && target!=='index' && pages[target] && !location.hash) history.replaceState(null,'','./#'+target)
    document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
    function update(){
      const active=sections.filter(s=>s.getBoundingClientRect().top<=innerHeight*.33).pop()
      setCurrent(innerHeight+scrollY>=document.documentElement.scrollHeight-3?'contact':active?.id||'home')
      document.documentElement.style.setProperty('--read',scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))
    }
    update()
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting){
        entry.target.classList.add('seen')
        observer.unobserve(entry.target)
      }
    })
    sections.slice(1).forEach(el=>observer.observe(el))
    window.addEventListener('scroll',update,{passive:true})
    window.addEventListener('resize',update)
    return ()=>{
      observer.disconnect()
      window.removeEventListener('scroll',update)
      window.removeEventListener('resize',update)
    }
  },[])
  return <>
    <header onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}>
      <a className="brand" href="#home" onClick={()=>setOpen(false)}><span>✦</span> Rushi</a>
      <button className="menu" aria-label="Navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<FiX/>:<FiMenu/>}</button>
      <nav className={open?'open':''}>{Object.entries(pages).map(([slug,title])=>
        <a key={slug} aria-current={current===slug?'location':undefined} onClick={()=>setOpen(false)} href={'#'+slug}>{title}</a>)}</nav>
      <a className="topLink" href="./Rushendra-Resume.pdf" download onClick={download}>Résumé <FiDownload/></a>
    </header>
    <main>{Object.entries(routes).map(([slug,Section],i)=>
      <section key={slug} id={slug}>
        {i>0 && <div className="label"><small>0{i}</small><h2>{pages[slug]}</h2></div>}
        <Section/>
      </section>)}</main>
    <footer><a href="#home">↑ Back to top</a><a href={github}><FiGithub/> GitHub</a><a href={linkedin}><FiLinkedin/> LinkedIn</a><a href={'mailto:'+email}><FiMail/> Email</a></footer>
  </>
}
