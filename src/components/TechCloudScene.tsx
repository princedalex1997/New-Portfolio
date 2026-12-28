import { TECH_CLOUD_SKILLS } from '../lib/skills';

type TechCloudSceneProps = {
  active: boolean;
  reducedMotion: boolean;
};

const RINGS = 4;
const PER_RING = 4;

const words = TECH_CLOUD_SKILLS.slice(0, RINGS * PER_RING).map((skill, index) => {
  const ring = Math.floor(index / PER_RING) + 1;
  const column = index % PER_RING;
  const phi = ((ring / (RINGS + 1)) - 0.5) * 180;
  const theta = column * (360 / PER_RING);
  return {
    skill,
    transform: `translate(-50%, -50%) rotateY(${theta}deg) rotateX(${phi}deg) translateZ(var(--cloud-radius))`,
  };
});

export default function TechCloudScene({ active, reducedMotion }: TechCloudSceneProps) {
  return (
    <div className="tech-cloud-stage" aria-hidden="true">
      <div
        className={`tech-cloud ${active ? 'is-active' : 'is-paused'} ${reducedMotion ? 'is-static' : ''}`}
      >
        {words.map(({ skill, transform }) => (
          <span key={skill} className="tech-cloud__word" style={{ transform }}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
