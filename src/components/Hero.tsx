import { Fragment } from "react";
import { TypeAnimation } from "react-type-animation";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { m } from "motion/react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { RESUME_LINK, SOCIAL_LINKS } from "../lib/links";
import { EASE_OUT, fadeIn, fadeUp, heroStagger, maskUp } from "../lib/motion";
import { CountUp } from "./motion/CountUp";

const roles = ["React Developer", "Frontend Developer", "MERN Stack Developer"];

const nameWords = ["Prince", "D", "Alex"];

const stats = [
  { number: 4, suffix: "+", label: "Years of Experience" },
  { number: 7, suffix: "+", label: "Completed Projects" },
  { number: 10, suffix: "K+", label: "Hours Worked" },
];

const profileFacts = [
  { label: "Experience", value: "4+ years" },
  { label: "Focus", value: "Scalable interfaces" },
  { label: "Stack", value: "MERN · Next.js" },
];

export default function Hero() {
  const reducedMotion = usePrefersReducedMotion();
  const github = SOCIAL_LINKS.find((link) => link.name === "GitHub");
  const linkedin = SOCIAL_LINKS.find((link) => link.name === "LinkedIn");

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-line"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-svh max-w-7xl flex-col justify-center px-6 pb-20 pt-28 md:px-12 md:pt-32 lg:px-20">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_330px] xl:gap-16">
          <m.div initial="hidden" animate="visible" variants={heroStagger}>
            <m.p variants={fadeIn(0.5)} className="eyebrow">
              Frontend / MERN Stack Developer
            </m.p>

            <h1
              id="hero-heading"
              className="mt-6 max-w-4xl font-display leading-[0.95] tracking-tight"
            >
              <span className="sr-only">Prince D Alex — Frontend / MERN Stack Developer</span>
              <span
                aria-hidden="true"
                className="block overflow-hidden pb-1 text-xl font-light tracking-[0.2em] text-muted md:text-2xl"
              >
                <m.span variants={maskUp} className="block">
                  I&apos;M
                </m.span>
              </span>
              <span aria-hidden="true" className="mt-1 block text-hero text-foreground">
                {nameWords.map((word, index) => (
                  <Fragment key={word}>
                    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                      <m.span variants={maskUp} className="inline-block">
                        {word}
                      </m.span>
                    </span>
                    {index < nameWords.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </span>
            </h1>

            <m.div
              variants={fadeUp(16)}
              className="mt-7 flex min-h-8 items-center gap-4 text-lg text-slate-200 md:text-2xl"
            >
              <span className="h-px w-10 shrink-0 bg-accent" aria-hidden="true" />
              <span className="sr-only">{roles.join(", ")}</span>
              {reducedMotion ? (
                <span aria-hidden="true" className="font-medium">
                  {roles.join(" · ")}
                </span>
              ) : (
                <span aria-hidden="true" className="font-medium">
                  <TypeAnimation
                    sequence={[roles[0], 2000, roles[1], 2000, roles[2], 2000]}
                    wrapper="span"
                    repeat={Infinity}
                    speed={50}
                  />
                </span>
              )}
            </m.div>

            <m.p
              variants={fadeUp(16)}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 md:text-[17px]"
            >
              I build fast, accessible interfaces with{" "}
              <span className="text-slate-200">React, Next.js and Node.js</span>, turning
              complex requirements into clean, scalable products.
            </m.p>

            <m.div variants={fadeUp(16)} className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn btn-primary group">
                View Projects
                <ArrowDownRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>
              {github && (
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline group"
                >
                  GitHub
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="text-muted transition-[transform,color] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline group"
                >
                  LinkedIn
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="text-muted transition-[transform,color] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </a>
              )}
              <a
                href={RESUME_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost group"
              >
                <Download
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-out group-hover:translate-y-0.5"
                />
                Download Resume
              </a>
            </m.div>

            <m.dl
              variants={heroStagger}
              className="mt-14 grid max-w-3xl grid-cols-1 gap-px border border-line bg-line sm:grid-cols-3"
            >
              {stats.map((stat) => (
                <m.div
                  key={stat.label}
                  variants={fadeUp(18)}
                  className="flex flex-col-reverse bg-background p-6 transition-colors duration-300 hover:bg-surface/60"
                >
                  <dt className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    {stat.label}
                  </dt>
                  <dd className="font-display text-3xl text-foreground md:text-4xl">
                    <CountUp to={stat.number} suffix={stat.suffix} />
                  </dd>
                </m.div>
              ))}
            </m.dl>
          </m.div>

          {/* Identity plate: there is no profile photo asset in the project, so the hero
              gets a designed monogram "profile" panel with its own reveal animation. */}
          <m.aside
            aria-label="Developer profile overview"
            className="relative hidden lg:block"
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, ease: EASE_OUT, delay: 0.38 }}
          >
            <div className="relative overflow-hidden border border-line bg-surface/50 p-5">
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-9 w-9 border-l-2 border-t-2 border-accent"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 right-0 h-9 w-9 border-b-2 border-r-2 border-accent"
              />

              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                <span>Profile</span>
                <span className="inline-flex items-center gap-2 text-accent">
                  <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                  Open to work
                </span>
              </div>

              <div className="relative mt-5 flex aspect-square items-center justify-center overflow-hidden border border-line bg-background">
                <div
                  className="pointer-events-none absolute inset-0 bg-grid opacity-80"
                  aria-hidden="true"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-4 top-4 font-mono text-[10px] tracking-[0.25em] text-muted"
                >
                  PDA / 01
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-4 h-2 w-2 bg-accent"
                />
                <span className="relative font-display text-6xl tracking-tight text-foreground xl:text-7xl">
                  PDA
                </span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted"
                >
                  <span>React</span>
                  <span>Next.js</span>
                  <span>Node.js</span>
                </span>
              </div>

              <dl className="mt-5 grid gap-3">
                {profileFacts.map((fact, index) => (
                  <m.div
                    key={fact.label}
                    className={`flex items-baseline justify-between gap-4 ${
                      index < profileFacts.length - 1 ? "border-b border-line pb-3" : ""
                    }`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.62 + index * 0.08 }}
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                      {fact.label}
                    </dt>
                    <dd className="text-sm font-medium text-foreground">{fact.value}</dd>
                  </m.div>
                ))}
              </dl>
            </div>
          </m.aside>
        </div>
      </div>
    </section>
  );
}
