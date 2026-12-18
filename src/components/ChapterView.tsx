import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Copy, Check, ExternalLink } from 'lucide-react';
import type { ChapterData } from '../data/types';
import { ALL_CHAPTERS } from '../data/chapters';
import { useFlywheel } from '../context/FlywheelContext';
import { DiagramRenderer } from './DiagramRenderer';
import { InteractiveLabs } from './InteractiveLabs';
import { HomeworkCard } from './HomeworkCard';
import { AuthorSection } from './AuthorSection';

interface Props {
  chapter: ChapterData;
  onNavigateChapter: (slug: string) => void;
}

export const ChapterView: React.FC<Props> = ({ chapter, onNavigateChapter }) => {
  const { state, toggleChapterComplete } = useFlywheel();
  const [promptCopied, setPromptCopied] = useState(false);

  const isDone = state.completedChapters.includes(chapter.slug);
  const prevChapter = chapter.index > 0 ? ALL_CHAPTERS[chapter.index - 1] : null;
  const nextChapter = chapter.index < ALL_CHAPTERS.length - 1 ? ALL_CHAPTERS[chapter.index + 1] : null;

  const copyPrompt = () => {
    if (!chapter.reusablePrompt) return;
    navigator.clipboard?.writeText(chapter.reusablePrompt.template);
    setPromptCopied(true);
    setTimeout(() => setPromptCopied(false), 1800);
  };

  return (
    <article className="editorial-column" id={`chapter-view-${chapter.slug}`}>
      {/* Header */}
      <header className="chapter-header">
        <div className="chapter-meta-bar">
          <span className="part-tag">{chapter.partTitle}</span>
          <span>·</span>
          <span>{chapter.label}</span>
          <span>·</span>
          <span>{chapter.readingMinutes} min read</span>
          <span>·</span>
          <span>Flywheel: {chapter.flywheelStages.join(' · ')}</span>
        </div>

        <h1 className="chapter-title">{chapter.title}</h1>
        <p className="chapter-subtitle">{chapter.subtitle}</p>

        <blockquote className="epigraph-block">
          <p className="epigraph-quote">“{chapter.epigraph.text}”</p>
          <footer className="epigraph-attr">
            — {chapter.epigraph.attribution}
            {chapter.epigraph.context ? ` · ${chapter.epigraph.context}` : ''}
          </footer>
        </blockquote>

        <figure className="chapter-hero-figure">
          <img src={chapter.heroImage} alt={`${chapter.title} — editorial artwork`} />
          <figcaption className="artwork-caption">{chapter.heroCaption}</figcaption>
        </figure>

        <div className="key-takeaways-box">
          <h2>What You Will Master &amp; Build Here</h2>
          <ul>
            {chapter.summaryBullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </header>

      {/* Lead-In */}
      <section className="prose-section">
        <h2 className="prose-h2">{chapter.leadIn.heading}</h2>
        {chapter.leadIn.paragraphs.map((p, i) => (
          <p className="prose-p" key={i}>
            {p}
          </p>
        ))}
      </section>

      {/* Numbered Sections */}
      {chapter.sections.map((sec) => {
        const showPersonaHighlight =
          sec.personaHighlight && (state.persona === 'all' || state.persona === sec.personaHighlight.track);

        return (
          <section className="prose-section" key={sec.id} id={sec.id}>
            <h2 className="prose-h2">
              {sec.number && <span className="section-num">{sec.number}</span>}
              <span>{sec.heading}</span>
            </h2>

            {sec.paragraphs.map((p, i) => (
              <p className="prose-p" key={i}>
                {p}
              </p>
            ))}

            {sec.bullets && (
              <ul className="prose-bullets">
                {sec.bullets.map((b) => (
                  <li key={b.lead}>
                    <strong>{b.lead}</strong> {b.text}
                  </li>
                ))}
              </ul>
            )}

            {sec.dialogue && (
              <div className="dialogue-box">
                <div className="dialogue-context">{sec.dialogue.context}</div>
                {sec.dialogue.lines.map((line, i) => (
                  <div className="dialogue-line" key={i}>
                    <div className="dialogue-speaker">{line.speaker}</div>
                    <div>“{line.text}”</div>
                  </div>
                ))}
              </div>
            )}

            {sec.table && (
              <div className="editorial-table-wrap">
                <div className="editorial-table-caption">{sec.table.caption}</div>
                <div className="editorial-table-scroll">
                  <table className="editorial-table">
                    <thead>
                      <tr>
                        {sec.table.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>{cIdx === 0 ? <strong>{cell}</strong> : cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {sec.diagramId && (
              <DiagramRenderer diagramId={sec.diagramId} onNavigateChapter={onNavigateChapter} />
            )}

            {sec.callout && (
              <aside className={`editorial-callout tone-${sec.callout.tone || 'navy'}`}>
                <div className="callout-label">{sec.callout.label}</div>
                <div className="callout-title">{sec.callout.title}</div>
                <p className="callout-body">{sec.callout.body}</p>
              </aside>
            )}

            {showPersonaHighlight && sec.personaHighlight && (
              <div className="persona-note">
                <strong>{sec.personaHighlight.label}</strong>
                <span>{sec.personaHighlight.text}</span>
              </div>
            )}

            {sec.pullQuote && (
              <blockquote className="pull-quote">
                <p>“{sec.pullQuote.text}”</p>
                <cite>— {sec.pullQuote.attribution}</cite>
              </blockquote>
            )}
          </section>
        );
      })}

      {/* Reusable AI Prompt */}
      {chapter.reusablePrompt && (
        <section className="prompt-card" aria-label="Reusable AI Prompt">
          <div className="prompt-card-head">
            <div>
              <div className="kicker" style={{ color: '#f5c798', marginBottom: 2 }}>
                Reusable AI Prompt Template
              </div>
              <h3>{chapter.reusablePrompt.title}</h3>
              <p className="prompt-card-purpose">{chapter.reusablePrompt.purpose}</p>
            </div>
            <button type="button" className="btn btn-ochre btn-sm" onClick={copyPrompt}>
              {promptCopied ? <Check size={14} /> : <Copy size={14} />} {promptCopied ? 'Copied!' : 'Copy Prompt'}
            </button>
          </div>
          <pre className="prompt-code">{chapter.reusablePrompt.template}</pre>
        </section>
      )}

      {/* Tailor-Made Live Interactive Lab */}
      <section className="lab-shell" id={`lab-${chapter.slug}`} aria-label="Live Interactive Lab">
        <div className="lab-kicker">Interactive Practice Studio · Auto-Saves to Personal OS</div>
        <h2 className="lab-title">{chapter.labTitle}</h2>
        <p className="lab-subtitle">{chapter.labSubtitle}</p>
        <InteractiveLabs labId={chapter.labId} />
      </section>

      {/* Downloadable Homework Pack */}
      <HomeworkCard chapter={chapter} />

      {/* Closing Reflection */}
      <section className="prose-section">
        <h2 className="prose-h2">{chapter.closing.heading}</h2>
        {chapter.closing.paragraphs.map((p, i) => (
          <p className="prose-p" key={i}>
            {p}
          </p>
        ))}
        {chapter.closing.nextBridge && (
          <p className="prose-p" style={{ fontStyle: 'italic', color: 'var(--ink-secondary)' }}>
            {chapter.closing.nextBridge}
          </p>
        )}
      </section>

      {/* Verified Research & Practice Foundations */}
      <section className="research-section" aria-label="Research and Practice Foundations">
        <div className="kicker" style={{ marginBottom: 6 }}>
          Verified Evidence Base
        </div>
        <h2 className="prose-h2" style={{ fontSize: 22 }}>
          Research &amp; Practice Foundations
        </h2>
        {chapter.research.map((r) => (
          <div className="research-card" key={r.citation}>
            <div className="research-cite">{r.citation}</div>
            <p className="research-finding">
              <strong>Finding:</strong> {r.finding}
            </p>
            <p className="research-finding" style={{ marginBottom: 0 }}>
              <strong>How this chapter applies it:</strong> {r.implication}{' '}
              {r.doiOrUrl && (
                <a href={r.doiOrUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  Source <ExternalLink size={12} />
                </a>
              )}
            </p>
          </div>
        ))}
      </section>

      {/* Chapter Completion & Pager */}
      <nav className="chapter-pager" aria-label="Chapter navigation">
        <div>
          {prevChapter && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigateChapter(prevChapter.slug)}>
              <ArrowLeft size={15} /> {prevChapter.label}
            </button>
          )}
        </div>
        <button
          type="button"
          className={`btn btn-sm ${isDone ? 'btn-sage' : 'btn-ghost'}`}
          onClick={() => toggleChapterComplete(chapter.slug)}
          id={`mark-complete-${chapter.slug}`}
        >
          {isDone ? <CheckCircle2 size={15} /> : <Circle size={15} />}{' '}
          {isDone ? 'Chapter Completed' : 'Mark Chapter Complete'}
        </button>
        <div>
          {nextChapter && (
            <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigateChapter(nextChapter.slug)}>
              {nextChapter.label}: {nextChapter.title.split(' ').slice(0, 3).join(' ')}… <ArrowRight size={15} />
            </button>
          )}
        </div>
      </nav>

      {/* Compact Author Bio Footer on Every Chapter */}
      <AuthorSection compact />
    </article>
  );
};
