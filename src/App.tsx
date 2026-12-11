import { useCallback, useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProjectDetail } from './components/ProjectDetail';
import { StudioPage } from './components/StudioPage';
import { WorkGrid } from './components/WorkGrid';
import { SITE_META, findProjectByPath } from './data/projects';

function normalizePath(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  const navigate = useCallback((to: string) => {
    const next = normalizePath(to);
    if (next !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', next);
    }
    setCurrentPath(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const activeProject = currentPath.startsWith('/work/')
    ? findProjectByPath(currentPath)
    : undefined;

  useEffect(() => {
    if (activeProject) {
      document.title = `${activeProject.title} — ${SITE_META.name}`;
    } else if (currentPath === '/about') {
      document.title = `About — ${SITE_META.name}`;
    } else if (currentPath === '/studio') {
      document.title = `Studio — ${SITE_META.name}`;
    } else {
      document.title = SITE_META.name;
    }
  }, [currentPath, activeProject]);

  const renderPage = () => {
    if (currentPath === '/about') {
      return <AboutPage />;
    }
    if (currentPath === '/studio') {
      return <StudioPage />;
    }
    if (activeProject) {
      return <ProjectDetail project={activeProject} onNavigate={navigate} />;
    }
    return <WorkGrid onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Header currentPath={currentPath} onNavigate={navigate} />
      <main id="page" className="flex-1 w-full">
        {renderPage()}
      </main>
      <Footer
        showBackButton={Boolean(activeProject)}
        onBack={() => navigate('/')}
      />
    </div>
  );
}
