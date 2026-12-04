import { SITE_META } from '../data/projects';

export function Footer() {
  return (
    <footer className="w-full bg-black mt-auto">
      <div className="max-w-[1600px] mx-auto px-[6vw] md:px-[3vw] py-10 md:py-14 flex items-center justify-center md:justify-end">
        <a
          href={SITE_META.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="inline-flex items-center justify-center w-11 h-11 text-white hover:opacity-65 transition-opacity duration-150 focus-visible:outline-1 focus-visible:outline-white focus-visible:outline-offset-2"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-6 h-6"
            aria-hidden="true"
          >
            <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5" />
            <circle cx="12" cy="12" r="4.25" />
            <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
