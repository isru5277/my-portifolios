import { useState } from "react";
import Icon from "../common/Icon";

const categories = [
  {
    id: "frontend",
    title: "Frontend",
    label: "Main Strength",
    icon: "code",
    position: "top-left",
    technologies: [
      { name: "React", mark: "react" },
      { name: "JavaScript", mark: "js" },
      { name: "Tailwind CSS", mark: "tailwind" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    label: "Currently Learning",
    icon: "server",
    position: "top-right",
    technologies: [
      { name: "Node.js", mark: "node" },
      { name: "Express.js", mark: "express" },
    ],
  },
  {
    id: "database",
    title: "Database",
    label: "Basic Knowledge",
    icon: "database",
    position: "bottom-left",
    technologies: [
      { name: "MongoDB", mark: "mongo" },
      { name: "MySQL", mark: "mysql" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    label: "Daily Workflow",
    icon: "tools",
    position: "bottom-right",
    technologies: [
      { name: "VS Code", mark: "vscode" },
      { name: "git", mark: "git" },
      { name: "GitHub", mark: "github" },
      { name: "Vercel", mark: "vercel" },
    ],
  },
];

function TechnologyMark({ mark }) {
  if (mark === "react") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        <circle cx="12" cy="12" r="1.8" />
      </svg>
    );
  }

  if (mark === "github") {
    return <Icon name="github" size={15} />;
  }

  if (mark === "vercel") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 22 21H2Z" />
      </svg>
    );
  }

  const marks = {
    js: "JS",
    tailwind: "TW",
    node: "N",
    express: "EX",
    mongo: "M",
    mysql: "SQL",
    vscode: "VS",
    git: "git",
  };

  return <span aria-hidden="true">{marks[mark]}</span>;
}

export default function TechnologyOrbit() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const isInteracting = hoveredCategory !== null || selectedCategory !== null;

  const handlePointerMove = (event) => {
    if (event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const vertical = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;

    event.currentTarget.style.setProperty("--orbit-tilt-x", `${-vertical * 4}deg`);
    event.currentTarget.style.setProperty("--orbit-tilt-y", `${horizontal * 5}deg`);
  };

  const resetPointerTilt = (event) => {
    event.currentTarget.style.setProperty("--orbit-tilt-x", "0deg");
    event.currentTarget.style.setProperty("--orbit-tilt-y", "0deg");
  };

  return (
    <div
      className={`technology-orbit ${isInteracting ? "is-interacting" : ""} ${
        selectedCategory ? "has-selection" : ""
      }`}
      role="group"
      aria-label="Technology skills orbit"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointerTilt}
    >
      <div className="orbit-rings" aria-hidden="true">
        <span className="orbit-ring orbit-ring-outer" />
        <span className="orbit-ring orbit-ring-inner" />
        <span className="orbit-particle orbit-particle-one" />
        <span className="orbit-particle orbit-particle-two" />
        <span className="orbit-particle orbit-particle-three" />
        <span className="orbit-particle orbit-particle-four" />
        <span className="orbit-particle orbit-particle-five" />
        <span className="orbit-particle orbit-particle-six" />
      </div>

      <div className={`orbit-core ${selectedCategory ? "is-pulsing" : ""}`}>
        <span className="orbit-core-icon"><Icon name="code" size={30} /></span>
        <strong>Frontend Developer</strong>
        <span>Growing Toward Full-Stack</span>
      </div>

      <div className="technology-categories">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`technology-category technology-category-${category.position} ${
              selectedCategory === category.id ? "is-selected" : ""
            }`}
            data-category={category.id}
            aria-pressed={selectedCategory === category.id}
            aria-label={`${selectedCategory === category.id ? "Reset" : "Explore"} ${category.title} technologies`}
            onMouseEnter={() => setHoveredCategory(category.id)}
            onMouseLeave={() => setHoveredCategory(null)}
            onFocus={() => setHoveredCategory(category.id)}
            onBlur={() => setHoveredCategory(null)}
            onClick={() => {
              setHoveredCategory(null);
              setSelectedCategory((current) => (current === category.id ? null : category.id));
            }}
          >
            <span className="technology-orbit-connector" aria-hidden="true" />
            <span className="technology-category-header">
              <span className="technology-category-icon"><Icon name={category.icon} size={18} /></span>
              <span>
                <strong>{category.title}</strong>
                <small>{category.label}</small>
              </span>
            </span>
            <span className="technology-explore-hint">
              Click to explore
            </span>
            <span className="technology-detail-panel">
              <span className="technology-detail-panel-inner">
                <span className="technology-list">
                  {category.technologies.map((technology) => (
                    <span className="technology-item" key={technology.name}>
                      <span className={`technology-mark technology-mark-${technology.mark}`}>
                        <TechnologyMark mark={technology.mark} />
                      </span>
                      {technology.name}
                    </span>
                  ))}
                </span>
                <span className="technology-detail-reset">
                  Click again to return to orbit
                </span>
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
