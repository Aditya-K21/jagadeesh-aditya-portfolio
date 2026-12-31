import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  ChevronRight,
  Cloud,
  Code2,
  Copy,
  Database,
  Download,
  Github,
  Globe,
  GraduationCap,
  Layers,
  Layout,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  ProjectItem,
  SKILL_GROUPS,
  SPOKEN_LANGUAGES,
  SkillGroup,
} from './data/portfolioData';
import { SpotlightCard } from './components/SpotlightCard';

const CATEGORIES = ['All', 'ERP & E-Commerce', 'SaaS & Search', 'EdTech', 'Web Portals'] as const;

const renderSkillIcon = (iconName: SkillGroup['iconName']) => {
  switch (iconName) {
    case 'layout':
      return <Layout size={20} />;
    case 'server':
      return <Server size={20} />;
    case 'database':
      return <Database size={20} />;
    case 'cloud':
      return <Cloud size={20} />;
    case 'shield':
      return <ShieldCheck size={20} />;
    case 'chart':
      return <Terminal size={20} />;
    default:
      return <Code2 size={20} />;
  }
};

export const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [highlightedSkill, setHighlightedSkill] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [activeCategory]);

  useEffect(() => {
    const sectionIds = ['about', 'skills', 'projects', 'experience', 'education', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const navItems = [
    { id: 'about', label: 'Overview' },
    { id: 'skills', label: 'Stack' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className="app-shell">
      {/* Ambient Animated Aurora Mesh Background */}
      <div className="aurora-canvas" aria-hidden="true">
        <div className="aurora-orb orb-cyan" />
        <div className="aurora-orb orb-violet" />
        <div className="aurora-orb orb-blue" />
        <div className="grid-overlay" />
      </div>

      {/* Floating Glass Navigation */}
      <header className="nav-wrapper">
        <nav className="glass-nav" aria-label="Primary Navigation">
          <a href="#about" className="brand-mark">
            <span className="brand-monogram">JK</span>
            <span className="brand-text">
              Jagadeesh<span className="brand-dot">.dev</span>
            </span>
          </a>

          <div className="nav-links-desktop">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-pill ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <a
              href={PROFILE.resumeUrl}
              download="Jagadeesh_Aditya_Kollu_Resume.pdf"
              className="btn-glass-sm"
            >
              <Download size={15} />
              <span>Resume</span>
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle Menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="mobile-glass-drawer">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="main-container">
        {/* HERO SECTION */}
        <section id="about" className="hero-section">
          <div className="hero-grid">
            <div className="hero-content reveal-on-scroll is-visible">
              <div className="availability-pill">
                <span className="live-pulse-dot" />
                <span>{PROFILE.availability}</span>
              </div>

              <h1 className="hero-title">
                Hi, I&apos;m{' '}
                <span className="gradient-headline">{PROFILE.firstName}</span>{' '}
                <span className="hero-lastname">{PROFILE.lastName}</span>
              </h1>

              <p className="hero-tagline">{PROFILE.tagline}</p>
              <p className="hero-summary">{PROFILE.summary}</p>

              <div className="hero-cta-row">
                <a href="#projects" className="btn-primary-glow">
                  <Layers size={18} />
                  <span>Explore Projects</span>
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  download="Jagadeesh_Aditya_Kollu_Resume.pdf"
                  className="btn-secondary-glass"
                >
                  <Download size={18} />
                  <span>Download Resume</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-icon-glass"
                  title="Copy Email Address"
                >
                  {copiedEmail ? <Check size={18} className="text-emerald" /> : <Mail size={18} />}
                  <span>{copiedEmail ? 'Email Copied!' : 'Email'}</span>
                </button>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-icon-glass"
                  title="LinkedIn Profile"
                >
                  <Linkedin size={18} />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-icon-glass"
                  title="GitHub Profile"
                >
                  <Github size={18} />
                  <span>GitHub</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="stats-bento-row">
                {PROFILE.stats.map((stat) => (
                  <div key={stat.label} className="stat-glass-pill">
                    <span className="stat-value">{stat.value}</span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Glassmorphic Portrait Showcase */}
            <div className="hero-visual reveal-on-scroll is-visible">
              <div className="eyebrow-badge">
                <Sparkles size={14} className="sparkle-icon" />
                <span>FULL STACK DEVELOPER</span>
                <span className="eyebrow-divider">•</span>
                <MapPin size={13} />
                <span>{PROFILE.location}</span>
              </div>

              <div className="portrait-stage">
                <div className="portrait-halo" aria-hidden="true" />
                <div className="portrait-glass-frame">
                  <div className="portrait-image-mask">
                    <img
                      src={PROFILE.photoUrl}
                      alt={PROFILE.name}
                      className="portrait-img"
                    />
                  </div>
                  <div className="portrait-caption-bar">
                    <div>
                      <p className="portrait-name">{PROFILE.name}</p>
                      <p className="portrait-role">React · TypeScript · Node.js · PostgreSQL</p>
                    </div>
                    <span className="code-badge">
                      <Code2 size={15} />
                    </span>
                  </div>
                </div>

                {/* Floating Orbit Chips */}
                <div className="floating-chip chip-top-left">
                  <Server size={14} className="chip-icon-cyan" />
                  <span>Node.js &amp; TypeScript</span>
                </div>
                <div className="floating-chip chip-bottom-right">
                  <ShieldCheck size={14} className="chip-icon-violet" />
                  <span>7-Role RBAC &amp; JWT</span>
                </div>
                <div className="floating-chip chip-top-right">
                  <Database size={14} className="chip-icon-emerald" />
                  <span>PostgreSQL &amp; Redis</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TECHNICAL SKILLS MATRIX */}
        <section id="skills" className="section-block">
          <div className="section-header reveal-on-scroll">
            <span className="section-kicker">TECHNICAL ARSENAL</span>
            <h2 className="section-title">Full-Stack Engineering Capabilities</h2>
            <p className="section-subtitle">
              Click any technology pill to highlight matching projects across the showcase below.
            </p>
          </div>

          <div className="skills-bento-grid">
            {SKILL_GROUPS.map((group) => (
              <SpotlightCard key={group.category} className="reveal-on-scroll">
                <div className="skill-card-head">
                  <div className="skill-icon-box">{renderSkillIcon(group.iconName)}</div>
                  <h3 className="skill-group-title">{group.category}</h3>
                </div>
                <div className="skill-tags-wrap">
                  {group.skills.map((skill) => {
                    const isSelected = highlightedSkill === skill;
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() =>
                          setHighlightedSkill((prev) => (prev === skill ? null : skill))
                        }
                        className={`skill-chip ${isSelected ? 'skill-chip-active' : ''}`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </SpotlightCard>
            ))}
          </div>

          {highlightedSkill && (
            <div className="skill-filter-banner">
              <span>
                Highlighting stack focus: <strong>{highlightedSkill}</strong>
              </span>
              <button
                type="button"
                className="clear-filter-btn"
                onClick={() => setHighlightedSkill(null)}
              >
                Clear highlight
              </button>
            </div>
          )}
        </section>

        {/* FEATURED PROJECTS SHOWCASE */}
        <section id="projects" className="section-block">
          <div className="section-header reveal-on-scroll">
            <span className="section-kicker">PRODUCTION SYSTEMS &amp; BUILDS</span>
            <h2 className="section-title">Featured Projects Showcase</h2>
            <p className="section-subtitle">
              Multi-role ERP systems, recruitment engines, legal EdTech portals, and full-stack platforms. Select any card for full architectural breakdown.
            </p>
          </div>

          <div className="category-filter-bar reveal-on-scroll" role="tablist" aria-label="Project Categories">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`filter-tab ${activeCategory === category ? 'active' : ''}`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => {
              const matchesSkill =
                highlightedSkill &&
                project.stack.some((tech) =>
                  highlightedSkill.toLowerCase().includes(tech.toLowerCase()) ||
                  tech.toLowerCase().includes(highlightedSkill.toLowerCase())
                );

              return (
                <SpotlightCard
                  key={project.id}
                  accentColor={`${project.accent}2e`}
                  onClick={() => setSelectedProject(project)}
                  className={`project-card reveal-on-scroll ${
                    matchesSkill ? 'project-card-highlighted' : ''
                  }`}
                >
                  <div className="project-card-top">
                    {project.screenshots && project.screenshots.length > 0 && (
                      <div className="browser-preview-frame">
                        <div className="browser-chrome-bar">
                          <span className="chrome-dot dot-red" />
                          <span className="chrome-dot dot-amber" />
                          <span className="chrome-dot dot-green" />
                          <span className="chrome-address">
                            {project.liveDomain || project.title}
                          </span>
                        </div>
                        <div className="browser-screenshot-wrap">
                          <img
                            src={project.screenshots[0].src}
                            alt={project.screenshots[0].caption}
                            className="browser-screenshot-img"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    )}

                    <div className="project-meta-row">
                      <span
                        className="project-category-pill"
                        style={{
                          borderColor: `${project.accent}55`,
                          color: project.accent,
                          background: `${project.accent}15`,
                        }}
                      >
                        {project.category}
                      </span>
                      <div className="project-meta-right">
                        {project.liveUrl && (
                          <span className="live-status-pill">
                            <span className="live-pulse-dot" />
                            Live in Production
                          </span>
                        )}
                        <span className="project-org">{project.organization}</span>
                      </div>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                    <p className="project-summary">{project.summary}</p>
                  </div>

                  <div className="project-card-bottom">
                    <div className="project-metric-strip">
                      <Sparkles size={13} style={{ color: project.accent }} />
                      <span>{project.metrics}</span>
                    </div>

                    <div className="project-stack-row">
                      {project.stack.map((tech) => (
                        <span key={tech} className="tech-mini-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-actions-footer">
                      <div className="project-inspect-cta">
                        <span>Inspect Architecture</span>
                        <ChevronRight size={16} />
                      </div>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="project-live-link"
                        >
                          <Globe size={14} />
                          <span>{project.liveDomain || 'Live Site'}</span>
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </section>

        {/* EXPERIENCE TIMELINE */}
        <section id="experience" className="section-block">
          <div className="section-header reveal-on-scroll">
            <span className="section-kicker">CAREER TRAJECTORY</span>
            <h2 className="section-title">Professional Experience</h2>
            <p className="section-subtitle">
              2+ years shipping full-stack products across agile engineering teams and solo end-to-end ownership.
            </p>
          </div>

          <div className="timeline-container">
            <div className="timeline-beam" aria-hidden="true" />
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="timeline-item reveal-on-scroll">
                <div className={`timeline-node ${exp.current ? 'node-active' : ''}`}>
                  <Briefcase size={15} />
                </div>

                <SpotlightCard className="timeline-glass-card">
                  <div className="exp-header">
                    <div>
                      <div className="exp-title-row">
                        <h3 className="exp-role">{exp.role}</h3>
                        {exp.current && <span className="current-role-pill">Current</span>}
                      </div>
                      <p className="exp-company">
                        {exp.company} <span className="exp-sep">·</span> {exp.type}
                      </p>
                    </div>
                    <div className="exp-period-box">
                      <span className="exp-period">{exp.period}</span>
                      <span className="exp-location">{exp.location}</span>
                    </div>
                  </div>

                  <ul className="exp-bullet-list">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="exp-footer-row">
                    <div className="project-stack-row">
                      {exp.tech.map((item) => (
                        <span key={item} className="tech-mini-tag">
                          {item}
                        </span>
                      ))}
                    </div>

                    {exp.liveLinks && exp.liveLinks.length > 0 && (
                      <div className="exp-live-links">
                        {exp.liveLinks.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-live-link"
                          >
                            <Globe size={13} />
                            <span>{link.label}</span>
                            <ArrowUpRight size={13} />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION, CERTIFICATIONS & LANGUAGES */}
        <section id="education" className="section-block">
          <div className="section-header reveal-on-scroll">
            <span className="section-kicker">ACADEMIC &amp; CREDENTIALS</span>
            <h2 className="section-title">Education &amp; Certifications</h2>
          </div>

          <div className="credentials-bento">
            <SpotlightCard className="edu-main-card reveal-on-scroll">
              <div className="credential-head">
                <div className="skill-icon-box">
                  <GraduationCap size={20} />
                </div>
                <h3>Education &amp; Intensive Training</h3>
              </div>

              <div className="edu-list">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="edu-row">
                    <div className="edu-dot" />
                    <div>
                      <h4 className="edu-degree">{edu.degree}</h4>
                      <p className="edu-inst">{edu.institution}</p>
                      <span className="edu-meta">{edu.meta}</span>
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            <div className="credentials-side-stack">
              <SpotlightCard className="reveal-on-scroll">
                <div className="credential-head">
                  <div className="skill-icon-box">
                    <Award size={20} />
                  </div>
                  <h3>NxtWave Certifications</h3>
                </div>
                <div className="cert-badges-grid">
                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert} className="cert-glass-badge">
                      <Check size={14} className="text-cyan" />
                      <span>{cert}</span>
                    </div>
                  ))}
                </div>
              </SpotlightCard>

              <SpotlightCard className="reveal-on-scroll">
                <div className="credential-head">
                  <div className="skill-icon-box">
                    <Globe size={20} />
                  </div>
                  <h3>Spoken Languages</h3>
                </div>
                <div className="lang-pills-row">
                  {SPOKEN_LANGUAGES.map((lang) => (
                    <span key={lang} className="lang-glass-pill">
                      {lang}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </div>
          </div>
        </section>

        {/* CONTACT SHOWCASE */}
        <section id="contact" className="section-block contact-section">
          <SpotlightCard
            accentColor="rgba(99, 102, 241, 0.22)"
            className="contact-hero-card reveal-on-scroll"
          >
            <div className="contact-inner">
              <div className="availability-pill availability-pill-contact">
                <span className="live-pulse-dot" />
                <span>{PROFILE.availability} (0-Day Notice)</span>
              </div>
              <span className="section-kicker">LET&apos;S BUILD TOGETHER</span>
              <h2 className="contact-heading">
                Looking for a Full Stack Developer to ship reliable, multi-role web applications?
              </h2>
              <p className="contact-subtext">
                Reach out directly via email or connect on LinkedIn to discuss engineering roles, full-stack architecture, or product collaborations.
              </p>

              <div className="contact-actions-wrap">
                <a href={`mailto:${PROFILE.email}`} className="btn-primary-glow">
                  <Mail size={18} />
                  <span>{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-secondary-glass"
                >
                  {copiedEmail ? <Check size={18} className="text-emerald" /> : <Copy size={18} />}
                  <span>{copiedEmail ? 'Copied to Clipboard' : 'Copy Email'}</span>
                </button>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-glass"
                >
                  <Linkedin size={18} />
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight size={15} />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-glass"
                >
                  <Github size={18} />
                  <span>GitHub</span>
                  <ArrowUpRight size={15} />
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  download="Jagadeesh_Aditya_Kollu_Resume.pdf"
                  className="btn-secondary-glass"
                >
                  <Download size={18} />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>
          </SpotlightCard>
        </section>
      </main>

      <footer className="glass-footer">
        <div className="footer-inner">
          <p>
            © {new Date().getFullYear()} <strong>{PROFILE.name}</strong> · Built with React &amp; TypeScript
          </p>
          <div className="footer-links">
            <a href={`mailto:${PROFILE.email}`}>Email</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={PROFILE.resumeUrl} download="Jagadeesh_Aditya_Kollu_Resume.pdf">
              Resume
            </a>
          </div>
        </div>
      </footer>

      {/* PROJECT ARCHITECTURE MODAL */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="modal-glass-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-top-bar">
              <div className="project-meta-row">
                <span
                  className="project-category-pill"
                  style={{
                    borderColor: `${selectedProject.accent}66`,
                    color: selectedProject.accent,
                    background: `${selectedProject.accent}1a`,
                  }}
                >
                  {selectedProject.category}
                </span>
                <span className="project-org">
                  {selectedProject.organization} · {selectedProject.period}
                </span>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close modal"
                onClick={() => setSelectedProject(null)}
              >
                <X size={20} />
              </button>
            </div>

            <h3 id="modal-project-title" className="modal-title">
              {selectedProject.title}
            </h3>
            <p className="modal-subtitle">{selectedProject.subtitle}</p>

            <div className="modal-banner-row">
              <div className="modal-metric-banner">
                <Sparkles size={15} style={{ color: selectedProject.accent }} />
                <span>{selectedProject.metrics}</span>
              </div>

              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-live-modal"
                >
                  <Globe size={16} />
                  <span>Visit {selectedProject.liveDomain || 'Live Site'}</span>
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>

            {selectedProject.screenshots && selectedProject.screenshots.length > 0 && (
              <div className="modal-section">
                <h4 className="modal-section-label">Live Interface Preview</h4>
                <div className="modal-screenshots-grid">
                  {selectedProject.screenshots.map((shot) => (
                    <figure key={shot.src} className="browser-preview-frame modal-shot-frame">
                      <div className="browser-chrome-bar">
                        <span className="chrome-dot dot-red" />
                        <span className="chrome-dot dot-amber" />
                        <span className="chrome-dot dot-green" />
                        <span className="chrome-address">{shot.caption}</span>
                      </div>
                      <div className="browser-screenshot-wrap">
                        <img
                          src={shot.src}
                          alt={shot.caption}
                          className="browser-screenshot-img"
                        />
                      </div>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            <div className="modal-section">
              <h4 className="modal-section-label">Key Engineering Contributions</h4>
              <ul className="modal-highlights-list">
                {selectedProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h4 className="modal-section-label">Technology Stack</h4>
              <div className="project-stack-row">
                {selectedProject.stack.map((tech) => (
                  <span key={tech} className="tech-mini-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
