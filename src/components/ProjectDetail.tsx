import { useEffect, useState } from 'react';
import { PROJECTS, Project } from '../data/projects';

interface ProjectDetailProps {
  project: Project;
  onNavigate: (path: string) => void;
}

export function ProjectDetail({ project, onNavigate }: ProjectDetailProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < PROJECTS.length - 1
      ? PROJECTS[currentIndex + 1]
      : null;

  useEffect(() => {
    setImgFailed(false);
  }, [project.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === 'ArrowLeft' && prevProject) {
        onNavigate(`/work/${prevProject.slug}`);
      } else if (e.key === 'ArrowRight' && nextProject) {
        onNavigate(`/work/${nextProject.slug}`);
      } else if (e.key === 'Escape') {
        onNavigate('/');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevProject, nextProject, onNavigate]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="w-full max-w-[1600px] mx-auto px-[6vw] md:px-[3vw] pt-4 pb-10 md:pt-8 md:pb-16">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
        {/* Left column: YouTube Music Video Embed OR Full Square Album Artwork */}
        <div className="md:col-span-7 lg:col-span-8 w-full">
          {project.youtubeEmbedUrl ? (
            <div className="w-full aspect-video bg-neutral-950 overflow-hidden">
              <iframe
                src={project.youtubeEmbedUrl}
                title={project.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="w-full max-w-[820px] aspect-square bg-neutral-950 overflow-hidden">
              {!imgFailed ? (
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover block"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-10 bg-neutral-900 text-center">
                  <span className="font-display text-white/80 text-xl">
                    {project.title}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right column: Right-aligned editorial credits & streaming links */}
        <div className="md:col-span-5 lg:col-span-4 w-full flex flex-col items-start md:items-end text-left md:text-right pt-1 md:pt-2">
          <div className="space-y-1">
            {project.headings.map((line, i) => (
              <h1
                key={i}
                className="font-display font-normal italic text-white text-[clamp(1.5rem,2.2vw,2.1rem)] leading-[1.15] text-balance"
              >
                {line}
              </h1>
            ))}
          </div>

          {project.credits.length > 0 && (
            <div className="mt-5 space-y-1.5">
              {project.credits.map((credit, i) => (
                <h2
                  key={i}
                  className="font-display font-normal italic text-white text-[1.1rem] leading-[1.35]"
                >
                  {credit}
                </h2>
              ))}
            </div>
          )}

          {project.links.length > 0 && (
            <div className="mt-6 flex flex-col items-start md:items-end gap-2.5">
              {project.links.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[1rem] font-light text-white underline underline-offset-[4px] decoration-1 decoration-white/85 hover:opacity-70 transition-opacity duration-150 focus-visible:outline-1 focus-visible:outline-white focus-visible:outline-offset-4"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Squarespace Portfolio Item Pagination */}
      <nav
        aria-label="Project pagination"
        className="mt-16 md:mt-24 pt-6 flex items-center justify-between gap-6"
      >
        <div className="flex-1 min-w-0">
          {prevProject && (
            <a
              href={`/work/${prevProject.slug}`}
              onClick={(e) => handleNavClick(e, `/work/${prevProject.slug}`)}
              className="group inline-flex items-center gap-3 md:gap-4 text-white hover:opacity-70 transition-opacity duration-150 max-w-full focus-visible:outline-1 focus-visible:outline-white focus-visible:outline-offset-4"
            >
              <svg
                viewBox="0 0 9 16"
                className="w-3 h-5 md:w-3.5 md:h-6 shrink-0 stroke-current"
                aria-hidden="true"
              >
                <polyline
                  fill="none"
                  strokeWidth="1.2"
                  strokeMiterlimit="10"
                  points="7.3,14.7 2.5,8 7.3,1.2"
                />
              </svg>
              <span className="font-display font-normal text-[clamp(1rem,1.7vw,1.65rem)] leading-tight truncate">
                {prevProject.title}
              </span>
            </a>
          )}
        </div>

        <div className="flex-1 min-w-0 flex justify-end">
          {nextProject && (
            <a
              href={`/work/${nextProject.slug}`}
              onClick={(e) => handleNavClick(e, `/work/${nextProject.slug}`)}
              className="group inline-flex items-center justify-end gap-3 md:gap-4 text-white hover:opacity-70 transition-opacity duration-150 max-w-full text-right focus-visible:outline-1 focus-visible:outline-white focus-visible:outline-offset-4"
            >
              <span className="font-display font-normal text-[clamp(1rem,1.7vw,1.65rem)] leading-tight truncate">
                {nextProject.title}
              </span>
              <svg
                viewBox="0 0 9 16"
                className="w-3 h-5 md:w-3.5 md:h-6 shrink-0 stroke-current"
                aria-hidden="true"
              >
                <polyline
                  fill="none"
                  strokeWidth="1.2"
                  strokeMiterlimit="10"
                  points="1.7,1.2 6.5,8 1.7,14.7"
                />
              </svg>
            </a>
          )}
        </div>
      </nav>
    </article>
  );
}
