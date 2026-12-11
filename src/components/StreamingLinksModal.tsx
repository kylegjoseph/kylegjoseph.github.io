import { useEffect } from 'react';
import { Project } from '../data/projects';

interface StreamingLinksModalProps {
  project: Project;
  onClose: () => void;
}

interface PlatformRow {
  key: 'spotify' | 'tidal' | 'appleMusic' | 'youtube';
  name: string;
  url: string;
}

function PlatformIcon({ platform }: { platform: PlatformRow['key'] }) {
  switch (platform) {
    case 'spotify':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.59 14.42c-.18.3-.56.39-.86.21-2.36-1.44-5.33-1.77-8.83-.97-.34.08-.68-.13-.76-.47-.08-.34.13-.68.47-.76 3.83-.88 7.11-.5 9.77 1.13.3.18.39.56.21.86zm1.22-2.72c-.23.37-.71.49-1.08.26-2.7-1.66-6.82-2.14-10.01-1.17-.42.13-.86-.11-.99-.53-.13-.42.11-.86.53-.99 3.65-1.11 8.19-.57 11.29 1.34.37.23.49.71.26 1.09zm.11-2.83c-3.24-1.92-8.58-2.1-11.67-1.16-.5.15-1.02-.13-1.17-.63-.15-.5.13-1.02.63-1.17 3.55-1.08 9.45-.87 13.18 1.35.45.27.59.85.33 1.3-.27.44-.85.59-1.3.31z" />
        </svg>
      );
    case 'tidal':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" aria-hidden="true">
          <path d="M12 6.5 9.25 9.25 12 12l2.75-2.75L12 6.5zm-5.5 0L3.75 9.25 6.5 12l2.75-2.75L6.5 6.5zm11 0-2.75 2.75L17.5 12l2.75-2.75L17.5 6.5zM12 12l-2.75 2.75L12 17.5l2.75-2.75L12 12z" />
        </svg>
      );
    case 'appleMusic':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" aria-hidden="true">
          <path d="M19.5 3.5v11.6a3.15 3.15 0 1 1-1.6-2.74V7.3l-8.3 1.78v8.02a3.15 3.15 0 1 1-1.6-2.74V6.05c0-.54.37-1.01.9-1.12l9.4-2.02a1 1 0 0 1 1.2.98v-.39z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" aria-hidden="true">
          <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.42-4.81zM10 15.15V8.85L15.45 12 10 15.15z" />
        </svg>
      );
  }
}

export function StreamingLinksModal({ project, onClose }: StreamingLinksModalProps) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [onClose]);

  const sl = project.streamingLinks;
  const platforms: PlatformRow[] = [];
  if (sl?.spotify) platforms.push({ key: 'spotify', name: 'Spotify', url: sl.spotify });
  if (sl?.tidal) platforms.push({ key: 'tidal', name: 'Tidal', url: sl.tidal });
  if (sl?.appleMusic) platforms.push({ key: 'appleMusic', name: 'Apple Music', url: sl.appleMusic });
  if (sl?.youtube) platforms.push({ key: 'youtube', name: 'YouTube', url: sl.youtube });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Streaming links for ${project.title}`}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[400px] bg-[#0a0a0a] border border-white/15 p-6 sm:p-8 text-white"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close streaming links"
          className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center text-white/65 hover:text-white transition-colors duration-150 focus-visible:outline-1 focus-visible:outline-white"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="w-5 h-5"
            aria-hidden="true"
          >
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="w-36 h-36 sm:w-40 sm:h-40 bg-neutral-950 overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover block"
            />
          </div>

          <div className="mt-5 space-y-0.5">
            {project.headings.map((line, idx) => (
              <p
                key={idx}
                className="font-display italic text-[1.2rem] leading-[1.2] text-white text-balance"
              >
                {line}
              </p>
            ))}
          </div>

          <p className="mt-2 text-[0.82rem] font-light text-white/55">
            Choose music service
          </p>
        </div>

        <div className="mt-6 divide-y divide-white/12 border-t border-b border-white/12">
          {platforms.map((platform) => (
            <div
              key={platform.key}
              className="flex items-center justify-between gap-4 py-3.5"
            >
              <div className="flex items-center gap-3 min-w-0">
                <PlatformIcon platform={platform.key} />
                <span className="text-[0.95rem] font-light text-white truncate">
                  {platform.name}
                </span>
              </div>

              <a
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 whitespace-nowrap border border-white/35 px-4 py-1.5 text-[0.82rem] font-normal tracking-[0.02em] text-white hover:bg-white hover:text-black transition-colors duration-150 focus-visible:outline-1 focus-visible:outline-white focus-visible:outline-offset-2"
              >
                Listen
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
