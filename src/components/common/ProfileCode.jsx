import { useEffect, useState } from "react";

const profileCodeLines = [
  { key: '"role"', value: "Full Stack Developer" },
  { key: '"focus"', value: "Aspiring Full Stack Developer" },
  { key: '"education"', value: "Software Engineering Student" },
  { key: '"goal"', value: "Digital solutions for traditional systems" },
];

export default function ProfileCode() {
  const [valueIndex, setValueIndex] = useState(0);
  const [characterIndex, setCharacterIndex] = useState(0);
  const [typingDirection, setTypingDirection] = useState(1);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reducedMotion) return undefined;

    const value = profileCodeLines[valueIndex].value;
    let timeoutId;

    if (typingDirection === 1) {
      if (characterIndex < value.length) {
        timeoutId = window.setTimeout(
          () => setCharacterIndex((current) => current + 1),
          25
        );
      } else if (valueIndex < profileCodeLines.length - 1) {
        timeoutId = window.setTimeout(() => {
          setValueIndex((current) => current + 1);
          setCharacterIndex(0);
        }, 2000 / 3);
      } else {
        timeoutId = window.setTimeout(() => setTypingDirection(-1), 2000);
      }
    } else if (characterIndex > 0) {
      timeoutId = window.setTimeout(
        () => setCharacterIndex((current) => current - 1),
        12
      );
    } else if (valueIndex > 0) {
      timeoutId = window.setTimeout(() => {
        const previousValue = profileCodeLines[valueIndex - 1].value;
        setValueIndex((current) => current - 1);
        setCharacterIndex(previousValue.length);
      }, 2000 / 3);
    } else {
      timeoutId = window.setTimeout(() => {
        setTypingDirection(1);
        setCharacterIndex(0);
      }, 2000);
    }

    return () => window.clearTimeout(timeoutId);
  }, [characterIndex, reducedMotion, typingDirection, valueIndex]);

  return (
    <div className="profile-code-card" aria-label="Developer profile information">
      <div className="profile-code-header">
        <span className="profile-code-dots" aria-hidden="true"><i /><i /><i /></span>
        <code>profile.json</code>
      </div>
      <div className="profile-code-body" aria-hidden="true">
        <span className="json-brace">{"{"}</span>
        {profileCodeLines.map((line, index) => (
          <div className="json-line" key={line.key}>
            <span className="json-key">{line.key}</span>
            <span>: </span>
            <span className="json-value">
              {`"${reducedMotion || index !== valueIndex
                ? line.value
                : line.value.slice(0, characterIndex)}"`}
            </span>
            {index < profileCodeLines.length - 1 ? "," : ""}
            {!reducedMotion && index === valueIndex && (
              <span className="typing-caret" />
            )}
          </div>
        ))}
        <span className="json-brace">{"}"}</span>
      </div>
    </div>
  );
}
