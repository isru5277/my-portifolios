import doctorAppointmentImage from "../assets/doctor.png";
import ghionAttendanceImage from "../assets/image.png";
import certificateImage from "../assets/certificate.jpg";

export const portfolioData = {
  name: "Israel Yihun",
  shortName: "Israel",
  headline: " Frontend Developer",
  introduction:
    "I’m a Software Engineering student, passionate about finding digital solutions to traditional problems and building responsive, full-stack experiences.",
  profileImage: "/israel.jpg",
  cvLink: "/Israel-Yihun-CV.pdf",
  socialLinks: [
    { label: "GitHub", icon: "github", url: "https://github.com/isru5277" },
    { label: "Email", icon: "mail", url: "mailto:israelyihun2@gmail.com" },
    { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/israel-yihun-578a7b454/" },
    { label: "Telegram", icon: "telegram", url: "https://t.me/isru_2121" },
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
    id: "react-training-certificate",
    organization: "Bahir Dar Institute of Technology — Career Development Center (BiT-CDC)",
    role: "Advanced Web Development Track (React)",
    category: "Training and Certifications",
    startDate: "December 2, 2025",
    endDate: "January 3, 2026",
    location: "",
    description: "",
    responsibilities: [],
    technologies: ["React", "Routing", "API Integration", "Responsive Design"],
    featured: true,
    demo: false,
    certificateImage,
  },
];

export const projects = [
  {
    title: "Ghion Attendance",
    description:
      "A web-based school attendance management system designed to simplify student attendance tracking and school administration.",
    image: ghionAttendanceImage,
    technologyNames: ["React", "React Router", "Vite"],
    github: "https://github.com/isru5277/school-attendance-tracker",
    demo: "https://ghion-attendance.vercel.app",
    featured: true,
  },
  {
    title: "Doctor Appointment System",
    description:
      "A React application for patient registration, appointment booking, and patient and doctor dashboards.",
    image: doctorAppointmentImage,
    technologyNames: ["React", "React Router", "JavaScript"],
    github: "https://github.com/isru5277/doctor-appointment",
    demo: "https://docter-appointment.vercel.app/",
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
