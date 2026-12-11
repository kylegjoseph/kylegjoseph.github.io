import { SITE_META } from '../data/projects';

interface FooterProps {
  showBackButton?: boolean;
  onBack?: () => void;
}

export function Footer({ showBackButton = false, onBack }: FooterProps) {
  const handleBackClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onBack?.();
  };

  const instagramLink = (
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
  );

  if (showBackButton) {
    return (
      <footer className="w-full bg-black mt-auto">
        <div className="max-w-[1600px] mx-auto px-[6vw] md:px-[3vw] py-10 md:py-14 grid grid-cols-3 items-center">
          <div aria-hidden="true" />
          <div className="flex justify-center">
            <a
              href="/"
              onClick={handleBackClick}
              className="inline-flex items-center justify-center whitespace-nowrap border border-white/35 px-7 py-2.5 text-[0.9rem] font-light tracking-[0.03em] text-white hover:bg-white hover:text-black transition-colors duration-150 focus-visible:outline-1 focus-visible:outline-white focus-visible:outline-offset-4"
            >
              Back
            </a>
          </div>
          <div className="flex justify-end">{instagramLink}</div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="w-full bg-black mt-auto">
      <div className="max-w-[1600px] mx-auto px-[6vw] md:px-[3vw] py-10 md:py-14 flex items-center justify-center md:justify-end">
        {instagramLink}
      </div>
    </footer>
  );
}
