import { m } from "motion/react";
import a1 from "../assets/images/a1.avif";
import a2 from "../assets/images/a2.avif";
import a3 from "../assets/images/a3.avif";
import a4 from "../assets/images/a4.avif";
import { fadeUp } from "../lib/motion";
import { SectionHeading } from "./SectionHeading";
import { Stagger, StaggerItem } from "./motion/Stagger";

const images = [
  { src: a1, width: 512, height: 472 },
  { src: a2, width: 512, height: 337 },
  { src: a3, width: 512, height: 363 },
  { src: a4, width: 512, height: 305 },
];

const professionalHighlights = [
  "Frontend Expertise — Over 4+ years of hands-on experience architecting scalable, high-performance web applications and PWAs 🚀 ",
  "Modern Stack Specialist — Deep mastery of React.js ⚛️, Next.js ▲, and advanced frontend architectures for enterprise-grade SPAs.",
  "Design & Motion — Expert in Tailwind CSS 💨 and Framer Motion 🎞️ to deliver pixel-perfect, highly interactive responsive interfaces.",
  "Performance Engineering — Dedicated focus on Core Web Vitals 📈, performance optimization ⚡, and strict accessibility standards ♿.",
  "System Architecture — Proven ability in building modular, reusable component libraries 🏗️ and maintainable frontend structures.",
  "Full-Stack Integration — Skilled in developing backend services using Node.js 🟢, Express.js, and MongoDB 🍃 with secure JWT/OAuth workflows 🔐.",
  "Cloud & DevOps — Proficient in deploying production-ready environments on Vercel, Netlify, and AWS ☁️ using modern Git workflows.",
  "Innovation-Driven — Passionate about translating complex designs into smooth digital experiences ✨ through continuous learning 📚."
];

export default function About() {
  return (
    <section id="about" className="relative border-b border-line bg-background py-section">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <SectionHeading eyebrow="About" title="Professional Profile" className="mb-12 max-w-3xl" />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
          <Stagger
            className="grid h-fit grid-cols-2 gap-3 self-start"
            stagger={0.09}
            amount={0.2}
          >
            {images.map((image) => (
              <m.figure
                key={image.src}
                variants={fadeUp(22, 0.65)}
                className="group relative overflow-hidden border border-line bg-surface transition-colors duration-300 hover:border-accent/45"
              >
                <img
                  src={image.src}
                  alt=""
                  aria-hidden="true"
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                  decoding="async"
                  className="h-40 w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] sm:h-48"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
              </m.figure>
            ))}
          </Stagger>

          <Stagger
            as="ul"
            className="divide-y divide-line border-y border-line"
            stagger={0.055}
            amount={0.05}
          >
            {professionalHighlights.map((point) => (
              <StaggerItem
                key={point}
                as="li"
                y={16}
                duration={0.55}
                className="group flex gap-4 py-5"
              >
                <span
                  className="mt-2 h-2 w-2 shrink-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-125"
                  aria-hidden="true"
                />
                <p className="text-base leading-relaxed text-slate-300 transition-colors duration-300 group-hover:text-slate-200">
                  {point}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
