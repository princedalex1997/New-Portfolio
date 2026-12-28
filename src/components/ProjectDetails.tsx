import { memo } from "react";
import { ExternalLink } from "lucide-react";
import type { Project } from "../lib/projects";

const ProjectDetails = memo(({
  title,
  description,
  url,
  tech,
  githubLink,
  img,
  width,
  height,
}: Project) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-line bg-surface transition-colors duration-200 hover:border-accent/60">
      {/* Preview Image Section */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-line bg-background">
        <img
          src={img}
          alt={`${title} screenshot`}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            {description}
          </p>
        </div>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5">
          {tech.map((t) => (
            <span
              key={t}
              className="border border-line bg-background px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted"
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
                className="inline-flex items-center gap-2 border border-line bg-background px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
                className="inline-flex items-center gap-1.5 bg-accent px-3.5 py-2 text-xs font-semibold text-slate-950 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span>Live Demo</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
});

ProjectDetails.displayName = "ProjectDetails";

export default ProjectDetails;
