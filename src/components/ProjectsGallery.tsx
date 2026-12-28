import ProjectDetails from './ProjectDetails';
import { projects } from '../lib/projects';

const ProjectsGallery = () => {
  return (
    <section id="projects" className="relative w-full bg-slate-950 px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-400">
            Selected Work
          </span>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">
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
