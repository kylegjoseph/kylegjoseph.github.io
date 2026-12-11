import { useEffect, useState } from 'react';
import { Project, STREAMING_LINKS_MODE } from '../data/projects';
import { StreamingLinksModal } from './StreamingLinksModal';

interface ProjectDetailProps {
  project: Project;
  onNavigate: (path: string) => void;
}

export function ProjectDetail({ project, onNavigate }: ProjectDetailProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [streamingModalOpen, setStreamingModalOpen] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setStreamingModalOpen(false);
  }, [project.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (streamingModalOpen) {
        return;
      }
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === 'Escape') {
        onNavigate('/');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNavigate, streamingModalOpen]);

  const useModal =
    STREAMING_LINKS_MODE === 'modal' && Boolean(project.streamingLinks);

  return (
    <article className="w-full max-w-[1600px] mx-auto px-[6vw] md:px-[3vw] pt-4 pb-6 md:pt-8 md:pb-8">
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
              {project.links.map((link, i) => {
                const isSpotifyLink = link.url.includes('open.spotify.com/');
                if (useModal && isSpotifyLink) {
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setStreamingModalOpen(true)}
                      className="text-[1rem] font-light text-white underline underline-offset-[4px] decoration-1 decoration-white/85 hover:opacity-70 transition-opacity duration-150 cursor-pointer focus-visible:outline-1 focus-visible:outline-white focus-visible:outline-offset-4"
                    >
                      Streaming links
                    </button>
                  );
                }

                return (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[1rem] font-light text-white underline underline-offset-[4px] decoration-1 decoration-white/85 hover:opacity-70 transition-opacity duration-150 focus-visible:outline-1 focus-visible:outline-white focus-visible:outline-offset-4"
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {streamingModalOpen && project.streamingLinks && (
        <StreamingLinksModal
          project={project}
          onClose={() => setStreamingModalOpen(false)}
        />
      )}
    </article>
  );
}
