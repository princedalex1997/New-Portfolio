import a1 from "../assets/images/a1.avif";
import a2 from "../assets/images/a2.avif";
import a3 from "../assets/images/a3.avif";
import a4 from "../assets/images/a4.avif";

const images = [
  { src: a1, width: 512, height: 472 },
  { src: a2, width: 512, height: 337 },
  { src: a3, width: 512, height: 363 },
  { src: a4, width: 512, height: 305 },
];

const professionalHighlights = [
  "Frontend Expertise — Over 3+ years of hands-on experience architecting scalable, high-performance web applications and PWAs 🚀 ",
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
        <header className="mb-12 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">About</p>
          <h2 className="mt-3 font-display text-display text-foreground">
            Professional Profile
          </h2>
        </header>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)]">
          <div className="grid grid-cols-2 gap-3 self-start">
            {images.map((image) => (
              <img
                key={image.src}
                src={image.src}
                alt=""
                aria-hidden="true"
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
                className="h-40 w-full border border-line object-cover sm:h-48"
              />
            ))}
          </div>

          <ul className="divide-y divide-line border-y border-line">
            {professionalHighlights.map((point) => (
              <li key={point} className="flex gap-4 py-5">
                <span className="mt-2 h-2 w-2 shrink-0 bg-accent" aria-hidden="true" />
                <p className="text-base leading-relaxed text-slate-300">{point}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
