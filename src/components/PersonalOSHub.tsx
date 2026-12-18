import React from 'react';
import { Download, FolderArchive, RotateCcw, CheckCircle2, ArrowRight } from 'lucide-react';
import { useFlywheel } from '../context/FlywheelContext';
import { ALL_CHAPTERS } from '../data/chapters';
import { exportFullPlaybookMarkdown, downloadTextFile } from '../utils/exporters';
import { AuthorSection } from './AuthorSection';

interface Props {
  onNavigateChapter: (slug: string) => void;
}

export const PersonalOSHub: React.FC<Props> = ({ onNavigateChapter }) => {
  const { state, savedCount, resetAll } = useFlywheel();
  const level = Math.max(1, state.maturityChecks.filter(Boolean).length);
  const netSaved = state.agentRoi.baselineMin - (state.agentRoi.setupMin + state.agentRoi.reviewMin);
  const aiEff = state.unitEcon.stress2x ? state.unitEcon.aiCost * 2 : state.unitEcon.aiCost;
  const contrib = state.unitEcon.price - aiEff - state.unitEcon.supportCost;

  return (
    <div className="editorial-column">
      <div className="chapter-header">
        <div className="kicker">Unified Command Center</div>
        <h1 className="chapter-title">My Personal Operating System</h1>
        <p className="chapter-subtitle">
          Every intention, diagnostic, question ladder, learning plan, agent contract, and commitment you enter across all 11 sections automatically collects here—stored privately in your browser.
        </p>
        <div className="homework-actions">
          <button type="button" className="btn btn-primary" onClick={() => exportFullPlaybookMarkdown(state)} id="os-export-playbook">
            <Download size={16} /> Export Full Playbook (.md)
          </button>
          <a href="./downloads/personal-os-starter-vault.zip" download className="btn btn-sage">
            <FolderArchive size={16} /> Download 7-Folder Starter Vault (.zip)
          </a>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => downloadTextFile('flywheel-os-backup.json', JSON.stringify(state, null, 2), 'application/json')}
          >
            Save JSON Backup
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              if (window.confirm('Reset all locally saved canvases and progress?')) resetAll();
            }}
          >
            <RotateCcw size={15} /> Reset Workspace
          </button>
        </div>
      </div>

      <div className="metric-strip">
        <div className="metric-tile">
          <div className="metric-tile-label">Chapters Completed</div>
          <div className="metric-tile-val">
            {state.completedChapters.length} / {ALL_CHAPTERS.length}
          </div>
          <div className="metric-tile-sub">Track: {state.persona}</div>
        </div>
        <div className="metric-tile">
          <div className="metric-tile-label">Active Canvases Saved</div>
          <div className="metric-tile-val">{savedCount} / 11</div>
          <div className="metric-tile-sub">Auto-saved locally</div>
        </div>
        <div className="metric-tile">
          <div className="metric-tile-label">90-Day Roadmap Progress</div>
          <div className="metric-tile-val">{state.weeklyChecks.filter(Boolean).length} / 12</div>
          <div className="metric-tile-sub">weeks checked off</div>
        </div>
      </div>

      <section className="prose-section">
        <h2 className="prose-h2">Seven-Collection Snapshot</h2>
        <div className="editorial-table-wrap">
          <div className="editorial-table-scroll">
            <table className="editorial-table">
              <thead>
                <tr>
                  <th>Collection</th>
                  <th>Current Saved Data</th>
                  <th>Edit</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>01 · Direction</strong></td>
                  <td>
                    <div><strong>Day-0 Intention:</strong> {state.openingIntention || 'Not recorded yet'}</div>
                    <div><strong>90-Day Outcome:</strong> {state.osCharter.ninetyDayOutcome || 'Not set yet'}</div>
                  </td>
                  <td>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigateChapter('chapter-09')}>
                      Ch. 9 <ArrowRight size={13} />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td><strong>02 · Learning</strong></td>
                  <td>
                    <div><strong>Baseline Level:</strong> Level {level}/5 ({state.maturityDomain})</div>
                    <div><strong>Target Skill:</strong> {state.learningCapability || 'Not set yet'}</div>
                  </td>
                  <td>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigateChapter('chapter-03')}>
                      Ch. 3 <ArrowRight size={13} />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td><strong>03 · Projects</strong></td>
                  <td>
                    <div><strong>Agency Outcome:</strong> {state.outcomeSpec.outcome || 'Not set yet'}</div>
                    <div><strong>Kanban Cards:</strong> {state.kanban.length} active items</div>
                  </td>
                  <td>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigateChapter('chapter-05')}>
                      Ch. 5 <ArrowRight size={13} />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td><strong>04 · Decisions &amp; Value</strong></td>
                  <td>
                    <div><strong>Founder Unit Contrib:</strong> ${contrib}/cust · {state.discoveryLogs.length} human interviews logged</div>
                  </td>
                  <td>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigateChapter('chapter-08')}>
                      Ch. 8 <ArrowRight size={13} />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td><strong>05 · Reflection</strong></td>
                  <td>
                    <div><strong>Lesson Cards:</strong> {state.lessons.length} · <strong>Trigger:</strong> When {state.ifThenCue}, I will {state.ifThenAction}.</div>
                  </td>
                  <td>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigateChapter('chapter-04')}>
                      Ch. 4 <ArrowRight size={13} />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td><strong>06 · AI Workflows</strong></td>
                  <td>
                    <div><strong>Starter Role:</strong> {state.agentContract.roleName} · <strong>Net Saved:</strong> {netSaved} min/run ({state.agentSafetyChecks.filter(Boolean).length}/5 safety gates)</div>
                  </td>
                  <td>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigateChapter('chapter-06')}>
                      Ch. 6 <ArrowRight size={13} />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td><strong>07 · Commitment</strong></td>
                  <td>
                    <div>
                      <strong>Signed:</strong> {state.commitment.signature || 'Unsigned'} · <strong>Partner:</strong> {state.commitment.partnerName || 'Not invited yet'}
                    </div>
                  </td>
                  <td>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigateChapter('conclusion')}>
                      Launch <ArrowRight size={13} />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="prose-section">
        <h2 className="prose-h2">All 11 Downloadable Chapter Homework Packs</h2>
        <div className="form-grid">
          {ALL_CHAPTERS.map((c) => {
            const done = state.completedChapters.includes(c.slug);
            return (
              <div className="research-card" key={c.slug} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <div>
                  <div className="research-cite" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {done && <CheckCircle2 size={14} color="var(--sage)" />}
                    {c.label}: {c.title}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>{c.homework.duration}</div>
                </div>
                <a href={c.homework.downloadFile} download className="btn btn-secondary btn-sm">
                  <Download size={13} /> .md
                </a>
              </div>
            );
          })}
        </div>
      </section>

      <AuthorSection compact />
    </div>
  );
};
