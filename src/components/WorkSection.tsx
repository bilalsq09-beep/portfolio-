import { useMemo, useState } from 'react';
import {
  PROJECTS,
  PROJECT_STACK_FILTERS,
  filterProjectsByStack,
  type ProjectItem,
} from '../utils/portfolioLogic';
import { RiseText } from './RiseText';

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const WORK_ZOOM_DIRS = ['zoom-in', 'zoom-left', 'zoom-out', 'zoom-right', 'zoom-in'] as const;

function FilterIcon({ filter }: { filter: string }) {
  switch (filter) {
    case 'HTML':
      return (
        <svg className="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m18 16 4-4-4-4" />
          <path d="m6 8-4 4 4 4" />
          <path d="m14.5 4-5 16" />
        </svg>
      );
    case 'CSS':
      return (
        <svg className="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
          <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
          <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
          <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
        </svg>
      );
    case 'Tailwind CSS':
      return (
        <svg className="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
          <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
          <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg className="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" />
          <path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
        </svg>
      );
    case 'GSAP':
      return (
        <svg className="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
        </svg>
      );
    default:
      return (
        <svg className="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
          <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
          <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
        </svg>
      );
  }
}

function ProjectCard({
  project,
  zoomDir,
  onSelectProject,
}: {
  project: ProjectItem;
  zoomDir: string;
  onSelectProject: (project: ProjectItem) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div data-zoom={zoomDir} data-zoom-state="visible" className="zoom-reveal">
      <article className="project-card">
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          data-cursor-label="Inspect"
          aria-label={`Inspect ${project.title} case study`}
          className="project-preview-btn"
        >
          {!imgFailed ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="project-preview-img"
            />
          ) : (
            <div className="project-preview-fallback">
              <span className="font-display" style={{ fontSize: '1.75rem', fontWeight: 500, color: 'var(--text)' }}>
                {project.shortTitle}
              </span>
              <span className="font-mono-tabular" style={{ marginTop: '0.35rem', fontSize: '0.75rem', color: 'var(--muted)' }}>
                {project.category}
              </span>
            </div>
          )}

          <div aria-hidden="true" className="project-preview-gradient" />
          <div className="project-preview-overlay">
            <span className="font-mono-tabular">
              {project.index} · {project.shortTitle}
            </span>
            <span className="project-inspect-badge">
              <span>Inspect Case Study</span>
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
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </button>

        <div className="project-meta-row">
          <div className="project-title-group">
            <p className="project-category font-mono-tabular">
              <RiseText maxStaggerMs={260}>{`${project.index} · ${project.category}`}</RiseText>
            </p>
            <h3 className="project-title font-display">
              <RiseText delay={40}>{project.title}</RiseText>
            </h3>
          </div>

          <div className="project-actions">
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="project-case-btn"
            >
              <span>Case Study</span>
            </button>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-live-btn"
            >
              <span>Live Preview</span>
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
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </div>
        </div>

        <p className="project-desc">
          <RiseText delay={50} maxStaggerMs={380}>
            {project.description}
          </RiseText>
        </p>
        <p className="project-outcome-line">
          <RiseText delay={90} maxStaggerMs={340}>
            {project.outcome}
          </RiseText>
        </p>
        <p className="project-stack-line font-mono-tabular">
          Built with: {project.stack.join(' · ')}
        </p>
      </article>
    </div>
  );
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filteredProjects = useMemo(
    () => filterProjectsByStack(PROJECTS, activeFilter),
    [activeFilter],
  );

  return (
    <section id="work" aria-labelledby="work-heading" className="section-block">
      <div className="container">
        <div className="split-sticky-grid">
          <div className="split-sticky-left">
            <div data-zoom="zoom-right" className="zoom-reveal sticky-panel">
              <header className="section-header section-header-inline">
                <span className="section-index font-mono-tabular">05.</span>
                <span className="section-label font-mono-tabular">
                  <RiseText>Selected Projects</RiseText>
                </span>
              </header>

              <h2 id="work-heading" className="section-heading-lg font-display">
                <RiseText>My</RiseText>{' '}
                <em className="heading-italic">
                  <RiseText delay={90}>Projects</RiseText>
                </em>
                <RiseText delay={140}>.</RiseText>
              </h2>

              <p className="sticky-description">
                <RiseText delay={60} maxStaggerMs={380}>
                  A curated collection of web experiences I designed and built. Filter by stack,
                  inspect case studies, or open each live website.
                </RiseText>
              </p>

              <div className="filter-block">
                <p className="filter-label font-mono-tabular">Filter by technology</p>
                <div
                  id="project-filter-group"
                  role="group"
                  aria-label="Filter projects by technology"
                  className="filter-group"
                >
                  {PROJECT_STACK_FILTERS.map((filter) => {
                    const isActive = activeFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveFilter(filter)}
                        className={`filter-btn${isActive ? ' is-active' : ''}`}
                      >
                        <FilterIcon filter={filter} />
                        <span>{filter}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="project-counter font-mono-tabular">
                <span>Showing projects</span>
                <span id="project-count-display" className="project-count-value">
                  {String(filteredProjects.length).padStart(2, '0')} /{' '}
                  {String(PROJECTS.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>

          <div id="projects-list" data-testid="projects-list" className="projects-list">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  zoomDir={WORK_ZOOM_DIRS[idx % WORK_ZOOM_DIRS.length]}
                  onSelectProject={onSelectProject}
                />
              ))
            ) : (
              <div className="projects-empty">
                <p className="text-secondary">No projects matched that technology filter.</p>
                <button
                  type="button"
                  onClick={() => setActiveFilter('All')}
                  className="btn-secondary btn-secondary-xs"
                  style={{ marginTop: '1rem' }}
                >
                  Show All Projects
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
