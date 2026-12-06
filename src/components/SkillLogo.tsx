import { useId, useState } from "react";

const logos: Record<string, string> = {
  HTML: "html5",
  CSS: "css3",
  JavaScript: "javascript",
  TypeScript: "typescript",
  React: "react",
  "Tailwind CSS": "tailwindcss",
  Vite: "vitejs",
  Flutter: "flutter",
  Dart: "dart",
  Kotlin: "kotlin",
  "C#": "csharp",
  Avalonia: "avalonia",
  Python: "python",
  PHP: "php",
  Supabase: "supabase",
  MySQL: "mysql",
  SQLite: "sqlite",
  GitHub: "github",
};

/** Locally hosted brand artwork with names available on hover, focus, and tap. */
export default function SkillLogo({
  name,
  compact = false,
}: {
  name: string;
  compact?: boolean;
}) {
  const [revealed, setRevealed] = useState(false);
  const labelId = useId();
  const logo = logos[name];
  if (!logo) return <span className="technology-tag">{name}</span>;
  return (
    <button
      type="button"
      className={`skill-logo${compact ? " skill-logo-compact" : ""}`}
      aria-label={name}
      aria-describedby={revealed ? labelId : undefined}
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      onFocus={() => setRevealed(true)}
      onBlur={() => setRevealed(false)}
      onClick={() => setRevealed(true)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setRevealed(false);
      }}
    >
      <img
        src={`${import.meta.env.BASE_URL}skills/${logo}.svg`}
        alt=""
        width="36"
        height="36"
        loading="lazy"
        decoding="async"
        className={
          logo === "github" || logo === "avalonia"
            ? "logo-monochrome"
            : undefined
        }
      />
      <span className="skill-name" aria-hidden="true">{name}</span>
      <span
        id={labelId}
        role="tooltip"
        className="skill-tooltip"
        hidden={!revealed}
      >
        {name}
      </span>
    </button>
  );
}
