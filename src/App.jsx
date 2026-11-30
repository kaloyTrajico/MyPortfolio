import { useState } from 'react'
import './App.css'

const profileUrl = 'https://github.com/kaloyTrajico'

const projects = [
  {
    number: '01',
    name: 'Snap2Fix / RoadAct',
    type: 'AI • COMPUTER VISION • WEB APP',
    description: 'An AI-powered road damage reporting concept designed to help communities report road issues and support more informed maintenance prioritization.',
    stack: ['React', 'Python', 'FastAPI', 'YOLO', 'PostgreSQL'],
    mark: 'S2',
    tone: 'project-burgundy',
  },
  {
    number: '02',
    name: 'TechniQuest',
    type: 'PRODUCTIVITY • EDUCATION',
    description: 'A study application built to help students stay focused, organize learning activities, and make study sessions more productive.',
    stack: ['React', 'JavaScript', 'CSS'],
    mark: 'TQ',
    tone: 'project-plum',
  },
  {
    number: '03',
    name: 'News & Weather Automator',
    type: 'FULL-STACK • AUTOMATION',
    description: 'A web application that brings together news and weather information with an automated email delivery workflow.',
    stack: ['React', 'Python', 'Flask', 'API'],
    mark: 'NW',
    tone: 'project-red',
  },
  {
    number: '04',
    name: 'Climate Advocacy Website',
    type: 'WEB DESIGN • COMMUNITY',
    description: 'A climate advocacy experience focused on storytelling, awareness, and giving visitors meaningful ways to take action.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
    mark: 'CO₂',
    tone: 'project-rose',
  },
]

const skills = [
  { group: 'FRONTEND', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Responsive UI'] },
  { group: 'BACKEND & DATA', items: ['Python', 'Flask', 'FastAPI', 'PostgreSQL', 'Supabase'] },
  { group: 'TOOLS & WORKFLOW', items: ['Git', 'GitHub', 'VS Code', 'Figma', 'REST APIs'] },
]

function ArrowIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M10 4l6 6-6 6" /></svg>
}

function ExternalIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M11 4h5v5M16 4l-8 8"/><path d="M14 11v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/></svg>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="John Carlo home"><span>JC</span><i>.</i></a>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          <span /><span />
        </button>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#journey" onClick={closeMenu}>Journey</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowIcon /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES <span className="eyebrow-line" /></div>
            <p className="hero-kicker">HELLO, WORLD. I'M</p>
            <h1>John Carlo<br /><span>Trajico</span><b>.</b></h1>
            <div className="hero-role"><span className="role-bracket">[</span> SOFTWARE DEVELOPER <span className="role-divider">/</span> CS STUDENT <span className="role-bracket">]</span></div>
            <p className="hero-description">I build thoughtful digital experiences, from clean interfaces to practical applications. I enjoy turning ideas into useful, user-friendly software.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowIcon /></a>
              <a className="button button-ghost" href={profileUrl} target="_blank" rel="noreferrer">GitHub profile <ExternalIcon /></a>
            </div>
            <div className="hero-meta"><span><i className="meta-icon">⌘</i> Based in the Philippines</span><span><i className="meta-icon">◷</i> Always learning</span></div>
          </div>

          <div className="hero-visual" aria-label="Decorative developer terminal illustration">
            <div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" />
            <div className="visual-cross cross-one">+</div><div className="visual-cross cross-two">+</div>
            <div className="code-window">
              <div className="window-bar"><div className="window-dots"><i /><i /><i /></div><span>profile.jsx</span><span className="window-lock">⌑</span></div>
              <div className="code-content">
                <div className="code-line"><span className="line-no">01</span><span className="syntax-purple">const</span> <span className="syntax-blue">developer</span> = {'{'}</div>
                <div className="code-line indent"><span className="line-no">02</span><span className="syntax-red">name</span>: <span className="syntax-green">'John Carlo'</span>,</div>
                <div className="code-line indent"><span className="line-no">03</span><span className="syntax-red">focus</span>: <span className="syntax-green">'Building ideas'</span>,</div>
                <div className="code-line indent"><span className="line-no">04</span><span className="syntax-red">stack</span>: [<span className="syntax-green">'React'</span>,</div>
                <div className="code-line indent"><span className="line-no">05</span><span className="syntax-green">'Python'</span>, <span className="syntax-green">'SQL'</span>],</div>
                <div className="code-line"><span className="line-no">06</span>{'}'};</div>
                <div className="code-line code-comment"><span className="line-no">07</span>// turning concepts into code<span className="cursor">_</span></div>
              </div>
              <div className="window-footer"><span><i /> SYSTEM ONLINE</span><span>UTF-8&nbsp; • &nbsp;JSX</span></div>
            </div>
            <div className="floating-chip chip-top"><span className="chip-symbol">✳</span><span>CREATIVE<br /><b>DEVELOPER</b></span></div>
            <div className="floating-chip chip-bottom"><span className="chip-symbol">&lt;/&gt;</span><span>CODE WITH<br /><b>PURPOSE</b></span></div>
            <div className="visual-index">FIG. 001 <span>—</span> PERSONAL PORTFOLIO</div>
          </div>
          <a className="scroll-cue" href="#about"><span className="scroll-mouse" /> SCROLL TO EXPLORE</a>
          <div className="hero-side-label">DESIGN&nbsp; / &nbsp;DEVELOP&nbsp; / &nbsp;ITERATE</div>
        </section>

        <section className="about section-wrap section-block" id="about">
          <div className="section-heading"><span className="section-index">01 / ABOUT</span><span className="heading-rule" /></div>
          <div className="about-grid">
            <div><p className="section-kicker">A LITTLE INTRODUCTION</p><h2>Curious by nature.<br /><span>Driven to create.</span></h2></div>
            <div className="about-text"><p>I'm a fourth-year <strong>Computer Science student</strong> at the Technological University of the Philippines – Manila, with a strong interest in software development, web technologies, and UI/UX design.</p><p>I enjoy exploring how technology can solve everyday problems. Whether I'm building a web application, shaping an interface, or experimenting with a new tool, I aim to make the result useful, intuitive, and thoughtfully designed.</p><div className="about-note"><span className="note-mark">✳</span><span>GOOD SOFTWARE IS MORE THAN CODE.<br /><b>IT'S AN EXPERIENCE.</b></span></div></div>
          </div>
        </section>

        <section className="skills section-wrap section-block" id="skills">
          <div className="section-heading"><span className="section-index">02 / TOOLKIT</span><span className="heading-rule" /></div>
          <div className="skills-intro"><div><p className="section-kicker">TOOLS OF THE TRADE</p><h2>My technical<br /><span>toolkit.</span></h2></div><p className="muted-copy">A growing set of tools I use to design, develop, and bring digital products to life.</p></div>
          <div className="skill-groups">{skills.map((group, index) => <article className="skill-card" key={group.group}><div className="skill-card-top"><span>0{index + 1}</span><span className="skill-symbol">{['⌘', '⌁', '⟡'][index]}</span></div><h3>{group.group}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
        </section>

        <section className="projects section-wrap section-block" id="projects">
          <div className="section-heading"><span className="section-index">03 / SELECTED WORK</span><span className="heading-rule" /></div>
          <div className="projects-heading"><div><p className="section-kicker">IDEAS MADE TANGIBLE</p><h2>Things I've<br /><span>worked on.</span></h2></div><a className="text-link" href={profileUrl} target="_blank" rel="noreferrer">More on GitHub <ExternalIcon /></a></div>
          <div className="project-list">{projects.map(project => <article className="project-card" key={project.number}><div className={`project-art ${project.tone}`}><span className="project-art-grid" /><span className="project-mark">{project.mark}</span><span className="project-art-index">PROJECT / {project.number}</span><span className="project-art-corner">↗</span></div><div className="project-info"><div className="project-meta"><span>{project.type}</span><span>{project.number} — 04</span></div><h3>{project.name}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div><a className="project-link" href={profileUrl} target="_blank" rel="noreferrer">Explore on GitHub <ArrowIcon /></a></div></article>)}</div>
          <p className="project-disclaimer">Selected academic and personal projects. Some are ongoing or proof-of-concept work.</p>
        </section>

        <section className="journey section-wrap section-block" id="journey">
          <div className="section-heading"><span className="section-index">04 / THE JOURNEY</span><span className="heading-rule" /></div>
          <div className="journey-grid"><div><p className="section-kicker">LEARNING IN PROGRESS</p><h2>Building the<br /><span>next chapter.</span></h2></div><div className="timeline"><article className="timeline-item"><span className="timeline-dot" /><div className="timeline-date">PRESENT</div><h3>BS Computer Science</h3><p>Technological University of the Philippines – Manila</p><span className="timeline-tag">FOURTH YEAR</span></article><article className="timeline-item"><span className="timeline-dot" /><div className="timeline-date">CONTINUOUS</div><h3>Projects & exploration</h3><p>Learning through hands-on development, collaboration, and building applications that solve practical problems.</p><span className="timeline-tag">ALWAYS BUILDING</span></article></div></div>
        </section>

        <section className="contact section-wrap section-block" id="contact"><div className="contact-panel"><div className="contact-grid-bg" /><div className="contact-content"><p className="section-kicker">05 / GET IN TOUCH</p><h2>Have an idea?<br /><span>Let's build it.</span></h2><p>I'm always open to connecting with people, learning from new experiences, and exploring opportunities to create something meaningful.</p><a className="button button-primary" href={profileUrl} target="_blank" rel="noreferrer">Connect on GitHub <ExternalIcon /></a></div><div className="contact-stamp"><span>JC.</span><small>LET'S MAKE<br />SOMETHING<br />MATTER.</small></div><div className="contact-bottom"><span>OPEN TO COLLABORATION</span><span>PHILIPPINES&nbsp; · &nbsp;GMT+8</span></div></div></section>
      </main>

      <footer className="footer section-wrap"><a className="brand footer-brand" href="#home">JC<i>.</i></a><span>DESIGNED & BUILT WITH INTENTION.</span><div><a href={profileUrl} target="_blank" rel="noreferrer">GITHUB <ExternalIcon /></a><a href="#home">BACK TO TOP ↑</a></div><small>© {new Date().getFullYear()} JOHN CARLO TRAJICO</small></footer>
    </div>
  )
}

export default App
