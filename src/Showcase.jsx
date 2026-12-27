import {FaSalesforce} from "react-icons/fa"
import {useState,useRef} from 'react'
import {FiArrowLeft,FiArrowRight,FiArrowUpRight,FiGithub,FiMic,FiCalendar,FiLayers,FiFileText,FiCheckSquare,FiClock,FiUsers,FiCoffee,FiShoppingBag,FiScissors,FiGrid,FiCode,FiAward,FiBookmark,FiSearch,FiPlus,FiCpu,FiGlobe,FiDatabase,FiTool,FiTerminal} from 'react-icons/fi'
import {SiGooglecloud,SiCisco,SiHackerrank} from 'react-icons/si'
import {projects,credentials,skills,awards,github} from './content'
import './showcase.css'
import demos from './demos.json'

function DemoLink({repo}){
  const demo=demos.find(item=>item.repo===repo)
  if(!demo) return null
  return <a className="demoLink" href={'./demos/'+demo.path}>
    {demo.kind==='Static app'?'Open live demo':'Try interactive sample'} <FiArrowUpRight/>
  </a>
}

const visuals=[FiMic,FiLayers,FiCalendar,FiFileText,FiCheckSquare,FiClock,FiUsers,FiCoffee,FiShoppingBag,FiScissors,FiGrid,FiCode]
const number=n=>String(n+1).padStart(2,'0')

function Illustration({index}){
  const Icon=visuals[index] || FiCode
  return <div className={'illustration art'+index%4} aria-hidden="true">
    <div className="object">
      <div className="plate shadowPlate"/>
      <div className="plate glassPlate"/>
      <div className="plate symbol"><Icon strokeWidth={1.45}/></div>
      <span className="detail">
        {index===0 ? [8,16,25,13,20,29,12,17,7].map((n,i)=><i key={i} style={{height:n}}/>) :
          index===2 ? <FiCheckSquare/> : <FiCode/>}
      </span>
    </div>
  </div>
}

const featured=projects.slice(0,4)
const steps=[
  ['Résumé + job description','Practice interview','Feedback report'],
  ['Find similar offers','Compare prices','Apply rewards'],
  ['Book an event','Request a manager','Download invoice'],
  ['Upload a PDF','Ask a question','Read the answer'],
]
function ProjectPreview({index}){
  const Icon=visuals[index]
  return <div className={'blueprint art'+index} key={index} aria-hidden="true">
    <div className="process">
      <div className="processTop"><Icon/> <span>{featured[index][0]}</span></div>
      {steps[index].map((text,i)=><div className="processRow" key={text}>
        <b>{number(i)}</b>{text}
      </div>)}
    </div>
  </div>
}
function FeaturedProjects(){
  const [step,setStep]=useState(0)
  const current=((step%4)+4)%4
  const [title,repo,,description,stack]=featured[current]
  const touch=useRef(null)
  function select(i){
    const distance=(i-current+4)%4
    setStep(step+(distance===3?-1:distance))
  }
  return <div className="spotlight" role="group" aria-label="Featured projects">
    <div className="projectStage"
      onTouchStart={e=>{touch.current=e.touches[0]}}
      onTouchEnd={e=>{
        if(!touch.current)return
        const dx=e.changedTouches[0].clientX-touch.current.clientX
        const dy=e.changedTouches[0].clientY-touch.current.clientY
        if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy))setStep(step+(dx<0?1:-1))
        touch.current=null
      }}>
      <ProjectPreview index={current}/>
    </div>
    <div className="featureText">
      <small>Featured work · {number(current)} / 04</small>
      <div aria-live="polite" aria-atomic="true">
        <h3>{title}</h3><p>{description}</p>
        <div className="tags">{stack.split(' · ').map(s=><span key={s}>{s}</span>)}</div>
      </div>
      <DemoLink repo={repo}/>
      <div className="featureNav">
        <a href={github+'/'+repo}><FiGithub/> View source <FiArrowUpRight/></a>
        <button aria-label="Previous project" onClick={()=>setStep(step-1)}><FiArrowLeft/></button>
        <button aria-label="Next project" onClick={()=>setStep(step+1)}><FiArrowRight/></button>
      </div>
    </div>
    <div className="projectNames">{featured.map(([label],i)=>
      <button key={label} aria-label={'Feature '+label} aria-pressed={current===i} onClick={()=>select(i)}>{label}</button>)}</div>
  </div>
}

export function Projects(){
  const [expanded,setExpanded]=useState(false)
  const [filter,setFilter]=useState('All')
  const items=projects.slice(4).filter(p=>filter==='All'||p[2]===filter)
  return <>
    <FeaturedProjects/>
    <a className="button repoLink" href="./demos/">Browse all {demos.length} demos <FiArrowUpRight/></a>
    <div className="moreBar">
      <div><strong>{featured.length} featured · {projects.length-featured.length} more projects</strong>
        <p>{projects.slice(4,7).map(p=>p[0]).join(', ')} and {projects.length-7} others</p>
      </div>
    <button className="explore" aria-expanded={expanded} aria-controls="moreProjects"
      onClick={()=>{setExpanded(!expanded);setFilter('All')}}>
      {expanded?'Show featured only':'Explore More'} <FiPlus/>
    </button>
    </div>
    <div id="moreProjects" hidden={!expanded}>
    <h3>More projects</h3>
    <div className="actions filters">{['All','AI','Web','Practice'].map(type=>
      <button key={type} aria-pressed={type===filter} onClick={()=>setFilter(type)}>{type}</button>)}
      <span aria-live="polite">{items.length} {items.length===1?'repository':'repositories'}</span>
    </div>
    <ol className="path">
      {items.map(project=>{
        const [title,repo,type,text,stack]=project
        const index=projects.indexOf(project)
        return <li key={repo}>
          <span className="node">{number(index)}</span>
          <div className="description">
            <small>{type==='AI'?'Applied AI':type==='Web'?'Web development':'Practice'}</small>
            <h3><a href={github+'/'+repo}>{title} <FiArrowUpRight/></a></h3>
            <p>{text}</p>
            <div className="tags">{stack.split(' · ').map(s=><span key={s}>{s}</span>)}</div>
            <DemoLink repo={repo}/>
          </div>
          <Illustration index={index}/>
        </li>
      })}
    </ol>
    <a className="button repoLink" href={github+'?tab=repositories'}><FiGithub/> All repositories on GitHub <FiArrowUpRight/></a>
    </div>
  </>
}

const symbols=[FiTerminal,FiGlobe,FiDatabase,FiCpu,FiTool,FiUsers]
export function Skills(){
  return <div className="expertise">{skills.map(([label,tools,example],i)=>{
    const Icon=symbols[i]
    return <details key={label}><summary>
      <strong><Icon/>{label}</strong><span>{tools}</span><FiPlus/>
    </summary><p>{example}</p></details>
  })}</div>
}

function Medal({place}){
  const id='metal'+place
  const gold=place===1
  const colors=gold?['#925521','#ffdb86','#fff3c5','#ce872c']:['#676f89','#d0daed','#ffffff','#929eb3']
  return <svg viewBox="0 0 160 172" className="medal" aria-hidden="true">
    <defs>
      <linearGradient id={id} x2="1" y2=".8">{colors.map((c,i)=><stop key={c} offset={i/3} stopColor={c}/>)}</linearGradient>
      <linearGradient id={id+'inside'} x1="1" x2="0" y2="1">{colors.map((c,i)=><stop key={c} offset={i/3} stopColor={c}/>)}</linearGradient>
    </defs>
    <path d="M46 90 18 162 50 149 64 171 84 109 104 171 116 148 146 158 113 85Z" fill={gold?'#9275e8':'#5475b6'}/>
    <circle cx="80" cy="71" r="63" fill={colors[0]}/>
    <circle cx="80" cy="67" r="63" fill={'url(#'+id+')'}/>
    <circle cx="80" cy="67" r="54" fill={'url(#'+id+'inside)'} stroke={colors[0]}/>
    <circle cx="80" cy="67" r="47" fill="none" stroke={colors[0]} strokeDasharray="1 4" strokeWidth="2"/>
    <text x="80" y="88" textAnchor="middle" fill={colors[0]} fontSize="68" fontWeight="bold" fontFamily="Georgia,serif">{place}</text>
  </svg>
}
export function Awards(){
  return <>
    <div className="honours">
      {awards.slice(0,2).map(([,title],i)=><div key={title}>
        <Medal place={i+1}/><div><small>{i?'Second':'First'} place</small><h3>{title}</h3>
        {!i && <span>CMR Engineering College · Sep 2025</span>}</div>
      </div>)}
    </div>
    <dl className="distinctions">{awards.slice(2).map(([,title,detail],i)=>
      <div key={title}><dt>{i<2?<FiAward/>:<FiBookmark/>}{title}</dt>
        <dd>{['Finalist','Data structures and algorithms rank holder'][i]||detail}</dd></div>)}</dl>
  </>
}
const logos={Salesforce:FaSalesforce,'Google Cloud':SiGooglecloud,Cisco:SiCisco,HackerRank:SiHackerrank}
const issuers=[...new Set(credentials.map(row=>row[0]))]
const initials=['SF','GC','PwC','NPTEL','MS','CS','AWS','D','HR','HX','IIT B']
function Certificate(){
  return <div className="paper" aria-hidden="true">
    <FiAward/><b>Certificate</b><i/><i/><i/><span>✦</span>
  </div>
}
export function Credentials(){
  const [search,setSearch]=useState('')
  const [selected,setSelected]=useState(0)
  const [paused,setPaused]=useState(false)
  const terms=search.toLowerCase().trim().split(/\s+/)
  const matches=credentials.filter(item=>terms.every(term=>item.join(' ').toLowerCase().includes(term)))
  const available=issuers.filter(name=>matches.some(row=>row[0]===name))
  const current=available.includes(issuers[selected])?issuers[selected]:available[0]
  const choose=i=>{setSelected(i);setPaused(true)}
  function shift(delta){
    const next=(available.indexOf(current)+delta+available.length)%available.length
    choose(issuers.indexOf(available[next]))
  }
  return <div className="academy">
    <div className="display">
      <div className={'orbitBox'+(paused||search?' still':'')}>
        <Certificate/>
        <div className="constellation">{issuers.map((name,i)=>{
          const Logo=logos[name]
          return <div className="ray" key={name} style={{'--angle':i*360/issuers.length+'deg'}}>
            <div className="satellite">
              <button aria-label={name} title={name} aria-pressed={name===current}
                disabled={!available.includes(name)} onClick={()=>choose(i)}>
                {Logo?<Logo aria-hidden="true"/>:initials[i]}
              </button>
            </div>
          </div>
        })}</div>
      </div>
      {!search && <button className="rotation" onClick={()=>setPaused(!paused)}>{paused?'Resume rotation':'Pause rotation'}</button>}
    </div>
    <div className="lookup">
      <small>{credentials.length} credentials & training entries · {issuers.length} issuers</small>
      <label><FiSearch/><input type="search" placeholder="Search issuer or topic" aria-label="Search certifications" value={search} onChange={e=>setSearch(e.target.value)}/></label>
      {search && <button onClick={()=>setSearch('')}>Clear search</button>}
      <div aria-live="polite">
        {current ? <>
          <div className="issuerNav">
            <h3>{current}</h3>
            <button aria-label="Previous issuer" disabled={available.length<2} onClick={()=>shift(-1)}><FiArrowLeft/></button>
            <button aria-label="Next issuer" disabled={available.length<2} onClick={()=>shift(1)}><FiArrowRight/></button>
          </div>
          <small>Issuer {available.indexOf(current)+1} of {available.length}{search?' matching your search':''}</small>
          <ul className="records">{matches.filter(row=>row[0]===current).map(([,title,detail])=>
            <li key={title}><strong>{title}</strong><p>{detail}</p></li>)}</ul>
        </>:<p>No matches. Try Java, cloud or Salesforce.</p>}
      </div>
    </div>
  </div>
}
