import Icon from "../common/Icon";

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

export default function ExperienceCard({ item, index, onImageOpen, orderedExperience }) {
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
          {item.description && <p className="experience-description">{item.description}</p>}
          {item.responsibilities?.length > 0 && (
            <ul className="experience-responsibilities">
              {item.responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>
          )}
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
