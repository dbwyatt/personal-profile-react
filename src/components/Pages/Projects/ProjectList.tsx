import projects from './projects.json';
import Project from './Project';

export default function ProjectList({ limit = projects.length, heading = 'h2' }: { limit?: number; heading?: 'h2' | 'h3' }) {
  return (
    <ul className="project-grid" role="list">
      {projects.slice(0, limit).map((project) => <Project key={project.title} heading={heading} {...project} />)}
    </ul>
  );
}