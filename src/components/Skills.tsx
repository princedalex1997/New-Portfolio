import JS from "../assets/ic/javascript-programming-language-icon.png"
import TS from "../assets/ic/typescript-programming-language-icon.png"
import RE from "../assets/ic/react-js-icon.png"
import NX from "../assets/ic/nextjs-icon.png"
import RX from "../assets/ic/redux-icon.png"
import TW from "../assets/ic/tailwind-css-icon.png"
import FM from "../assets/ic/framer-motion.svg"
import MT from "../assets/ic/material-ui-icon.png"
import ND from "../assets/ic/node-js-icon.png"
import EX from "../assets/ic/express.webp"
import MY from "../assets/ic/mysql-icon.png"
import MG from "../assets/ic/mongodb-icon.png"
import PY from "../assets/ic/python-programming-language-icon.png"
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./motion/Reveal";
import { Stagger, StaggerItem } from "./motion/Stagger";

type Tech = {
  name: string;
  logo: string;
  skillLevel: string;
};

const frontend: Tech[] = [
  { name: 'JavaScript', logo: JS, skillLevel: 'Advanced' },
  { name: 'TypeScript', logo: TS, skillLevel: 'Advanced' },
  { name: 'React', logo: RE, skillLevel: 'Advanced' },
  { name: 'Next.js', logo: NX, skillLevel: 'Intermediate' },
  { name: 'Redux', logo: RX, skillLevel: 'Advanced' },
  { name: 'Tailwind CSS', logo: TW, skillLevel: 'Advanced' },
  { name: 'Framer Motion', logo: FM, skillLevel: 'Advanced' },
  { name: 'Material UI', logo: MT, skillLevel: 'Advanced' },
];

const backend: Tech[] = [
  { name: 'Node.js', logo: ND, skillLevel: 'Intermediate' },
  { name: 'Express.js', logo: EX, skillLevel: 'Intermediate' },
  { name: 'Python', logo: PY, skillLevel: 'Beginner' },
];

const database: Tech[] = [
  { name: 'MongoDB', logo: MG, skillLevel: 'Intermediate' },
  { name: 'MySQL', logo: MY, skillLevel: 'Intermediate' },
];

const groups = [
  { title: 'Frontend', items: frontend },
  { title: 'Backend', items: backend },
  { title: 'Database', items: database },
];

const Skills = () => {
  return (
    <section id="skills" className="border-b border-line bg-surface/40 py-section">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <SectionHeading eyebrow="Skills" title="Architecture & Tools" />

        <div className="mt-14 space-y-14">
          {groups.map((group) => (
            <section
              key={group.title}
              aria-label={`${group.title} skills`}
              className="grid gap-6 border-t border-line pt-6 md:grid-cols-[180px_1fr]"
            >
              <Reveal
                as="h3"
                y={12}
                duration={0.5}
                className="font-mono text-sm uppercase tracking-[0.2em] text-muted"
              >
                {group.title}
              </Reveal>

              <Stagger
                as="ul"
                className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
                stagger={0.05}
                amount={0.1}
              >
                {group.items.map((tech) => (
                  <StaggerItem
                    key={tech.name}
                    as="li"
                    y={16}
                    duration={0.55}
                    className="relative h-full"
                  >
                    <div className="skill-card group relative flex h-full items-center gap-3 border border-line bg-background p-4 transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-accent/45 hover:bg-surface-raised hover:shadow-[0_20px_44px_-28px_rgba(34,211,238,0.5)]">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line bg-surface/60 transition-[border-color,background-color] duration-300 ease-out group-hover:border-accent/40 group-hover:bg-background">
                        <img
                          src={tech.logo}
                          width={24}
                          height={24}
                          loading="lazy"
                          decoding="async"
                          alt={`${tech.name} logo`}
                          className="h-6 w-6 object-contain transition-transform duration-300 ease-out group-hover:scale-110"
                        />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{tech.name}</p>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-muted">
                          Skill Level: {tech.skillLevel}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
