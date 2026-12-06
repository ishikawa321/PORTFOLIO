import { useEffect, useRef, useState } from "react";
import ScrollSequence from "./components/ScrollSequence";
import ProjectPreview from "./components/ProjectPreview";
import { projects, skillGroups, type Project } from "./portfolio";
import frames from "./frames.json";

const mailAppHref = "mailto:malnegrosteven01@gmail.com";
const emailHref =
  "https://mail.google.com/mail/?view=cm&fs=1&to=malnegrosteven01%40gmail.com";

const framePath = (index: number) =>
  `${import.meta.env.BASE_URL}sequence/${frames[index]}`;
function PlatformIcon({ kind }: { kind: string }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      aria-hidden="true"
    >
      {kind === "mobile" ? (
        <>
          <rect x="7.5" y="2.5" width="13" height="23" rx="3" />
          <path d="M12 6h4M12 22h4" />
        </>
      ) : kind === "desktop" ? (
        <>
          <rect x="2.5" y="4.5" width="23" height="16" rx="2" />
          <path d="M10 25h8M14 21v4M3 17h22" />
        </>
      ) : (
        <>
          <rect x="2.5" y="4.5" width="23" height="19" rx="2" />
          <path d="M3 10h22M6 7h1m2 0h1m2 0h1M11 14l-3 3 3 3m6-6 3 3-3 3" />
        </>
      )}
    </svg>
  );
}
export default function App() {
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (selected) dialog.current?.showModal();
    else dialog.current?.close();
  }, [selected]);
  return (
    <>
      <a className="skip-link" href="#about">
        Skip to portfolio
      </a>
      <ScrollSequence
        frameCount={frames.length}
        framePath={framePath}
        scrollScope="page"
        smoothing={0.24}
        framing={{ x: 0.5, y: 0.22 }}
        mobileFraming={{ x: 0.52, y: 0.15 }}
      >
        <div className="site-background-shade" />
      </ScrollSequence>
      <header className="site-header">
        <a href="#home" className="wordmark" aria-label="Steven Malnegro, home">
          <span className="monogram">
            sm<span>.</span>
          </span>
          <span className="wordmark-name">STEVEN MALNEGRO</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a
          href={emailHref}
          target="_blank"
          rel="noopener noreferrer"
          className="header-contact"
        >
          Let's talk
        </a>
      </header>
      <main>
        <section
          id="home"
          className="portfolio-intro"
          aria-label="Introduction"
        >
          <div className="hero-content page-width">
            <p className="eyebrow hero-location">Based in the Philippines</p>
            <h1>
              Steven A.
              <br />
              Malnegro<span>.</span>
            </h1>
            <p className="hero-role">
              Web app. Mobile app.
              <br className="mobile-break" /> Desktop app developer.
            </p>
            <p className="hero-description">
              BSIT graduate. Independent developer.
              <br />
              Open to freelance projects and commissions.
            </p>
            <div className="hero-actions">
              <a href="#work" className="button button-primary">
                View my work
              </a>
              <a href="#contact" className="button button-outline">
                Let's collaborate
              </a>
            </div>
          </div>
          <div className="hero-bottom page-width">
            <span className="scroll-cue">Scroll to discover</span>
          </div>
        </section>
        <section
          id="about"
          className="section page-width about-section"
          aria-labelledby="about-title"
        >
          <div className="section-intro">
            <p className="eyebrow">About me</p>
            <h2 id="about-title">Hi, I'm Steven.</h2>
          </div>
          <div className="about-copy">
            <p className="lead">
              I'm Steven, a developer from the Philippines who enjoys turning
              complex ideas into simple, useful experiences.
            </p>
            <p>
              I build for the browser, the phone, and the desktop. My interests
              sit where thoughtful design meets practical engineering: clean
              interfaces, cross-platform applications, and small details that
              make software feel effortless.
            </p>
            <p>
              My goal is to create work that makes everyday life a little
              easier—and keep growing with every problem I solve. Whether it's a
              personal idea or a business ready for its next step, I like
              building things with a reason to exist.
            </p>
            <a className="text-link" href="#contact">
              Have an idea? Let's make it happen.
            </a>
          </div>
        </section>
        <section
          className="services-section page-width"
          aria-label="Development services"
        >
          {[
            {
              kind: "web",
              title: "Web applications",
              text: "Responsive interfaces and practical web experiences, built to feel clear and work beautifully across devices.",
            },
            {
              kind: "mobile",
              title: "Mobile applications",
              text: "Thoughtful, cross-platform apps that put a useful experience right in the palm of your hand.",
            },
            {
              kind: "desktop",
              title: "Desktop applications",
              text: "Focused tools for the bigger screen, with familiar interactions and dependable local workflows.",
            },
          ].map((service) => (
            <article className="service" key={service.kind}>
              <PlatformIcon kind={service.kind} />
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </section>
        <section
          id="work"
          className="section work-section page-width"
          aria-labelledby="work-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Projects</p>
              <h2 id="work-title">Projects & experiments.</h2>
            </div>
            <p>
              Interface concepts for web, mobile, and desktop.
              <br className="desktop-break" /> Real project links coming soon.
            </p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className={`project project-${project.kind}`}
                key={project.id}
              >
                <button
                  className="project-preview-button"
                  aria-label={`Explore ${project.name} concept`}
                  onClick={() => setSelected(project)}
                >
                  <ProjectPreview kind={project.kind} />
                  <span className="preview-hint">
                    Explore concept <span aria-hidden="true">+</span>
                  </span>
                </button>
                <div className="project-info">
                  <div>
                    <p className="eyebrow">
                      {project.category}{" "}
                      <span className="concept-label">CONCEPT</span>
                    </p>
                    <h3>
                      <button onClick={() => setSelected(project)}>
                        {project.name}
                      </button>
                    </h3>
                  </div>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-stack">
                  {project.stack.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section
          id="skills"
          className="skills-wrap"
          aria-labelledby="skills-title"
        >
          <div className="section page-width skills-section">
            <div>
              <p className="eyebrow">Skills</p>
              <h2 id="skills-title">What I work with.</h2>
              <p className="section-description">
                Different platforms, one focus: choosing what helps the idea
                work best.
              </p>
            </div>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.name}>
                  <h3>{group.name}</h3>
                  <div>
                    {group.items.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section
          className="section page-width experience-section"
          aria-labelledby="experience-title"
        >
          <div>
            <p className="eyebrow">Background</p>
            <h2 id="experience-title">
              Experience
              <br />& education.
            </h2>
            <p className="section-description">
              A foundation in IT, experience working with a US-based company,
              and a hands-on approach to commissioned work.
            </p>
          </div>
          <div className="timeline">
            <article>
              <div className="timeline-meta">
                <span>PROFESSIONAL EXPERIENCE</span>
                <span>Chicago, USA</span>
              </div>
              <h3>
                Developer <span>at Impactaris</span>
              </h3>
              <p>
                Development experience with Impactaris, a company based in
                Chicago, USA. Bringing a practical developer's perspective to
                ideas and their implementation.
              </p>
            </article>
            <article>
              <div className="timeline-meta">
                <span>INDEPENDENT WORK</span>
                <span>Philippines</span>
              </div>
              <h3>Freelance & commissioned work</h3>
              <p>
                Working with clients on custom development commissions, turning
                their requirements into web, mobile, and desktop solutions.
              </p>
            </article>
            <article>
              <div className="timeline-meta">
                <span>EDUCATION</span>
                <span>Graduate</span>
              </div>
              <h3>BS in Information Technology</h3>
              <p className="university">Central Mindanao University</p>
              <p>
                A foundation in technology and problem-solving that continues to
                shape how I approach every project.
              </p>
            </article>
          </div>
        </section>
        <section
          id="contact"
          className="contact-section"
          aria-labelledby="contact-title"
        >
          <div className="page-width contact-inner">
            <p className="eyebrow">Available for commissions</p>
            <h2 id="contact-title">
              Have something
              <br />
              <em>in mind?</em>
            </h2>
            <p>
              Have a project in mind, a problem to solve, or a possibility to
              explore?
              <br className="desktop-break" /> Let's start with a conversation.
            </p>
            <div className="contact-actions">
              <a
                className="button button-primary"
                href={emailHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Let's talk about your project
              </a>
              <a
                className="button button-outline"
                href="https://wa.me/639273465701"
                target="_blank"
                rel="noopener noreferrer"
              >
                Message on WhatsApp
              </a>
            </div>
            <div className="contact-details">
              <a
                className="contact-email"
                href={emailHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                malnegrosteven01@gmail.com
              </a>
              <a
                className="contact-email"
                href="https://wa.me/639273465701"
                target="_blank"
                rel="noopener noreferrer"
              >
                +63 927 346 5701
              </a>
            </div>
            <p className="email-help">
              Your message will open in Gmail with my address filled in.{" "}
              <a href={mailAppHref}>Use your email app instead.</a>
            </p>
          </div>
        </section>
      </main>
      <footer className="page-width site-footer">
        <a className="wordmark" href="#home" aria-label="Back to top">
          <span className="monogram">
            sm<span>.</span>
          </span>
        </a>
        <p>© {new Date().getFullYear()} Steven A. Malnegro</p>
        <span>Based in the Philippines</span>
        <a href="#home" className="back-to-top">
          Back to top
        </a>
      </footer>
      <dialog
        ref={dialog}
        className="project-dialog"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        aria-labelledby="project-dialog-title"
      >
        {selected && (
          <>
            <button
              className="dialog-close"
              aria-label="Close project details"
              onClick={() => dialog.current?.close()}
            >
              ×
            </button>
            <ProjectPreview kind={selected.kind} />
            <div className="dialog-content">
              <p className="eyebrow">{selected.category} · Concept</p>
              <h2 id="project-dialog-title">{selected.name}</h2>
              <p>{selected.details}</p>
              <div className="project-stack">
                {selected.stack.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
              <div className="dialog-links">
                {selected.liveUrl && (
                  <a
                    className="button button-primary"
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View live project
                  </a>
                )}
                {selected.sourceUrl && (
                  <a
                    className="button button-outline"
                    href={selected.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View source
                  </a>
                )}
                <a
                  className="text-link"
                  href={emailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Let's build something like this.
                </a>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
