import type { IconType } from 'react-icons';
import { FaJava } from 'react-icons/fa';
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiFlutter,
  SiFirebase,
  SiJavascript,
  SiTypescript,
  SiCplusplus,
  SiGit,
  SiVite,
} from 'react-icons/si';

const tech: { name: string; icon: IconType; color: string }[] = [
  { name: 'React', icon: SiReact, color: '#0ea5c6' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#4f9c3f' },
  { name: 'Express', icon: SiExpress, color: '#1b2a4a' },
  { name: 'MongoDB', icon: SiMongodb, color: '#3f9b4d' },
  { name: 'JavaScript', icon: SiJavascript, color: '#c9a400' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178c6' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#0ea5b7' },
  { name: 'Flutter', icon: SiFlutter, color: '#2a9fe0' },
  { name: 'Firebase', icon: SiFirebase, color: '#e8920c' },
  { name: 'Java', icon: FaJava, color: '#d9534f' },
  { name: 'C++', icon: SiCplusplus, color: '#2f6fb0' },
  { name: 'Git', icon: SiGit, color: '#e2543b' },
  { name: 'Vite', icon: SiVite, color: '#7c5cf0' },
];

export const TechMarquee = () => {
  const row = [...tech, ...tech];
  return (
    <section
      aria-label="Technologies I work with"
      className="marquee relative bg-white border-y border-gray-200 py-7 overflow-hidden"
    >
      <div className="marquee-mask">
        <div className="animate-marquee flex w-max gap-4 pr-4">
          {row.map((t, i) => (
            <div
              key={i}
              aria-hidden={i >= tech.length}
              style={{ '--c': t.color } as React.CSSProperties}
              className="group flex items-center gap-3 px-5 py-3 rounded-full bg-[#f5f6f8] border border-gray-200 hover:bg-white hover:border-gray-300 hover:shadow-md transition-all duration-300"
            >
              <t.icon className="text-2xl text-gray-400 group-hover:text-[var(--c)] group-hover:scale-110 transition-all duration-300" />
              <span className="text-[#1b2a4a] font-medium whitespace-nowrap">{t.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
