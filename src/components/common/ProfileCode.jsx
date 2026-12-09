import { useEffect, useState } from "react";

const profileCodeLines = [
  { key: '"role"', value: '"Frontend Developer"' },
  { key: '"focus"', value: '"Aspiring Full Stack Developer"' },
  { key: '"education"', value: '"Software Engineering Student"' },
  { key: '"goal"', value: '"Digital solutions for traditional systems"' },
];

export default function ProfileCode() {
  const [lineIndex, setLineIndex] = useState(0);
  const [characterIndex, setCharacterIndex] = useState(0);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reducedMotion) {
      setLineIndex(profileCodeLines.length);
      return undefined;
    }

    if (lineIndex >= profileCodeLines.length) return undefined;

    const line = `${profileCodeLines[lineIndex].key}: ${profileCodeLines[lineIndex].value},`;
    const timeoutId = window.setTimeout(() => {
      if (characterIndex < line.length) {
        setCharacterIndex((current) => current + 1);
      } else {
        setCharacterIndex(0);
        setLineIndex((current) => current + 1);
      }
    }, characterIndex < line.length ? 28 : 320);

    return () => window.clearTimeout(timeoutId);
  }, [characterIndex, lineIndex, reducedMotion]);

  const visibleLines = reducedMotion
    ? profileCodeLines
    : profileCodeLines.slice(0, lineIndex);

  return (
    <div className="profile-code-card" aria-label="Developer profile information">
      <div className="profile-code-header">
        <span className="profile-code-dots" aria-hidden="true"><i /><i /><i /></span>
        <code>profile.json</code>
      </div>
      <div className="profile-code-body" aria-hidden="true">
        <span className="json-brace">{"{"}</span>
        {visibleLines.map((line, index) => (
          <div className="json-line" key={line.key}>
            <span className="json-key">{line.key}</span>
            <span>: </span>
            <span className="json-value">{line.value}</span>
            {index < profileCodeLines.length - 1 ? "," : ""}
          </div>
        ))}
        {!reducedMotion && lineIndex < profileCodeLines.length && (() => {
          const line = profileCodeLines[lineIndex];
          const fullLine = `${line.key}: ${line.value}${lineIndex < profileCodeLines.length - 1 ? "," : ""}`;
          return (
            <div className="json-line typing-line">
              {fullLine.slice(0, characterIndex)}
              <span className="typing-caret" />
            </div>
          );
        })()}
        {(reducedMotion || lineIndex >= profileCodeLines.length) && (
          <span className="json-brace">{"}"}</span>
        )}
      </div>
    </div>
  );
}
