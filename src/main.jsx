import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useScroll } from 'framer-motion'
import {
  ArrowDownRight, ArrowUp, BarChart3, BrainCircuit, BriefcaseBusiness, Code2,
  Database, Download, GitFork as Github, GraduationCap, Layers3, Link as Linkedin,
  Mail, Menu, Sparkles, X, Award, CheckCircle2
} from 'lucide-react'
import './styles.css'
import './contact.css'

const nav = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact']

const skillGroups = [
  { icon: Code2, name: 'Programming', items: ['Python', 'OOP Concepts', 'Functions', 'Loops', 'Basic Problem-Solving'] },
  { icon: BarChart3, name: 'Data Analytics', items: ['Data Cleaning', 'Data Preprocessing', 'Exploratory Data Analysis', 'Data Manipulation'] },
  { icon: Layers3, name: 'Data Visualization', items: ['Power BI', 'Dashboard Creation', 'Power Query', 'DAX', 'Reporting'] },
  { icon: Database, name: 'Databases', items: ['SQL', 'Joins', 'Subqueries', 'Aggregate Functions', 'CTEs', 'Window Functions'] },
  { icon: BrainCircuit, name: 'Python Libraries', items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn'] },
  { icon: Sparkles, name: 'Analytics Tools', items: ['Advanced Excel', 'Pivot Tables', 'VLOOKUP', 'XLOOKUP'] },
]

const projects = [
  {
    number: '01', title: 'Smart Expense Tracker & Financial Analysis Dashboard',
    overview: 'An expense tracking solution for analyzing daily income, expenses, and savings patterns.',
    problem: 'Turn day-to-day financial records into clear signals for more informed spending decisions.',
    stack: ['Python', 'SQL', 'Excel', 'Power BI'],
    features: ['Processes and organizes financial data', 'Visualizes monthly expenses, spending patterns, and savings', 'Presents financial insights through an interactive dashboard'],
    contribution: 'Built the analysis workflow and interactive Power BI dashboard using data analysis and visualization techniques.'
  },
  {
    number: '02', title: 'Missing Person Identification Using MTCNN and FaceNet',
    overview: 'A web application for missing-person identification using facial recognition technology.',
    problem: 'Help surface potential facial matches from image data through a focused, web-based workflow.',
    stack: ['Python', 'Flask', 'SQLite', 'MTCNN', 'FaceNet'],
    features: ['Face detection with MTCNN', 'Facial feature extraction with FaceNet', 'Cosine-similarity comparison of facial embeddings', 'SQLite-backed application data management'],
    contribution: 'Implemented the recognition approach and integrated Flask with SQLite for application and database management.'
  }
]

const experiences = [
  { period: 'September 2026 - Present', role: 'Data Analytics Trainee', org: 'Intellipaat', points: ['Developing practical skills in Python, Advanced Excel, SQL, and Power BI.', 'Practicing data cleaning, data manipulation, and exploratory data analysis.', 'Working on hands-on exercises in data visualization and dashboard development.'] },
  { period: 'March 2026 - June 2026', role: 'Generative AI Intern', org: 'Innomatics Research Labs', points: ['Gained exposure to Generative AI concepts and Python programming.', 'Participated in practical assignments involving AI-based applications.'] },
]

const education = [
  { period: '2022 - 2026', degree: 'B.E. in Artificial Intelligence and Machine Learning', school: 'The Oxford College of Engineering, Bangalore', score: 'CGPA: 8.4/10' },
  { period: '2021 - 2022', degree: 'Pre-University Course (PCMC)', school: 'Sri Vidyaniketan PU College, Gangavathi', score: 'Percentage: 88%' },
]

function Reveal({ children, className = '' }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .55, ease: 'easeOut' }}>{children}</motion.div>
}
function SectionTitle({ eyebrow, title, text }) {
  return <Reveal className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{text && <p className="lead">{text}</p>}</Reveal>
}
function App() {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const [backTop, setBackTop] = useState(false)
  useEffect(() => { const f = () => setBackTop(window.scrollY > 600); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f) }, [])
  const close = () => setOpen(false)
  return <>
    <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Home">GMK<span>.</span></a>
      <nav className={open ? 'nav open' : 'nav'} aria-label="Primary navigation">{nav.map(x => <a onClick={close} key={x} href={`#${x.toLowerCase()}`}>{x}</a>)}</nav>
      <a className="header-cta" href="#contact">Let's talk <ArrowDownRight size={16}/></a>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    </header>
    <main id="top">
      <section className="hero">
        <div className="aurora a1"/><div className="aurora a2"/><div className="grid"/>
        <div className="hero-copy">
          <motion.div initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{duration:.5}} className="available"><span/> Available for opportunities</motion.div>
          <motion.h1 initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{duration:.65, delay:.08}}>G Mani<br/><em>Karthik.</em></motion.h1>
          <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6, delay:.18}} className="hero-role">Aspiring Data Analyst <i/> AI/ML Graduate</motion.p>
          <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6, delay:.25}} className="hero-intro">Turning raw data into meaningful insights through thoughtful analysis, practical dashboards, and a curious technical mindset.</motion.p>
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6, delay:.32}} className="hero-actions"><a className="button primary" href="#projects">View my projects <ArrowDownRight size={18}/></a><a className="button ghost" href="/KARTHIKDACV.pdf" download>Download resume <Download size={17}/></a></motion.div>
        </div>
        <motion.div className="hero-art" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.2}}>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="portrait"><div className="portrait-initials">GMK</div><p>Data / Insights<br/> / Possibility</p></div>
          <div className="float-card card-top"><BarChart3/> <span>Analyze</span></div><div className="float-card card-bottom"><BrainCircuit/> <span>Build</span></div>
        </motion.div>
        <a className="scroll-hint" href="#about"><span/> Scroll to explore</a>
      </section>
      <section id="about" className="section about">
        <SectionTitle eyebrow="01 / ABOUT" title="Bridging data, context, and better decisions." />
        <div className="about-grid"><Reveal><p className="about-copy">I am a B.E. graduate in Artificial Intelligence and Machine Learning from The Oxford College of Engineering, Bangalore. My focus is on translating raw data into clear, useful insights.</p><p className="about-copy muted">With practical exposure through academic projects and internships, I work with Python, SQL, Advanced Excel, and Power BI across data cleaning, manipulation, exploratory analysis, and visualization.</p></Reveal><Reveal className="stat-grid"><div><strong>8.4</strong><span>CGPA / 10</span></div><div><strong>02</strong><span>Academic projects</span></div><div><strong>90/100</strong><span>Generative AI internship</span></div><div><strong>0</strong><span>Academic backlogs</span></div></Reveal></div>
      </section>
      <section id="skills" className="section skills-section"><SectionTitle eyebrow="02 / EXPERTISE" title="A practical analytical toolkit." text="Technologies and methods developed through coursework, projects, and hands-on training."/><div className="skills-grid">{skillGroups.map((g,i) => {const Icon=g.icon; return <Reveal key={g.name} className="skill-card"><div className="skill-icon"><Icon size={22}/></div><h3>{g.name}</h3><div className="badges">{g.items.map((s,j)=><motion.span key={s} initial={{opacity:0,scale:.85}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{delay:j*.04}}>{s}</motion.span>)}</div><small>0{i+1}</small></Reveal>})}</div></section>
      <section id="projects" className="section projects-section"><SectionTitle eyebrow="03 / SELECTED WORK" title="Ideas made practical." text="Academic work grounded in analytical problem-solving and applied machine learning."/><div className="projects-grid">{projects.map((p,i)=><Reveal key={p.title} className={`project-card project-${i+1}`}><div className="project-header"><span>{p.number}</span><a href="#contact" aria-label={`GitHub link placeholder for ${p.title}`} title="GitHub link to be added"><Github size={19}/></a></div><h3>{p.title}</h3><p className="project-overview">{p.overview}</p><div className="project-detail"><b>The brief</b><p>{p.problem}</p></div><div className="project-detail"><b>Key features</b>{p.features.map(f=><p className="feature" key={f}><CheckCircle2 size={14}/>{f}</p>)}</div><div className="stack">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="project-contribution"><b>My contribution</b><p>{p.contribution}</p></div></Reveal>)}</div><p className="placeholder-note">GitHub links will be added when repositories are available.</p></section>
      <section id="experience" className="section experience-section"><SectionTitle eyebrow="04 / EXPERIENCE" title="Learning by doing."/><div className="timeline">{experiences.map(e=><Reveal className="timeline-item" key={e.role}><div className="timeline-date">{e.period}</div><div className="timeline-dot"/><article><div className="role-icon"><BriefcaseBusiness size={21}/></div><p className="role-org">{e.org}</p><h3>{e.role}</h3>{e.points.map(p=><p className="responsibility" key={p}>{p}</p>)}</article></Reveal>)}</div></section>
      <section id="education" className="section education-section"><SectionTitle eyebrow="05 / EDUCATION" title="A foundation in intelligent systems."/><div className="education-grid">{education.map(e=><Reveal className="education-card" key={e.degree}><GraduationCap/><p>{e.period}</p><h3>{e.degree}</h3><span>{e.school}</span><strong>{e.score}</strong></Reveal>)}</div></section>
      <section className="section achievements"><SectionTitle eyebrow="06 / RECOGNITION" title="Milestones along the way."/><div className="achievement-list"><Reveal><Award/><div><h3>Best Performer Award in Power BI</h3><p>Received at the college-level Power BI Workshop.</p></div></Reveal><Reveal><Award/><div><h3>Python Programming</h3><p>Completed a Python Programming course on Udemy by Dr. Angela Yu.</p></div></Reveal><Reveal><Award/><div><h3>Generative AI Internship</h3><p>Secured 90/100 marks at Innomatics Research Labs.</p></div></Reveal><Reveal><Award/><div><h3>Zero-backlog academic record</h3><p>Maintained throughout the engineering degree.</p></div></Reveal></div></section>
      <section id="contact" className="contact-section"><div className="contact-glow"/><Reveal><p className="eyebrow">07 / CONTACT</p><h2>Let's turn data into<br/><em>direction.</em></h2><p>Open to conversations about data analytics and entry-level IT opportunities.</p><a className="email-link" href="mailto:manikarthikofficial@gmail.com">manikarthikofficial@gmail.com <ArrowDownRight/></a><div className="contact-socials"><a href="https://www.linkedin.com" target="_blank" rel="noreferrer" title="LinkedIn profile URL not provided in resume"><Linkedin/> LinkedIn</a><a href="https://github.com" target="_blank" rel="noreferrer" title="GitHub profile URL not provided in resume"><Github/> GitHub</a><a href="mailto:manikarthikofficial@gmail.com"><Mail/> Email</a></div><form className="contact-form" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);window.location.href=`mailto:manikarthikofficial@gmail.com?subject=${encodeURIComponent(`Portfolio enquiry from ${f.get('name')}`)}&body=${encodeURIComponent(`${f.get('message')}\n\nReply to: ${f.get('email')}`)}`}}><input required name="name" aria-label="Your name" placeholder="Your name"/><input required type="email" name="email" aria-label="Your email" placeholder="Your email"/><textarea required name="message" aria-label="Your message" placeholder="Tell me about your opportunity" rows="3"/><button type="submit">Send a message <ArrowDownRight size={16}/></button></form></Reveal></section>
    </main>
    <footer><a className="brand" href="#top">GMK<span>.</span></a><p>© {new Date().getFullYear()} G Mani Karthik. Built with focus and curiosity.</p><a href="#top">Back to top <ArrowUp size={15}/></a></footer>
    {backTop && <button className="back-top" aria-label="Back to top" onClick={() => window.scrollTo({top:0,behavior:'smooth'})}><ArrowUp size={19}/></button>}
  </>
}
createRoot(document.getElementById('root')).render(<App />)
