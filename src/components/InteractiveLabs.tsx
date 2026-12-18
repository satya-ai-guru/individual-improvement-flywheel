import React, { useState } from 'react';
import { Copy, Check, CalendarPlus, Download, Plus, Trash2, AlertTriangle } from 'lucide-react';
import { useFlywheel } from '../context/FlywheelContext';
import type { PersonaTrack } from '../data/types';
import { downloadIcsEvent, downloadSpacedReviewIcs, exportFullPlaybookMarkdown } from '../utils/exporters';

interface Props {
  labId: string;
}

const PERSONA_OPTIONS: { id: PersonaTrack; label: string; desc: string }[] = [
  { id: 'all', label: 'All Perspectives', desc: 'See balanced examples across all companions' },
  { id: 'student', label: 'Student / Early-Career (Arjun)', desc: 'Learning craft, proof-of-skill projects & interviews' },
  { id: 'leader', label: 'Professional / Leader (Maya)', desc: 'Executive clarity, AI workflows & team alignment' },
  { id: 'founder', label: 'Builder / Founder (Daniel)', desc: 'Discovery, scientific experiments & unit economics' },
  { id: 'educator', label: 'Educator / Parent / Mentor', desc: 'Cultivating autonomy, curiosity & healthy support' },
];

const MATURITY_ITEMS = [
  'I regularly complete assigned work reliably and notice recurring friction points.',
  'In the past 30 days, I defined a specific skill gap, practiced deliberately, and sought candid feedback.',
  'In the past 30 days, I built or tested a small real-world experiment producing an observable artifact.',
  'I direct an AI workflow using clear criteria, verify primary claims, and collaborate with humans on outcomes.',
  'I periodically refine my own Personal OS and actively help a peer or teammate become more capable.',
];

const RUNG_LABELS = [
  'Rung 1 · Descriptive (What is concretely happening?)',
  'Rung 2 · Causal (What structure causes this friction?)',
  'Rung 3 · Counterfactual (What if an assumed rule vanished?)',
  'Rung 4 · Comparative (How does another field solve this?)',
  'Rung 5 · Generative (What cleaner design is possible?)',
  'Rung 6 · Testable (What small test proves whether it works?)',
];

const SAFETY_ITEMS = [
  'Draft-only mode enforced (zero autonomous emails, purchases, or external edits)',
  'Least-privilege read access (only narrow approved folders/files attached)',
  'Kill-switch / pause path confirmed before first live run',
  'Independent verification check defined (never trusting fluent output alone)',
  'Zero confidential workplace secrets or private personal records in prompts/logs',
];

export const InteractiveLabs: React.FC<Props> = ({ labId }) => {
  const { state, updateState } = useFlywheel();
  const [copied, setCopied] = useState(false);
  const [subTab, setSubTab] = useState(0);
  // Local quick-add inputs
  const [newObs, setNewObs] = useState('');
  const [newStory, setNewStory] = useState('');
  const [newQuestion, setNewQuestion] = useState('');
  const [newExp, setNewExp] = useState('');
  const [newCard, setNewCard] = useState('');
  const [discRole, setDiscRole] = useState('');
  const [discPain, setDiscPain] = useState('');
  const [discSignal, setDiscSignal] = useState<'compliment' | 'sample-data' | 'pilot' | 'paid'>('sample-data');
  const [agentNeedAnswers, setAgentNeedAnswers] = useState([false, false, false, false]);
  const [econInternalMode, setEconInternalMode] = useState(false);
  const [hoursSavedWk, setHoursSavedWk] = useState(6);
  const [teamSize, setTeamSize] = useState(5);
  const [maintHrsWk, setMaintHrsWk] = useState(2);

  const copyText = (txt: string) => {
    navigator.clipboard?.writeText(txt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  /* PREFACE LAB */
  if (labId === 'preface-charter') {
    return (
      <div>
        <div className="form-field">
          <label>1. Choose Your Primary Reader Lens (personalizes highlights across chapters)</label>
          <div className="form-grid">
            {PERSONA_OPTIONS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => updateState('persona', p.id)}
                className="checklist-row"
                style={{
                  textAlign: 'left',
                  borderColor: state.persona === p.id ? 'var(--navy)' : undefined,
                  background: state.persona === p.id ? 'var(--navy-soft)' : undefined,
                }}
              >
                <div>
                  <strong style={{ color: 'var(--navy-deep)', display: 'block' }}>{p.label}</strong>
                  <span style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>{p.desc}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="day0-intention">
            2. Your Day-0 Opening Intention (saved locally and shown side-by-side in your Conclusion!)
          </label>
          <textarea
            id="day0-intention"
            className="form-textarea"
            placeholder="Example: Over the next 90 days, I want to build confidence designing reliable AI workflows for my team without losing my engineering rigor."
            value={state.openingIntention}
            onChange={(e) => updateState('openingIntention', e.target.value)}
          />
        </div>
      </div>
    );
  }

  /* CHAPTER 1 LAB */
  if (labId === 'ch01-maturity-lab') {
    const level = Math.max(1, state.maturityChecks.filter(Boolean).length);
    const levelNames = ['Reactive', 'Intentional Learner', 'Independent Builder', 'AI-Augmented Creator', 'Continuously Evolving'];
    return (
      <div>
        <div className="lab-tabs">
          <button type="button" className={`lab-tab ${subTab === 0 ? 'active' : ''}`} onClick={() => setSubTab(0)}>
            1. Evidence-Based Maturity Audit
          </button>
          <button type="button" className={`lab-tab ${subTab === 1 ? 'active' : ''}`} onClick={() => setSubTab(1)}>
            2. Personal Improvement Canvas
          </button>
        </div>

        {subTab === 0 ? (
          <div>
            <div className="form-field">
              <label htmlFor="mat-domain">Domain You Are Assessing Right Now</label>
              <input
                id="mat-domain"
                className="form-input"
                value={state.maturityDomain}
                onChange={(e) => updateState('maturityDomain', e.target.value)}
              />
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginBottom: 10 }}>
              Apply the Evidence Rule: check only statements backed by a real action or artifact from the past 30 days.
            </p>
            {MATURITY_ITEMS.map((item, idx) => (
              <label key={item} className="checklist-row">
                <input
                  type="checkbox"
                  checked={state.maturityChecks[idx]}
                  onChange={() => {
                    const next = [...state.maturityChecks];
                    next[idx] = !next[idx];
                    updateState('maturityChecks', next);
                  }}
                />
                <span>
                  <strong>Level {idx + 1}:</strong> {item}
                </span>
              </label>
            ))}
            <div className="metric-strip">
              <div className="metric-tile">
                <div className="metric-tile-label">Evidence-Backed Starting Level</div>
                <div className="metric-tile-val">Level {level} / 5</div>
                <div className="metric-tile-sub">{levelNames[level - 1]}</div>
              </div>
              <div className="metric-tile" style={{ gridColumn: 'span 2' }}>
                <div className="metric-tile-label">Recommended Next Experiment</div>
                <div style={{ fontSize: 14, color: 'var(--ink-primary)', marginTop: 4 }}>
                  {level < 3
                    ? 'Run one small 7-day observable experiment producing a real artifact you can show a peer.'
                    : level < 5
                      ? 'Document your workflow contract, invite independent critique, and teach one colleague.'
                      : 'Audit your underlying Personal OS quarterly and mentor someone starting Level 1–2.'}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="form-grid">
            {(
              [
                ['capability', 'What capability matters most right now?'],
                ['baseline', 'What concrete evidence describes my Day-0 baseline?'],
                ['blindSpot', 'What is one recurring constraint or blind spot?'],
                ['feedbackSource', 'Who (or what rubric) can provide candid feedback?'],
                ['experiment', 'What small reversible 7-day experiment will I test?'],
                ['evalDate', 'When and how will I evaluate results?'],
              ] as const
            ).map(([k, lbl]) => (
              <div className="form-field" key={k}>
                <label>{lbl}</label>
                <input
                  className="form-input"
                  value={state.improvementCanvas[k]}
                  onChange={(e) =>
                    updateState('improvementCanvas', { ...state.improvementCanvas, [k]: e.target.value })
                  }
                />
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  /* CHAPTER 2 LAB */
  if (labId === 'ch02-explorer-lab') {
    const starredQ = state.questionLadder[state.starredRung] || state.frustration || '[your starred question]';
    const generatedBrief = `Investigate "${starredQ}" so I can decide "${state.researchDecision || '[my upcoming decision]'}". First list 3 competing hypotheses, the evidence needed to distinguish them, and a concise research plan. Prioritize primary sources with dates and limitations. Highlight counterevidence and conclude with the smallest reversible experiment.`;
    return (
      <div>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="exp-friction">One Recurring Friction Worth Investigating</label>
            <input
              id="exp-friction"
              className="form-input"
              placeholder="e.g., Client onboarding drags on for 3 weeks"
              value={state.frustration}
              onChange={(e) => updateState('frustration', e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="exp-decision">Decision This Research Should Enable</label>
            <input
              id="exp-decision"
              className="form-input"
              placeholder="e.g., Which onboarding handoff to redesign first"
              value={state.researchDecision}
              onChange={(e) => updateState('researchDecision', e.target.value)}
            />
          </div>
        </div>
        <div className="form-grid">
          {RUNG_LABELS.map((lbl, idx) => (
            <div className="form-field" key={lbl}>
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>{lbl}</span>
                <button
                  type="button"
                  className="kanban-mini-btn"
                  style={{
                    background: state.starredRung === idx ? 'var(--ochre)' : undefined,
                    color: state.starredRung === idx ? '#fff' : undefined,
                  }}
                  onClick={() => updateState('starredRung', idx)}
                >
                  {state.starredRung === idx ? '★ Starred' : '☆ Star'}
                </button>
              </label>
              <input
                className="form-input"
                value={state.questionLadder[idx]}
                onChange={(e) => {
                  const next = [...state.questionLadder];
                  next[idx] = e.target.value;
                  updateState('questionLadder', next);
                }}
              />
            </div>
          ))}
        </div>
        <div className="prompt-card" style={{ marginTop: 14, marginBottom: 0 }}>
          <div className="prompt-card-head">
            <div>
              <div className="kicker" style={{ color: '#f5c798', marginBottom: 2 }}>
                Generated AI Research Brief
              </div>
              <p className="prompt-card-purpose">Automatically assembled from your starred question</p>
            </div>
            <button type="button" className="btn btn-ochre btn-sm" onClick={() => copyText(generatedBrief)}>
              {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy Brief'}
            </button>
          </div>
          <pre className="prompt-code">{generatedBrief}</pre>
        </div>
      </div>
    );
  }

  /* CHAPTER 3 LAB */
  if (labId === 'ch03-learning-lab') {
    const { urgency, unaidedFuture, highStakesVerify } = state.learningModeScore;
    const learningScore = unaidedFuture + highStakesVerify - urgency;
    const modeRec =
      learningScore >= 4
        ? { mode: 'Learning Mode (Guardrailed AI Tutor)', note: 'Withhold full solutions first; practice retrieval and solve an unassisted transfer case (Bastani et al., 2025).' }
        : learningScore >= 1
          ? { mode: 'Hybrid Mode (Draft + Own-Word Audit)', note: 'Let AI accelerate structure, then close the output and reconstruct key logic from memory.' }
          : { mode: 'Production Mode (Verify & Ship)', note: 'Use AI to accelerate delivery while applying deterministic checks on critical facts.' };

    const tutorPrompt = `Act as my tutor for "${state.learningCapability || '[target capability]'}" (current level: ${state.learningLevel}). Start with a short unassisted baseline task. Do NOT reveal the full answer before I attempt it; give progressive hints only when requested. Ask me to explain why my reasoning works, challenge one assumption, and conclude with a fresh unassisted transfer problem.`;

    return (
      <div>
        <div className="form-grid">
          <div className="form-field">
            <label>Capability You Want to Build</label>
            <input
              className="form-input"
              placeholder="e.g., Diagnosing SQL query bottlenecks"
              value={state.learningCapability}
              onChange={(e) => updateState('learningCapability', e.target.value)}
            />
          </div>
          <div className="form-field">
            <label>Current Starting Level</label>
            <input
              className="form-input"
              value={state.learningLevel}
              onChange={(e) => updateState('learningLevel', e.target.value)}
            />
          </div>
        </div>

        <div className="metric-strip">
          <div className="metric-tile">
            <label className="metric-tile-label">Deadline Urgency ({urgency}/5)</label>
            <input
              type="range"
              min={1}
              max={5}
              value={urgency}
              onChange={(e) => updateState('learningModeScore', { ...state.learningModeScore, urgency: Number(e.target.value) })}
              style={{ width: '100%' }}
            />
          </div>
          <div className="metric-tile">
            <label className="metric-tile-label">Must Perform Unaided Later ({unaidedFuture}/5)</label>
            <input
              type="range"
              min={1}
              max={5}
              value={unaidedFuture}
              onChange={(e) => updateState('learningModeScore', { ...state.learningModeScore, unaidedFuture: Number(e.target.value) })}
              style={{ width: '100%' }}
            />
          </div>
          <div className="metric-tile">
            <label className="metric-tile-label">Need Deep Judgment to Audit AI ({highStakesVerify}/5)</label>
            <input
              type="range"
              min={1}
              max={5}
              value={highStakesVerify}
              onChange={(e) => updateState('learningModeScore', { ...state.learningModeScore, highStakesVerify: Number(e.target.value) })}
              style={{ width: '100%' }}
            />
          </div>
        </div>

        <div className="editorial-callout tone-sage" style={{ marginTop: 10 }}>
          <div className="callout-label">Recommended Mode</div>
          <div className="callout-title">{modeRec.mode}</div>
          <p className="callout-body">{modeRec.note}</p>
        </div>

        <div className="homework-actions" style={{ marginTop: 14 }}>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => copyText(tutorPrompt)}>
            {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Tutor Contract Copied!' : 'Copy Custom AI Tutor Contract'}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => downloadSpacedReviewIcs(state.learningCapability || 'Core Capability', state.osCharter.startDate)}
          >
            <CalendarPlus size={14} /> Export Spaced-Retrieval Calendar (Day +1, +4, +10, +21 .ics)
          </button>
        </div>
      </div>
    );
  }

  /* CHAPTER 4 LAB */
  if (labId === 'ch04-reflection-lab') {
    const addLesson = () => {
      if (!newObs.trim()) return;
      updateState('lessons', [
        {
          id: `ls-${Date.now()}`,
          date: new Date().toISOString().slice(0, 10),
          observation: newObs.trim(),
          story: newStory.trim(),
          question: newQuestion.trim(),
          nextExperiment: newExp.trim(),
        },
        ...state.lessons,
      ]);
      setNewObs('');
      setNewStory('');
      setNewQuestion('');
      setNewExp('');
    };

    return (
      <div>
        <div className="lab-tabs">
          <button type="button" className={`lab-tab ${subTab === 0 ? 'active' : ''}`} onClick={() => setSubTab(0)}>
            1. Fact-vs-Story Reframer &amp; Lesson Log
          </button>
          <button type="button" className={`lab-tab ${subTab === 1 ? 'active' : ''}`} onClick={() => setSubTab(1)}>
            2. Three Reinvention Inventories &amp; If-Then Trigger
          </button>
        </div>

        {subTab === 0 ? (
          <div>
            <div className="form-grid">
              <div className="form-field">
                <label>Camera-Lens Observation (Facts Only)</label>
                <input className="form-input" value={newObs} onChange={(e) => setNewObs(e.target.value)} placeholder="e.g., Two reviewers asked for scope clarity" />
              </div>
              <div className="form-field">
                <label>Automatic Story My Mind Jumped To</label>
                <input className="form-input" value={newStory} onChange={(e) => setNewStory(e.target.value)} placeholder="e.g., They didn’t read my memo" />
              </div>
              <div className="form-field">
                <label>Testable Question Worth Asking</label>
                <input className="form-input" value={newQuestion} onChange={(e) => setNewQuestion(e.target.value)} placeholder="e.g., Was the decision explicit in paragraph one?" />
              </div>
              <div className="form-field">
                <label>One Bounded Change to Test Next</label>
                <input className="form-input" value={newExp} onChange={(e) => setNewExp(e.target.value)} placeholder="e.g., Add a 3-line Decision Header next Tuesday" />
              </div>
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={addLesson}>
              <Plus size={14} /> Save Reusable Lesson Card
            </button>

            {state.lessons.length > 0 && (
              <div style={{ marginTop: 16 }}>
                {state.lessons.map((l) => (
                  <div className="research-card" key={l.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                    <div>
                      <div className="research-cite">
                        {l.date} · Fact: {l.observation}
                      </div>
                      <p className="research-finding">
                        <em>Story reframed:</em> {l.story || '—'} → <strong>Question:</strong> {l.question || '—'} ·{' '}
                        <strong>Next test:</strong> {l.nextExperiment || '—'}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="kanban-mini-btn"
                      aria-label="Delete lesson"
                      onClick={() => updateState('lessons', state.lessons.filter((x) => x.id !== l.id))}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="form-grid">
              <div className="form-field">
                <label>Enduring Strengths (Stay Valuable)</label>
                <textarea
                  className="form-textarea"
                  value={state.reinvention.strengths}
                  onChange={(e) => updateState('reinvention', { ...state.reinvention, strengths: e.target.value })}
                  placeholder="Domain judgment, executive trust, systems debugging..."
                />
              </div>
              <div className="form-field">
                <label>Methods Losing Value (Ready to Automate/Retire)</label>
                <textarea
                  className="form-textarea"
                  value={state.reinvention.retiring}
                  onChange={(e) => updateState('reinvention', { ...state.reinvention, retiring: e.target.value })}
                  placeholder="Manual slide compilation, copy-pasting status rows..."
                />
              </div>
            </div>
            <div className="form-field">
              <label>Emerging Opportunities at the Intersection</label>
              <input
                className="form-input"
                value={state.reinvention.emerging}
                onChange={(e) => updateState('reinvention', { ...state.reinvention, emerging: e.target.value })}
                placeholder="Designing quality gates and AI-assisted decision reviews"
              />
            </div>
            <div className="form-grid">
              <div className="form-field">
                <label>If-Then Cue (When...)</label>
                <input className="form-input" value={state.ifThenCue} onChange={(e) => updateState('ifThenCue', e.target.value)} />
              </div>
              <div className="form-field">
                <label>Planned Response (I will...)</label>
                <input className="form-input" value={state.ifThenAction} onChange={(e) => updateState('ifThenAction', e.target.value)} />
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* CHAPTER 5 LAB */
  if (labId === 'ch05-agency-lab') {
    const toolTrap = /\b(build an? (ai |)agent|build an? app|use chatgpt|deploy llm)\b/i.test(state.outcomeSpec.outcome);
    const cols: ('explore' | 'ready' | 'in-progress' | 'review' | 'done')[] = ['explore', 'ready', 'in-progress', 'review', 'done'];
    const wipCount = state.kanban.filter((k) => k.column === 'in-progress').length;

    const moveCard = (id: string, dir: -1 | 1) => {
      updateState(
        'kanban',
        state.kanban.map((c) => {
          if (c.id !== id) return c;
          const nextIdx = Math.min(cols.length - 1, Math.max(0, cols.indexOf(c.column) + dir));
          return { ...c, column: cols[nextIdx] };
        })
      );
    };

    const addKanbanCard = () => {
      if (!newCard.trim()) return;
      updateState('kanban', [...state.kanban, { id: `k-${Date.now()}`, title: newCard.trim(), column: 'explore' }]);
      setNewCard('');
    };

    return (
      <div>
        <div className="lab-tabs">
          <button type="button" className={`lab-tab ${subTab === 0 ? 'active' : ''}`} onClick={() => setSubTab(0)}>
            1. Outcome Specification Builder
          </button>
          <button type="button" className={`lab-tab ${subTab === 1 ? 'active' : ''}`} onClick={() => setSubTab(1)}>
            2. WIP-Limited Personal Execution Board ({wipCount}/2 WIP)
          </button>
        </div>

        {subTab === 0 ? (
          <div>
            <div className="form-grid">
              <div className="form-field">
                <label>Beneficiary (Who benefits?)</label>
                <input className="form-input" value={state.outcomeSpec.beneficiary} onChange={(e) => updateState('outcomeSpec', { ...state.outcomeSpec, beneficiary: e.target.value })} placeholder="e.g., Engineering leads preparing weekly reviews" />
              </div>
              <div className="form-field">
                <label>Observable Problem</label>
                <input className="form-input" value={state.outcomeSpec.problem} onChange={(e) => updateState('outcomeSpec', { ...state.outcomeSpec, problem: e.target.value })} placeholder="e.g., 90 min manual data gathering across 4 trackers" />
              </div>
              <div className="form-field">
                <label>Desired Outcome (What changes for them?)</label>
                <input className="form-input" value={state.outcomeSpec.outcome} onChange={(e) => updateState('outcomeSpec', { ...state.outcomeSpec, outcome: e.target.value })} placeholder="e.g., Cut prep time 35% with 100% source traceability" />
              </div>
              <div className="form-field">
                <label>Acceptance Criteria &amp; Hard Boundaries</label>
                <input className="form-input" value={state.outcomeSpec.criteria} onChange={(e) => updateState('outcomeSpec', { ...state.outcomeSpec, criteria: e.target.value })} placeholder="e.g., Draft-only, approved data, human sign-off" />
              </div>
            </div>
            {toolTrap && (
              <div className="editorial-callout tone-ochre">
                <div className="callout-label">
                  <AlertTriangle size={13} style={{ verticalAlign: 'middle' }} /> Tool-Trap Check
                </div>
                <p className="callout-body">
                  Your Outcome mentions building an app or agent. Reframe it around the <strong>human change</strong> when you are done—the tool is just one candidate implementation!
                </p>
              </div>
            )}
          </div>
        ) : (
          <div>
            {wipCount > 2 && (
              <div className="editorial-callout tone-ochre" style={{ marginTop: 0 }}>
                <strong>WIP Limit Alert:</strong> You have {wipCount} items In Progress. Every parallel AI task still consumes human review bandwidth—consider finishing one before starting another.
              </div>
            )}
            <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <input
                className="form-input"
                placeholder="Add a concrete next step to Explore..."
                value={newCard}
                onChange={(e) => setNewCard(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addKanbanCard()}
              />
              <button type="button" className="btn btn-primary btn-sm" onClick={addKanbanCard}>
                <Plus size={14} /> Add
              </button>
            </div>
            <div className="kanban-grid">
              {cols.map((col) => {
                const items = state.kanban.filter((k) => k.column === col);
                return (
                  <div className="kanban-col" key={col}>
                    <div className="kanban-col-head">
                      <span>{col}</span>
                      <span>{items.length}</span>
                    </div>
                    {items.map((item) => (
                      <div className="kanban-item" key={item.id}>
                        <div>{item.title}</div>
                        <div className="kanban-move-row">
                          <button type="button" className="kanban-mini-btn" disabled={col === 'explore'} onClick={() => moveCard(item.id, -1)}>
                            ←
                          </button>
                          <button type="button" className="kanban-mini-btn" onClick={() => updateState('kanban', state.kanban.filter((x) => x.id !== item.id))}>
                            ×
                          </button>
                          <button type="button" className="kanban-mini-btn" disabled={col === 'done'} onClick={() => moveCard(item.id, 1)}>
                            →
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  /* CHAPTER 6 LAB */
  if (labId === 'ch06-agent-lab') {
    const netSaved = state.agentRoi.baselineMin - (state.agentRoi.setupMin + state.agentRoi.reviewMin);
    const effectiveSaved = Math.round((netSaved * state.agentRoi.acceptancePct) / 100);
    const yesCount = agentNeedAnswers.filter(Boolean).length;
    const tierRec =
      yesCount <= 1
        ? 'Interactive Assistant (Single prompt + curated context)'
        : yesCount === 2
          ? 'Fixed Workflow (Predictable steps + deterministic checks)'
          : yesCount === 3
            ? 'Bounded Agent (Dynamic tool use inside a draft-only sandbox)'
            : 'Coordinated Agents (Separate Research, Builder & Reviewer handoffs)';

    const yamlContract = `role: "${state.agentContract.roleName}"\noutcome: "${state.agentContract.outcome || state.outcomeSpec.outcome || 'Deliver verified draft briefing'}"\napproved_inputs: "${state.agentContract.approvedInputs}"\ndeliverable: "${state.agentContract.deliverable}"\nacceptance_criteria: "${state.agentContract.acceptance}"\npermissions: "READ_APPROVED_ONLY | DRAFT_OUTPUT_ONLY"\nescalation_rule: "${state.agentContract.escalation}"\nhuman_review_required: true`;

    return (
      <div>
        <div className="lab-tabs">
          <button type="button" className={`lab-tab ${subTab === 0 ? 'active' : ''}`} onClick={() => setSubTab(0)}>
            1. Do You Need an Agent?
          </button>
          <button type="button" className={`lab-tab ${subTab === 1 ? 'active' : ''}`} onClick={() => setSubTab(1)}>
            2. Agent Contract &amp; YAML Builder
          </button>
          <button type="button" className={`lab-tab ${subTab === 2 ? 'active' : ''}`} onClick={() => setSubTab(2)}>
            3. Net-Time-Saved ROI &amp; Safety Gate
          </button>
        </div>

        {subTab === 0 && (
          <div>
            {[
              'Does this task recur weekly or more with clear acceptance criteria?',
              'Does it need live access to approved files, search, or tools beyond pasted text?',
              'Do intermediate steps vary dynamically based on what the research uncovers?',
              'Does the artifact justify an independent Reviewer pass before human release?',
            ].map((q, idx) => (
              <label key={q} className="checklist-row">
                <input
                  type="checkbox"
                  checked={agentNeedAnswers[idx]}
                  onChange={() => {
                    const next = [...agentNeedAnswers];
                    next[idx] = !next[idx];
                    setAgentNeedAnswers(next);
                  }}
                />
                <span>{q}</span>
              </label>
            ))}
            <div className="editorial-callout tone-navy" style={{ marginBottom: 0 }}>
              <div className="callout-label">Simplest Effective Architecture (Anthropic, 2024)</div>
              <div className="callout-title">{tierRec}</div>
            </div>
          </div>
        )}

        {subTab === 1 && (
          <div>
            <div className="form-grid">
              <div className="form-field">
                <label>Agent Role Name</label>
                <input className="form-input" value={state.agentContract.roleName} onChange={(e) => updateState('agentContract', { ...state.agentContract, roleName: e.target.value })} />
              </div>
              <div className="form-field">
                <label>Target Outcome</label>
                <input className="form-input" placeholder="Auto-synced if filled in Ch. 5" value={state.agentContract.outcome} onChange={(e) => updateState('agentContract', { ...state.agentContract, outcome: e.target.value })} />
              </div>
              <div className="form-field">
                <label>Approved Inputs (Least Privilege)</label>
                <input className="form-input" value={state.agentContract.approvedInputs} onChange={(e) => updateState('agentContract', { ...state.agentContract, approvedInputs: e.target.value })} />
              </div>
              <div className="form-field">
                <label>Escalation &amp; Stopping Condition</label>
                <input className="form-input" value={state.agentContract.escalation} onChange={(e) => updateState('agentContract', { ...state.agentContract, escalation: e.target.value })} />
              </div>
            </div>
            <div className="prompt-card" style={{ margin: '10px 0 0' }}>
              <div className="prompt-card-head">
                <span style={{ fontSize: 13, color: '#cbd5e1' }}>Copyable Agent Contract (YAML / System Spec)</span>
                <button type="button" className="btn btn-ochre btn-sm" onClick={() => copyText(yamlContract)}>
                  {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy Spec'}
                </button>
              </div>
              <pre className="prompt-code">{yamlContract}</pre>
            </div>
          </div>
        )}

        {subTab === 2 && (
          <div>
            <div className="form-grid">
              <div className="form-field">
                <label>Manual Baseline Effort ({state.agentRoi.baselineMin} min)</label>
                <input type="range" min={15} max={240} value={state.agentRoi.baselineMin} onChange={(e) => updateState('agentRoi', { ...state.agentRoi, baselineMin: Number(e.target.value) })} />
              </div>
              <div className="form-field">
                <label>Prompt / Context Setup ({state.agentRoi.setupMin} min)</label>
                <input type="range" min={2} max={60} value={state.agentRoi.setupMin} onChange={(e) => updateState('agentRoi', { ...state.agentRoi, setupMin: Number(e.target.value) })} />
              </div>
              <div className="form-field">
                <label>Human Verification &amp; Rework ({state.agentRoi.reviewMin} min)</label>
                <input type="range" min={5} max={120} value={state.agentRoi.reviewMin} onChange={(e) => updateState('agentRoi', { ...state.agentRoi, reviewMin: Number(e.target.value) })} />
              </div>
              <div className="form-field">
                <label>First-Pass Acceptance Rate ({state.agentRoi.acceptancePct}%)</label>
                <input type="range" min={20} max={100} value={state.agentRoi.acceptancePct} onChange={(e) => updateState('agentRoi', { ...state.agentRoi, acceptancePct: Number(e.target.value) })} />
              </div>
            </div>
            <div className="metric-strip">
              <div className="metric-tile">
                <div className="metric-tile-label">Raw Net Time Saved</div>
                <div className="metric-tile-val" style={{ color: netSaved > 0 ? 'var(--sage)' : 'var(--ochre)' }}>
                  {netSaved} min
                </div>
                <div className="metric-tile-sub">per accepted run</div>
              </div>
              <div className="metric-tile">
                <div className="metric-tile-label">Quality-Adjusted Savings</div>
                <div className="metric-tile-val">{effectiveSaved} min</div>
                <div className="metric-tile-sub">weighted by {state.agentRoi.acceptancePct}% acceptance</div>
              </div>
              <div className="metric-tile">
                <div className="metric-tile-label">Safety Pre-Flight</div>
                <div className="metric-tile-val">{state.agentSafetyChecks.filter(Boolean).length} / 5</div>
                <div className="metric-tile-sub">guardrails verified</div>
              </div>
            </div>
            {SAFETY_ITEMS.map((s, idx) => (
              <label key={s} className="checklist-row">
                <input
                  type="checkbox"
                  checked={state.agentSafetyChecks[idx]}
                  onChange={() => {
                    const next = [...state.agentSafetyChecks];
                    next[idx] = !next[idx];
                    updateState('agentSafetyChecks', next);
                  }}
                />
                <span>{s}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    );
  }

  /* CHAPTER 7 LAB */
  if (labId === 'ch07-human-lab') {
    const formattedBrief = `PURPOSE: ${state.decisionBrief.purpose || '[Why now?]'}\nDECISION NEEDED: ${state.decisionBrief.decision || '[What must the reader decide?]'}\nEVIDENCE & UNCERTAINTIES: ${state.decisionBrief.evidence || '[Verified facts + open risks]'}\nTRADE-OFFS: ${state.decisionBrief.tradeoffs || '[Acting vs. delaying]'}\nNEXT STEP & OWNER: ${state.decisionBrief.nextStep || '[Owner + review date]'}`;

    return (
      <div>
        <div className="lab-tabs">
          <button type="button" className={`lab-tab ${subTab === 0 ? 'active' : ''}`} onClick={() => setSubTab(0)}>
            1. Decision-First Brief Builder
          </button>
          <button type="button" className={`lab-tab ${subTab === 1 ? 'active' : ''}`} onClick={() => setSubTab(1)}>
            2. Five-Pillar Trust Self-Audit
          </button>
        </div>

        {subTab === 0 ? (
          <div>
            <div className="form-grid">
              {(
                [
                  ['purpose', 'Purpose (Why communicate now?)'],
                  ['decision', 'Exact Decision or Action Needed'],
                  ['evidence', 'Verified Facts & Honest Uncertainties'],
                  ['tradeoffs', 'Trade-Offs of Acting vs. Waiting'],
                ] as const
              ).map(([k, lbl]) => (
                <div className="form-field" key={k}>
                  <label>{lbl}</label>
                  <input className="form-input" value={state.decisionBrief[k]} onChange={(e) => updateState('decisionBrief', { ...state.decisionBrief, [k]: e.target.value })} />
                </div>
              ))}
            </div>
            <div className="form-field">
              <label>Named Owner &amp; Review Date</label>
              <input className="form-input" value={state.decisionBrief.nextStep} onChange={(e) => updateState('decisionBrief', { ...state.decisionBrief, nextStep: e.target.value })} />
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => copyText(formattedBrief)}>
              {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Decision Brief Copied!' : 'Copy 60-Second Decision Brief'}
            </button>
          </div>
        ) : (
          <div>
            {(
              [
                ['competence', 'Competence — Verifying claims & inviting domain experts'],
                ['reliability', 'Reliability — Honoring commitments or escalating early'],
                ['candor', 'Candor — Distinguishing verified facts from assumptions'],
                ['care', 'Care — Weighing impact on affected teammates & users'],
                ['accountability', 'Accountability — Owning errors openly without blaming tools'],
              ] as const
            ).map(([k, lbl]) => (
              <div className="form-field" key={k}>
                <label style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>{lbl}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--ochre)' }}>{state.trustRatings[k]} / 5</span>
                </label>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={state.trustRatings[k]}
                  onChange={(e) => updateState('trustRatings', { ...state.trustRatings, [k]: Number(e.target.value) })}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  /* CHAPTER 8 LAB */
  if (labId === 'ch08-founder-lab') {
    const { price, aiCost, supportCost, fixedCost, customers, stress2x } = state.unitEcon;
    const effAi = stress2x ? aiCost * 2 : aiCost;
    const contrib = price - effAi - supportCost;
    const marginPct = price > 0 ? ((contrib / price) * 100).toFixed(1) : '0.0';
    const netBeforeCac = contrib * customers - fixedCost;
    const breakEven = contrib > 0 ? Math.ceil(fixedCost / contrib) : 'N/A';

    const addDiscovery = () => {
      if (!discRole.trim() || !discPain.trim()) return;
      updateState('discoveryLogs', [
        { id: `d-${Date.now()}`, personRole: discRole.trim(), painSummary: discPain.trim(), signalType: discSignal },
        ...state.discoveryLogs,
      ]);
      setDiscRole('');
      setDiscPain('');
    };

    return (
      <div>
        <div className="lab-tabs">
          <button type="button" className={`lab-tab ${subTab === 0 ? 'active' : ''}`} onClick={() => setSubTab(0)}>
            1. Unit Economics &amp; AI Cost Simulator
          </button>
          <button type="button" className={`lab-tab ${subTab === 1 ? 'active' : ''}`} onClick={() => setSubTab(1)}>
            2. Discovery Interview Logger ({state.discoveryLogs.length})
          </button>
        </div>

        {subTab === 0 ? (
          <div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
              <button
                type="button"
                className={`btn btn-sm ${!econInternalMode ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setEconInternalMode(false)}
              >
                Commercial SaaS / Service Mode
              </button>
              <button
                type="button"
                className={`btn btn-sm ${econInternalMode ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setEconInternalMode(true)}
              >
                Internal Enterprise / Community Mode
              </button>
              {!econInternalMode && (
                <button
                  type="button"
                  className={`btn btn-sm ${stress2x ? 'btn-ochre' : 'btn-secondary'}`}
                  onClick={() => updateState('unitEcon', { ...state.unitEcon, stress2x: !stress2x })}
                >
                  {stress2x ? '2× AI Cost Stress Test ACTIVE' : 'Run 2× AI Cost Stress Test'}
                </button>
              )}
            </div>

            {!econInternalMode ? (
              <>
                <div className="form-grid">
                  <div className="form-field">
                    <label>Monthly Price (${price})</label>
                    <input type="range" min={25} max={500} step={5} value={price} onChange={(e) => updateState('unitEcon', { ...state.unitEcon, price: Number(e.target.value) })} />
                  </div>
                  <div className="form-field">
                    <label>AI &amp; Infra Cost / User (${effAi}{stress2x ? ' — 2× stressed!' : ''})</label>
                    <input type="range" min={5} max={150} step={5} value={aiCost} onChange={(e) => updateState('unitEcon', { ...state.unitEcon, aiCost: Number(e.target.value) })} />
                  </div>
                  <div className="form-field">
                    <label>Variable Support Cost (${supportCost})</label>
                    <input type="range" min={0} max={100} step={5} value={supportCost} onChange={(e) => updateState('unitEcon', { ...state.unitEcon, supportCost: Number(e.target.value) })} />
                  </div>
                  <div className="form-field">
                    <label>Paying Customers ({customers}) · Fixed Overhead (${fixedCost}/mo)</label>
                    <input type="range" min={1} max={50} value={customers} onChange={(e) => updateState('unitEcon', { ...state.unitEcon, customers: Number(e.target.value) })} />
                  </div>
                </div>
                <div className="metric-strip">
                  <div className="metric-tile">
                    <div className="metric-tile-label">Contribution / Customer</div>
                    <div className="metric-tile-val" style={{ color: contrib > 0 ? 'var(--sage)' : 'var(--ochre)' }}>
                      ${contrib}
                    </div>
                    <div className="metric-tile-sub">{marginPct}% contribution margin</div>
                  </div>
                  <div className="metric-tile">
                    <div className="metric-tile-label">Monthly Surplus (Pre-CAC/Tax)</div>
                    <div className="metric-tile-val" style={{ color: netBeforeCac >= 0 ? 'var(--navy-deep)' : 'var(--ochre)' }}>
                      ${netBeforeCac}
                    </div>
                    <div className="metric-tile-sub">at {customers} customers</div>
                  </div>
                  <div className="metric-tile">
                    <div className="metric-tile-label">Fixed-Cost Break-Even</div>
                    <div className="metric-tile-val">{breakEven}</div>
                    <div className="metric-tile-sub">customers needed</div>
                  </div>
                </div>
              </>
            ) : (
              <div>
                <div className="form-grid">
                  <div className="form-field">
                    <label>Verified Hours Saved / Person / Week ({hoursSavedWk} hrs)</label>
                    <input type="range" min={1} max={15} value={hoursSavedWk} onChange={(e) => setHoursSavedWk(Number(e.target.value))} />
                  </div>
                  <div className="form-field">
                    <label>Adopting Teammates ({teamSize} people)</label>
                    <input type="range" min={1} max={30} value={teamSize} onChange={(e) => setTeamSize(Number(e.target.value))} />
                  </div>
                </div>
                <div className="form-field">
                  <label>Weekly Audit &amp; Maintenance Burden ({maintHrsWk} hrs)</label>
                  <input type="range" min={1} max={15} value={maintHrsWk} onChange={(e) => setMaintHrsWk(Number(e.target.value))} />
                </div>
                <div className="metric-strip">
                  <div className="metric-tile">
                    <div className="metric-tile-label">Net Team Hours Freed / Week</div>
                    <div className="metric-tile-val" style={{ color: 'var(--sage)' }}>
                      {hoursSavedWk * teamSize - maintHrsWk} hrs
                    </div>
                    <div className="metric-tile-sub">after maintenance burden</div>
                  </div>
                  <div className="metric-tile" style={{ gridColumn: 'span 2' }}>
                    <div className="metric-tile-label">Quarterly Capacity Created (12 Weeks)</div>
                    <div className="metric-tile-val">{(hoursSavedWk * teamSize - maintHrsWk) * 12} hrs</div>
                    <div className="metric-tile-sub">Use verified pilot observations—not projected estimates</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="form-grid">
              <div className="form-field">
                <label>Real Person Interviewed (Role / Segment)</label>
                <input className="form-input" value={discRole} onChange={(e) => setDiscRole(e.target.value)} placeholder="e.g., HVAC Owner (12 technicians)" />
              </div>
              <div className="form-field">
                <label>Commitment Signal Strength</label>
                <select className="form-select" value={discSignal} onChange={(e) => setDiscSignal(e.target.value as typeof discSignal)}>
                  <option value="compliment">Weak — Polite Compliment Only</option>
                  <option value="sample-data">Moderate — Shared Real Sample Workflow</option>
                  <option value="pilot">Strong — Scheduled Controlled Pilot</option>
                  <option value="paid">Strongest — Agreed to Paid Trial / Budget</option>
                </select>
              </div>
            </div>
            <div className="form-field">
              <label>Recent Real Instance &amp; Current Workaround</label>
              <input className="form-input" value={discPain} onChange={(e) => setDiscPain(e.target.value)} placeholder="e.g., Lost 3 urgent weekend quotes last month stuck in voicemail" />
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={addDiscovery}>
              <Plus size={14} /> Log Human Discovery Evidence
            </button>
            {state.discoveryLogs.length > 0 && (
              <div style={{ marginTop: 14 }}>
                {state.discoveryLogs.map((d) => (
                  <div className="research-card" key={d.id}>
                    <div className="research-cite">
                      {d.personRole} · Signal: <span style={{ color: d.signalType === 'compliment' ? 'var(--ochre)' : 'var(--sage)' }}>{d.signalType.toUpperCase()}</span>
                    </div>
                    <p className="research-finding">{d.painSummary}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  /* CHAPTER 9 LAB */
  if (labId === 'ch09-os-lab') {
    const start = new Date(`${state.osCharter.startDate || new Date().toISOString().slice(0, 10)}T09:00:00`);
    const weekDate = (w: number) => {
      const d = new Date(start.getTime() + w * 7 * 86400000);
      return Number.isNaN(d.getTime()) ? `Week ${w + 1}` : d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    };
    const milestones = [
      'W1 · Charter & Day-0 Baseline',
      'W2 · Explorer Interviews & Ladder',
      'W3 · Learning Mode Capability Drill',
      'W4 · Outcome Spec + Day-30 Gate',
      'W5 · Minimum Useful Prototype',
      'W6 · One Draft-Only AI Workflow',
      'W7 · Candid Human Feedback',
      'W8 · Audit Burden + Day-60 Gate',
      'W9 · Narrow Consenting Release',
      'W10 · Measure Real Value Change',
      'W11 · Fold Lessons into Templates',
      'W12 · Teach Peer & Day-90 Review',
    ];
    return (
      <div>
        <div className="form-grid">
          <div className="form-field">
            <label>Cycle Start Date (computes all 12 weeks automatically)</label>
            <input type="date" className="form-input" value={state.osCharter.startDate} onChange={(e) => updateState('osCharter', { ...state.osCharter, startDate: e.target.value })} />
          </div>
          <div className="form-field">
            <label>Single Primary 90-Day Outcome</label>
            <input
              className="form-input"
              placeholder={state.outcomeSpec.outcome || 'e.g., Ship & validate one real AI workflow with 3 peers'}
              value={state.osCharter.ninetyDayOutcome}
              onChange={(e) => updateState('osCharter', { ...state.osCharter, ninetyDayOutcome: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label>Protected Non-Negotiables</label>
            <input className="form-input" value={state.osCharter.protect} onChange={(e) => updateState('osCharter', { ...state.osCharter, protect: e.target.value })} />
          </div>
          <div className="form-field">
            <label>Deliberately Deprioritized This Quarter</label>
            <input className="form-input" value={state.osCharter.deprioritize} onChange={(e) => updateState('osCharter', { ...state.osCharter, deprioritize: e.target.value })} />
          </div>
        </div>

        <p className="sidebar-label" style={{ marginTop: 14 }}>
          Dated 12-Week Implementation Roadmap ({state.weeklyChecks.filter(Boolean).length}/12 Complete)
        </p>
        <div className="form-grid">
          {milestones.map((m, idx) => (
            <label key={m} className="checklist-row" style={{ marginBottom: 0 }}>
              <input
                type="checkbox"
                checked={state.weeklyChecks[idx]}
                onChange={() => {
                  const next = [...state.weeklyChecks];
                  next[idx] = !next[idx];
                  updateState('weeklyChecks', next);
                }}
              />
              <span>
                <strong style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--ochre)' }}>{weekDate(idx)}</strong> · {m}
              </span>
            </label>
          ))}
        </div>
        <div className="homework-actions" style={{ marginTop: 16 }}>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => exportFullPlaybookMarkdown(state)}>
            <Download size={14} /> Export Complete Personal OS Playbook (.md)
          </button>
        </div>
      </div>
    );
  }

  /* CONCLUSION LAB */
  if (labId === 'ch10-launch-lab') {
    const goal = state.osCharter.ninetyDayOutcome || state.outcomeSpec.outcome || '[my 90-day goal]';
    const inviteMsg = `Hi ${state.commitment.partnerName || '[Name]'}, I am starting a 90-day personal improvement cycle focused on: ${goal}. For the next four weeks, would you be open to a quick 10-minute weekly check-in? I will share what I planned, what actually happened, one lesson, and my single next step. Your honest perspective would help me build real momentum.`;

    return (
      <div>
        {state.openingIntention && (
          <div className="editorial-callout tone-sage" style={{ marginTop: 0 }}>
            <div className="callout-label">Full Circle · Look Back at Your Day-0 Preface Intention</div>
            <p className="callout-body">"{state.openingIntention}"</p>
          </div>
        )}
        <div className="form-grid">
          <div className="form-field">
            <label>My First 20-Minute Action (Next 48 Hours)</label>
            <input
              className="form-input"
              placeholder="e.g., Draft my 1-page problem brief & message 2 peers"
              value={state.commitment.firstAction}
              onChange={(e) => updateState('commitment', { ...state.commitment, firstAction: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label>Month-1 Accountability Partner Name</label>
            <input
              className="form-input"
              placeholder="e.g., Maya, Alex, or a trusted mentor"
              value={state.commitment.partnerName}
              onChange={(e) => updateState('commitment', { ...state.commitment, partnerName: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label>Day-1 Start Date</label>
            <input type="date" className="form-input" value={state.commitment.startDate} onChange={(e) => updateState('commitment', { ...state.commitment, startDate: e.target.value })} />
          </div>
          <div className="form-field">
            <label>Type Your Name to Sign Your Personal Commitment</label>
            <input
              className="form-input"
              placeholder="Your full name"
              value={state.commitment.signature}
              onChange={(e) => updateState('commitment', { ...state.commitment, signature: e.target.value })}
            />
          </div>
        </div>

        <div className="certificate-card">
          <div className="kicker" style={{ marginBottom: 6 }}>
            Personal Commitment Certificate · The Individual Improvement Flywheel
          </div>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: 17.5, lineHeight: 1.55, margin: '0 0 14px', color: 'var(--navy-deep)' }}>
            I commit to becoming someone who continues to explore, learn, reflect, experiment, and create with integrity. I will direct AI without surrendering my judgment, protect the relationships and rest that matter most, and restart cleanly whenever life interrupts.
          </p>
          <p style={{ fontSize: 14, color: 'var(--ink-secondary)', margin: '0 0 14px' }}>
            <strong>First Action:</strong> {state.commitment.firstAction || 'Scheduled 20-minute Day-1 launch block'} ·{' '}
            <strong>Start:</strong> {state.commitment.startDate}
          </p>
          <div className="certificate-sig">{state.commitment.signature || 'Your Signature'}</div>
        </div>

        <div className="homework-actions" style={{ marginTop: 18 }}>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() =>
              downloadIcsEvent(
                `Flywheel Day 1 Launch: ${state.commitment.firstAction || 'First 20-Min Action'}`,
                `90-Day Outcome: ${goal}`,
                state.commitment.startDate,
                25
              )
            }
          >
            <CalendarPlus size={14} /> Schedule Day-1 Action (.ics)
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => copyText(inviteMsg)}>
            {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Partner Invite Copied!' : 'Copy Accountability Partner Invite'}
          </button>
          <button type="button" className="btn btn-ochre btn-sm" onClick={() => exportFullPlaybookMarkdown(state)}>
            <Download size={14} /> Export Complete Signed Playbook (.md)
          </button>
        </div>
      </div>
    );
  }

  return null;
};
