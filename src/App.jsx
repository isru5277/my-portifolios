import { useEffect, useState } from "react";
import "./App.css";
import { experience, portfolioData, projects, skills } from "./data/portfolioData";

function Icon({ name, size = 20 }) {
  const paths = {
    sun: "M12 4V2m0 20v-2m8-8h2M2 12h2m14.36-6.36 1.42-1.42M4.22 19.78l1.42-1.42m12.72 0 1.42 1.42M4.22 4.22l1.42 1.42M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z",
    moon: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z",
    menu: "M4 6h16M4 12h16M4 18h16",
    arrow: "m18 15-6-6-6 6",
    code: "M8 9l-3 3 3 3m8-6 3 3-3 3M14 5l-4 14",
    server: "M4 5h16v5H4zm0 9h16v5H4zM7 7.5h.01M7 16.5h.01",
    database: "M4 6c0 2 3.58 3.5 8 3.5S20 8 20 6s-3.58-3.5-8-3.5S4 4 4 6Zm0 0v6c0 2 3.58 3.5 8 3.5s8-1.5 8-3.5V6m-16 6v6c0 2 3.58 3.5 8 3.5s8-1.5 8-3.5v-6",
    tools: "M14.7 6.3a4 4 0 0 0-5-5L12 3.6 8.6 7 6.3 4.7a4 4 0 0 0 5 5l-6.6 6.6a2 2 0 1 0 2.8 2.8l6.6-6.6a4 4 0 0 0 5-5l-2.3 2.3-3.4-3.4 2.3-2.3Z",
    mail: "M4 4h16v16H4zM4 6l8 7 8-7",
    github: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.82a9.6 9.6 0 0 1 2.5.34c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z",
    linkedin: "M5 8h3v11H5zm1.5-1.5A1.75 1.75 0 1 0 6.5 3a1.75 1.75 0 0 0 0 3.5ZM11 8h3v1.5c.42-.8 1.45-1.8 3-1.8 3.2 0 3.8 2.1 3.8 4.9V19h-3v-5.8c0-1.38-.03-3.15-2-3.15-2 0-2.3 1.55-2.3 3.05V19h-3V8Z",
    telegram: "m21.5 3.5-18.6 7.2c-.8.3-.8 1.4 0 1.7l4.7 1.5 1.8 5.3c.3.8 1.4.9 1.8.2l2.7-4.2 4.9 3.6c.7.5 1.7.1 1.9-.7l3.1-13.2c.2-1-.7-1.8-1.6-1.4ZM8.6 13.5l9.1-6-7.5 7.3-.3 2.7-1.3-4Z",
    graduation: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.599 9.082a1 1 0 0 0 0 1.834l8.571 3.9a2 2 0 0 0 1.66 0zM22 10v6M6 12.5V16a6 3 0 0 0 12 0v-3.5",
    brain: "M9.5 4.5A2.5 2.5 0 0 0 7 7v.17A3 3 0 0 0 5 10v.17A3 3 0 0 0 4 15a3 3 0 0 0 5 2.24V6.5A2 2 0 0 0 9.5 4.5ZM14.5 4.5A2.5 2.5 0 0 1 17 7v.17A3 3 0 0 1 19 10v.17A3 3 0 0 1 20 15a3 3 0 0 1-5 2.24V6.5a2 2 0 0 1-.5-2ZM9 8h6M9 12h6M9 16h6",
    lightbulb: "M9 18h6M10 22h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.9.7-1.5 1.5-1.5 2.5h-4c0-1-.6-1.8-1.5-2.5Z",
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={name === "github" || name === "linkedin" ? "currentColor" : "none"}
      stroke={name === "github" || name === "linkedin" ? "none" : "currentColor"}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

const navItems = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];
const orderedExperience = [...experience].sort(
  (first, second) => Date.parse(second.startDate) - Date.parse(first.startDate)
);
const experienceCategoryIcons = {
  "Demo Technical Project": "code",
  "Technical Projects": "code",
  "Academic Projects": "graduation",
  "Professional Experience": "server",
  "Internship Experience": "server",
  "Leadership and Volunteering": "brain",
  "Training and Certifications": "graduation",
};
const technologyIconPaths = {
  React: "react/react-original.svg",
  "React Router": "react/react-original.svg",
  JavaScript: "javascript/javascript-original.svg",
  CSS3: "css3/css3-original.svg",
  Git: "git/git-original.svg",
  Java: "java/java-original.svg",
  JavaFX: "java/java-original.svg",
  MySQL: "mysql/mysql-original.svg",
};
const profileCodeLines = [
  { key: '"role"', value: '" Frontend Developer"', suffix: "," },
  { key: '"focus"', value: '"Aspiring Full Stack Developer"', suffix: "," },
  { key: '"education"', value: '"Software Engineering Student"', suffix: "," },
  { key: '"goal"', value: '"Digital solutions for traditional systems"', suffix: "" },
];
const profileCodeCharacterCount = profileCodeLines.reduce(
  (total, line) => total + line.key.length + 2 + line.value.length + line.suffix.length,
  0
);

function ExperienceCard({ item, index, onImageOpen }) {
  const demoCount = orderedExperience.filter((experienceItem) => experienceItem.demo).length;
  const demoIndex = item.demo
    ? orderedExperience.slice(0, index + 1).filter((experienceItem) => experienceItem.demo).length
    : 0;

  return (
    <article
      className={`experience-showcase-card ${item.featured ? "is-featured" : ""}`}
      aria-label={`${item.demo ? `Demo experience ${index + 1}` : "Certificate"}: ${item.role}`}
    >
      <div className="experience-showcase-card-top">
        <span className="experience-category">
          <Icon name={experienceCategoryIcons[item.category] || "code"} size={16} />
          {item.category}
        </span>
        <span className="experience-demo-tag">
          {item.demo
            ? `Sample demo · ${String(demoIndex).padStart(2, "0")} / ${String(demoCount).padStart(2, "0")}`
            : "Certificate"}
        </span>
      </div>
      <div className="experience-card-main">
        {item.certificateImage ? (
          <figure className="experience-certificate-preview">
            <button
              type="button"
              className="experience-certificate-trigger"
              onClick={() =>
                onImageOpen(
                  item.certificateImage,
                  "Certificate of completion for the Advanced Web Development Track (React)"
                )
              }
              aria-label="Open certificate image in full view"
            >
              <img
                src={item.certificateImage}
                alt=""
                loading="eager"
                decoding="async"
              />
            </button>
            <figcaption>Certificate of Completion · BiT-CDC</figcaption>
          </figure>
        ) : (
          <div className="experience-demo-visual" aria-hidden="true">
            <Icon name={item.visualIcon || "code"} size={34} />
            <span>Sample project</span>
          </div>
        )}
        <div className="experience-card-details">
          <header className="experience-card-header">
            <div className="experience-title-group">
              <p className="experience-organization">{item.organization}</p>
              <h3>{item.role}</h3>
            </div>
            {item.featured && <span className="experience-featured">Featured</span>}
          </header>
          <div className="experience-details">
            <span className="experience-date-label">{item.demo ? "Demo timeline" : "Completed"}</span>
            <span className="experience-date">
              <time>{item.startDate}</time> – <time>{item.endDate}</time>
            </span>
            {item.location && <span className="experience-location">{item.location}</span>}
          </div>
          <p className="experience-description">{item.description}</p>
          <ul className="experience-responsibilities">
            {item.responsibilities.map((responsibility) => (
              <li key={responsibility}>{responsibility}</li>
            ))}
          </ul>
          <div className="experience-technologies" aria-label={`Technologies for ${item.role}`}>
            {item.technologies.map((technology) => (
              <span className="experience-technology" key={technology}>
                {technologyIconPaths[technology] && (
                  <img
                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${technologyIconPaths[technology]}`}
                    alt=""
                    loading="lazy"
                  />
                )}
                {technology}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function ProfileImage({ className, onOpen, alt, children, src }) {
  return (
    <button
      type="button"
      className={className}
      onClick={onOpen}
      aria-label={`Preview ${alt}`}
    >
      {children}
      <img
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
      />
    </button>
  );
}

function ProfileCode() {
  const [typedCharacters, setTypedCharacters] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? profileCodeCharacterCount : 0
  );

  useEffect(() => {
    if (typedCharacters >= profileCodeCharacterCount) return undefined;

    const timeoutId = window.setTimeout(() => {
      setTypedCharacters((current) => current + 1);
    }, 24);

    return () => window.clearTimeout(timeoutId);
  }, [typedCharacters]);

  return (
    <div className="hero-code-card">
      <div className="hero-code-title">
        <span className="code-window-dots" aria-hidden="true"><i /><i /><i /></span>
        <code>profile.json</code>
      </div>
      <div
        className="hero-code-content"
        role="img"
        aria-label='Profile JSON. Role: Frontend Developer. Focus: Aspiring Full Stack Developer. Education: Software Engineering Student. Goal: Digital solutions for traditional systems.'
      >
        <div aria-hidden="true">
          <span className="hero-json-brace">{"{"}</span>
          {profileCodeLines.map((line, index) => {
            const charactersBeforeLine = profileCodeLines
              .slice(0, index)
              .reduce(
                (total, previousLine) =>
                  total +
                  previousLine.key.length +
                  2 +
                  previousLine.value.length +
                  previousLine.suffix.length,
                0
              );
            const lineCharacterCount =
              line.key.length + 2 + line.value.length + line.suffix.length;
            const visibleCharacters = Math.max(
              0,
              Math.min(lineCharacterCount, typedCharacters - charactersBeforeLine)
            );

            if (visibleCharacters === 0) return null;

            const visibleKeyLength = Math.min(visibleCharacters, line.key.length);
            let remainingCharacters = Math.max(0, visibleCharacters - line.key.length);
            const visibleSeparator = ": ".slice(0, remainingCharacters);
            remainingCharacters = Math.max(0, remainingCharacters - 2);
            const visibleValueLength = Math.min(remainingCharacters, line.value.length);
            remainingCharacters = Math.max(0, remainingCharacters - line.value.length);
            const visibleSuffix = line.suffix.slice(0, remainingCharacters);
            const showCaret =
              visibleCharacters < lineCharacterCount ||
              (index === profileCodeLines.length - 1 &&
                typedCharacters >= profileCodeCharacterCount);

            return (
              <div key={line.key}>
                <span className="hero-json-key">{line.key.slice(0, visibleKeyLength)}</span>
                {visibleSeparator}
                <span className="hero-json-value">{line.value.slice(0, visibleValueLength)}</span>
                {visibleSuffix}
                {showCaret && <span className="typing-caret" />}
              </div>
            );
          })}
          {typedCharacters >= profileCodeCharacterCount && (
            <span className="hero-json-brace">{"}"}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showTop, setShowTop] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [formStatus, setFormStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.toLowerCase()));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((section) => section && observer.observe(section));

    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!previewImage) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setPreviewImage(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.requestAnimationFrame(() => {
      document.querySelector(".image-modal-close")?.focus();
    });

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [previewImage]);

  const openImagePreview = (src, alt) => setPreviewImage({ src, alt });

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitting(true);
    setFormStatus({ type: "", message: "" });
    window.setTimeout(() => {
      setSubmitting(false);
      setFormStatus({
        type: "success",
        message:
          "Thank you. This portfolio form is not connected to a mail service. Please use a direct contact option when available.",
      });
      event.target.reset();
    }, 600);
  };

  return (
    <div className="app-shell">
      <nav className="navbar" aria-label="Main navigation">
        <div className="nav-inner">
          <div className="brand">
            <ProfileImage
              className="brand-mark"
              onOpen={() => openImagePreview(portfolioData.profileImage, `${portfolioData.name} profile photo`)}
              alt={`${portfolioData.name} profile photo`}
              src={portfolioData.profileImage}
            />
            <a href="#home" aria-label="Go to home">
            <span>{portfolioData.shortName}</span>
            </a>
          </div>

          <button
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name="menu" size={22} />
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navItems.map((item) => (
              <a
                key={item}
                className={activeSection === item.toLowerCase() ? "active" : ""}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>

          <button
            className="theme-button"
            type="button"
            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
          </button>
        </div>
      </nav>

      <main>
        <section id="home" className="hero section">
          <div className="hero-copy">
            <p className="hero-kicker"><span className="availability-dot" /> Open to opportunities</p>
            <p className="hero-greeting">Hi, I&apos;m</p>
            <h1>Israel Yihun.</h1>
            <ProfileCode />
            <p className="hero-introduction">{portfolioData.introduction}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore My Projects <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-secondary" href="#contact">Contact Me</a>
            </div>
            <nav className="hero-socials" aria-label="Social links">
              {portfolioData.socialLinks
                .filter((social) => ["github", "linkedin", "mail"].includes(social.icon))
                .map((social) => (
                  <a
                    className="hero-social-link"
                    key={social.label}
                    href={social.url}
                    aria-label={social.label}
                    title={social.label}
                    {...(social.url.startsWith("https://") ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    <Icon name={social.icon} size={19} />
                  </a>
                ))}
            </nav>
          </div>
        </section>

        <section id="about" className="section">
          <div className="about-layout">
            <ProfileImage
              className="about-photo"
              onOpen={() => openImagePreview(portfolioData.profileImage, `${portfolioData.name} profile photo`)}
              alt={`${portfolioData.name} profile portrait`}
              src={portfolioData.profileImage}
            />

            <div className="about-content">
              <p className="eyebrow">About Me</p>
              <h2>Who Am I?</h2>
              <div className="about-introduction">
                <p>Hello! I'm Israel, a fourth-year Software Engineering student at Bahir Dar University and an aspiring Frontend Developer.</p>
                <p>I enjoy transforming ideas into functional, user-friendly, and visually appealing web experiences. I am passionate about building responsive interfaces, solving problems, and continuously improving my software development skills.</p>
                <p>I consider myself a problem solver who enjoys learning new technologies, exploring creative solutions, and turning challenges into opportunities to grow.</p>
                <p>My goal is to become a skilled full stack developer who builds meaningful digital solutions that solve real-world problems.</p>
              </div>

              <div className="about-highlights" aria-label="Professional information highlights">
                <article className="about-highlight">
                  <span className="highlight-icon"><Icon name="graduation" size={20} /></span>
                  <div><strong>Education</strong><span>Fourth-Year Student</span><span>Bahir Dar University</span></div>
                </article>
                <article className="about-highlight">
                  <span className="highlight-icon"><Icon name="code" size={20} /></span>
                  <div><strong>Professional Focus</strong><span>Frontend Development</span><span>Building modern web experiences</span></div>
                </article>
                <article className="about-highlight">
                  <span className="highlight-icon"><Icon name="brain" size={20} /></span>
                  <div><strong>Strength</strong><span>Problem Solving</span><span>Analytical Thinking</span></div>
                </article>
                <article className="about-highlight">
                  <span className="highlight-icon"><Icon name="lightbulb" size={20} /></span>
                  <div><strong>Mindset</strong><span>Continuous Learning</span><span>Growth and Innovation</span></div>
                </article>
              </div>

            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-heading">
            <p className="eyebrow">Capabilities</p>
            <h2>Technical skills</h2>
          </div>
          <div className="skills-grid">
            {skills.map((category) => (
              <article className="skill-card" key={category.title}>
                <div className="card-icon"><Icon name={category.icon} size={21} /></div>
                <h3>{category.title}</h3>
                <div className="technology-list">
                  {category.technologies.map((technology) => (
                    <div className="technology" key={technology.name}>
                      {technology.icon ? (
                        <img
                          src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${technology.icon}`}
                          alt=""
                        />
                      ) : (
                        <span className="technology-fallback">◆</span>
                      )}
                      <span>{technology.name}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-heading">
            <p className="eyebrow">Selected work</p>
            <h2>Projects</h2>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className={`project-card ${project.featured ? "featured" : ""}`} key={project.title}>
                {project.featured && <span className="featured-label">Featured project</span>}
                <div className={`project-image project-image-${index + 1} ${project.image ? "has-thumbnail" : ""}`}>
                  {project.image ? (
                    <img className="project-thumbnail" src={project.image} alt={`${project.title} screenshot`} />
                  ) : (
                    <>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <strong>{project.title}</strong>
                    </>
                  )}
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">
                    {project.technologyNames.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                  <div className="project-actions">
                    <a className="text-link" href={project.demo} target={project.demo === "#" ? undefined : "_blank"} rel="noreferrer">
                      Live demo <span aria-hidden="true">↗</span>
                    </a>
                    <a className="text-link" href={project.github} target={project.github === "#" ? undefined : "_blank"} rel="noreferrer">
                      GitHub <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section experience-section">
          <div className="experience-main-content">
            <div className="section-heading experience-heading">
              <p className="eyebrow">experiance</p>
             
              
            </div>
            <div className="experience-card-stack">
              {orderedExperience.map((item, index) => (
                <ExperienceCard
                  item={item}
                  index={index}
                  onImageOpen={openImagePreview}
                  key={item.id}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="contact-layout">
            <div className="contact-intro">
              <p className="eyebrow">Contact</p>
              <h2>Let's Work Together</h2>
              <p>I am open to professional collaboration, development opportunities, and interesting projects.</p>
              <div className="contact-cards">
                <a className="contact-card" href="mailto:israelyihun2@gmail.com">
                  <Icon name="mail" size={20} />
                  <div><span>Email</span><small>israelyihun2@gmail.com</small></div>
                </a>
                <a className="contact-card" href="https://www.linkedin.com/in/israel-yihun-578a7b454/" target="_blank" rel="noreferrer">
                  <Icon name="linkedin" size={20} />
                  <div><span>LinkedIn</span><small>Israel Yihun</small></div>
                </a>
                <a className="contact-card" href="https://t.me/isru_2121" target="_blank" rel="noreferrer">
                  <Icon name="telegram" size={20} />
                  <div><span>Telegram</span><small>@isru_2121</small></div>
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="full-name">Full name</label>
                  <input id="full-name" name="fullName" type="text" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="email">Email address</label>
                  <input id="email" name="email" type="email" autoComplete="email" required />
                </div>
              </div>
              <div className="field">
                <label htmlFor="subject">Subject</label>
                <input id="subject" name="subject" type="text" required />
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" required />
              </div>
              <button className="button button-primary submit-button" type="submit" disabled={submitting}>
                {submitting ? "Sending..." : "Send Message"}
              </button>
              {formStatus.message && (
                <p className={`form-status ${formStatus.type}`} role="status">{formStatus.message}</p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <div>
            <a className="footer-brand" href="#home">{portfolioData.name}</a>
            <p>{portfolioData.headline}</p>
            <div className="footer-socials" aria-label="Social links">
              {portfolioData.socialLinks.map((social) => (
                <a
                  className="footer-social-link"
                  key={social.label}
                  href={social.url}
                  aria-label={social.label}
                  title={social.label}
                  {...(social.url.startsWith("https://") ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <Icon name={social.icon} size={18} />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
          <nav aria-label="Footer navigation">
            {navItems.slice(0, 5).map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>
            ))}
          </nav>
          <p className="copyright">© {new Date().getFullYear()} {portfolioData.name}</p>
        </div>
      </footer>

      {previewImage && (
        <div
          className="image-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${previewImage.alt} preview`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setPreviewImage(null);
          }}
        >
          <button
            type="button"
            className="image-modal-close"
            onClick={() => setPreviewImage(null)}
            aria-label="Close image preview"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
          <img
            className="image-modal-image"
            src={previewImage.src}
            alt={`${previewImage.alt} enlarged`}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}

      {showTop && (
        <button
          className="scroll-top"
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
        >
          <Icon name="arrow" size={18} />
        </button>
      )}
    </div>
  );
}
