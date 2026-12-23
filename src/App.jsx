import { useCallback, useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./styles/App.css";
import { experience, portfolioData, projects, skills } from "./data/portfolioData";
import Icon from "./components/common/Icon";
import ProfileImage from "./components/common/ProfileImage";
import ProfileCode from "./components/common/ProfileCode";
import ExperienceCard from "./components/experience/ExperienceCard";
import TechnologyOrbit from "./components/hero/TechnologyOrbit";

const navItems = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];
const orderedExperience = [...experience].sort(
  (first, second) => Date.parse(second.startDate) - Date.parse(first.startDate)
);

function ProjectImage({ project, index, onImageOpen }) {
  const className = `project-image project-image-${index + 1} ${project.image ? "has-thumbnail" : ""}`;
  const content = project.image ? (
    <img className="project-thumbnail" src={project.image} alt={`${project.title} screenshot`} />
  ) : (
    <>
      <span>{String(index + 1).padStart(2, "0")}</span>
      <strong>{project.title}</strong>
    </>
  );

  if (project.image) {
    return (
      <button
        className={`${className} project-image-trigger`}
        type="button"
        onClick={(event) =>
          onImageOpen(project.image, `${project.title} screenshot`, event.currentTarget)
        }
        aria-label={`Preview ${project.title} screenshot`}
      >
        {content}
      </button>
    );
  }

  return <div className={className}>{content}</div>;
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showTop, setShowTop] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [previewClosing, setPreviewClosing] = useState(false);
  const [formStatus, setFormStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const submissionInProgress = useRef(false);
  const previewTrigger = useRef(null);
  const previewCloseTimer = useRef(null);
  const previewCloseButton = useRef(null);

  const closeImagePreview = useCallback(() => {
    if (previewCloseTimer.current !== null) return;

    setPreviewClosing(true);
    previewCloseTimer.current = window.setTimeout(() => {
      setPreviewImage(null);
      setPreviewClosing(false);
      previewCloseTimer.current = null;
    }, 180);
  }, []);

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
      if (event.key === "Escape") {
        closeImagePreview();
      } else if (event.key === "Tab") {
        event.preventDefault();
        previewCloseButton.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const focusFrame = window.requestAnimationFrame(() => previewCloseButton.current?.focus());

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.cancelAnimationFrame(focusFrame);
      previewTrigger.current?.focus();
    };
  }, [previewImage, closeImagePreview]);

  const openImagePreview = (src, alt, trigger = document.activeElement) => {
    previewTrigger.current = trigger;
    setPreviewClosing(false);
    setPreviewImage({ src, alt });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submissionInProgress.current) return;

    setFormStatus({ type: "", message: "" });
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = formData.get("fullName").trim();
    const email = formData.get("email").trim();
    const subject = formData.get("subject").trim();
    const message = formData.get("message").trim();
    const validationRules = [
      ["fullName", name, 2, "Please enter your name (at least 2 characters)."],
      ["email", email, 1, "Please enter your email address."],
      ["subject", subject, 3, "Please enter a subject (at least 3 characters)."],
      ["message", message, 10, "Please enter a message (at least 10 characters)."],
    ];

    validationRules.forEach(([fieldName, value, minLength, errorMessage]) => {
      form.elements.namedItem(fieldName).setCustomValidity(
        value.length < minLength ? errorMessage : ""
      );
    });

    if (!form.reportValidity()) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setFormStatus({
        type: "error",
        message: "The contact form is not configured yet. Please email israelyihun2@gmail.com directly.",
      });
      return;
    }

    submissionInProgress.current = true;
    setSubmitting(true);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: name,
          reply_to: email,
          subject,
          message,
        },
        { publicKey }
      );
      form.reset();
      setFormStatus({
        type: "success",
        message: "Your message has been sent successfully. Thank you for getting in touch!",
      });
    } catch (error) {
      console.error("EmailJS contact form submission failed:", error);
      setFormStatus({
        type: "error",
        message: "Your message could not be sent. Please try again or email israelyihun2@gmail.com directly.",
      });
    } finally {
      submissionInProgress.current = false;
      setSubmitting(false);
    }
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
            <p className="eyebrow">Hello, I'm</p>
            <h1>{portfolioData.name}</h1>
            <p className="hero-headline">{portfolioData.headline}</p>
            <ProfileCode />
            <p className="hero-introduction">{portfolioData.introduction}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View My Projects</a>
              <details className="cv-menu">
                <summary
                  className="button button-primary"
                  title="CV options"
                  aria-label="CV options"
                >
                  View CV
                </summary>
                <div className="cv-dropdown">
                  <a
                    href={portfolioData.cvLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View CV in a new tab"
                  >
                    View CV
                  </a>
                  <a
                    href={portfolioData.cvLink}
                    download="Israel-Yihun-CV.pdf"
                    aria-label="Download CV"
                  >
                    Download CV
                  </a>
                </div>
              </details>
            </div>
          </div>

          <TechnologyOrbit />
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
              <h3>Who Am I?</h3>
              <div className="about-introduction">
                <p>I'm Israel, a fourth-year Software Engineering student at Bahir Dar University.</p>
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
            <h3>Technical skills</h3>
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
            <h3>Projects</h3>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className={`project-card ${project.featured ? "featured" : ""}`} key={project.title}>
                {project.featured && <span className="featured-label">Featured project</span>}
                <ProjectImage
                  project={project}
                  index={index}
                  onImageOpen={openImagePreview}
                />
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
              <p className="eyebrow">Experience</p>
             
              
            </div>
            <div className="experience-card-stack">
              {orderedExperience.map((item, index) => (
                <ExperienceCard
                  item={item}
                  index={index}
                  onImageOpen={openImagePreview}
                  orderedExperience={orderedExperience}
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
              <h3>Let's Work Together</h3>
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
                  <input id="full-name" name="fullName" type="text" autoComplete="name" minLength="2" maxLength="100" onInput={(event) => event.currentTarget.setCustomValidity("")} required />
                </div>
                <div className="field">
                  <label htmlFor="email">Email address</label>
                  <input id="email" name="email" type="email" autoComplete="email" maxLength="254" onInput={(event) => event.currentTarget.setCustomValidity("")} required />
                </div>
              </div>
              <div className="field">
                <label htmlFor="subject">Subject</label>
                <input id="subject" name="subject" type="text" minLength="3" maxLength="150" onInput={(event) => event.currentTarget.setCustomValidity("")} required />
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" minLength="10" maxLength="5000" onInput={(event) => event.currentTarget.setCustomValidity("")} required />
              </div>
              <button className="button button-primary submit-button" type="submit" disabled={submitting}>
                {submitting ? "Sending..." : "Send Message"}
              </button>
              {formStatus.message && (
                <p
                  className={`form-status ${formStatus.type}`}
                  role={formStatus.type === "error" ? "alert" : "status"}
                >
                  {formStatus.message}
                </p>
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
          className={`image-modal${previewClosing ? " closing" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label={`${previewImage.alt} preview`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeImagePreview();
          }}
        >
          <button
            type="button"
            className="image-modal-close"
            onClick={closeImagePreview}
            aria-label="Close image preview"
            ref={previewCloseButton}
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
