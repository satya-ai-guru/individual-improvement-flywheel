import React from 'react';
import { BookOpen, Compass, Download, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ALL_CHAPTERS, AUTHOR_PROFILE, PARTS } from '../data/chapters';
import { useFlywheel } from '../context/FlywheelContext';
import { DiagramRenderer } from './DiagramRenderer';
import { AuthorSection } from './AuthorSection';

interface Props {
  onNavigateChapter: (slug: string) => void;
  onOpenOS: () => void;
}

export const LandingPage: React.FC<Props> = ({ onNavigateChapter, onOpenOS }) => {
  const { state, updateState } = useFlywheel();

  return (
    <main className="landing-stage" id="main-content">
      {/* Editorial Hero */}
      <section className="hero-editorial">
        <div>
          <p className="kicker">Book One · Self-Improving Systems Series</p>
          <h1 className="hero-title">The Compounding Human</h1>
          <p className="hero-subtitle">Designing the Feedback Loops That Turn Experience into Mastery and Value</p>
          <p className="hero-lead">
            An interactive book, evidence-backed skill studio, and 90-day Personal Operating System built around the Individual Improvement Flywheel. Explore all 11 rewritten chapters, interactive system flows, live skill labs, and downloadable habit assignments—crafted to compound your judgment without surrendering your humanity.
          </p>
          <div className="hero-cta-row">
            <button type="button" className="btn btn-primary" onClick={() => onNavigateChapter('preface')} id="cta-start-reading">
              <BookOpen size={17} /> Start Reading · Preface
            </button>
            <button type="button" className="btn btn-ochre" onClick={() => onNavigateChapter('chapter-01')} id="cta-maturity-diag">
              <Compass size={17} /> Run Ch. 1 Maturity Audit
            </button>
            <button type="button" className="btn btn-secondary" onClick={onOpenOS} id="cta-open-os">
              <Download size={16} /> My Personal OS &amp; Downloads
            </button>
          </div>
          <div className="hero-byline">
            <span>
              By <strong>{AUTHOR_PROFILE.name}</strong> ·{' '}
              <a href={`mailto:${AUTHOR_PROFILE.email}`}>{AUTHOR_PROFILE.email}</a>
            </span>
            <span>11 Interactive Chapters · 12 Diagrams · 11 Homework Packs</span>
          </div>
        </div>

        <figure className="hero-cover-showcase" style={{ margin: 0 }}>
          <img
            src="./images/book-cover.jpg"
            alt="Hardcover book cover for The Compounding Human: Designing the Feedback Loops That Turn Experience into Mastery and Value by Satya Gunampalli"
            className="hero-book-cover-img"
          />
          <figcaption className="artwork-caption" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginTop: 12 }}>
            <span>Hardcover Edition · Book One</span>
            <a href="./images/book-cover-print.png" download="The-Compounding-Human-Book-Cover.png" style={{ fontStyle: 'normal', fontWeight: 600, fontSize: 12.5 }}>
              Download Print Cover (PNG)
            </a>
          </figcaption>
        </figure>
      </section>

      {/* Interactive 9-Stage Flywheel */}
      <section className="landing-section">
        <div className="section-header-row">
          <div>
            <p className="kicker">The Central Operating Model</p>
            <h2 className="section-heading">Explore Every Stage of the Flywheel</h2>
            <p className="section-sub">
              Click any of the nine stages below to see its guiding question, tangible output, and jump straight into the chapter that develops it.
            </p>
          </div>
        </div>
        <DiagramRenderer diagramId="master-flywheel" onNavigateChapter={onNavigateChapter} />
      </section>

      {/* Reader Track Selector */}
      <section className="landing-section">
        <div className="section-header-row">
          <div>
            <p className="kicker">Personalize Your Reading Lens</p>
            <h2 className="section-heading">Choose Who You Are Building For</h2>
            <p className="section-sub">
              Selecting a lens highlights companion callouts and practical examples tailored to your stage of life across every chapter.
            </p>
          </div>
        </div>
        <div className="form-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          {[
            { id: 'student' as const, title: 'Students & Early-Career', guide: 'Arjun’s Track', desc: 'Active learning craft, proof-of-skill projects, and clean accountability.' },
            { id: 'leader' as const, title: 'Professionals & Leaders', guide: 'Maya’s Track', desc: 'Career reinvention, AI workflow contracts, decision briefs, and team trust.' },
            { id: 'founder' as const, title: 'Builders & Founders', guide: 'Daniel’s Track', desc: 'Customer discovery, scientific stage-gates, and honest AI unit economics.' },
            { id: 'educator' as const, title: 'Educators, Parents & Mentors', guide: 'Enabling Track', desc: 'Cultivating independent thinkers, guardrailed tutoring, and supportive autonomy.' },
          ].map((t) => {
            const active = state.persona === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => updateState('persona', active ? 'all' : t.id)}
                className="syllabus-part-card"
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  borderColor: active ? 'var(--navy)' : undefined,
                  background: active ? 'var(--navy-soft)' : undefined,
                }}
              >
                <div className="kicker" style={{ marginBottom: 4 }}>
                  {t.guide} {active ? '· ACTIVE' : ''}
                </div>
                <h3 style={{ fontSize: 19, margin: '0 0 6px' }}>{t.title}</h3>
                <p className="syllabus-part-desc" style={{ margin: 0 }}>
                  {t.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Complete 3-Part Interactive Syllabus */}
      <section className="landing-section" id="syllabus">
        <div className="section-header-row">
          <div>
            <p className="kicker">Complete Interactive Table of Contents</p>
            <h2 className="section-heading">Three Parts · Nine Chapters · One Launchpad</h2>
            <p className="section-sub">
              Every chapter pairs concise, research-verified prose with bespoke artwork, interactive flows, a live skill lab, and a downloadable homework pack.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigateChapter('preface')}>
              Read Preface
            </button>
            <button type="button" className="btn btn-ochre btn-sm" onClick={() => onNavigateChapter('conclusion')}>
              Jump to 15-Min Launchpad <ArrowRight size={14} />
            </button>
          </div>
        </div>

        <div className="syllabus-grid">
          {PARTS.filter((p) => p.id.startsWith('part-')).map((part) => (
            <div className="syllabus-part-card" key={part.id}>
              <div className="kicker" style={{ marginBottom: 2 }}>
                {part.label}
              </div>
              <h3>{part.title}</h3>
              <p className="syllabus-part-desc">{'description' in part ? part.description : ''}</p>
              <ul className="syllabus-chapter-list">
                {part.slugs.map((slug) => {
                  const ch = ALL_CHAPTERS.find((c) => c.slug === slug);
                  if (!ch) return null;
                  const done = state.completedChapters.includes(slug);
                  return (
                    <li key={slug}>
                      <button type="button" className="syllabus-chapter-item" onClick={() => onNavigateChapter(slug)}>
                        <span className="syllabus-ch-meta">
                          <span>
                            {ch.label} · {ch.readingMinutes} min
                          </span>
                          {done && <CheckCircle2 size={14} color="var(--sage)" />}
                        </span>
                        <span className="syllabus-ch-title">{ch.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Author Bio Band */}
      <AuthorSection />
    </main>
  );
};
