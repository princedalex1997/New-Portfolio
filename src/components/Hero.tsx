import { TypeAnimation } from "react-type-animation";
import { ArrowDownRight, Download } from "lucide-react";
import type { CSSProperties } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { RESUME_LINK, SOCIAL_LINKS } from "../lib/links";

const roles = ["React Developer", "Frontend Developer", "MERN Stack Developer"];

const stats = [
  { number: 3, suffix: "+", label: "Years of Experience" },
  { number: 7, suffix: "+", label: "Completed Projects" },
  { number: 10, suffix: "K+", label: "Hours Worked" },
];

const revealStyle = (index: number) =>
  ({ "--reveal-index": index }) as CSSProperties;

export default function Hero() {
  const reducedMotion = usePrefersReducedMotion();
  const github = SOCIAL_LINKS.find((link) => link.name === "GitHub");
  const linkedin = SOCIAL_LINKS.find((link) => link.name === "LinkedIn");

  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-24 md:px-12 lg:px-20">
        <p
          className="hero-reveal font-mono text-xs uppercase tracking-[0.3em] text-accent"
          style={revealStyle(0)}
        >
          Frontend / MERN Stack Developer
        </p>

        <h1 className="mt-6 max-w-4xl font-display leading-[0.95] tracking-tight">
          <span
            className="hero-reveal block text-xl font-light tracking-[0.2em] text-muted md:text-2xl"
            style={revealStyle(1)}
          >
            I'M
          </span>
          <span
            className="hero-reveal mt-2 block text-hero text-foreground"
            style={revealStyle(2)}
          >
            Prince D Alex
          </span>
        </h1>

        <div
          className="hero-reveal mt-8 flex min-h-8 items-center gap-4 text-lg text-slate-300 md:text-2xl"
          style={revealStyle(3)}
        >
          <span className="h-px w-10 shrink-0 bg-accent" aria-hidden="true" />
          {reducedMotion ? (
            <span>{roles.join(" · ")}</span>
          ) : (
            <TypeAnimation
              sequence={[roles[0], 2000, roles[1], 2000, roles[2], 2000]}
              wrapper="span"
              repeat={Infinity}
              speed={50}
              className="font-medium"
            />
          )}
        </div>

        <div
          className="hero-reveal mt-10 flex flex-wrap items-center gap-3"
          style={revealStyle(4)}
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-slate-950 transition-transform duration-200 hover:-translate-y-0.5"
          >
            View Projects <ArrowDownRight size={16} aria-hidden="true" />
          </a>
          {github && (
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center border border-line bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              GitHub
            </a>
          )}
          {linkedin && (
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center border border-line bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              LinkedIn
            </a>
          )}
          <a
            href={RESUME_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-line px-5 py-3 text-sm font-medium text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            <Download size={16} aria-hidden="true" /> Download Resume
          </a>
        </div>

        <dl
          className="hero-reveal mt-16 grid max-w-3xl grid-cols-1 gap-px border border-line bg-line sm:grid-cols-3"
          style={revealStyle(5)}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse bg-background p-6">
              <dt className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                {stat.label}
              </dt>
              <dd className="font-display text-3xl text-foreground md:text-4xl">
                {stat.number}
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
