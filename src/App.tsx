import React, { useEffect, useState } from 'react';
import { FlywheelProvider } from './context/FlywheelContext';
import { CHAPTER_BY_SLUG, AUTHOR_PROFILE } from './data/chapters';
import { Header } from './components/Header';
import { SidebarNav } from './components/SidebarNav';
import { LandingPage } from './components/LandingPage';
import { ChapterView } from './components/ChapterView';
import { PersonalOSHub } from './components/PersonalOSHub';

type RouteState = { view: 'home' } | { view: 'os' } | { view: 'chapter'; slug: string };

function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw || raw === 'home') return { view: 'home' };
  if (raw === 'personal-os') return { view: 'os' };
  if (CHAPTER_BY_SLUG[raw]) return { view: 'chapter', slug: raw };
  return { view: 'home' };
}

const AppShell: React.FC = () => {
  const [route, setRoute] = useState<RouteState>(parseHash);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (route.view === 'home') {
      document.title = 'The Individual Improvement Flywheel — Interactive Book & Personal OS by Satya Gunampalli';
    } else if (route.view === 'os') {
      document.title = 'My Personal OS — The Individual Improvement Flywheel';
    } else {
      const ch = CHAPTER_BY_SLUG[route.slug];
      document.title = `${ch.label}: ${ch.title} — The Individual Improvement Flywheel`;
    }
  }, [route]);

  const navigateChapter = (slug: string) => {
    window.location.hash = `#/${slug}`;
  };
  const goHome = () => {
    window.location.hash = '#/home';
  };
  const openOS = () => {
    window.location.hash = '#/personal-os';
  };

  return (
    <div>
      <Header
        view={route.view}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
        onGoHome={goHome}
        onOpenOS={openOS}
      />

      {route.view === 'home' ? (
        <LandingPage onNavigateChapter={navigateChapter} onOpenOS={openOS} />
      ) : (
        <div className="book-shell">
          <SidebarNav
            activeSlug={route.view === 'chapter' ? route.slug : null}
            mobileOpen={mobileMenuOpen}
            onSelectChapter={navigateChapter}
          />
          <main className="main-stage" id="main-content">
            {route.view === 'os' ? (
              <PersonalOSHub onNavigateChapter={navigateChapter} />
            ) : (
              <ChapterView
                chapter={CHAPTER_BY_SLUG[route.slug]}
                onNavigateChapter={navigateChapter}
              />
            )}
          </main>
        </div>
      )}

      <footer className="site-footer">
        <strong>The Individual Improvement Flywheel</strong> · Book One of the Self-Improving Systems Series · Written by{' '}
        <strong>{AUTHOR_PROFILE.name}</strong> (
        <a href={`mailto:${AUTHOR_PROFILE.email}`}>{AUTHOR_PROFILE.email}</a>) ·{' '}
        <a href={AUTHOR_PROFILE.profileUrl} target="_blank" rel="noreferrer">
          satya-ai-guru.github.io/profile
        </a>
      </footer>
    </div>
  );
};

export function App() {
  return (
    <FlywheelProvider>
      <AppShell />
    </FlywheelProvider>
  );
}

export default App;
