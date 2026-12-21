import { useEffect, useState } from "react";

const roleDescriptions = [
  "Frontend Developer",
  "Full Stack Developer",
  "Software Engineering Student",
];

const profileCodeLines = [
  { key: '"focus"', value: '"Aspiring Full Stack Developer"' },
  { key: '"education"', value: '"Software Engineering Student"' },
  { key: '"goal"', value: '"Digital solutions for traditional systems"' },
];

export default function ProfileCode() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [characterIndex, setCharacterIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reducedMotion) {
      setCharacterIndex(roleDescriptions[0].length);
      return undefined;
    }

    const role = roleDescriptions[roleIndex];
    let delay = deleting ? 38 : 68;

    if (!deleting && characterIndex === role.length) delay = 1350;
    if (deleting && characterIndex === 0) delay = 380;

    const timeoutId = window.setTimeout(() => {
      if (!deleting && characterIndex < role.length) {
        setCharacterIndex((current) => current + 1);
      } else if (!deleting && characterIndex === role.length) {
        setDeleting(true);
      } else if (deleting && characterIndex > 0) {
        setCharacterIndex((current) => current - 1);
      } else if (deleting && characterIndex === 0) {
        setRoleIndex((current) => (current + 1) % roleDescriptions.length);
        setDeleting(false);
      }
    }, delay);

    return () => window.clearTimeout(timeoutId);
  }, [characterIndex, deleting, reducedMotion, roleIndex]);

  const typedRole = reducedMotion
    ? roleDescriptions[0]
    : roleDescriptions[roleIndex].slice(0, characterIndex);

  return (
    <div className="profile-code-card" aria-label="Developer profile information">
      <div className="profile-code-header">
        <span className="profile-code-dots" aria-hidden="true"><i /><i /><i /></span>
        <code>profile.json</code>
      </div>
      <div className="profile-code-body" aria-hidden="true">
        <span className="json-brace">{"{"}</span>
        <div className="json-line">
          <span className="json-key">{'"role"'}</span>
          <span>: </span>
          <span className="json-value">{`"${typedRole}"`}</span>
          <span>,</span>
          <span className="typing-caret" />
        </div>
        {profileCodeLines.map((line, index) => (
          <div className="json-line" key={line.key}>
            <span className="json-key">{line.key}</span>
            <span>: </span>
            <span className="json-value">{line.value}</span>
            {index < profileCodeLines.length - 1 ? "," : ""}
          </div>
        ))}
        <span className="json-brace">{"}"}</span>
      </div>
    </div>
  );
}
