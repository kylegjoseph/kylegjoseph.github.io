import { useState } from 'react';
import { PROJECTS, Project } from '../data/projects';

interface WorkGridProps {
  onNavigate: (path: string) => void;
}

interface GridTileProps {
  project: Project;
  priority: boolean;
  onNavigate: (path: string) => void;
}

function GridTile({ project, priority, onNavigate }: GridTileProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(`/work/${project.slug}`);
  };

  return (
    <a
      href={`/work/${project.slug}`}
      onClick={handleClick}
      className="group relative block aspect-square w-full overflow-hidden bg-neutral-950 focus-visible:outline-1 focus-visible:outline-white focus-visible:outline-offset-2"
    >
      {!imgFailed ? (
        <img
          src={project.image}
          alt={project.title}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover block"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center p-6 bg-neutral-900 text-center">
          <span className="font-display text-white/80 text-base">
            {project.title}
          </span>
        </div>
      )}

      <div className="absolute inset-0 bg-black/[0.66] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex items-center justify-center p-5">
        <h3 className="font-display font-normal text-white text-center text-[1.05rem] sm:text-[1.15rem] md:text-[1.2rem] leading-[1.2] text-balance">
          {project.title}
        </h3>
      </div>
    </a>
  );
}

export function WorkGrid({ onNavigate }: WorkGridProps) {
  return (
    <section
      aria-label="Selected Discography and Production Work"
      className="w-full max-w-[1600px] mx-auto px-[6vw] md:px-[3vw] pt-3 pb-14 md:pt-5 md:pb-20"
    >
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[14px]">
        {PROJECTS.map((project, index) => (
          <GridTile
            key={project.id}
            project={project}
            priority={index < 8}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </section>
  );
}
