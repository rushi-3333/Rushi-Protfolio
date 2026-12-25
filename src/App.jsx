import { FiArrowUpRight, FiArrowDown, FiMic, FiLayers, FiCalendar, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const github = 'https://github.com/rushi-3333'
const linkedin = 'https://www.linkedin.com/in/rushendra-smkm/'
const email = '238r1a6739@gmail.com'
const projects = [
  [FiMic, 'AI Mock Interview Coach', 'Practice interview questions tailored to a résumé and job description, then review feedback on each answer.', 'LLM API', 'AI-INTERVIEW'],
  [FiLayers, 'Astrae', 'Compare offers across services and see how prices, coupons and rewards affect the final cost.', 'Django · SentenceTransformers · CatBoost', 'astraee'],
  [FiCalendar, 'Move-Ment', 'Book events, assign managers and generate invoices in one place.', 'React.js · MongoDB Atlas', 'mov-ment'],
]
const skills = [
  ['Languages', 'Java, C, C++, Python, JavaScript'],
  ['Web & databases', 'HTML, CSS, React.js, Node.js, MySQL'],
  ['AI', 'Generative AI, Prompt Engineering'],
  ['Tools', 'VS Code, GitHub, Excel'],
]
const achievements = [
  '1st place, national-level hackathon at CMR (Sep 2025)',
  '2nd position, NextGen Hackathon',
  'Smart India Hackathon finalist',
  'Smart Interviews DSA rank holder',
  'Class Representative since 2023',
]
const certifications = [
  'Salesforce Advanced Administrator', 'Salesforce Agentforce Specialist',
  'PwC Advisory Launchpad (SAP)', 'Google Cloud Career Launchpad (Data Analytics)',
  'NPTEL Programming in Java', 'NPTEL Problem Solving through C', 'Microsoft SEFA 2025',
]

function Highlights({ title, items }) {
  return <div><h2>{title}</h2><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></div>
}

export default function App() {
  return <>
    <header id="top">
      <a className="brand" href="#top">Rushi<span>.</span></a>
      <nav>{['Projects', 'Skills', 'Achievements', 'Contact'].map(label =>
        <a key={label} href={'#' + label.toLowerCase()}>{label}</a>)}</nav>
    </header>
    <main>
      <section className="hero">
        <div>
          <small>Hyderabad, India &nbsp; / &nbsp; Class of 2027</small>
          <h1>M Rushendra<br/>Sai Murali Krishna</h1>
          <p>I build web apps and AI tools for interview practice, comparing offers and planning events.</p>
          <div className="actions">
            <a className="button" href="#projects">View projects <FiArrowDown/></a>
            <a href={github} aria-label="GitHub"><FiGithub/></a>
            <a href={linkedin} aria-label="LinkedIn"><FiLinkedin/></a>
            <a href={'mailto:' + email} aria-label="Email"><FiMail/></a>
          </div>
        </div>
        <figure><img src="./profile.jpg" alt="M Rushendra Sai Murali Krishna at CMR Engineering College"/></figure>
      </section>
      <aside aria-label="Education">
        <strong>B.Tech CSE (Data Science)</strong>
        <span>CMR Engineering College</span><span>2023–2027</span><strong>CGPA 9.67/10</strong>
      </aside>
      <section id="projects">
        <h2>Selected projects</h2>
        <div className="cards">{projects.map(([Icon, title, description, stack, repo]) =>
          <a key={repo} href={github + '/' + repo}>
            <div className="icons"><Icon/><FiArrowUpRight/></div>
            <h3>{title}</h3><p>{description}</p><b>{stack}</b>
          </a>)}</div>
      </section>
      <section id="skills">
        <h2>Skills & tools</h2>
        {skills.map(([label, list]) => <div className="row" key={label}><strong>{label}</strong>{list}</div>)}
      </section>
      <section id="achievements">
        <Highlights title="Achievements" items={achievements}/>
        <Highlights title="Certifications" items={certifications}/>
      </section>
    </main>
    <footer id="contact">
      <h2>Get in touch</h2>
      <a href={'mailto:' + email}>{email} <FiArrowUpRight/></a>
      <a href={linkedin}>LinkedIn</a><a href={github}>GitHub</a><a href="#top">Back to top ↑</a>
    </footer>
  </>
}
