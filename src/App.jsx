import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring, useTransform } from "motion/react";
import { education, experience, process, profile, projects, skillGroups, stats, TIMELINE_MONTHS } from "./data.js";
import { BarsChart, Counter, Globe, HeroDashboard, Icon, Magnetic, PrePostChart, SkillGraph } from "./Graphics.jsx";

const ease = [0.16, 1, 0.3, 1];
const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.8, ease },
};
const NAV = [["about", "About"], ["process", "Process"], ["experience", "Experience"], ["projects", "Work"], ["skills", "Skills"], ["contact", "Contact"]];
const WORDS = ["decisions", "dashboards", "growth", "clarity"];
const TOOLS = ["Power BI", "SQL", "Tableau", "Advanced Excel", "Power Query", "Python", "ETL", "KPI Tracking", "BRDs", "Stakeholder Management"];

function SectionHead({ index, kicker, children }) {
  return (
    <motion.header className="section-head" {...fadeUp}>
      <span className="kicker"><b>{index}</b>{kicker}</span>
      <h2>{children}</h2>
    </motion.header>
  );
}

function Nav() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <motion.nav className="nav glass" aria-label="Primary"
      initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease }}>
      <a href="#top" className="logo" aria-label="Kajal Rani, back to top">Kajal <em>Rani</em></a>
      <ul>
        {NAV.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} className={active === id ? "on" : ""} aria-current={active === id ? "true" : undefined}>
              {active === id && <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
      <button className="btn btn-sm" onClick={() => window.print()}><Icon name="download" size={16} />Resume</button>
    </motion.nav>
  );
}

function Hero() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setW((n) => (n + 1) % WORDS.length), 2400);
    return () => clearInterval(t);
  }, []);
  const line = { hidden: { y: "110%" }, show: (i) => ({ y: 0, transition: { duration: 1, delay: 0.15 + i * 0.12, ease } }) };

  const rise = (delay) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.8, ease } });

  return (
    <section className="hero-section" id="top">
      <div className="hero-bg" aria-hidden="true"><div className="hero-grid" /><Globe /></div>
      <div className="wrap hero">
        <motion.div className="hero-meta" {...rise(0)}>
          <span>Portfolio <b>/</b> {new Date().getFullYear()}</span>
          <span className="hero-meta-line" />
          <span>12.97° N · 77.59° E <b>/</b> Bengaluru</span>
        </motion.div>
        <div className="hero-copy">
          <motion.div className="badge glass" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <span className="dot-live" /> Open to Business Analyst roles · {profile.location}
          </motion.div>
          <h1>
            {["Turning raw", "data into"].map((t, i) => (
              <span className="line-mask" key={t}><motion.span custom={i} variants={line} initial="hidden" animate="show">{t}</motion.span></span>
            ))}
            <span className="line-mask rotator" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.em key={WORDS[w]} className="serif swoosh"
                  initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }} transition={{ duration: 0.6, ease }}>
                  {WORDS[w]}.
                  <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                    <motion.path d="M4 16 C 70 6, 160 4, 296 12" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                      transition={{ duration: 0.7, delay: 0.35, ease: "easeInOut" }} />
                  </svg>
                </motion.em>
              </AnimatePresence>
            </span>
          </h1>
          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8, ease }}>
            I'm <strong>{profile.name}</strong>, a Business Analyst who cleans, models and visualises company data with SQL,
            Power BI, Tableau and Excel, so that teams know what to do next.
          </motion.p>
          <motion.div className="cta" {...rise(0.9)}>
            <Magnetic><a className="btn btn-primary" href="#projects">See case studies <Icon name="arrow" size={18} /></a></Magnetic>
            <a className="btn" href={`mailto:${profile.email}`}><Icon name="mail" size={18} />Say hello</a>
          </motion.div>
          <motion.dl className="hero-stats" {...rise(1.05)}>
            {stats.slice(0, 3).map((s) => (
              <div key={s.label}><dt>{s.label}</dt><dd><Counter {...s} /></dd></div>
            ))}
          </motion.dl>
        </div>
        <HeroDashboard />
        <motion.div className="hero-band" {...rise(1.2)}>
          <div className="toolkit">
            <span>Daily toolkit</span>
            <ul>{TOOLS.slice(0, 6).map((t) => <li key={t} className="glass">{t}</li>)}</ul>
          </div>
          <a href="#about" className="scroll-cue"><span>Scroll to explore</span><i /></a>
        </motion.div>
      </div>
    </section>
  );
}

function Marquee() {
  const row = [...TOOLS, ...TOOLS];
  return (
    <div className="marquee" aria-label={`Tools: ${TOOLS.join(", ")}`}>
      <div className="marquee-track" aria-hidden="true">
        {row.map((t, i) => <span key={i}>{t}<i>·</i></span>)}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about">
      <SectionHead index="I" kicker="Executive summary">The person between <em className="serif mark">the data</em> and the decision.</SectionHead>
      <div className="bento">
        <motion.article className="glass tile tile-summary" {...fadeUp}>
          <p className="quote serif">“Numbers only matter when someone can act on them. My job is to make that easy.”</p>
          <p>{profile.summary}</p>
          <p>I started out in project coordination, working between management, clients and delivery teams. That taught me to
            ask the right questions before opening a spreadsheet. {profile.looking}</p>
        </motion.article>
        {stats.map((s, i) => (
          <motion.div key={s.label} className="glass tile tile-stat" {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.07 }}>
            <b className="stat-num"><Counter {...s} /></b>
            <span>{s.label}</span>
          </motion.div>
        ))}
        <motion.div className="glass tile tile-loc" {...fadeUp}>
          <Icon name="pin" /><div><small>Based in</small><b>{profile.location}</b></div>
        </motion.div>
        <motion.div className="glass tile tile-now" {...fadeUp}>
          <Icon name="cap" /><div><small>Currently</small><b>MBA · Manipal University Jaipur</b></div>
        </motion.div>
      </div>
    </section>
  );
}

function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  return (
    <section id="process" ref={ref}>
      <SectionHead index="II" kicker="How I work">From a vague question to a <em className="serif mark">clear answer</em>.</SectionHead>
      <div className="process">
        <div className="process-rail" aria-hidden="true"><motion.div style={{ scaleX }} /></div>
        {process.map((p, i) => (
          <motion.article key={p.title} className="glass step" {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.1 }}>
            <span className="step-icon"><Icon name={p.icon} size={22} /></span>
            <small>Step 0{i + 1}</small>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  const [sel, setSel] = useState(experience[0].id);
  const job = experience.find((e) => e.id === sel);
  const tabs = useRef([]);
  const onKey = (e, i) => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const n = (i + d + experience.length) % experience.length;
    setSel(experience[n].id);
    tabs.current[n]?.focus();
  };
  const pct = (m) => `${(m / TIMELINE_MONTHS) * 100}%`;

  return (
    <section id="experience">
      <SectionHead index="III" kicker="Career timeline">Three roles, one thread: <em className="serif mark">clarity</em>.</SectionHead>
      <div className="exp">
        <motion.div className="glass gantt" {...fadeUp}>
          <div className="gantt-axis" aria-hidden="true">
            {[["2024", 1], ["2025", 13], ["2026", 25]].map(([y, m]) => <span key={y} style={{ left: pct(m) }}>{y}</span>)}
          </div>
          <div role="tablist" aria-label="Roles" aria-orientation="vertical">
            {experience.map((e, i) => (
              <button key={e.id} role="tab" id={`tab-${e.id}`} aria-controls={`panel-${e.id}`} aria-selected={sel === e.id}
                tabIndex={sel === e.id ? 0 : -1} ref={(el) => (tabs.current[i] = el)}
                className="gantt-row" onClick={() => setSel(e.id)} onKeyDown={(ev) => onKey(ev, i)}>
                {sel === e.id && <motion.span layoutId="gantt-sel" className="gantt-sel" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
                <span className="gantt-label"><b>{e.company}</b><small>{e.role}</small></span>
                <span className="gantt-track">
                  <motion.span className="gantt-bar" style={{ left: pct(e.start), width: pct(e.end - e.start), background: e.color }}
                    initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: 0.2 + i * 0.15, ease }} />
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.article key={job.id} className="glass exp-panel" role="tabpanel" id={`panel-${job.id}`} aria-labelledby={`tab-${job.id}`}
            style={{ "--accent": job.color }}
            initial={{ opacity: 0, y: 24, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -16, filter: "blur(6px)" }} transition={{ duration: 0.45, ease }}>
            <header>
              <div><h3>{job.role}</h3><p>{job.company}</p></div>
              <span className="pill">{job.period}</span>
            </header>
            <div className="exp-metrics">
              {job.metrics.map((m, i) => (
                <motion.div key={m.label} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 + i * 0.08 }}>
                  <b>{m.value}</b><small>{m.label}</small>
                </motion.div>
              ))}
            </div>
            <ul>
              {job.points.map((p, i) => (
                <motion.li key={p} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.05 }}>{p}</motion.li>
              ))}
            </ul>
            <div className="tags">{job.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}

function ProjectCard({ p, i }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40 * (i ? 1 : -1), -40 * (i ? 1 : -1)]);
  return (
    <motion.article ref={ref} className="glass project" style={{ y }} {...fadeUp}>
      <div className="project-top"><span className="pill">{p.tag}</span><span className="case-no">Case 0{i + 1}</span></div>
      <h3>{p.title}</h3>
      {p.chart === "bars" ? <BarsChart /> : <PrePostChart />}
      <dl>
        <div><dt>Problem</dt><dd>{p.problem}</dd></div>
        <div><dt>Approach</dt><dd>{p.approach}</dd></div>
        <div><dt>Impact</dt><dd className="impact">{p.impact}</dd></div>
      </dl>
      <div className="tags">{p.tools.map((t) => <span key={t} className="tag">{t}</span>)}</div>
    </motion.article>
  );
}

function Projects() {
  return (
    <section id="projects">
      <SectionHead index="IV" kicker="Case studies">Selected <em className="serif mark">work</em>.</SectionHead>
      <div className="projects">{projects.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}</div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills">
      <SectionHead index="V" kicker="Skills network">Tools, analysis and <em className="serif mark">business sense</em>, all connected.</SectionHead>
      <div className="skills">
        <motion.div className="glass skill-graph-wrap" {...fadeUp}><SkillGraph groups={skillGroups} /></motion.div>
        <div className="skill-list">
          {skillGroups.map((g, gi) => (
            <motion.div key={g.name} className="glass skill-group" style={{ "--accent": g.color }} {...fadeUp}
              transition={{ ...fadeUp.transition, delay: gi * 0.1 }}>
              <h3><i />{g.name}</h3>
              <div className="tags">{g.items.map((s) => <span key={s} className="tag">{s}</span>)}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  const now = Date.now();
  return (
    <section id="education">
      <SectionHead index="VI" kicker="Education">Always <em className="serif mark">learning</em>.</SectionHead>
      <div className="edu">
        {education.map((e, i) => {
          const from = new Date(e.from).getTime(), to = new Date(e.to).getTime();
          const progress = Math.min(1, Math.max(0, (now - from) / (to - from)));
          return (
            <motion.article key={e.degree} className="glass edu-card" {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.1 }}>
              <span className="edu-icon"><Icon name="cap" size={26} /></span>
              <div className="edu-body">
                <div className="edu-top"><h3>{e.degree}</h3>{progress < 1 && <span className="pill pill-live">In progress</span>}</div>
                <p>{e.school}</p>
                <div className="edu-bar" role="progressbar" aria-label={`${e.degree} progress`} aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}>
                  <motion.i initial={{ scaleX: 0 }} whileInView={{ scaleX: progress }} viewport={{ once: true }} transition={{ duration: 1.4, ease, delay: 0.3 }} />
                </div>
                <small>{e.period}</small>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${profile.email}`; }
  };
  return (
    <section id="contact">
      <motion.div className="contact" {...fadeUp}>
        <div className="contact-glow" aria-hidden="true" />
        <span className="kicker"><b>VII</b>Next steps</span>
        <h2>Have data that needs a <em className="serif">story</em>?</h2>
        <p>I'm open to Business Analyst roles in Bengaluru and remote. Let's talk about the dashboard your team needs next.</p>
        <div className="cta">
          <Magnetic><a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}><Icon name="mail" />{profile.email}</a></Magnetic>
          <button className="btn" onClick={copy} aria-live="polite"><Icon name={copied ? "check" : "copy"} size={18} />{copied ? "Copied!" : "Copy email"}</button>
          <a className="btn" href={profile.phoneHref}><Icon name="phone" size={18} />{profile.phone}</a>
          <button className="btn" onClick={() => window.print()}><Icon name="download" size={18} />Download resume</button>
        </div>
      </motion.div>
    </section>
  );
}

function Resume() {
  return (
    <div className="resume">
      <header>
        <div><h1>{profile.name}</h1><p className="r-role">{profile.role}</p></div>
        <p className="r-contact">{profile.location}<br />{profile.email}<br />{profile.phone}</p>
      </header>
      <div className="r-kpis">{stats.slice(1, 5).map((s) => <div key={s.label}><b>{s.prefix}{s.value}{s.suffix}</b><span>{s.label}</span></div>)}</div>
      <div className="r-cols">
        <main>
          <h2>Profile</h2>
          <p>{profile.summary} {profile.looking}</p>
          <h2>Experience</h2>
          {experience.map((e) => (
            <div key={e.id} className="r-job">
              <div className="r-job-head"><b>{e.role} · {e.company}</b><span>{e.period}</span></div>
              <ul>{e.points.slice(0, 4).map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}
        </main>
        <aside>
          <h2>Projects</h2>
          {projects.map((p) => <div key={p.id} className="r-proj"><b>{p.title}</b><p>{p.approach}</p></div>)}
          <h2>Skills</h2>
          {skillGroups.map((g) => <p key={g.name}><b>{g.name}:</b> {g.items.join(", ")}</p>)}
          <h2>Education</h2>
          {education.map((e) => <p key={e.degree}><b>{e.degree}</b>, {e.school}<br />{e.period}</p>)}
        </aside>
      </div>
    </div>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  useEffect(() => {
    const onMove = (e) => {
      const el = e.target.closest?.(".glass");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
        <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
        <div className="grain" aria-hidden="true" />
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <div className="wrap">
            <About />
            <Process />
            <Experience />
            <Projects />
            <Skills />
            <Education />
            <Contact />
          </div>
        </main>
        <footer className="footer">© {new Date().getFullYear()} {profile.name} · Business Analyst · Bengaluru</footer>
      </div>
      <Resume />
    </MotionConfig>
  );
}
