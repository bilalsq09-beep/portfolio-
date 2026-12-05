import { useEffect, useState } from 'react';
import {
  CODING_LANGUAGES,
  PROFILE,
  PROJECTS,
  stepImageZoomState,
  type ImageZoomState,
  type ProjectItem,
} from '../utils/portfolioLogic';

export function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const [useSecondary, setUseSecondary] = useState(false);
  const [zoom, setZoom] = useState<ImageZoomState>({ scale: 1, offsetX: 0 });

  useEffect(() => {
    setUseSecondary(false);
    setZoom({ scale: 1, offsetX: 0 });
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const activeImage =
    useSecondary && project.secondaryImage ? project.secondaryImage : project.image;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card modal-card-lg">
        <div className="modal-header modal-header-wrap">
          <div>
            <p className="modal-eyebrow-accent font-mono-tabular">
              {project.index} · {project.category}
            </p>
            <h2 id="project-modal-title" className="modal-title font-display">
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close project case study"
            onClick={onClose}
            className="modal-close-btn"
          >
            <svg
              className="icon-sm"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-image-frame">
            <img
              src={activeImage}
              alt={project.imageAlt}
              className="modal-project-img"
              style={{
                transform: `translate3d(${zoom.offsetX}px, 0, 0) scale(${zoom.scale})`,
              }}
            />
          </div>

          <div className="modal-toolbar">
            <div className="modal-view-switch">
              {project.secondaryImage && (
                <>
                  <button
                    type="button"
                    onClick={() => setUseSecondary(false)}
                    className={`modal-switch-btn${!useSecondary ? ' is-active' : ''}`}
                  >
                    Overview Shot
                  </button>
                  <button
                    type="button"
                    onClick={() => setUseSecondary(true)}
                    className={`modal-switch-btn${useSecondary ? ' is-active' : ''}`}
                  >
                    Hero View
                  </button>
                </>
              )}
              <span className="modal-zoom-label font-mono-tabular">
                Zoom {Math.round(zoom.scale * 100)}%
              </span>
            </div>

            <div className="modal-zoom-controls">
              <button
                type="button"
                aria-label="Zoom out preview"
                disabled={zoom.scale <= 1}
                onClick={() => setZoom((prev) => stepImageZoomState(prev, 'out'))}
                className="zoom-ctrl-btn font-mono-tabular"
              >
                −
              </button>
              <button
                type="button"
                aria-label="Pan preview left"
                onClick={() => setZoom((prev) => stepImageZoomState(prev, 'left'))}
                className="zoom-ctrl-btn font-mono-tabular"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Pan preview right"
                onClick={() => setZoom((prev) => stepImageZoomState(prev, 'right'))}
                className="zoom-ctrl-btn font-mono-tabular"
              >
                →
              </button>
              <button
                type="button"
                aria-label="Zoom in preview"
                disabled={zoom.scale >= 2.25}
                onClick={() => setZoom((prev) => stepImageZoomState(prev, 'in'))}
                className="zoom-ctrl-btn font-mono-tabular"
              >
                +
              </button>
              {zoom.scale > 1 && (
                <button
                  type="button"
                  onClick={() => setZoom((prev) => stepImageZoomState(prev, 'reset'))}
                  className="zoom-reset-btn"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="modal-case-grid">
            <div className="modal-case-col">
              <p className="modal-section-label font-mono-tabular">Project Goal</p>
              <p className="modal-text">{project.caseStudy.goal}</p>
            </div>
            <div className="modal-case-col">
              <p className="modal-section-label font-mono-tabular">Approach</p>
              <p className="modal-text">{project.caseStudy.approach}</p>
            </div>
          </div>

          <div className="modal-highlights-block">
            <p className="modal-section-label-muted font-mono-tabular">Key Highlights</p>
            <ul className="modal-highlights-list">
              {project.caseStudy.highlights.map((item) => (
                <li key={item}>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-footer-bar">
            <span className="modal-stack font-mono-tabular">{project.stack.join(' · ')}</span>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-primary-sm"
            >
              <span>Visit Live Website</span>
              <svg
                className="icon-xs"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ResumeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card modal-card-md">
        <div className="modal-header modal-header-wrap">
          <div>
            <p className="modal-eyebrow font-mono-tabular">Curriculum Vitae</p>
            <h2 id="resume-modal-title" className="modal-title-lg font-display">
              {PROFILE.name}
            </h2>
          </div>

          <div className="resume-actions">
            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-primary-xs"
            >
              <span>Open PDF</span>
            </a>
            <button
              type="button"
              aria-label="Close resume modal"
              onClick={onClose}
              className="modal-close-btn modal-close-btn-sm"
            >
              <svg
                className="icon-xs"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="resume-body">
          <div className="resume-meta-bar font-mono-tabular">
            <span>
              {PROFILE.role} · {PROFILE.focus}
            </span>
            <span>
              {PROFILE.location} · {PROFILE.email}
            </span>
          </div>

          <p>
            Web developer focused on responsive interfaces, practical user workflows, and
            full-stack PHP/MySQL integrations that help businesses establish trust and convert
            visitors into clients.
          </p>

          <div className="resume-two-col">
            <div className="resume-col-block">
              <p className="modal-section-label font-mono-tabular">Core Stack</p>
              <p>{CODING_LANGUAGES.map((l) => `${l.name} (${l.proficiencyPercent}%)`).join(' · ')}</p>
            </div>
            <div className="resume-col-block">
              <p className="modal-section-label font-mono-tabular">Focus Areas</p>
              <p>Responsive UI · Landing Pages · Custom Web Tools · PHP &amp; MySQL Backends</p>
            </div>
          </div>

          <div className="resume-projects-block">
            <p className="modal-section-label font-mono-tabular">Selected Projects</p>
            <div className="resume-projects-grid">
              {PROJECTS.slice(0, 4).map((proj) => (
                <div key={proj.id} className="resume-project-card">
                  <p className="resume-project-title">{proj.title}</p>
                  <p className="resume-project-desc">{proj.outcome}</p>
                  <p className="resume-project-stack font-mono-tabular">{proj.stack.join(' · ')}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="resume-exp-block">
            <p className="modal-section-label font-mono-tabular">Experience &amp; Collaboration</p>
            <ul className="resume-exp-list">
              <li>Building clean, mobile-first portfolio, product launch, and studio websites.</li>
              <li>Updating and fixing layouts, interactive forms, and PHP/MySQL features.</li>
              <li>Open to freelance projects, collaborations, and developer roles.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
