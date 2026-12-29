import { useRef } from "react";
import { m, useReducedMotion, useScroll, useSpring, type Variants } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../lib/experience";
import { EASE_OUT, fadeUp, staggerContainer } from "../lib/motion";
import { SectionHeading } from "./SectionHeading";

const markerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.4 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: EASE_OUT },
  },
};

const Flexiapps = () => {
  const timelineRef = useRef<HTMLOListElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="border-b border-line bg-background py-section">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <SectionHeading
          eyebrow="My Experience"
          title="Flexiapps Solution Private Limited (4+years)"
          size="compact"
          className="mb-12 max-w-3xl"
        />

        <ol ref={timelineRef} className="relative space-y-8 md:space-y-10">
          {/* Timeline rail with scroll-linked progress */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-0 w-px bg-line md:left-[11px]"
          >
            <m.div
              className="h-full w-full origin-top bg-accent"
              style={{ scaleY: reducedMotion ? 1 : progress }}
            />
          </div>

          {projects.map((item, index) => (
            <m.li
              key={item.title}
              className="relative pl-9 md:pl-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={staggerContainer(0.08)}
            >
              {/* Timeline indicator */}
              <m.span
                aria-hidden="true"
                variants={markerVariants}
                className="absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center border border-line bg-background md:h-[23px] md:w-[23px]"
              >
                <span
                  className="h-1.5 w-1.5 md:h-2 md:w-2"
                  style={{ backgroundColor: item.accent }}
                />
              </m.span>

              <m.div
                variants={fadeUp(22, 0.65)}
                className="group relative overflow-hidden border border-line bg-surface transition-[border-color,box-shadow] duration-300 ease-out hover:border-line-strong hover:shadow-[0_26px_54px_-32px_rgba(2,6,23,0.95)]"
              >
                <div className="flex flex-col sm:flex-row">
                  <div className="relative aspect-video w-full shrink-0 overflow-hidden border-b border-line bg-background sm:aspect-auto sm:w-52 sm:border-b-0 sm:border-r lg:w-64 xl:w-72">
                    <img
                      src={item.src}
                      alt={item.title}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                      <span
                        className="h-2 w-2 shrink-0"
                        style={{ backgroundColor: item.accent }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                        Experience {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-base leading-snug text-foreground md:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
                      {item.description}
                    </p>

                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.title} link`}
                      className="link-underline group/link mt-5 w-fit text-sm font-medium text-accent transition-colors duration-200 hover:text-accent-bright"
                    >
                      Visit
                      <ArrowUpRight
                        size={14}
                        aria-hidden="true"
                        className="transition-transform duration-300 ease-out group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                      />
                    </a>
                  </div>
                </div>
              </m.div>
            </m.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Flexiapps;
