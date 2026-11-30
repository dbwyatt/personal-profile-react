import ProjectList from './ProjectList';

export default function Projects() {
  return (
    <section className="shell interior">
      <p className="eyebrow">Portfolio</p>
      <h1>Projects<span>.</span></h1>
      <p className="page-lede">Current and past work across web and mobile apps, custom integrations, and internal tools.</p>
      <ProjectList />
    </section>
  );
}
