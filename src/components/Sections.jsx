import React, { useState } from "react";

const navigation = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Education", "education"],
  ["Contact", "contact"],
];

function Icon({ name, size = 20 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
  const paths = {
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    down: <><path d="M12 5v14M19 12l-7 7-7-7" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5 1.2 15 3a13.3 13.3 0 0 0-6 0C6.5 1.2 5.3 1.5 5.3 1.5a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 3.8 8.7c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22" /></>,
    linkedin: <><path d="M4 9v11M4 4v.01M9 20v-6a5 5 0 0 1 10 0v6M9 9v11" /><circle cx="4" cy="4" r="1" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1 1-2.5Z" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
    code: <><path d="m8 17-5-5 5-5m8 10 5-5-5-5m-2-7-4 18" /></>,
  };
  return <svg {...common}>{paths[name] || paths.sparkle}</svg>;
}

function SectionHeading({ eyebrow, title, highlight, description }) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title} <span>{highlight}</span></h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function SocialLink({ platform, href, label }) {
  if (!href) {
    return (
      <span className="social-link social-placeholder" role="img" aria-label={`${label} link to be added`} title={`${label} link to be added`}>
        <Icon name={platform} />
      </span>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      className="social-link"
      href={href}
      aria-label={label}
      title={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      <Icon name={platform} />
    </a>
  );
}

export function Navigation({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="nav-shell container" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Tharmika Baskaran home">
          tb<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
        <div className={`nav-links${menuOpen ? " nav-links-open" : ""}`}>
          {navigation.map(([label, id]) => (
            <a
              key={id}
              className={activeSection === id ? "nav-active" : ""}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
            Let&apos;s talk <Icon name="arrow" size={15} />
          </a>
        </div>
      </nav>
    </header>
  );
}

export function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <div className="availability"><span /> Curious about technology &amp; building</div>
          <p className="hero-intro">Hello there <span aria-hidden="true">✦</span></p>
          <h1>Hi, I&apos;m <span>Tharmika</span><span className="wave" aria-label="waving hand">👋</span></h1>
          <h2>Computer Science Undergraduate <span>|</span> Aspiring Software Developer</h2>
          <p className="hero-description">
            I&apos;m passionate about technology, problem-solving and building meaningful digital
            solutions. I&apos;m continuously learning and exploring new technologies to grow as a
            developer.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View my projects <Icon name="arrow" size={17} /></a>
            <a className="button button-secondary" href="#contact">Contact me</a>
            <button className="button button-disabled" type="button" disabled title="A CV has not been added yet">
              Download CV <span className="soon-label">Coming soon</span>
            </button>
          </div>
          <div className="hero-socials">
            <span>Find me on</span>
            <SocialLink platform="linkedin" label="LinkedIn" />
            <SocialLink platform="github" label="GitHub" />
            <SocialLink platform="mail" label="Email" />
            <span className="social-note">Profiles to be added</span>
          </div>
        </div>
        <div className="hero-visual reveal">
          <div className="portrait-frame">
            <div className="portrait-orbit orbit-a" />
            <div className="portrait-orbit orbit-b" />
            <div className="portrait-placeholder">
              <div className="portrait-spark"><Icon name="sparkle" size={25} /></div>
              <div className="portrait-silhouette"><span /><i /></div>
              <span className="portrait-caption">Your photo goes here</span>
            </div>
            <div className="floating-note note-code"><Icon name="code" size={18} /><span>curious mind<br /><b>building &amp; learning</b></span></div>
            <div className="floating-note note-location"><span className="tiny-orbit">✳</span> University of Jaffna</div>
          </div>
          <div className="hero-number">01 <span>— A little about me</span></div>
        </div>
      </div>
      <a className="scroll-cue" href="#about"><span>Scroll to explore</span><Icon name="down" size={17} /></a>
    </section>
  );
}

export function About() {
  return (
    <section className="section section-about" id="about">
      <div className="container about-layout">
        <SectionHeading eyebrow="A LITTLE INTRODUCTION" title="A curious mind," highlight="always growing." />
        <div className="about-content reveal">
          <p className="about-lead">
            I&apos;m a <strong>2nd-year BSc Computer Science undergraduate</strong> at the Faculty of
            Science, University of Jaffna.
          </p>
          <p>
            I&apos;m interested in software development and web technologies, and I enjoy learning
            about tools that turn ideas into useful digital experiences. Every project is a chance
            to ask better questions, experiment and get a little better.
          </p>
          <p>
            Outside the code, I value teamwork, coordination and volunteering. I&apos;m continuously
            working to strengthen both my technical foundations and the professional skills that
            help a team do its best work.
          </p>
          <div className="about-facts">
            <div><span className="fact-icon"><Icon name="globe" /></span><span><b>Based in</b><small>Jaffna, Sri Lanka</small></span></div>
            <div><span className="fact-icon"><Icon name="code" /></span><span><b>Currently focused on</b><small>Software &amp; web development</small></span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

const skillGroups = [
  {
    number: "01",
    title: "Programming languages",
    icon: "code",
    skills: [["Java"], ["JavaScript", "Learning"], ["Python", "Basic"]],
  },
  {
    number: "02",
    title: "Web development",
    icon: "globe",
    skills: [["HTML"], ["CSS"], ["React.js"], ["JavaScript", "Learning"]],
  },
  {
    number: "03",
    title: "Database",
    icon: "sparkle",
    skills: [["MySQL"], ["MongoDB", "Basic"]],
  },
  {
    number: "04",
    title: "Tools & technologies",
    icon: "sparkle",
    skills: [["FastAPI"], ["Git & GitHub"], ["Microsoft Word"], ["Microsoft Excel"], ["Microsoft PowerPoint"]],
  },
];

export function Skills() {
  return (
    <section className="section section-tinted" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="WHAT I WORK WITH"
          title="Learning by"
          highlight="doing."
          description="A growing toolkit—built one concept, experiment and project at a time."
        />
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card reveal" key={group.number}>
              <div className="skill-card-top"><span className="skill-icon"><Icon name={group.icon} /></span><span className="skill-number">{group.number}</span></div>
              <h3>{group.title}</h3>
              <div className="skill-list">
                {group.skills.map(([name, level]) => (
                  <div className="skill-row" key={name}><span>{name}</span><small>{level}</small></div>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="skills-note"><Icon name="sparkle" size={17} /> Skill descriptions reflect current learning, not formal proficiency ratings.</p>
      </div>
    </section>
  );
}

const projects = [
  {
    number: "01",
    title: "TalentVerifyAI",
    category: "AI · WEB PLATFORM",
    description: "An AI-powered, candidate-focused job matching platform that helps people evaluate their CVs against job requirements.",
    technologies: ["HTML", "CSS", "JavaScript", "FastAPI", "AI integration"],
    visual: "talent-visual",
    visualLabel: "Talent matching interface preview",
    preview: <><div className="mock-top"><span /><span /><span /></div><div className="mock-body"><div className="mock-sidebar" /><div className="mock-content"><i /><i /><i /><b /></div></div></>,
  },
  {
    number: "02",
    title: "Smart Classroom Edge AI",
    category: "COMPUTER VISION · EDGE AI",
    description: "A smart classroom project exploring how computer vision and edge AI technologies can support classroom experiences.",
    technologies: ["Computer vision", "Edge AI"],
    visual: "classroom-visual",
    visualLabel: "Abstract smart classroom preview",
    preview: <><div className="classroom-window"><span /><span /><span /><i /></div><div className="classroom-board" /><div className="classroom-desk desk-one" /><div className="classroom-desk desk-two" /><div className="classroom-dot" /></>,
  },
  {
    number: "03",
    title: "Web Development Projects",
    category: "ACADEMIC · WEB DEVELOPMENT",
    description: "A collection of academic web development work built while exploring React.js, JavaScript and database technologies.",
    technologies: ["React.js", "JavaScript", "Databases"],
    visual: "web-visual",
    visualLabel: "Abstract code editor preview",
    preview: <><div className="editor-top"><span /><span /><span /><b>project.jsx</b></div><div className="editor-lines"><i /><i /><i /><i /><i /><i /></div><div className="editor-card"><span /><i /><i /></div></>,
  },
];

export function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="THINGS I'VE BEEN BUILDING"
          title="Learning takes"
          highlight="shape."
          description="A few projects that reflect what I’m exploring and the problems I’m curious about."
        />
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card reveal" key={project.number}>
              <div className={`project-visual ${project.visual}`} role="img" aria-label={project.visualLabel}>
                {project.preview}
                <span className="project-count">{project.number}</span>
              </div>
              <div className="project-content">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                <div className="project-actions">
                  {project.repository
                    ? <a className="project-repository" href={project.repository} target="_blank" rel="noreferrer"><Icon name="github" size={16} /> GitHub repository <Icon name="arrow" size={13} /></a>
                    : <button className="project-unavailable" type="button" disabled title="Repository link has not been provided"><Icon name="github" size={16} /> Repository link to be added</button>}
                  {project.liveDemo && <a className="project-repository" href={project.liveDemo} target="_blank" rel="noreferrer"><Icon name="globe" size={16} /> Live demo <Icon name="arrow" size={13} /></a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const experiences = [
  ["Committee", "2nd-Year Representative", "Computer Society (CompSoc), University of Jaffna", "Executive Committee"],
  ["Operations", "Operational Team Member", "UOJ Coders v5.0", "Event team"],
  ["Volunteer", "Volunteer", "CompSoc AI Capacity Building Program", "Learning program"],
  ["Volunteer", "Volunteer", "CompSoc Sessions and Workshops", "Community"],
  ["Volunteer", "Volunteer", "A/L Python Programming Examination Guide Session", "Peer support"],
  ["Former", "Committee Member", "University of Jaffna Winter Induction", "Student community"],
];

export function Experience() {
  return (
    <section className="section section-tinted" id="experience">
      <div className="container experience-layout">
        <div className="experience-intro">
          <SectionHeading
            eyebrow="COMMUNITY & INVOLVEMENT"
            title="Showing up,"
            highlight="together."
            description="Experiences shaped by collaboration, volunteering and being part of the university community."
          />
          <div className="experience-aside reveal">
            <span className="aside-symbol"><Icon name="sparkle" size={22} /></span>
            <p>Good things happen when people share what they know and make room for each other to grow.</p>
          </div>
        </div>
        <div className="timeline">
          {experiences.map(([date, role, organization, kind], index) => (
            <article className="timeline-item reveal" key={organization}>
              <span className="timeline-dot" />
              <div className="timeline-date">{date}</div>
              <div className="timeline-detail"><h3>{role}</h3><p>{organization}</p><span>{kind}</span></div>
              <span className="timeline-index">0{index + 1}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHeading eyebrow="THE LEARNING JOURNEY" title="Grounded in" highlight="curiosity." />
        <div className="education-grid">
          <article className="education-card current-education reveal">
            <div className="education-card-top"><span className="education-icon"><Icon name="globe" size={21} /></span><span className="current-pill"><i /> IN PROGRESS</span></div>
            <span className="education-years">CURRENTLY PURSUING</span>
            <h3>University of Jaffna</h3>
            <p className="education-degree">BSc in Computer Science</p>
            <p>Faculty of Science · 2nd year</p>
            <div className="education-bottom">Undergraduate studies <span>↗</span></div>
          </article>
          <article className="education-card reveal">
            <div className="education-card-top"><span className="education-icon"><Icon name="sparkle" size={21} /></span><span className="education-years">2022 (2023)</span></div>
            <span className="education-years">G.C.E. ADVANCED LEVEL</span>
            <h3>Advanced Level</h3>
            <p className="education-degree">Science stream</p>
            <div className="grades">
              <div><span>Combined Mathematics</span><b>A</b></div>
              <div><span>Chemistry</span><b>B</b></div>
              <div><span>Physics</span><b>C</b></div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

const certificates = ["Java Programming Course Certificate", "Other academic certificates", "Future achievements"];
const softSkills = ["Problem Solving", "Communication", "Teamwork", "Adaptability", "Willingness to Learn", "Event Coordination"];

export function Certificates() {
  return (
    <section className="section section-tinted" id="certifications">
      <div className="container">
        <SectionHeading eyebrow="MILESTONES & MINDSET" title="Small steps," highlight="real progress." />
        <div className="credentials-layout">
          <div className="credential-panel reveal">
            <div className="credential-heading"><span className="credential-icon"><Icon name="sparkle" /></span><div><h3>Certifications &amp; achievements</h3><p>Learning milestones along the way.</p></div></div>
            <div className="credential-list">
              {certificates.map((certificate, index) => (
                <div className="credential-item" key={certificate}><span className="credential-check">{index === 0 ? "✓" : "+"}</span><span>{certificate}</span><small>{index === 0 ? "Certificate" : "Placeholder"}</small></div>
              ))}
            </div>
            <p className="placeholder-note">More details can be added as certificates and achievements are shared.</p>
          </div>
          <div className="soft-panel reveal">
            <span className="eyebrow">HOW I LIKE TO WORK</span>
            <h3>People skills<br />matter, too.</h3>
            <div className="soft-tags">{softSkills.map((skill) => <span key={skill}><i />{skill}</span>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-orb" />
      <div className="container">
        <div className="contact-heading reveal">
          <span className="eyebrow">HAVE A QUESTION OR AN IDEA?</span>
          <h2>Let&apos;s make<br />something <span>meaningful.</span></h2>
          <p>I&apos;m always glad to connect, learn from others and explore thoughtful collaborations.</p>
        </div>
        <div className="contact-layout">
          <div className="contact-details reveal">
            <div className="contact-detail"><span className="contact-detail-icon"><Icon name="mail" /></span><div><small>EMAIL</small><span className="placeholder-value">Email address to be added</span></div></div>
            <div className="contact-detail"><span className="contact-detail-icon"><Icon name="linkedin" /></span><div><small>LINKEDIN</small><span className="placeholder-value">Profile link to be added</span></div></div>
            <div className="contact-detail"><span className="contact-detail-icon"><Icon name="github" /></span><div><small>GITHUB</small><span className="placeholder-value">Profile link to be added</span></div></div>
            <div className="contact-social-row"><SocialLink platform="linkedin" label="LinkedIn" /><SocialLink platform="github" label="GitHub" /><SocialLink platform="mail" label="Email" /><span>Links to be added</span></div>
          </div>
          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>Name<input name="name" type="text" placeholder="Your name" autoComplete="name" required /></label>
              <label>Email<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label>
            </div>
            <label>Subject<input name="subject" type="text" placeholder="What would you like to talk about?" required /></label>
            <label>Message<textarea name="message" rows="4" placeholder="Write your message..." required /></label>
            <button type="submit" className="button button-primary form-submit">Send a message <Icon name="arrow" size={17} /></button>
            {submitted && <p className="form-notice" role="status">Thanks for reaching out. The form is a visual preview and isn&apos;t connected to a message service yet.</p>}
            {!submitted && <p className="form-note">This form is not connected yet. Your message will not be sent.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand footer-brand" href="#home" aria-label="Back to top">tb<span>.</span></a>
        <p>Designed &amp; Developed by Tharmika Baskaran <span aria-label="purple heart">💜</span></p>
        <div className="footer-right">
          <div className="footer-socials"><SocialLink platform="linkedin" label="LinkedIn" /><SocialLink platform="github" label="GitHub" /><SocialLink platform="mail" label="Email" /></div>
          <a className="back-top" href="#home">Back to top <Icon name="arrow" size={15} /></a>
        </div>
      </div>
    </footer>
  );
}
