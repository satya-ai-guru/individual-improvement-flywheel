import React from 'react';
import { Menu, X, Layers, Home } from 'lucide-react';
import { AUTHOR_PROFILE } from '../data/chapters';
import { useFlywheel } from '../context/FlywheelContext';

interface Props {
  view: 'home' | 'chapter' | 'os';
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onGoHome: () => void;
  onOpenOS: () => void;
}

export const Header: React.FC<Props> = ({
  view,
  mobileMenuOpen,
  onToggleMobileMenu,
  onGoHome,
  onOpenOS,
}) => {
  const { savedCount } = useFlywheel();

  return (
    <header className="site-header">
      <div className="header-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {view !== 'home' && (
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={onToggleMobileMenu}
              aria-label="Toggle chapter menu"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />} Chapters
            </button>
          )}
          <button type="button" className="brand-btn" onClick={onGoHome} id="brand-home-btn">
            <span className="brand-monogram" aria-hidden="true">
              IF
            </span>
            <span className="brand-meta">
              <span className="brand-title">The Individual Improvement Flywheel</span>
              <span className="brand-sub">Interactive Book &amp; 90-Day Personal OS</span>
            </span>
          </button>
        </div>

        <a href="#about-author" className="header-author-strip" title={`Contact ${AUTHOR_PROFILE.name}`}>
          <img src={AUTHOR_PROFILE.photo} alt={AUTHOR_PROFILE.name} />
          <span>
            <strong>{AUTHOR_PROFILE.name}</strong> · {AUTHOR_PROFILE.email}
          </span>
        </a>

        <div className="header-actions">
          {view !== 'home' && (
            <button type="button" className="btn btn-ghost btn-sm header-cover-btn" onClick={onGoHome}>
              <Home size={14} /> Cover
            </button>
          )}
          <button
            type="button"
            className={`btn btn-sm ${view === 'os' ? 'btn-ochre' : 'btn-primary'}`}
            onClick={onOpenOS}
            id="header-personal-os-btn"
          >
            <Layers size={14} /> <span className="os-btn-label">My Personal OS</span>
            {savedCount > 0 && <span className="count-chip">{savedCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
};
