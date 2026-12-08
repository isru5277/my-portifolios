export const portfolioData = {
  name: "Israel Yihun",
  shortName: "Israel",
  headline: "AI Enthusiast & Software Developer",
  introduction:
    "I build responsive, accessible web applications and practical database-driven systems, with a growing focus on artificial intelligence.",
  profileImage: "/israel.jpg",
  cvLink: "#",
  socialLinks: [
    { label: "GitHub", url: "#" },
    { label: "LinkedIn", url: "#" },
  ],
};

export const skills = [
  {
    title: "Frontend Development",
    icon: "code",
    technologies: [
      { name: "React", icon: "react/react-original.svg" },
      { name: "HTML5", icon: "html5/html5-original.svg" },
      { name: "CSS3", icon: "css3/css3-original.svg" },
      { name: "JavaScript", icon: "javascript/javascript-original.svg" },
    ],
  },
  {
    title: "Backend Development",
    icon: "server",
    technologies: [
      { name: "Java", icon: "java/java-original.svg" },
      { name: "JavaFX", icon: null },
      { name: "REST APIs", icon: null },
    ],
  },
  {
    title: "Database",
    icon: "database",
    technologies: [{ name: "MySQL", icon: "mysql/mysql-original.svg" }],
  },
  {
    title: "Tools & Technologies",
    icon: "tools",
    technologies: [
      { name: "Git", icon: "git/git-original.svg" },
      { name: "GitHub", icon: "github/github-original.svg" },
    ],
  },
];

export const experience = [
  {
    organization: "Portfolio Project Work",
    role: "Frontend & React Developer",
    type: "Project experience",
    startDate: "2025",
    endDate: "Present",
    description:
      "Developed responsive web dashboards, portfolios, and interactive interface components.",
    responsibilities: [
      "Built reusable React components.",
      "Implemented responsive layouts and theme support.",
      "Improved usability and visual consistency.",
    ],
    technologies: ["React", "JavaScript", "CSS3"],
  },
  {
    organization: "Database Application Projects",
    role: "JavaFX & Database Developer",
    type: "Project experience",
    startDate: "2024",
    endDate: "2025",
    description:
      "Designed relational database structures and connected them to Java desktop applications.",
    responsibilities: [
      "Created MySQL schemas.",
      "Developed JavaFX interfaces.",
      "Integrated application workflows with database operations.",
    ],
    technologies: ["Java", "JavaFX", "MySQL"],
  },
];

export const projects = [
  {
    title: "E-Commerce Web Platform",
    description:
      "A full-stack shopping application with responsive product browsing and filtering.",
    image: null,
    technologyNames: ["React", "REST APIs", "CSS3"],
    github: "#",
    demo: "#",
    featured: true,
  },
  {
    title: "Hospital Management Desktop App",
    description:
      "A JavaFX and MySQL application for managing patient appointments, records, and billing.",
    image: null,
    technologyNames: ["Java", "JavaFX", "MySQL"],
    github: "#",
    demo: "#",
    featured: false,
  },
  {
    title: "Task & Team Tracker",
    description:
      "A project management interface for organizing tasks, statuses, and team workflows.",
    image: null,
    technologyNames: ["React", "JavaScript", "CSS3"],
    github: "#",
    demo: "#",
    featured: false,
  },
];
