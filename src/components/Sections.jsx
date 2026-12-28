import React, { useState } from "react";
import { ArrowDownRight, ArrowRight, ArrowUp, Check, Copy } from "lucide-react";
import {
  ABOUT_FACTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  HERO_HIGHLIGHTS,
  MARQUEE_ITEMS,
  NAV_LINKS,
  PROFILE,
  PROJECT_FILTERS,
  PROJECTS,
  SKILL_GROUPS,
  SOFT_SKILLS,
} from "../data/portfolio.js";

function ResilientImage({ src, alt, fallbackTitle, fallbackSub }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="media-fallback" role="img" aria-label={alt}>
        <strong>{fallbackTitle}</strong>
        {fallbackSub && <span>{fallbackSub}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}

export function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-split">
          <div className="hero-copy">
            <div className="hero-top-group">
              <p className="hero-kicker">
                <span>{PROFILE.year}</span>
                <span className="sep" aria-hidden="true">·</span>
                <span>{PROFILE.institution}</span>
              </p>

              <h1 id="hero-heading" className="hero-title">
                Tharmika <em>Baskaran</em>
              </h1>

              <p className="hero-role">
                {PROFILE.role} · {PROFILE.subtitle}
              </p>

              <p className="hero-lead">{PROFILE.summary}</p>

              <div className="hero-actions">
                <a className="btn btn-primary" href="#work">
                  View Selected Work
                  <ArrowDownRight size={17} aria-hidden="true" />
                </a>
                <a className="btn btn-outline" href="#contact">
                  Get in Touch
                </a>
              </div>
            </div>

            <div className="hero-meta-footer">
              <span>{PROFILE.location}</span>
              <div className="hero-profile-links">
                <span className="hero-profile-note">
                  GitHub, LinkedIn &amp; CV links to be added
                </span>
              </div>
            </div>
          </div>

          <figure className="hero-media" style={{ margin: 0 }}>
            <div className="hero-image-frame">
              <ResilientImage
                src={PROFILE.heroImage}
                alt={PROFILE.heroImageAlt}
                fallbackTitle="Tharmika Baskaran"
                fallbackSub="University of Jaffna · Computer Science"
              />
            </div>
            <figcaption className="hero-caption">
              <span>{PROFILE.location}</span>
              <span>{PROFILE.faculty}, {PROFILE.institution}</span>
            </figcaption>
          </figure>
        </div>

        <div className="proof-strip" aria-label="Portfolio highlights">
          {HERO_HIGHLIGHTS.map((item) => (
            <div className="proof-item" key={item.index}>
              <div className="proof-top">
                <span className="tabular">{item.index}</span>
                <span>{item.label}</span>
              </div>
              <div className="proof-value">{item.value}</div>
              <div className="proof-detail">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MarqueeDivider() {
  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div className="marquee-group" key={dup}>
            {MARQUEE_ITEMS.map((item) => (
              <React.Fragment key={`${dup}-${item}`}>
                <span className="marquee-item">{item}</span>
                <span className="marquee-dot">·</span>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsSection({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  const getCount = (filterId) => {
    if (filterId === "all") return PROJECTS.length;
    return PROJECTS.filter((project) => project.categories.includes(filterId)).length;
  };

  return (
    <section className="section" id="work" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-header-copy">
            <span className="section-kicker">
              <span className="tabular">01</span> Selected Work
            </span>
            <h2 id="work-heading" className="section-title">
              Engineering projects taking <em>shape.</em>
            </h2>
            <p className="section-desc">
              Applied web platforms, backend APIs, and computer vision explorations built through coursework and independent study.
            </p>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter projects by discipline">
            {PROJECT_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={`filter-btn${activeFilter === filter.id ? " is-active" : ""}`}
                aria-pressed={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
                <span className="filter-count">{getCount(filter.id)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="projects-bento">
          {visibleProjects.map((project, idx) => {
            const isFeatured = activeFilter === "all" && project.featured && idx === 0;
            return (
              <article
                className={`project-card${isFeatured ? " is-featured" : ""}`}
                key={project.id}
              >
                <button
                  type="button"
                  className="project-media-wrap"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Open case study for ${project.title}`}
                >
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    fallbackSub={project.categoryLabel}
                  />
                </button>

                <div className="project-body">
                  <div>
                    <div className="project-meta-row">
                      <span className="tabular">{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.scope}</span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.shortDescription}</p>

                    <p className="project-stack" aria-label="Technologies used">
                      {project.technologies.map((tech, tIndex) => (
                        <React.Fragment key={tech}>
                          {tIndex > 0 && <span className="sep" aria-hidden="true">·</span>}
                          <span>{tech}</span>
                        </React.Fragment>
                      ))}
                    </p>
                  </div>

                  <div className="project-footer">
                    <button
                      type="button"
                      className="project-link-btn"
                      onClick={() => onSelectProject(project)}
                    >
                      Read Case Study
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                    <span className="project-status-note">Repo link pending</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="section section-subtle" id="about" aria-labelledby="about-heading">
      <div className="container about-grid">
        <div>
          <span className="section-kicker">
            <span className="tabular">02</span> About
          </span>
          <h2 id="about-heading" className="section-title">
            A curious mind, always <em>building.</em>
          </h2>
        </div>

        <div className="about-prose">
          <p className="about-lead">
            I am a second-year BSc Computer Science undergraduate at the Faculty of Science, University of Jaffna.
          </p>
          <p>
            My focus spans software development and modern web technologies—learning how clean architecture, thoughtful interfaces, and dependable APIs turn practical problems into useful digital tools. Each project is an opportunity to ask sharper questions and strengthen core engineering habits.
          </p>
          <p>
            Beyond code, I invest time in student leadership, event coordination, and peer volunteering. Clear communication and steady collaboration matter just as much as technical depth when building software with a team.
          </p>

          <dl className="facts-ledger">
            {ABOUT_FACTS.map((fact) => (
              <div className="fact-row" key={fact.label}>
                <dt className="fact-label">{fact.label}</dt>
                <dd className="fact-value" style={{ margin: 0 }}>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-header-copy">
            <span className="section-kicker">
              <span className="tabular">03</span> Technical Toolkit
            </span>
            <h2 id="skills-heading" className="section-title">
              Foundations built by <em>doing.</em>
            </h2>
            <p className="section-desc">
              Languages, web technologies, databases, and tools practiced across university coursework and hands-on projects.
            </p>
          </div>
        </div>

        <div className="skills-matrix">
          {SKILL_GROUPS.map((group) => (
            <div className="skill-column" key={group.index}>
              <span className="skill-col-index">{group.index}</span>
              <h3 className="skill-col-title">{group.title}</h3>
              <ul className="skill-items">
                {group.items.map((item) => (
                  <li className="skill-item" key={`${group.index}-${item.name}`}>
                    <span>{item.name}</span>
                    <span>{item.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="skills-footnote">
          Descriptors reflect honest current learning stages rather than formal proficiency ratings.
        </p>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section className="section section-subtle" id="experience" aria-labelledby="experience-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-header-copy">
            <span className="section-kicker">
              <span className="tabular">04</span> Community &amp; Leadership
            </span>
            <h2 id="experience-heading" className="section-title">
              Showing up, <em>together.</em>
            </h2>
            <p className="section-desc">
              Executive committee representation, event operations, and peer mentoring within the University of Jaffna computing community.
            </p>
          </div>
        </div>

        <div className="ledger-table" role="list" aria-label="Community and leadership experience">
          {EXPERIENCES.map((exp) => (
            <article className="ledger-row" role="listitem" key={exp.index}>
              <span className="ledger-index">{exp.index}</span>
              <span className="ledger-group">{exp.group}</span>
              <h3 className="ledger-role">{exp.role}</h3>
              <p className="ledger-org">{exp.organization}</p>
              <span className="ledger-category">{exp.category}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section className="section" id="education" aria-labelledby="education-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-header-copy">
            <span className="section-kicker">
              <span className="tabular">05</span> Education &amp; Credentials
            </span>
            <h2 id="education-heading" className="section-title">
              Grounded in analytical <em>rigor.</em>
            </h2>
          </div>
        </div>

        <div className="education-grid">
          {EDUCATION.map((edu) => (
            <article className="edu-block" key={edu.id}>
              <div className="edu-top">
                <span className="tabular">{edu.period}</span>
                <span className={edu.status === "In Progress" ? "edu-status" : ""}>
                  {edu.status}
                </span>
              </div>
              <h3 className="edu-institution">{edu.institution}</h3>
              <p className="edu-credential">{edu.credential}</p>
              <p className="edu-detail">{edu.detail}</p>
              {edu.notes && <p className="edu-notes">{edu.notes}</p>}
              {edu.grades && (
                <ul className="grades-list" aria-label="G.C.E. Advanced Level results">
                  {edu.grades.map((row) => (
                    <li className="grade-row" key={row.subject}>
                      <span>{row.subject}</span>
                      <strong>{row.grade}</strong>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        <div className="credentials-band">
          <div>
            <h3 className="sub-heading">Certifications &amp; Milestones</h3>
            <ul className="cert-list">
              {CERTIFICATIONS.map((cert) => (
                <li className="cert-row" key={cert.title}>
                  <span>{cert.title}</span>
                  <span className={`cert-status${cert.status === "Completed" ? " is-done" : ""}`}>
                    {cert.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="sub-heading">How I Work</h3>
            <p className="working-style-text">
              {SOFT_SKILLS.map((skill, idx) => (
                <React.Fragment key={skill}>
                  {idx > 0 && <span className="sep" aria-hidden="true">·</span>}
                  <span>{skill}</span>
                </React.Fragment>
              ))}
            </p>
            <p className="working-style-note">
              Valuing clear documentation, reliable teamwork, and steady curiosity across technical and community settings.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleCopyUrl() {
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : PROFILE.canonicalUrl;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (submitted) setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = "Please enter your name.";
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim()) nextErrors.subject = "Please include a short subject.";
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = "Please write a brief message (at least 10 characters).";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  }

  return (
    <section className="section-dark" id="contact" aria-labelledby="contact-heading">
      <div className="container contact-grid">
        <div>
          <span className="section-kicker">
            <span className="tabular">06</span> Contact
          </span>
          <h2 id="contact-heading" className="contact-title">
            Let&apos;s build something <em>thoughtful.</em>
          </h2>
          <p className="contact-lead">{PROFILE.availabilityNote}</p>

          <div className="contact-directory">
            <div className="contact-channel-row">
              <span className="contact-channel-label">Location</span>
              <span className="contact-channel-val">{PROFILE.location}</span>
            </div>
            <div className="contact-channel-row">
              <span className="contact-channel-label">Email</span>
              <span className="contact-channel-val">To be added</span>
            </div>
            <div className="contact-channel-row">
              <span className="contact-channel-label">LinkedIn</span>
              <span className="contact-channel-val">Profile link to be added</span>
            </div>
            <div className="contact-channel-row">
              <span className="contact-channel-label">GitHub</span>
              <span className="contact-channel-val">Profile link to be added</span>
            </div>
          </div>

          <button type="button" className="copy-url-btn" onClick={handleCopyUrl}>
            {copied ? (
              <>
                <Check size={16} aria-hidden="true" />
                Portfolio URL Copied
              </>
            ) : (
              <>
                <Copy size={16} aria-hidden="true" />
                Copy Portfolio URL
              </>
            )}
          </button>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "err-name" : undefined}
              />
              {errors.name && (
                <span id="err-name" className="field-error" role="alert">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "err-email" : undefined}
              />
              {errors.email && (
                <span id="err-email" className="field-error" role="alert">
                  {errors.email}
                </span>
              )}
            </div>
          </div>

          <div className="field">
            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="Internship opportunity, collaboration, or question"
              value={formData.subject}
              onChange={handleChange}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? "err-subject" : undefined}
            />
            {errors.subject && (
              <span id="err-subject" className="field-error" role="alert">
                {errors.subject}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              placeholder="Share a brief note about what you have in mind..."
              value={formData.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "err-message" : undefined}
            />
            {errors.message && (
              <span id="err-message" className="field-error" role="alert">
                {errors.message}
              </span>
            )}
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Send Message
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          <p className="form-note">
            Preview form only — connect an email or form endpoint before using it to receive inquiries.
          </p>

          {submitted && (
            <div className="form-confirmation" role="status" aria-live="polite">
              Thank you, {formData.name}. Your message passed validation, though this preview form is not connected to a live delivery service yet.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <a className="footer-brand" href="#home">
          {PROFILE.fullName}
        </a>

        <nav className="footer-nav" aria-label="Footer navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <span className="tabular">© {year}</span>
          <a className="back-to-top" href="#home">
            Top
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
