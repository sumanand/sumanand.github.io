import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Code2,
  Copy,
  ExternalLink,
  FolderGit2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Send,
  Terminal,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from './data/portfolioData';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

const PROJECT_CATEGORIES = ['All', 'Full Stack', 'Android', 'Web', 'Python'];

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name || 'Recruiter'}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <div className="ambient-bg" aria-hidden="true" />

      <header className="navbar">
        <div className="container nav-inner">
          <a href="#home" className="brand">
            <span className="brand-mark">SA</span>
            <span>{PROFILE.name}</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="nav-cta"
            >
              GitHub
            </a>
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen && (
          <nav className="mobile-drawer" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="nav-cta"
              onClick={() => setMobileOpen(false)}
            >
              GitHub
            </a>
          </nav>
        )}
      </header>

      <main>
        {/* Home / Hero */}
        <section id="home" className="hero">
          <div className="container hero-grid">
            <div>
              <div className="status-pill">
                <span className="status-dot" />
                <span>{PROFILE.availability}</span>
              </div>

              <h1 className="hero-title">
                <span className="hero-gradient">{PROFILE.headline}</span>
              </h1>

              <p className="hero-role">{PROFILE.role}</p>
              <p className="hero-desc">{PROFILE.subheadline}</p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  View Projects
                  <ArrowRight size={16} />
                </a>
                <a href="#contact" className="btn btn-secondary">
                  Contact Me
                </a>
              </div>

              <div className="hero-socials">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                >
                  <Github size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                >
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                </a>
                <a href={`mailto:${PROFILE.email}`} className="social-link">
                  <Mail size={16} />
                  <span>{PROFILE.email}</span>
                </a>
              </div>
            </div>

            <div className="hero-right">
              <div className="hero-profile-banner">
                <img
                  src="/suman-profile.jpg"
                  alt="Suman Anand"
                  className="hero-avatar"
                />
                <div>
                  <div className="hero-profile-name">{PROFILE.name}</div>
                  <div className="hero-profile-meta">
                    B.Tech CSE (2024–2028) · GEC Gopalganj
                  </div>
                </div>
              </div>

              <div className="terminal-card" aria-label="Developer profile summary">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="dot dot-red" />
                  <span className="dot dot-yellow" />
                  <span className="dot dot-green" />
                </div>
                <span className="terminal-title">suman_anand.json</span>
              </div>
              <pre className="terminal-body">
                <code>
                  <span className="code-punct">{'{\n'}</span>
                  {'  '}
                  <span className="code-key">"name"</span>
                  <span className="code-punct">: </span>
                  <span className="code-str">"Suman Anand"</span>
                  <span className="code-punct">{',\n'}</span>
                  {'  '}
                  <span className="code-key">"degree"</span>
                  <span className="code-punct">: </span>
                  <span className="code-str">"B.Tech CSE (2024–2028)"</span>
                  <span className="code-punct">{',\n'}</span>
                  {'  '}
                  <span className="code-key">"college"</span>
                  <span className="code-punct">: </span>
                  <span className="code-str">"GEC Gopalganj (BEU)"</span>
                  <span className="code-punct">{',\n'}</span>
                  {'  '}
                  <span className="code-key">"focus"</span>
                  <span className="code-punct">: [</span>
                  <span className="code-str">"React.js"</span>
                  <span className="code-punct">, </span>
                  <span className="code-str">"Full Stack"</span>
                  <span className="code-punct">, </span>
                  <span className="code-str">"Android"</span>
                  <span className="code-punct">{'],\n'}</span>
                  {'  '}
                  <span className="code-key">"shipped"</span>
                  <span className="code-punct">: [</span>
                  <span className="code-str">"BeuWallah"</span>
                  <span className="code-punct">, </span>
                  <span className="code-str">"KitabWallah"</span>
                  <span className="code-punct">, </span>
                  <span className="code-str">"TECHयुग'26"</span>
                  <span className="code-punct">{']\n'}</span>
                  <span className="code-punct">{'}'}</span>
                </code>
              </pre>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">01 / About</span>
              <h2 className="section-title">About Me</h2>
            </div>

            <div className="card about-text">
              <div className="about-profile">
                <img
                  src="/suman-profile.jpg"
                  alt="Suman Anand"
                  className="about-avatar"
                />
                <div>
                  <h3 className="about-profile-name">{PROFILE.name}</h3>
                  <p className="about-profile-sub">
                    Full-Stack Developer · React.js · Android Developer
                  </p>
                </div>
              </div>
              <p>
                I am a Computer Science &amp; Engineering undergraduate focused on building practical,
                reliable software products—from responsive React.js web applications to native
                Android apps published on the Google Play Store.
              </p>
              <p>
                Through projects like <strong>BeuWallah</strong>, <strong>KitabWallah</strong>,
                and <strong>TECHयुग&apos;26</strong>, I have worked across frontend interfaces,
                order processing logic, Firebase Realtime Database integration, and campus-scale
                technical coordination.
              </p>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">02 / Skills</span>
              <h2 className="section-title">Technical Stack</h2>
              <p className="section-subtitle">
                Technologies I use to design, build, and ship web and mobile applications.
              </p>
            </div>

            <div className="skills-grid">
              {SKILL_GROUPS.map((group) => (
                <div key={group.title} className="card">
                  <h3 className="skill-group-title">{group.title}</h3>
                  <p className="skill-group-desc">{group.description}</p>
                  <div className="tag-list">
                    {group.items.map((skill) => (
                      <span key={skill} className="tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">03 / Projects</span>
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-subtitle">
                Real-world applications and engineering work. Private repositories are marked
                clearly without exposing source code.
              </p>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
              {PROJECT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <article key={project.id} className="card project-card">
                  <div>
                    <div className="project-top">
                      <span className="project-category">{project.category}</span>
                      <span className="project-visibility">{project.visibility}</span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-tagline">{project.tagline}</p>
                    <p className="project-desc">{project.description}</p>

                    <ul className="project-highlights">
                      {project.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>

                    <div className="tag-list">
                      {project.stack.map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {project.links.length > 0 && (
                    <div className="project-footer">
                      {project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className={`project-link ${link.primary ? 'primary' : ''}`}
                        >
                          <FolderGit2 size={14} />
                          <span>{link.label}</span>
                          <ExternalLink size={13} />
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">04 / Experience</span>
              <h2 className="section-title">Experience & Leadership</h2>
            </div>

            <div className="timeline">
              {EXPERIENCE.map((item) => (
                <article key={item.role} className="card">
                  <div className="exp-header">
                    <div>
                      <h3 className="exp-role">{item.role}</h3>
                      <p className="exp-org">{item.organization}</p>
                    </div>
                    <span className="exp-meta">
                      {item.period} · {item.type}
                    </span>
                  </div>
                  <ul className="exp-points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">05 / Education</span>
              <h2 className="section-title">Academic Background</h2>
            </div>

            <div className="card edu-item">
              <span className="edu-badge">
                <GraduationCap size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                2024 – 2028
              </span>
              <h3 className="edu-degree">B.Tech in Computer Science &amp; Engineering</h3>
              <p className="edu-school">Government Engineering College, Gopalganj</p>
              <p className="edu-uni">Bihar Engineering University (BEU)</p>
              <p className="edu-uni" style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={14} />
                {PROFILE.location}
              </p>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section id="achievements" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">06 / Achievements</span>
              <h2 className="section-title">Milestones & Recognition</h2>
            </div>

            <div className="achievements-grid">
              {ACHIEVEMENTS.map((item) => (
                <article key={item.title} className="card">
                  <span className="achievement-tag">
                    <Award size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                    {item.tag}
                  </span>
                  <h3 className="achievement-title">{item.title}</h3>
                  <p className="achievement-detail">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">07 / Contact</span>
              <h2 className="section-title">Let&apos;s Connect</h2>
              <p className="section-subtitle">
                Looking for React.js, Frontend, or Full Stack Developer internships and
                entry-level roles. Reach out directly below.
              </p>
            </div>

            <div className="contact-grid">
              <div className="card">
                <h3 style={{ fontSize: '1.1rem', marginBottom: 6 }}>Direct Channels</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                  Prefer email or LinkedIn? Feel free to connect or copy my email address.
                </p>

                <div className="contact-links">
                  <div className="contact-item">
                    <div className="contact-item-left">
                      <Mail size={18} color="#a5b4fc" />
                      <div>
                        <div className="contact-label">Email</div>
                        <a href={`mailto:${PROFILE.email}`} className="contact-value">
                          {PROFILE.email}
                        </a>
                      </div>
                    </div>
                    <button type="button" className="copy-btn" onClick={handleCopyEmail}>
                      {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-item"
                  >
                    <div className="contact-item-left">
                      <Linkedin size={18} color="#38bdf8" />
                      <div>
                        <div className="contact-label">LinkedIn</div>
                        <div className="contact-value">linkedin.com/in/suman-beuwallah</div>
                      </div>
                    </div>
                    <ExternalLink size={15} color="#71717a" />
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-item"
                  >
                    <div className="contact-item-left">
                      <Github size={18} color="#e4e4e7" />
                      <div>
                        <div className="contact-label">GitHub</div>
                        <div className="contact-value">github.com/sumanand</div>
                      </div>
                    </div>
                    <ExternalLink size={15} color="#71717a" />
                  </a>
                </div>
              </div>

              <form className="card contact-form" onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    className="form-input"
                    placeholder="Recruiter / Hiring Manager"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="form-input"
                    placeholder="you@company.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    className="form-textarea"
                    placeholder="Tell me about the opportunity or project..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>
                  <Send size={15} />
                  <span>Send via Email Client</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Code2 size={16} />
            <span>Suman Anand · Built with React + Vite</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Terminal size={15} />
            <span>B.Tech CSE (2024–2028) · GEC Gopalganj</span>
          </div>
        </div>
      </footer>
    </>
  );
}
