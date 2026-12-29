import ProjectDetails from './ProjectDetails';
import { projects } from '../lib/projects';
import { SectionHeading } from './SectionHeading';
import { Stagger } from './motion/Stagger';

const ProjectsGallery = () => {
  return (
    <section id="projects" className="relative border-b border-line bg-background py-section">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <SectionHeading eyebrow="Selected Work" title="Projects" className="mb-12" />

        <Stagger
          className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
          stagger={0.07}
          amount={0.05}
        >
          {projects.map((project, index) => (
            <ProjectDetails key={project.id} index={index} {...project} />
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default ProjectsGallery;
