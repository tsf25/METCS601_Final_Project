// Projects overview page rendering all coursework projects from JSON
import projectsData from '../models/projects.json';
import ProjectCard from '../components/ProjectCard';

function ProjectsPage() {
  return (
    <div className="projects-page">
      <header className="page-header">
        <h1 className="page-title">Projects</h1>
        <p className="page-subtitle">
          Selected coursework from Boston University MET. Click any project to view details.
        </p>
      </header>

      <div className="grid-2">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

export default ProjectsPage;