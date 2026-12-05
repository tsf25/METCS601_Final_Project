// Reusable clickable project card linking to /projects/:id
import { Link } from 'react-router-dom';

function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.id}`} className="card card-interactive project-card">
      <div className="project-card-meta">
        <span className="project-course">{project.course}</span>
        <span className="project-term">{project.term}</span>
      </div>
      <h2 className="project-card-title">{project.title}</h2>
      <p className="body-text">{project.summary}</p>
      <div className="tag-list">
        {project.tech.map((item) => (
          <span key={item} className="tag">
            {item}
          </span>
        ))}
      </div>
    </Link>
  );
}

export default ProjectCard;