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
        <header>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Skills</p>
          <h2 className="mt-3 font-display text-display text-foreground">
            Architecture & Tools
          </h2>
        </header>

        <div className="mt-14 space-y-14">
          {groups.map((group) => (
            <section key={group.title} className="grid gap-6 border-t border-line pt-6 md:grid-cols-[180px_1fr]">
              <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-muted">
                {group.title}
              </h3>
              <ul className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                {group.items.map((tech) => (
                  <li
                    key={tech.name}
                    className="flex items-center gap-3 bg-background p-4 transition-colors duration-200 hover:bg-surface-raised"
                  >
                    <img
                      src={tech.logo}
                      width={32}
                      height={32}
                      loading="lazy"
                      decoding="async"
                      alt={`${tech.name} logo`}
                      className="h-8 w-8 shrink-0 object-contain"
                    />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{tech.name}</p>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                        Skill Level: {tech.skillLevel}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
