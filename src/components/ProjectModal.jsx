import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

export function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return undefined;
    document.body.classList.add("modal-open");
    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="modal-topbar">
          <div className="modal-meta">
            <span className="tabular">{project.index}</span>
            <span aria-hidden="true"> · </span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true"> · </span>
            <span>{project.scope}</span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={16} aria-hidden="true" />
            Close
          </button>
        </div>

        <div className="modal-hero-img">
          {imageFailed ? (
            <div className="media-fallback">
              <strong>{project.title}</strong>
              <span>{project.categoryLabel}</span>
            </div>
          ) : (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
            />
          )}
        </div>

        <div className="modal-content">
          <div>
            <h2 id="project-modal-title" className="modal-title">
              {project.title}
            </h2>
            <p className="modal-lead">{project.overview}</p>
          </div>

          <div className="modal-grid">
            <div>
              <h3 className="modal-section-label">Problem &amp; Goal</h3>
              <p className="modal-text">{project.problemAndGoal}</p>
            </div>
            <div>
              <h3 className="modal-section-label">Key Work</h3>
              <ul className="modal-list">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="modal-footer">
            <div className="modal-stack">
              {project.technologies.map((tech, idx) => (
                <React.Fragment key={tech}>
                  {idx > 0 && <span className="sep" aria-hidden="true">·</span>}
                  <span>{tech}</span>
                </React.Fragment>
              ))}
            </div>

            <div>
              {project.repositoryUrl ? (
                <a
                  className="btn btn-primary"
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Repository
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : (
                <span className="project-status-note">
                  Repository &amp; live demo links pending publication
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
