// Dynamic project detail page reading :id from the URL with fallback handling
import { useParams, Link } from 'react-router-dom';
import projectsData from '../models/projects.json';

function ProjectDetailPage() {
  const { id } = useParams();
  const project = projectsData.find((item) => item.id === id);

  if (!project) {
    return (
      <section className="card not-found-card">
        <h1 className="page-title">Project Not Found</h1>
        <p className="body-text">No project matched ID: {id}</p>
        <Link to="/projects" className="btn">
          Back to Projects
        </Link>
      </section>
    );
  }

  return (
    <article className="project-detail-page">
      <Link to="/projects" className="back-link">
        ← Back to Projects
      </Link>

      <div className="card project-detail-card">
        <div className="project-card-meta">
          <span className="project-course">{project.course}</span>
          <span className="project-term">{project.term}</span>
        </div>

        <h1 className="page-title">{project.title}</h1>
        <p className="body-text detail-description">{project.description}</p>

        <h2 className="section-heading">Key Highlights</h2>
        <ul className="styled-list">
          {project.highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <h2 className="section-heading detail-tech-heading">Technologies</h2>
        <div className="tag-list">
          {project.tech.map((item) => (
            <span key={item} className="tag">
              {item}
            </span>
          ))}
        </div>

        <div className="detail-actions">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            View on GitHub
          </a>
          <Link to="/projects" className="btn btn-outline">
            All Projects
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProjectDetailPage;