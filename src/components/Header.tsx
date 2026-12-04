import { useEffect, useState } from 'react';
import { SITE_META } from '../data/projects';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isWorkActive =
    currentPath === '/' ||
    currentPath === '/work' ||
    currentPath.startsWith('/work/');
  const isAboutActive = currentPath === '/about';

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="relative z-40 w-full bg-black border-t border-white">
      <div className="max-w-[1600px] mx-auto px-[6vw] md:px-[3vw] py-6 md:py-9 flex items-center justify-between gap-8">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display font-normal text-white leading-none tracking-normal whitespace-nowrap shrink-0 text-[clamp(1.65rem,3vw,3.1rem)] hover:opacity-85 transition-opacity duration-150 focus-visible:outline-1 focus-visible:outline-white focus-visible:outline-offset-4"
        >
          {SITE_META.name}
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-6 text-[0.95rem] font-light text-white"
        >
          <a
            href="/"
            aria-current={isWorkActive ? 'page' : undefined}
            onClick={(e) => handleLinkClick(e, '/')}
            className={`whitespace-nowrap shrink-0 py-1 transition-opacity duration-150 hover:opacity-75 focus-visible:outline-1 focus-visible:outline-white focus-visible:outline-offset-4 ${
              isWorkActive
                ? 'underline underline-offset-[5px] decoration-1 decoration-white'
                : ''
            }`}
          >
            Work
          </a>
          <a
            href="/about"
            aria-current={isAboutActive ? 'page' : undefined}
            onClick={(e) => handleLinkClick(e, '/about')}
            className={`whitespace-nowrap shrink-0 py-1 transition-opacity duration-150 hover:opacity-75 focus-visible:outline-1 focus-visible:outline-white focus-visible:outline-offset-4 ${
              isAboutActive
                ? 'underline underline-offset-[5px] decoration-1 decoration-white'
                : ''
            }`}
          >
            About
          </a>
        </nav>

        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden relative z-50 flex flex-col items-center justify-center w-11 h-11 -mr-2 text-white focus-visible:outline-1 focus-visible:outline-white"
        >
          <span
            className={`block w-7 h-[1px] bg-white transition-transform duration-200 ${
              mobileMenuOpen ? 'translate-y-[4px] rotate-45' : '-translate-y-[4px]'
            }`}
          />
          <span
            className={`block w-7 h-[1px] bg-white transition-opacity duration-200 ${
              mobileMenuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block w-7 h-[1px] bg-white transition-transform duration-200 ${
              mobileMenuOpen ? '-translate-y-[4px] -rotate-45' : 'translate-y-[4px]'
            }`}
          />
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col items-center gap-8 font-display text-[2rem] text-white"
          >
            <a
              href="/"
              aria-current={isWorkActive ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, '/')}
              className={`whitespace-nowrap px-4 py-2 ${
                isWorkActive
                  ? 'underline underline-offset-[6px] decoration-1'
                  : ''
              }`}
            >
              Work
            </a>
            <a
              href="/about"
              aria-current={isAboutActive ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, '/about')}
              className={`whitespace-nowrap px-4 py-2 ${
                isAboutActive
                  ? 'underline underline-offset-[6px] decoration-1'
                  : ''
              }`}
            >
              About
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
