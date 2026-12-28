import { ExternalLink } from "lucide-react";
import { projects } from "../lib/experience";

const Flexiapps = () => {
  return (
    <section id="experience" className="border-b border-line bg-background py-section">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <header className="mb-12 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            My Experience
          </p>
          <h2 className="mt-3 font-display text-2xl leading-snug text-foreground md:text-3xl">
            Flexiapps Solution Private Limited (4+years)
          </h2>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((item) => (
            <article key={item.title} className="group flex flex-col border border-line bg-surface">
              <div className="aspect-video overflow-hidden border-b border-line bg-background">
                <img
                  src={item.src}
                  alt={item.title}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0"
                    style={{ backgroundColor: item.accent }}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-base leading-snug text-foreground md:text-lg">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-400">{item.description}</p>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.title} link`}
                  className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium text-accent transition-opacity duration-200 hover:opacity-80"
                >
                  Visit <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Flexiapps;
