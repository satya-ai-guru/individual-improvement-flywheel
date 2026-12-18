import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ALL_CHAPTERS, PARTS } from '../data/chapters';
import { useFlywheel } from '../context/FlywheelContext';
import type { PersonaTrack } from '../data/types';

interface Props {
  activeSlug: string | null;
  mobileOpen: boolean;
  onSelectChapter: (slug: string) => void;
}

const PERSONA_CHIPS: { id: PersonaTrack; label: string }[] = [
  { id: 'all', label: 'All Tracks' },
  { id: 'student', label: 'Student' },
  { id: 'leader', label: 'Leader' },
  { id: 'founder', label: 'Founder' },
  { id: 'educator', label: 'Educator' },
];

export const SidebarNav: React.FC<Props> = ({ activeSlug, mobileOpen, onSelectChapter }) => {
  const { state, updateState } = useFlywheel();
  const pct = Math.round((state.completedChapters.length / ALL_CHAPTERS.length) * 100);

  return (
    <aside className={`sidebar-rail ${mobileOpen ? 'open' : ''}`} aria-label="Book syllabus navigation">
      <div className="sidebar-progress-box">
        <div className="progress-row">
          <span>Reading Progress</span>
          <span style={{ fontFamily: 'var(--font-mono)' }}>
            {state.completedChapters.length}/{ALL_CHAPTERS.length} ({pct}%)
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="persona-picker">
        <p className="sidebar-label">Reader Lens</p>
        <div className="persona-grid">
          {PERSONA_CHIPS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`persona-btn ${state.persona === p.id ? 'active' : ''}`}
              onClick={() => updateState('persona', p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <nav>
        {PARTS.map((part) => (
          <div className="nav-part-group" key={part.id}>
            <div className="nav-part-heading">
              {part.label} · {part.title}
            </div>
            {part.slugs.map((slug) => {
              const ch = ALL_CHAPTERS.find((c) => c.slug === slug);
              if (!ch) return null;
              const isDone = state.completedChapters.includes(slug);
              return (
                <button
                  key={slug}
                  type="button"
                  className={`nav-chapter-btn ${activeSlug === slug ? 'active' : ''}`}
                  onClick={() => onSelectChapter(slug)}
                >
                  <span style={{ display: 'flex', gap: 6 }}>
                    <span className="nav-ch-num">{String(ch.index).padStart(2, '0')}</span>
                    <span>{ch.title}</span>
                  </span>
                  {isDone && <CheckCircle2 size={14} className="nav-ch-done" />}
                </button>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
};
