import { useEffect, useRef, useState } from "react";
import ScrollSequence from "./components/ScrollSequence";
import ProjectPreview from "./components/ProjectPreview";
import SkillLogo from "./components/SkillLogo";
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
  const [activeSection, setActiveSection] = useState("home");
  const [headerHidden, setHeaderHidden] = useState(false);
  const headerScrollLock = useRef(0);
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (selected) dialog.current?.showModal();
    else dialog.current?.close();
  }, [selected]);
  useEffect(() => {
    const sections = [
      ...document.querySelectorAll<HTMLElement>("main section[id]"),
    ];
    let callback = 0;
    let currentId = "home";
    let scrollAnchor = window.scrollY;
    const update = () => {
      callback = 0;
      const scroller = document.scrollingElement!;
      const scrollTop = Math.max(0, scroller.scrollTop);
      if (scrollTop < 80 || performance.now() < headerScrollLock.current) {
        setHeaderHidden(false);
        scrollAnchor = scrollTop;
      } else if (Math.abs(scrollTop - scrollAnchor) >= 10) {
        setHeaderHidden(scrollTop > scrollAnchor);
        scrollAnchor = scrollTop;
      }
      const atBottom =
        scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 8;
      const current = [...sections]
        .reverse()
        .find(
          (section) =>
            section.getBoundingClientRect().top <= window.innerHeight * 0.38,
        );
      const nextId = atBottom ? "contact" : (current?.id ?? "home");
      if (nextId !== currentId) {
        currentId = nextId;
        setActiveSection(nextId);
      }
    };
    const schedule = () => {
      if (!callback) callback = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(callback);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <>
      <a className="skip-link" href="#work">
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
        <div className="site-background-shade" data-content={activeSection !== "home"} />
      </ScrollSequence>
      <header
        className="site-header"
        data-hidden={headerHidden}
        onFocusCapture={() => setHeaderHidden(false)}
        onClickCapture={() => {
          headerScrollLock.current = performance.now() + 800;
          setHeaderHidden(false);
        }}
      >
        <a href="#home" className="wordmark" aria-label="Steven Malnegro, home">
          <span className="monogram">
            sm<span>.</span>
          </span>
          <span className="wordmark-name">
            Steven Malnegro<span>Independent developer</span>
          </span>
        </a>
        <nav aria-label="Main navigation">
          <a
            href="#work"
            aria-current={activeSection === "work" ? "location" : undefined}
          >
            Work
          </a>
          <a
            href="#about"
            aria-current={activeSection === "about" ? "location" : undefined}
          >
            About
          </a>
          <a
            href="#contact"
            aria-current={activeSection === "contact" ? "location" : undefined}
          >
            Contact
          </a>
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
            <p className="eyebrow hero-location">
              Independent developer / Philippines
            </p>
            <h1>
              Steven A.
              <br />
              Malnegro
            </h1>
            <p className="hero-role">
              Web, mobile & desktop
              <br />
              <span>application developer.</span>
            </p>
            <p className="hero-description">
              I turn ideas into applications people enjoy using.
              <br /> Open for freelance projects and commissions.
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
          id="work"
          className="section work-section page-width"
          aria-labelledby="work-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Projects</p>
              <h2 id="work-title">Selected work.</h2>
            </div>
            <p>
              Websites and mobile apps, designed and developed by me.
              <br className="desktop-break" /> Explore the work, from the browser to your pocket.
            </p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className={`project project-${project.id}`}
                key={project.id}
              >
                <button
                  className="project-preview-button"
                  aria-label={`Explore ${project.name}`}
                  onClick={() => setSelected(project)}
                >
                  <ProjectPreview project={project} />
                  <span className="preview-hint">
                    Explore project <span aria-hidden="true">+</span>
                  </span>
                </button>
                <div className="project-info">
                  <div>
                    <h3>
                      <button onClick={() => setSelected(project)}>
                        {project.name}
                      </button>
                    </h3>
                    <p className="project-category">{project.category}</p>
                  </div>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-stack">
                  {project.stack.map((skill) => (
                    <SkillLogo key={skill} name={skill} compact />
                  ))}
                </div>
                {project.liveUrl ? (
                  <a className="text-link project-live-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    Visit website <span aria-hidden="true">&#8599;</span>
                  </a>
                ) : (
                  <button className="text-link project-live-link app-details-button" onClick={() => setSelected(project)}>
                    View app details <span aria-hidden="true">+</span>
                  </button>
                )}
              </article>
            ))}
          </div>
        </section>
        <section
          id="about"
          className="section page-width about-section"
          aria-labelledby="about-title"
        >
          <div className="section-intro">
            <p className="eyebrow">About me</p>
            <h2 id="about-title">
              Good software.
              <br />A human approach.
            </h2>
          </div>
          <div className="about-copy">
            <p className="lead">
              I like making things that feel straightforward to use, even when
              the work behind them isn't.
            </p>
            <p>
              I'm Steven, a web, mobile, and desktop app developer based in the
              Philippines. I care about clear interfaces, reliable
              functionality, and the details that make an application feel
              right.
            </p>
            <p>
              From independent commissions to my experience with Chicago-based
              Impactaris, my approach is the same: understand the problem, build
              with purpose, and keep improving.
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
              text: "Responsive websites and web apps, from a clear first impression to the everyday workflows behind it.",
            },
            {
              kind: "mobile",
              title: "Mobile applications",
              text: "Mobile apps built with Flutter and Kotlin, with intuitive interfaces made for a smaller screen.",
            },
            {
              kind: "desktop",
              title: "Desktop applications",
              text: "Purpose-built desktop tools with C# and Avalonia, designed around focused, practical workflows.",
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
          id="skills"
          className="skills-wrap"
          aria-labelledby="skills-title"
        >
          <div className="section page-width skills-section">
            <div>
              <p className="eyebrow">Skills</p>
              <h2 id="skills-title">What I work with.</h2>
              <p className="section-description">
                A flexible toolkit for bringing the right experience to each
                platform.
              </p>
            </div>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.name}>
                  <h3>{group.name}</h3>
                  <div className="skill-logo-grid">
                    {group.items.map((skill) => (
                      <SkillLogo key={skill} name={skill} />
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
              A foundation in information technology, shaped by real development
              work and independent projects.
            </p>
          </div>
          <div className="timeline">
            <article>
              <div className="timeline-meta">
                <span>Professional experience</span>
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
                <span>Independent work</span>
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
                <span>Education</span>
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
              Let's build
              <br />
              <em>something useful.</em>
            </h2>
            <p>
              A new idea, an app to improve, or a project ready to start.
              <br className="desktop-break" /> Tell me what you have in mind.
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
            <ProjectPreview project={selected} />
            <div className="dialog-content">
              <p className="eyebrow">{selected.category}</p>
              <h2 id="project-dialog-title">{selected.name}</h2>
              <p>{selected.details}</p>
              {selected.features && (
                <ul className="project-features">
                  {selected.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              )}
              <div className="project-stack">
                {selected.stack.map((skill) => (
                  <SkillLogo key={skill} name={skill} compact />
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
