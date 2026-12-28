import ProjectDetails from './ProjectDetails';
import { projects } from '../lib/projects';

const ProjectsGallery = () => {
  return (
    <section id="projects" className="relative border-b border-line bg-background py-section">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <header className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Selected Work
          </p>
          <h2 className="mt-3 font-display text-display text-foreground">
            Projects
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectDetails key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsGallery;
