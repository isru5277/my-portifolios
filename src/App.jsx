import React, { useState } from "react";
import "./App.css";

export default function App() {
  // Theme State ('default' | 'black' | 'light')
  const [theme, setTheme] = useState("default");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Admin Access & Sign-In States
  const [isAdminView, setIsAdminView] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminTab, setAdminTab] = useState("settings");

  // Certificate Viewer Modal State
  const [selectedCert, setSelectedCert] = useState(null);

  // Israel's Profile Image (Replace with your own image path e.g. "/israel.jpg" in public folder)
  const israelAvatar =
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80";

  // 3 Projects inside Outer Box
  const [projects] = useState([
    {
      id: 1,
      title: "E-Commerce Web Platform",
      description:
        "Full-stack shopping application built with React, REST APIs, and responsive product filtering.",
      image:
        "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
      liveDemo: "https://example.com",
      sourceCode: "https://github.com",
    },
    {
      id: 2,
      title: "Hospital Management Desktop App",
      description:
        "JavaFX and MySQL desktop software for managing patient appointments, records, and billing.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      liveDemo: "https://example.com",
      sourceCode: "https://github.com",
    },
    {
      id: 3,
      title: "Task & Team Tracker",
      description:
        "Real-time project board with status updates, role permissions, and theme support.",
      image:
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
      liveDemo: "https://example.com",
      sourceCode: "https://github.com",
    },
  ]);

  // Certificates Data
  const [certificates, setCertificates] = useState([
    {
      id: 1,
      title: "React Frontend Development Certificate",
      issuer: "Meta / Coursera",
      year: "2025",
    },
    {
      id: 2,
      title: "Relational Database & MySQL Mastery",
      issuer: "Oracle Academy",
      year: "2025",
    },
  ]);

  const [newCertTitle, setNewCertTitle] = useState("");
  const [newCertIssuer, setNewCertIssuer] = useState("");
  const [contactSent, setContactSent] = useState(false);

  const cycleTheme = () => {
    if (theme === "default") setTheme("black");
    else if (theme === "black") setTheme("light");
    else setTheme("default");
  };

  const handleEmailSignIn = (e) => {
    e.preventDefault();
    if (adminEmail.trim() && adminPassword.trim()) {
      setIsSignedIn(true);
    }
  };

  const handleContinueWithGoogle = () => {
    setIsSignedIn(true);
  };

  const handleAddCertificate = (e) => {
    e.preventDefault();
    if (!newCertTitle.trim() || !newCertIssuer.trim()) return;
    setCertificates([
      ...certificates,
      {
        id: Date.now(),
        title: newCertTitle.trim(),
        issuer: newCertIssuer.trim(),
        year: "2026",
      },
    ]);
    setNewCertTitle("");
    setNewCertIssuer("");
  };

  // ==================== ADMIN VIEW ====================
  if (isAdminView) {
    if (!isSignedIn) {
      return (
        <div className="app-wrapper" data-theme={theme}>
          <div className="login-wrapper">
            <div className="login-card">
              <h2 style={{ marginBottom: "0.4rem" }}>Sign In</h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: "1.25rem" }}>
                Sign in to manage your portfolio settings and certificates.
              </p>

              <button
                type="button"
                className="btn btn-google"
                onClick={handleContinueWithGoogle}
              >
                <span>G</span> Continue with Google Account
              </button>

              <div className="divider">or</div>

              <form onSubmit={handleEmailSignIn}>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="name@example.com"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
                  Sign In
                </button>
              </form>

              <button
                type="button"
                className="btn btn-outline"
                style={{ width: "100%", marginTop: "1rem" }}
                onClick={() => setIsAdminView(false)}
              >
                ← Back to Portfolio
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="app-wrapper" data-theme={theme}>
        <div className="admin-layout">
          <aside className="admin-sidebar">
            <h2 style={{ marginBottom: "1rem", color: "var(--accent)" }}>
              Dashboard
            </h2>
            <button
              className={`sidebar-btn ${adminTab === "settings" ? "active" : ""}`}
              onClick={() => setAdminTab("settings")}
            >
              Theme Settings
            </button>
            <button
              className={`sidebar-btn ${adminTab === "certificates" ? "active" : ""}`}
              onClick={() => setAdminTab("certificates")}
            >
              Certificates
            </button>
            <button
              className="btn btn-outline"
              style={{ marginTop: "auto" }}
              onClick={() => setIsAdminView(false)}
            >
              ← Back to Portfolio
            </button>
            <button
              className="btn btn-outline"
              onClick={() => {
                setIsSignedIn(false);
                setAdminEmail("");
                setAdminPassword("");
              }}
            >
              Sign Out
            </button>
          </aside>

          <main className="admin-main">
            {adminTab === "settings" && (
              <div className="card-box">
                <h3>Appearance & Theme</h3>
                <p style={{ color: "var(--text-muted)", margin: "0.6rem 0 1rem" }}>
                  Choose between Default, Black, and Light mode across the entire portfolio.
                </p>
                <p>
                  Active Mode:{" "}
                  <strong style={{ color: "var(--accent)", textTransform: "uppercase" }}>
                    {theme}
                  </strong>
                </p>
                <div className="theme-options">
                  <button
                    className={`btn ${theme === "default" ? "btn-primary" : "btn-outline"}`}
                    onClick={() => setTheme("default")}
                  >
                    Default
                  </button>
                  <button
                    className={`btn ${theme === "black" ? "btn-primary" : "btn-outline"}`}
                    onClick={() => setTheme("black")}
                  >
                    Black
                  </button>
                  <button
                    className={`btn ${theme === "light" ? "btn-primary" : "btn-outline"}`}
                    onClick={() => setTheme("light")}
                  >
                    Light
                  </button>
                </div>
              </div>
            )}

            {adminTab === "certificates" && (
              <div className="card-box">
                <h3>Add Certificate</h3>
                <form onSubmit={handleAddCertificate} style={{ marginTop: "1rem" }}>
                  <div className="form-group">
                    <label>Certificate Title</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Full-Stack Web Development"
                      value={newCertTitle}
                      onChange={(e) => setNewCertTitle(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Issuer</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Coursera"
                      value={newCertIssuer}
                      onChange={(e) => setNewCertIssuer(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Add Certificate
                  </button>
                </form>
              </div>
            )}
          </main>
        </div>
      </div>
    );
  }

  // ==================== MAIN PORTFOLIO VIEW ====================
  return (
    <div className="app-wrapper" data-theme={theme}>
      {/* Compact Navbar with Israel Image & Name (Testimonials Excluded from Nav) */}
      <nav className="navbar">
        <div className="container nav-content">
          <a href="#home" className="logo-group">
            <img src={israelAvatar} alt="Israel" className="nav-avatar" />
            <span className="logo-text">Israel</span>
          </a>

          <ul className={`nav-links ${mobileMenuOpen ? "open" : ""}`}>
            <li><a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a></li>
            <li><a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a></li>
            <li><a href="#projects" onClick={() => setMobileMenuOpen(false)}>Projects</a></li>
            <li><a href="#skills" onClick={() => setMobileMenuOpen(false)}>Skills</a></li>
            <li><a href="#experience" onClick={() => setMobileMenuOpen(false)}>Experience</a></li>
            <li><a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a></li>
          </ul>

          <div className="nav-actions">
            <button className="btn btn-outline" onClick={cycleTheme}>
              Theme: {theme}
            </button>
            <button className="btn btn-primary" onClick={() => setIsAdminView(true)}>
              Admin
            </button>
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              ☰
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="home" className="hero container">
        <span className="hero-badge">Israel • Software Engineer</span>
        <h1>
          Building Modern Web & <br />
          Desktop Applications
        </h1>
        <p>
          Hi, I am Israel. I build responsive web applications with React and
          desktop/database systems using JavaFX and MySQL.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">
            View My Projects
          </a>
          <a href="#contact" className="btn btn-outline">
            Contact Me
          </a>
        </div>
      </header>

      {/* About Section (Solid Single Color Heading) */}
      <section id="about" className="section container">
        <h2 className="section-title">About Me</h2>
        <div className="about-grid">
          <div className="about-box">
            <h3>Who I Am</h3>
            <p>
              I am Israel, a Software Engineering student focused on clean code,
              practical interfaces, and reliable databases.
            </p>
          </div>
          <div className="about-box">
            <h3>Education</h3>
            <p>
              Software Engineering studies covering Web Applications, Database
              Management, and System Design.
            </p>
          </div>
          <div className="about-box">
            <h3>What I Do</h3>
            <p>
              I build web frontends in React and desktop/database applications
              with JavaFX and MySQL.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section (1 Outer Box containing 3 Project Boxes) */}
      <section id="projects" className="section container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-outer-box">
          <div className="projects-outer-header">
            <h3>Selected Works</h3>
            <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              Live Demos & Source Code
            </span>
          </div>

          <div className="projects-inner-grid">
            {projects.map((project) => (
              <div key={project.id} className="project-inner-box">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-img"
                />
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-actions">
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary"
                    >
                      Live Demo
                    </a>
                    <a
                      href={project.sourceCode}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline"
                    >
                      Source Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section (Frontend & Backend + Rotating React & MySQL) */}
      <section id="skills" className="section container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          <div className="skill-box">
            <h3>Frontend</h3>
            <div className="skill-list">
              <div className="skill-item">
                <span className="rotate-icon">⚛</span> React
              </div>
              <div className="skill-item">HTML5</div>
              <div className="skill-item">CSS3</div>
              <div className="skill-item">JavaScript</div>
            </div>
          </div>

          <div className="skill-box">
            <h3>Backend</h3>
            <div className="skill-list">
              <div className="skill-item">JavaFX</div>
              <div className="skill-item">
                <span className="rotate-icon">⚙</span> MySQL
              </div>
              <div className="skill-item">Java</div>
              <div className="skill-item">REST APIs</div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Certificates Section */}
      <section id="experience" className="section container">
        <h2 className="section-title">Experience & Certificates</h2>
        <div className="exp-cert-grid">
          <div className="card-box">
            <h3 style={{ marginBottom: "1.25rem" }}>Experience</h3>
            <div className="exp-item">
              <span className="exp-date">2025 - Present</span>
              <h4>Frontend & React Developer</h4>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                Built responsive web dashboards, portfolios, and interactive UI components.
              </p>
            </div>
            <div className="exp-item">
              <span className="exp-date">2024 - 2025</span>
              <h4>JavaFX & Database Developer</h4>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                Designed relational schemas in MySQL and connected them with JavaFX desktop apps.
              </p>
            </div>
          </div>

          <div className="card-box">
            <h3 style={{ marginBottom: "1.25rem" }}>Certificates</h3>
            {certificates.map((cert) => (
              <div key={cert.id} className="cert-item">
                <div>
                  <strong>{cert.title}</strong>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                    {cert.issuer} • {cert.year}
                  </p>
                </div>
                <button
                  className="btn btn-outline"
                  onClick={() => setSelectedCert(cert)}
                >
                  View
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section container">
        <h2 className="section-title">Contact Me</h2>
        <div className="contact-box">
          {contactSent ? (
            <div style={{ textAlign: "center" }}>
              <h3 style={{ color: "var(--accent)", marginBottom: "0.5rem" }}>
                Message Sent
              </h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "1rem" }}>
                Thank you for reaching out. I will get back to you soon.
              </p>
              <button className="btn btn-outline" onClick={() => setContactSent(false)}>
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setContactSent(true);
              }}
            >
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" className="form-control" required placeholder="Enter your name" />
              </div>
              <div className="form-group">
                <label>Your Email</label>
                <input type="email" className="form-control" required placeholder="Enter your email" />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea className="form-control" rows="4" required placeholder="Write your message..."></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Israel. Built with React & CSS.</p>
        </div>
      </footer>

      {/* Certificate Viewer Modal */}
      {selectedCert && (
        <div className="modal-backdrop" onClick={() => setSelectedCert(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ color: "var(--accent)", marginBottom: "0.5rem" }}>
              {selectedCert.title}
            </h3>
            <p style={{ marginBottom: "1rem", color: "var(--text-muted)" }}>
              Issued by <strong>{selectedCert.issuer}</strong> ({selectedCert.year})
            </p>
            <div
              style={{
                padding: "2rem",
                border: "2px dashed var(--border-color)",
                borderRadius: "10px",
                textAlign: "center",
                marginBottom: "1.25rem",
              }}
            >
              <p style={{ fontWeight: "700", fontSize: "1.1rem" }}>
                CERTIFICATE OF COMPLETION
              </p>
              <p style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>
                Awarded to Israel for completing {selectedCert.title}.
              </p>
            </div>
            <button
              className="btn btn-primary"
              style={{ width: "100%" }}
              onClick={() => setSelectedCert(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}