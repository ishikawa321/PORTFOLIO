import ChessPreview from "./ChessPreview";
import type { Project } from "../portfolio";

export default function ProjectPreview({ project }: { project: Project }) {
  if (project.kind === "mobile") {
    return (
      <div className={`project-art mobile-project-preview preview-${project.id}`}>
        <div className="mobile-device">
        {project.id === "audivelle" ? (
          <img className="app-screen" src={project.preview} alt="Audivelle home screen design preview" loading="lazy" width="345" height="597" />
        ) : (
          <ChessPreview />
        )}
        </div>
        <span className="app-preview-caption">{project.id === "audivelle" ? "FLUTTER / MUSIC" : "KOTLIN / STRATEGY"}</span>
      </div>
    );
  }
  return (
    <div className={`project-art website-preview preview-${project.id}`}>
      <div className="website-preview-bar" aria-hidden="true">
        <span className="website-preview-dots"><i /><i /><i /></span>
        <span>{new URL(project.liveUrl!).hostname}</span>
        <span>&#8599;</span>
      </div>
      <picture>
        <source media="(max-width: 767px)" srcSet={`/projects/${project.id}-mobile.jpg`} />
        <img src={project.preview} alt={`${project.name} website preview`} loading="lazy" width="1440" height="1000" />
      </picture>
    </div>
  );
}
