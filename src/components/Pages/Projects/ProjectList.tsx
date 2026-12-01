import projects from './projects.json';
import Project from './Project';

export default function ProjectList({ careerHighlights = false, heading = 'h2' }: { careerHighlights?: boolean; heading?: 'h2' | 'h3' }) {
  const entries = projects.filter((project) => Boolean(project.careerHighlight) === careerHighlights);

  return (
    <ul className="project-grid" role="list">
      {entries.map((project) => <Project key={project.title} heading={heading} {...project} />)}
    </ul>
  );
}