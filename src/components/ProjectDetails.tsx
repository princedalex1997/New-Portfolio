import { memo } from "react";
import { m } from "motion/react";
import { ExternalLink } from "lucide-react";
import type { Project } from "../lib/projects";
import { fadeUp } from "../lib/motion";

type ProjectDetailsProps = Project & {
  index?: number;
};

const ProjectDetails = memo(function ProjectDetails({
  title,
  description,
  url,
  tech,
  githubLink,
  img,
  width,
  height,
  index = 0,
}: ProjectDetailsProps) {
  const position = String(index + 1).padStart(2, "0");

  return (
    <m.div variants={fadeUp(28, 0.65)} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden border border-line bg-surface transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_26px_54px_-30px_rgba(2,6,23,0.95)]">
        {/* Top accent rule draws in on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
        />

        {/* Preview Image Section */}
        <div className="relative aspect-video w-full overflow-hidden border-b border-line bg-background">
          <img
            src={img}
            alt={`${title} screenshot`}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <span className="absolute left-3 top-3 border border-line bg-background/85 px-2 py-1 font-mono text-[10px] tracking-[0.2em] text-muted backdrop-blur-sm transition-colors duration-300 group-hover:border-accent/50 group-hover:text-accent">
            {position}
          </span>
        </div>

        {/* Content Section */}
        <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
              {description}
            </p>
          </div>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5">
            {tech.map((t) => (
              <span
                key={t}
                className="border border-line bg-background px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted transition-colors duration-300 group-hover:border-line-strong"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action Links */}
          {(githubLink || url) && (
            <div className="mt-auto flex items-center gap-3 pt-2">
              {githubLink && (
                <a
                  href={githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} source code on GitHub`}
                  className="inline-flex items-center gap-2 border border-line bg-background px-3.5 py-2 text-xs font-medium text-slate-200 transition-[transform,background-color,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-accent/70 hover:bg-accent/5 hover:text-accent active:scale-[0.97]"
                >
                  <svg
                    className="h-4 w-4 transition-transform duration-300 ease-out group-hover:scale-110"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.298 24 12c0-6.627-5.373-12-12-12" />
                  </svg>
                  Code
                </a>
              )}
              {url && (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} live demo`}
                  className="group/demo inline-flex items-center gap-1.5 bg-accent px-3.5 py-2 text-xs font-semibold text-slate-950 transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-accent-bright active:scale-[0.97]"
                >
                  <span>Live Demo</span>
                  <ExternalLink
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-out group-hover/demo:-translate-y-0.5 group-hover/demo:translate-x-0.5"
                  />
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </m.div>
  );
});

export default ProjectDetails;
