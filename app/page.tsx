"use client"

import { useEffect, useState } from "react"
import { motion, useScroll, useSpring, } from "framer-motion"
import {
  ArrowRight, ArrowUpRight, BarChart3, BrainCircuit,
  ChevronDown, Code2, Database, Download, Github, Linkedin, Mail, Menu,
  MousePointer2, Send, Sparkles, X, Youtube, Zap, Cloud,
  FileSpreadsheet, Workflow, Layers3
} from "lucide-react"

const nav = ["About", "Expertise", "Experience", "Projects", "Education", "Contact"]
const skills = [
  { name: "SQL & Data Analysis", detail: "Complex queries · Athena · Redshift", icon: Database, level: 94 },
  { name: "Python Automation", detail: "Pandas · Web automation · ETL", icon: Code2, level: 88 },
  { name: "Business Intelligence", detail: "Power BI · Tableau · KPI storytelling", icon: BarChart3, level: 91 },
  { name: "Cloud Data", detail: "AWS S3 · Athena · data workflows", icon: Cloud, level: 83 },
  { name: "Advanced Excel", detail: "Power Query · modelling · reporting", icon: FileSpreadsheet, level: 93 },
  { name: "Data Quality", detail: "Validation · auditing · reliability", icon: Workflow, level: 90 },
]
const experience = [
  { date: "NOV 2019 — PRESENT", role: "Senior Data Analyst", company: "ClearDemand India Pvt. Ltd.", note: "Previously Bungee Tech", current: true, bullets: ["Optimised complex SQL queries and reporting workflows for large retail datasets.", "Built interactive dashboards and automated recurring reporting with Python and BI tools.", "Worked across competitive pricing intelligence, assortment analytics and data quality validation.", "Processed large-scale datasets using AWS Athena and S3, partnering with cross-functional teams."] },
  { date: "OCT 2018 — OCT 2019", role: "MIS Executive", company: "Eshopbox Ecommerce Pvt. Ltd.", bullets: ["Created recurring MIS reports and operational performance views.", "Streamlined reporting through advanced Excel, formulas and pivot tables.", "Cleaned and analysed data to support operational decisions."] },
  { date: "DEC 2017 — SEP 2018", role: "EDP Analyst", company: "Wardrogue India Pvt. Ltd.", bullets: ["Prepared performance reports and maintained backend datasets.", "Supported web data extraction, cleaning and database accuracy."] },
  { date: "FEB 2017 — OCT 2017", role: "Data Consultant · Contract", company: "RMS Risk Management Solutions", bullets: ["Analysed and cleansed reinsurance datasets against client quality standards.", "Worked with COPE data and reporting for reinsurance metrics."] },
]
const projects = [
  { n: "01", type: "BUSINESS INTELLIGENCE", title: "Retail Pricing Intelligence", desc: "Competitive price monitoring, product matching and validation workflows across major retail categories.", tags: ["SQL", "Python", "AWS", "Data Quality"], icon: BarChart3, color: "violet" },
  { n: "02", type: "DATA ENGINEERING", title: "Automated Data Workflows", desc: "Python-based processing and automation to reduce repetitive effort and make large datasets easier to work with.", tags: ["Python", "Pandas", "S3", "ETL"], icon: Workflow, color: "cyan" },
  { n: "03", type: "ANALYTICS & REPORTING", title: "Operational KPI Dashboards", desc: "Clear reporting experiences that turn operational metrics into useful, decision-ready insights.", tags: ["Power BI", "Tableau", "SQL"], icon: Layers3, color: "orange" },
]
const education = [
  ["MBA", "University of Delhi", "2025"],
  ["BCA", "Indira Gandhi National Open University", "2022"],
  ["Diploma — Information Technology", "Board of Technical Education, Delhi", "2016"],
]

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 34, filter: "blur(8px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: .75, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>
}

function Counter({ value, label }: { value: string; label: string }) {
  return <div className="stat"><strong>{value}</strong><span>{label}</span></div>
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState("Home")
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: .001 })
  const [clock, setClock] = useState("")

  useEffect(() => {
    const update = () => setClock(new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date()))
    update()
    const timer = window.setInterval(update, 30000)
    const sections = ["home", "about", "expertise", "experience", "projects", "education", "contact"]
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id) }), { rootMargin: "-35% 0px -55% 0px" })
    sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => { window.clearInterval(timer); observer.disconnect() }
  }, [])

  const go = (id: string) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <main className="site-shell">
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <div className="noise" />
      <header className="topbar">
        <nav className="nav container">
          <button className="brand" onClick={() => go("home")} aria-label="Back to top"><span className="brand-symbol">Y<span>G</span></span><span className="brand-name">YOGESH GAUR<span className="brand-sub">DATA · AUTOMATION · INSIGHT</span></span></button>
          <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
            {nav.map(item => <button key={item} className={active === item.toLowerCase() ? "active" : ""} onClick={() => go(item.toLowerCase())}>{item}</button>)}
          </div>
          <div className="nav-right"><span className="local-time"><i /> INDIA {clock || "—"} IST</span><a className="nav-cta" href="/Yogesh_Gaur_Resume.pdf" download>RESUME <Download size={14}/></a><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button></div>
        </nav>
      </header>

      <section id="home" className="hero container">
        <div className="hero-left">
          <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }}><span className="live-dot"/> OPEN TO MEANINGFUL DATA CHALLENGES <span className="availability-line"/></motion.div>
          <motion.p className="hero-index" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}>PORTFOLIO / 2026 — NEW DELHI, INDIA</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 45 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .25, ease: [.22, 1, .36, 1] }}>Turning data<br/>into <span className="gradient-text">direction.</span></motion.h1>
          <motion.p className="hero-description" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .55, duration: .7 }}>I’m Yogesh — a Senior Data Analyst who connects the dots between complex datasets, smart automation and decisions that move businesses forward.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .7 }}><button className="button-primary" onClick={() => go("projects")}>Explore selected work <ArrowUpRight size={17}/></button><a className="button-text" href="mailto:contactyogesh247@gmail.com">Let’s talk <ArrowRight size={16}/></a></motion.div>
          <motion.div className="hero-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .9 }}><span><Sparkles size={14}/> 8+ YEARS IN ANALYTICS</span><span>SQL · PYTHON · AWS · BI</span></motion.div>
        </div>

        <motion.div className="hero-art" initial={{ opacity: 0, scale: .88, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.1, delay: .35, ease: [.22, 1, .36, 1] }}>
          <div className="art-orbit orbit-1"/><div className="art-orbit orbit-2"/><div className="art-core"><div className="core-glow"/><span className="core-label">DATA / IN</span><strong>YG<span>.</span></strong><small>INSIGHT ENGINE</small></div>
          <motion.div className="float-card code-float" animate={{ y: [0, -10, 0], rotate: [-2, 0, -2] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}><div className="float-head"><span/><span/><span/><small>query.sql</small></div><div className="code-lines"><p><i>01</i> <b>SELECT</b> clarity</p><p><i>02</i> <b>FROM</b> raw_data</p><p><i>03</i> <b>WHERE</b> value = <em>true</em></p><p><i>04</i> <b>ORDER BY</b> impact;</p></div></motion.div>
          <motion.div className="float-card insight-float" animate={{ y: [0, 9, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: .6 }}><div className="insight-title"><span>LIVE SIGNAL</span><Zap size={14}/></div><div className="signal-bars">{[30,48,38,65,54,79,61,92,73,100,82,94].map((h,i)=><i key={i} style={{height: `${h}%`}} />)}</div><small>FROM DATA TO DECISIONS</small></motion.div>
          <div className="float-chip chip-a"><Database size={14}/> STRUCTURE</div><div className="float-chip chip-b"><BrainCircuit size={14}/> INSIGHT</div>
          <div className="art-caption">FIG 01. / THE ANALYTICS MINDSET</div>
        </motion.div>
        <button className="scroll-hint" onClick={() => go("about")}><span>SCROLL TO EXPLORE</span><ChevronDown size={16}/></button>
      </section>

      <div className="ticker"><div className="ticker-track">{[0,1].map(k=><div className="ticker-set" key={k}>{["SQL","PYTHON","AWS","POWER BI","TABLEAU","DATA QUALITY","AUTOMATION","ANALYTICS"].map(x=><span key={x+k}>{x}<b>✳</b></span>)}</div>)}</div></div>

      <section id="about" className="section container about-section">
        <Reveal><div className="eyebrow-section"><span>01</span> / THE PERSON BEHIND THE DATA</div></Reveal>
        <div className="about-layout"><Reveal className="about-heading"><h2>Curious by<br/>nature. <span>Precise</span><br/>by practice.</h2></Reveal><Reveal delay={.12} className="about-body"><p className="large-copy">Good analysis is not just about finding an answer. It’s about asking a better question.</p><p>My work sits at the intersection of retail intelligence, data quality, reporting and automation. I enjoy taking complicated, messy information and shaping it into something teams can trust, understand and act on.</p><div className="about-tags"><span>RETAIL ANALYTICS</span><span>DATA VALIDATION</span><span>PROCESS AUTOMATION</span></div></Reveal></div>
        <Reveal className="stats-row"><Counter value="8+" label="Years of experience"/><Counter value="1M+" label="Rows worked with"/><Counter value="6+" label="Core technologies"/><Counter value="∞" label="Curiosity to learn"/></Reveal>
      </section>

      <section id="expertise" className="section expertise-section"><div className="container"><Reveal><div className="eyebrow-section"><span>02</span> / WHAT I BRING</div><div className="section-heading"><h2>Tools are useful.<br/><span>Outcomes matter.</span></h2><p>A practical toolkit for moving from raw information to reliable business intelligence.</p></div></Reveal>
        <div className="expertise-grid">{skills.map((s,i)=>{const Icon=s.icon;return <Reveal key={s.name} delay={i*.07}><motion.article className="expertise-card" whileHover={{ y: -7, borderColor: "rgba(156,132,255,.5)" }} transition={{ type: "spring", stiffness: 260, damping: 20 }}><div className="expertise-top"><span>0{i+1} / CAPABILITY</span><Icon size={20}/></div><h3>{s.name}</h3><p>{s.detail}</p><div className="skill-track"><motion.i initial={{width:0}} whileInView={{width:`${s.level}%`}} viewport={{once:true}} transition={{duration:1.2,delay:.2+i*.08,ease:"easeOut"}}/></div></motion.article></Reveal>})}</div>
      </div></section>

      <section id="experience" className="section container experience-section"><Reveal><div className="eyebrow-section"><span>03</span> / THE JOURNEY</div><div className="section-heading"><h2>Experience that<br/><span>keeps compounding.</span></h2><p>From operational reporting to large-scale analytics and automation.</p></div></Reveal>
        <div className="timeline">{experience.map((job,i)=><Reveal key={job.company} delay={i*.08}><article className="timeline-item"><div className="timeline-date">{job.date}</div><div className="timeline-marker"><i/></div><div className="timeline-content"><div className="role-line"><h3>{job.role}</h3>{job.current&&<span className="current-tag"><i/> CURRENT</span>}</div><h4>{job.company}</h4>{job.note&&<small>{job.note}</small>}<ul>{job.bullets.map(b=><li key={b}>{b}</li>)}</ul></div></article></Reveal>)}</div>
      </section>

      <section id="projects" className="section projects-section"><div className="container"><Reveal><div className="eyebrow-section"><span>04</span> / SELECTED WORK</div><div className="section-heading"><h2>Ideas into<br/><span>working systems.</span></h2><p>A snapshot of the problem spaces I work in. Details can be discussed in context.</p></div></Reveal>
        <div className="project-grid">{projects.map((p,i)=>{const Icon=p.icon;return <Reveal key={p.n} delay={i*.1}><motion.article className={`project-card ${p.color}`} whileHover={{ y:-9, rotateX:2, rotateY:-2 }} transition={{type:"spring",stiffness:220,damping:18}}><div className="project-card-top"><span>CASE STUDY / {p.n}</span><Icon size={22}/></div><div className="project-visual"><div className="visual-grid"/><div className="visual-orb"/><div className="visual-bars">{[32,54,43,76,61,91,70].map((h,j)=><i key={j} style={{height:`${h}%`}}/>)}</div><span>{p.type}</span></div><div className="project-copy"><h3>{p.title}</h3><p>{p.desc}</p><div className="project-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div><div className="project-bottom"><span>YOGESH GAUR / PORTFOLIO</span><ArrowUpRight size={17}/></div></motion.article></Reveal>})}</div>
      </div></section>

      <section id="education" className="section container education-section"><Reveal><div className="eyebrow-section"><span>05</span> / FOUNDATIONS</div><div className="section-heading"><h2>Learning is a<br/><span>long game.</span></h2><p>Business perspective backed by a foundation in computer applications and IT.</p></div></Reveal><div className="education-list">{education.map((e,i)=><Reveal key={e[0]} delay={i*.08}><div className="education-item"><span>0{i+1}</span><div><h3>{e[0]}</h3><p>{e[1]}</p></div><strong>{e[2]}</strong><ArrowUpRight size={18}/></div></Reveal>)}</div><Reveal><div className="certification"><Sparkles size={18}/><div><small>CONTINUOUS LEARNING</small><p>Tableau · 365 Data Science &nbsp; / &nbsp; SQL and Excel · LinkedIn</p></div></div></Reveal></section>

      <section id="contact" className="contact-section"><div className="container contact-wrap"><Reveal><div className="eyebrow-section"><span>06</span> / YOUR MOVE</div><h2>Have a good<br/>problem? <span>Let’s solve it.</span></h2><p className="contact-lead">If you’re building something with data, improving a process or looking for a thoughtful analytics partner — I’d love to hear from you.</p><a className="contact-email" href="mailto:contactyogesh247@gmail.com">contactyogesh247@gmail.com <ArrowUpRight/></a></Reveal><Reveal delay={.15} className="contact-side"><div className="contact-orbit"><div><Send size={28}/></div></div><span>BASED IN NEW DELHI, INDIA</span><div className="social-links"><a href="https://www.linkedin.com/in/yogeshgauryt/" target="_blank" rel="noreferrer"><Linkedin/> LINKEDIN <ArrowUpRight/></a><a href="https://github.com/yogeshgaurcoder" target="_blank" rel="noreferrer"><Github/> GITHUB <ArrowUpRight/></a><a href="https://www.youtube.com/@YogeshTutorials" target="_blank" rel="noreferrer"><Youtube/> YOUTUBE <ArrowUpRight/></a></div></Reveal></div></section>

      <footer className="footer container"><a className="footer-logo" href="#home">YG<span>.</span></a><p>Designed with curiosity. Built with intent.</p><span>© 2026 YOGESH GAUR</span><button onClick={() => go("home")}><MousePointer2 size={14}/> BACK TO TOP</button></footer>
    </main>
  )
}
