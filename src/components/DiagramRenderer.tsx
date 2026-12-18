import React, { useState } from 'react';

interface Props {
  diagramId: string;
  onNavigateChapter?: (slug: string) => void;
}

const FLYWHEEL_STAGES = [
  { name: 'Explore', ch: 'chapter-02', q: 'What gap or frontier is worth investigating?', out: 'Sharper questions & verified sources' },
  { name: 'Observe', ch: 'chapter-01', q: 'What actually happened (camera-lens facts)?', out: 'Unvarnished observations & baseline' },
  { name: 'Reflect', ch: 'chapter-04', q: 'Which assumption or method broke down?', out: 'Reusable Lesson Cards & calibrated judgment' },
  { name: 'Learn', ch: 'chapter-03', q: 'What capability do I need to build unaided?', out: 'Active recall mastery & guardrailed practice' },
  { name: 'Experiment', ch: 'chapter-05', q: 'What small reversible test resolves the biggest risk?', out: 'Bounded hypothesis test & honest evidence' },
  { name: 'Build', ch: 'chapter-06', q: 'What minimum useful artifact or workflow serves this?', out: 'Outcome-driven prototype or draft-only agent' },
  { name: 'Validate', ch: 'chapter-08', q: 'Does it create measurable value for real people?', out: 'User commitments, accuracy checks & unit economics' },
  { name: 'Adapt', ch: 'chapter-09', q: 'What will I keep, tighten, or stop next cycle?', out: 'Upgraded Personal OS & updated charter' },
  { name: 'Share', ch: 'chapter-07', q: 'Who can learn, critique, or benefit from this?', out: 'Fresh perspectives, trust & next exploration spark' },
];

export const DiagramRenderer: React.FC<Props> = ({ diagramId, onNavigateChapter }) => {
  const [activeIdx, setActiveIdx] = useState(0);

  if (diagramId === 'master-flywheel') {
    const active = FLYWHEEL_STAGES[activeIdx] || FLYWHEEL_STAGES[0];
    const cx = 275;
    const cy = 235;
    const r = 166;
    return (
      <div className="diagram-card" id="diagram-master-flywheel">
        <div className="diagram-header">
          <div>
            <div className="diagram-kicker">Interactive System Diagram</div>
            <h3 className="diagram-title">The Nine-Stage Individual Improvement Flywheel</h3>
          </div>
          <span className="diagram-hint">Click any stage node to inspect its question, output, and chapter</span>
        </div>
        <div className="diagram-svg-wrap">
          <svg viewBox="0 0 550 470" role="img" aria-label="Interactive 9-stage Individual Improvement Flywheel">
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="#d5cab8" strokeWidth="2.5" strokeDasharray="6 6" />
            <circle cx={cx} cy={cy} r={86} fill="#f3efe7" stroke="#1b324b" strokeWidth="1.5" />
            <text x={cx} y={cy - 12} textAnchor="middle" fontFamily="Newsreader, serif" fontSize="16" fontWeight="600" fill="#122336">
              Individual
            </text>
            <text x={cx} y={cy + 8} textAnchor="middle" fontFamily="Newsreader, serif" fontSize="16" fontWeight="600" fill="#122336">
              Improvement
            </text>
            <text x={cx} y={cy + 28} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#b85d19">
              FLYWHEEL
            </text>
            {FLYWHEEL_STAGES.map((st, i) => {
              const angle = ((i * 360) / 9 - 90) * (Math.PI / 180);
              const x = cx + r * Math.cos(angle);
              const y = cy + r * Math.sin(angle);
              const isSelected = i === activeIdx;
              return (
                <g
                  key={st.name}
                  onClick={() => setActiveIdx(i)}
                  style={{ cursor: 'pointer' }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setActiveIdx(i)}
                >
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? 41 : 37}
                    fill={isSelected ? '#1b324b' : '#ffffff'}
                    stroke={isSelected ? '#b85d19' : '#1b324b'}
                    strokeWidth={isSelected ? 3 : 1.5}
                  />
                  <text
                    x={x}
                    y={y - 5}
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="10"
                    fill={isSelected ? '#f5b87a' : '#b85d19'}
                  >
                    0{i + 1}
                  </text>
                  <text
                    x={x}
                    y={y + 10}
                    textAnchor="middle"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontSize="10.5"
                    fontWeight="700"
                    fill={isSelected ? '#ffffff' : '#171c26'}
                  >
                    {st.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="diagram-detail-panel">
          <strong>
            Stage 0{activeIdx + 1} · {active.name}
          </strong>
          <div>
            <em>Guiding question:</em> {active.q}
          </div>
          <div style={{ marginTop: 4 }}>
            <em>Observable artifact:</em> {active.out}
          </div>
          {onNavigateChapter && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ marginTop: 10 }}
              onClick={() => onNavigateChapter(active.ch)}
            >
              Jump to {active.ch.replace('-', ' ').replace('chapter 0', 'Chapter ')} →
            </button>
          )}
        </div>
      </div>
    );
  }

  if (diagramId === 'internal-feedback-loop' || diagramId === 'deliberate-practice-loop' || diagramId === 'uncertainty-loop' || diagramId === 'empathy-loop') {
    const configs: Record<string, { title: string; nodes: { name: string; sub: string; detail: string }[] }> = {
      'internal-feedback-loop': {
        title: 'The 6-Step Micro Feedback Loop (Inside Any Task)',
        nodes: [
          { name: '1. Intent', sub: 'Target outcome', detail: 'State clearly what better looks like before you begin (e.g., Maya: "Enable a funding decision in 5 minutes").' },
          { name: '2. Action', sub: 'Attempt work', detail: 'Execute a concrete, observable step rather than staying in planning mode.' },
          { name: '3. Evidence', sub: 'Observe results', detail: 'Capture what actually happened—separate hard facts from automatic interpretations.' },
          { name: '4. Reflection', sub: 'Inspect gaps', detail: 'Compare outcome against intent; ask what assumptions held or broke.' },
          { name: '5. Adjustment', sub: 'Change 1 thing', detail: 'Choose one bounded modification to test rather than overhauling everything at once.' },
          { name: '6. Revised Intent', sub: 'Next cycle', detail: 'Carry the upgraded model into the next attempt so capability compounds.' },
        ],
      },
      'deliberate-practice-loop': {
        title: 'The 6-Step Deliberate Practice Cycle (Ericsson et al.)',
        nodes: [
          { name: '1. Isolate', sub: '1 weak sub-skill', detail: 'Target a specific bottleneck (e.g., diagnosing AI failure modes) instead of repeating easy work.' },
          { name: '2. Practice', sub: 'Bounded drill', detail: 'Work right at the edge of current skill for 20–30 focused minutes.' },
          { name: '3. Observe', sub: 'Log errors', detail: 'Capture exact misses, hesitations, and reasoning gaps immediately.' },
          { name: '4. Correct', sub: 'Expert rubric', detail: 'Compare against authoritative criteria or mentor critique—never guess.' },
          { name: '5. Repeat', sub: 'Raise difficulty', detail: 'Iterate across varied contexts with recovery time between sessions.' },
          { name: '6. Reassess', sub: 'Fresh transfer', detail: 'Solve an unfamiliar problem unaided to verify true transfer.' },
        ],
      },
      'uncertainty-loop': {
        title: 'The Uncertainty-Reduction Loop (Effectual Testing)',
        nodes: [
          { name: '1. Hypothesize', sub: 'Deadliest risk', detail: 'Name the single assumption that could invalidate your entire project.' },
          { name: '2. Bound Test', sub: 'Affordable loss', detail: 'Cap time, reputation, and data exposure before acting.' },
          { name: '3. Build / Ask', sub: 'Small proof', detail: 'Use available means (interviews, mock-up, sample data) to test quickly.' },
          { name: '4. Observe', sub: 'Real behavior', detail: 'Record actual human reactions—ignore polite compliments.' },
          { name: '5. Evaluate', sub: 'Compare criteria', detail: 'Measure results honestly against pre-written acceptance criteria.' },
          { name: '6. Decide', sub: 'Go / Pivot / Stop', detail: 'Continue, revise, or cleanly stop—stopping early is a win for agency.' },
        ],
      },
      'empathy-loop': {
        title: 'The 6-Step Empathy & Verification Loop',
        nodes: [
          { name: '1. Pause', sub: 'Notice bias', detail: 'Catch your own rush to defend or solve before understanding.' },
          { name: '2. Ask', sub: 'Sincere inquiry', detail: 'Ask openly: "What failure or constraint matters most to you here?"' },
          { name: '3. Listen', sub: 'Full presence', detail: 'Attend to goals, stakes, and quiet signals without interrupting.' },
          { name: '4. Reflect', sub: 'Paraphrase core', detail: 'Mirror back the underlying need in plain, respectful language.' },
          { name: '5. Verify', sub: 'Check accuracy', detail: 'Ask "Did I capture that accurately?" and let them correct you.' },
          { name: '6. Respond', sub: 'Co-design path', detail: 'Build the solution around the shared design requirement you uncovered.' },
        ],
      },
    };
    const cfg = configs[diagramId];
    const safeIdx = activeIdx % cfg.nodes.length;
    const coords = [
      [130, 75],
      [340, 75],
      [550, 75],
      [550, 215],
      [340, 215],
      [130, 215],
    ];
    return (
      <div className="diagram-card">
        <div className="diagram-header">
          <div>
            <div className="diagram-kicker">Interactive Cyclic Flow</div>
            <h3 className="diagram-title">{cfg.title}</h3>
          </div>
          <span className="diagram-hint">Click any step (1–6) to inspect details</span>
        </div>
        <div className="diagram-svg-wrap">
          <svg viewBox="0 0 680 285" role="img" aria-label={cfg.title}>
            <defs>
              <marker id={`arrow-${diagramId}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#b85d19" />
              </marker>
            </defs>
            {/* True clockwise closed loop connectors */}
            <path d="M 215 75 L 252 75" stroke="#b85d19" strokeWidth="2.2" markerEnd={`url(#arrow-${diagramId})`} />
            <path d="M 425 75 L 462 75" stroke="#b85d19" strokeWidth="2.2" markerEnd={`url(#arrow-${diagramId})`} />
            <path d="M 550 118 L 550 168" stroke="#b85d19" strokeWidth="2.2" markerEnd={`url(#arrow-${diagramId})`} />
            <path d="M 465 215 L 428 215" stroke="#b85d19" strokeWidth="2.2" markerEnd={`url(#arrow-${diagramId})`} />
            <path d="M 255 215 L 218 215" stroke="#b85d19" strokeWidth="2.2" markerEnd={`url(#arrow-${diagramId})`} />
            <path d="M 130 172 L 130 122" stroke="#1f6e65" strokeWidth="2.2" strokeDasharray="5 4" markerEnd={`url(#arrow-${diagramId})`} />
            {cfg.nodes.map((n, i) => {
              const [x, y] = coords[i];
              const sel = i === safeIdx;
              return (
                <g key={n.name} onClick={() => setActiveIdx(i)} style={{ cursor: 'pointer' }}>
                  <rect
                    x={x - 82}
                    y={y - 38}
                    width="164"
                    height="76"
                    rx="10"
                    fill={sel ? '#1b324b' : '#ffffff'}
                    stroke={sel ? '#b85d19' : '#1b324b'}
                    strokeWidth={sel ? 2.5 : 1.4}
                  />
                  <text x={x} y={y - 6} textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13.5" fontWeight="700" fill={sel ? '#ffffff' : '#171c26'}>
                    {n.name}
                  </text>
                  <text x={x} y={y + 15} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={sel ? '#f5c798' : '#687285'}>
                    {n.sub}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="diagram-detail-panel">
          <strong>{cfg.nodes[safeIdx].name}</strong>
          <span>{cfg.nodes[safeIdx].detail}</span>
        </div>
      </div>
    );
  }

  if (diagramId === 'maturity-staircase') {
    const levels = [
      { lvl: 'Level 1', title: 'Reactive', desc: 'Waits for external prompts, managers, or crises before upgrading skills.' },
      { lvl: 'Level 2', title: 'Intentional Learner', desc: 'Defines capability baselines, seeks feedback, and practices deliberately.' },
      { lvl: 'Level 3', title: 'Independent Builder', desc: 'Turns learning into scoped experiments and useful real-world artifacts.' },
      { lvl: 'Level 4', title: 'AI-Augmented Creator', desc: 'Directs, evaluates, and safeguards AI workflows while collaborating cleanly.' },
      { lvl: 'Level 5', title: 'Continuously Evolving', desc: 'Regularly upgrades the underlying Personal OS and lifts peers’ capabilities.' },
    ];
    const sel = activeIdx % levels.length;
    return (
      <div className="diagram-card">
        <div className="diagram-header">
          <div>
            <div className="diagram-kicker">Interactive Maturity Progression</div>
            <h3 className="diagram-title">Five Evidence-Backed Levels of Individual Improvement</h3>
          </div>
          <span className="diagram-hint">Click any step to inspect observable evidence</span>
        </div>
        <div className="diagram-svg-wrap">
          <svg viewBox="0 0 680 230" role="img" aria-label="Five levels of individual improvement maturity staircase">
            {levels.map((l, i) => {
              const x = 16 + i * 130;
              const h = 68 + i * 32;
              const y = 212 - h;
              const isSel = i === sel;
              return (
                <g key={l.lvl} onClick={() => setActiveIdx(i)} style={{ cursor: 'pointer' }}>
                  <rect
                    x={x}
                    y={y}
                    width="118"
                    height={h}
                    rx="8"
                    fill={isSel ? '#1b324b' : i >= 3 ? '#e9f4f2' : '#f3efe7'}
                    stroke={isSel ? '#b85d19' : '#1b324b'}
                    strokeWidth={isSel ? 2.5 : 1.2}
                  />
                  <text x={x + 59} y={y + 24} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600" fill={isSel ? '#f5c798' : '#b85d19'}>
                    {l.lvl}
                  </text>
                  <text x={x + 59} y={y + 44} textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="700" fill={isSel ? '#ffffff' : '#171c26'}>
                    {l.title.split(' ')[0]}
                  </text>
                  {l.title.split(' ')[1] && (
                    <text x={x + 59} y={y + 60} textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="700" fill={isSel ? '#ffffff' : '#171c26'}>
                      {l.title.split(' ').slice(1).join(' ')}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
        <div className="diagram-detail-panel">
          <strong>
            {levels[sel].lvl} — {levels[sel].title}
          </strong>
          <span>{levels[sel].desc}</span>
        </div>
      </div>
    );
  }

  if (diagramId === 'question-ladder') {
    const rungs = [
      { n: 'Rung 6', type: 'Testable', q: 'What small test proves whether this works?', reveals: 'Concrete action & evidence' },
      { n: 'Rung 5', type: 'Generative', q: 'What else could work if we rebuilt from scratch?', reveals: 'Fresh design directions' },
      { n: 'Rung 4', type: 'Comparative', q: 'How do other industries solve this exact constraint?', reveals: 'Cross-disciplinary models' },
      { n: 'Rung 3', type: 'Counterfactual', q: 'What if this assumed rule disappeared tomorrow?', reveals: 'Inherited furniture vs. physics' },
      { n: 'Rung 2', type: 'Causal', q: 'What structural mechanism produces this friction?', reveals: 'Root causes, not symptoms' },
      { n: 'Rung 1', type: 'Descriptive', q: 'What is concretely happening right now?', reveals: 'Observable baseline facts' },
    ];
    const sel = activeIdx % rungs.length;
    return (
      <div className="diagram-card">
        <div className="diagram-header">
          <div>
            <div className="diagram-kicker">Interactive Thinking Ladder</div>
            <h3 className="diagram-title">The Six-Rung Explorer Question Ladder</h3>
          </div>
          <span className="diagram-hint">Climb from surface observation (Rung 1) to testable breakthroughs (Rung 6)</span>
        </div>
        <div className="diagram-svg-wrap">
          <svg viewBox="0 0 680 280" role="img" aria-label="Six-rung Explorer Question Ladder">
            <line x1="78" y1="18" x2="78" y2="262" stroke="#1b324b" strokeWidth="4" strokeLinecap="round" />
            <line x1="602" y1="18" x2="602" y2="262" stroke="#1b324b" strokeWidth="4" strokeLinecap="round" />
            {rungs.map((r, i) => {
              const y = 20 + i * 41;
              const isSel = i === sel;
              return (
                <g key={r.n} onClick={() => setActiveIdx(i)} style={{ cursor: 'pointer' }}>
                  <rect
                    x="92"
                    y={y}
                    width="496"
                    height="33"
                    rx="6"
                    fill={isSel ? '#1b324b' : i < 2 ? '#e9f4f2' : '#ffffff'}
                    stroke={isSel ? '#b85d19' : '#1b324b'}
                    strokeWidth={isSel ? 2.2 : 1.1}
                  />
                  <text x="110" y={y + 21} fontFamily="JetBrains Mono, monospace" fontSize="11.5" fontWeight="600" fill={isSel ? '#f5c798' : '#b85d19'}>
                    {r.n} · {r.type}
                  </text>
                  <text x="278" y={y + 21} fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12.5" fill={isSel ? '#ffffff' : '#171c26'}>
                    {r.q}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="diagram-detail-panel">
          <strong>
            {rungs[sel].n}: {rungs[sel].type} Inquiry
          </strong>
          <span>
            <em>Example:</em> "{rungs[sel].q}" · <em>Unlocks:</em> {rungs[sel].reveals}
          </span>
        </div>
      </div>
    );
  }

  if (diagramId === 'research-pipeline' || diagramId === 'handoff-pipeline') {
    const isHandoff = diagramId === 'handoff-pipeline';
    const steps = isHandoff
      ? [
          { n: '1. Specify', owner: 'HUMAN', desc: 'Define outcome, acceptance criteria, and hard boundaries.' },
          { n: '2. Research', owner: 'AI', desc: 'Collect primary sources, competing data, and explicit gaps.' },
          { n: '3. Build', owner: 'AI', desc: 'Produce a draft artifact inside a draft-only sandbox.' },
          { n: '4. Evaluate', owner: 'AI + CHECK', desc: 'Run deterministic checks and independent critique.' },
          { n: '5. Revise', owner: 'AI', desc: 'Fix verified defects—stop if budget or source access fails.' },
          { n: '6. Release', owner: 'HUMAN', desc: 'Human owner inspects evidence and approves external action.' },
        ]
      : [
          { n: '1. Brief', owner: 'HUMAN', desc: 'State question, decision to enable, scope, and constraints.' },
          { n: '2. Investigate', owner: 'AI', desc: 'Map primary sources and competing hypotheses.' },
          { n: '3. Critique', owner: 'AI', desc: 'Hunt counterevidence, missing perspectives, and edge cases.' },
          { n: '4. Verify', owner: 'HUMAN', desc: 'Open primary passages, check dates, calculations, and scope.' },
          { n: '5. Synthesize', owner: 'HUMAN + AI', desc: 'Explain findings and uncertainties in your own words.' },
          { n: '6. Experiment', owner: 'HUMAN', desc: 'Convert verified insight into a small reversible test.' },
        ];
    const sel = activeIdx % steps.length;
    return (
      <div className="diagram-card">
        <div className="diagram-header">
          <div>
            <div className="diagram-kicker">Human-in-the-Loop Pipeline</div>
            <h3 className="diagram-title">
              {isHandoff ? 'Six-Stage Research-to-Delivery Agent Handoff' : 'Six-Stage Human-Directed AI Research Flow'}
            </h3>
          </div>
          <span className="diagram-hint">Click any stage to inspect ownership &amp; handoff criteria</span>
        </div>
        <div className="diagram-svg-wrap">
          <svg viewBox="0 0 680 148" role="img" aria-label="Human-in-the-loop six stage pipeline">
            {steps.map((s, i) => {
              const x = 10 + i * 111;
              const isSel = i === sel;
              const isHuman = s.owner.includes('HUMAN');
              return (
                <g key={s.n} onClick={() => setActiveIdx(i)} style={{ cursor: 'pointer' }}>
                  <rect
                    x={x}
                    y="22"
                    width="101"
                    height="96"
                    rx="8"
                    fill={isSel ? '#1b324b' : isHuman ? '#fdf2e8' : '#e9f4f2'}
                    stroke={isSel ? '#b85d19' : isHuman ? '#b85d19' : '#1f6e65'}
                    strokeWidth={isSel ? 2.5 : 1.3}
                  />
                  <text x={x + 50} y="48" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700" fill={isSel ? '#f5c798' : isHuman ? '#b85d19' : '#1f6e65'}>
                    {s.owner}
                  </text>
                  <text x={x + 50} y="76" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="700" fill={isSel ? '#ffffff' : '#171c26'}>
                    {s.n}
                  </text>
                  {i < steps.length - 1 && <path d={`M ${x + 101} 70 L ${x + 111} 70`} stroke="#687285" strokeWidth="2" />}
                </g>
              );
            })}
            <path d="M 405 118 Q 340 144 268 118" fill="none" stroke="#b85d19" strokeWidth="1.6" strokeDasharray="4 3" />
            <text x="340" y="141" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#b85d19">
              defect loopback
            </text>
          </svg>
        </div>
        <div className="diagram-detail-panel">
          <strong>
            {steps[sel].n} ({steps[sel].owner})
          </strong>
          <span>{steps[sel].desc}</span>
        </div>
      </div>
    );
  }

  if (diagramId === 'three-shelf-knowledge' || diagramId === 'context-stack') {
    const isStack = diagramId === 'context-stack';
    const layers = isStack
      ? [
          { name: 'Layer 5 · Learning Records', detail: 'Reviewed mistakes, fixed prompt gaps, and verified upgrades across runs.' },
          { name: 'Layer 4 · Run Checkpoints', detail: 'Active task spec, inputs used, budget spent, and proposed next step.' },
          { name: 'Layer 3 · Reference Library', detail: 'Dated authoritative docs, policies, and primary source links.' },
          { name: 'Layer 2 · Project State', detail: 'Current milestones, locked decisions, blockers, and open questions.' },
          { name: 'Layer 1 · Stable Guidance', detail: 'Core goals, quality standards, terminology, and non-negotiable boundaries.' },
        ]
      : [
          { name: 'Shelf 3 · Portfolio (Proven Capability)', detail: 'Tested workflows, shipped prototypes, analyses, and peer-reviewed artifacts.' },
          { name: 'Shelf 2 · Insights (Owned Understanding)', detail: 'Principles reconstructed in your own words from closed-book recall—plus failure modes.' },
          { name: 'Shelf 1 · Library (External Sources)', detail: 'Trusted papers, primary links, and dated references—never confused with mastery.' },
        ];
    const sel = activeIdx % layers.length;
    return (
      <div className="diagram-card">
        <div className="diagram-header">
          <div>
            <div className="diagram-kicker">{isStack ? 'Context Engineering Stack' : 'Personal Knowledge Architecture'}</div>
            <h3 className="diagram-title">{isStack ? 'Five-Layer Personal Agent Context Architecture' : 'Three Separate Shelves: Library → Insights → Portfolio'}</h3>
          </div>
          <span className="diagram-hint">Click any layer to inspect what belongs there</span>
        </div>
        <div className="diagram-svg-wrap">
          <svg viewBox="0 0 680 230" role="img" aria-label="Layered knowledge and context architecture">
            {layers.map((l, i) => {
              const stepH = isStack ? 36 : 58;
              const gap = isStack ? 8 : 14;
              const y = 14 + i * (stepH + gap);
              const inset = i * 14;
              const isSel = i === sel;
              return (
                <g key={l.name} onClick={() => setActiveIdx(i)} style={{ cursor: 'pointer' }}>
                  <rect
                    x={30 + inset}
                    y={y}
                    width={620 - inset * 2}
                    height={stepH}
                    rx="7"
                    fill={isSel ? '#1b324b' : i === 0 ? '#e9f4f2' : '#ffffff'}
                    stroke={isSel ? '#b85d19' : '#1b324b'}
                    strokeWidth={isSel ? 2.2 : 1.2}
                  />
                  <text x="340" y={y + stepH / 2 + 5} textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13.5" fontWeight="700" fill={isSel ? '#ffffff' : '#171c26'}>
                    {l.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="diagram-detail-panel">
          <strong>{layers[sel].name}</strong>
          <span>{layers[sel].detail}</span>
        </div>
      </div>
    );
  }

  if (diagramId === 'agent-architecture') {
    const boxes = [
      { title: 'Human Director', role: 'Accountability & Intent', detail: 'Sets outcome contract, approves permissions, audits evidence, and holds the kill-switch.' },
      { title: 'Agent Harness', role: 'Guardrails & Tools', detail: 'Enforces read-only/draft-only permissions, manages finite context, logs actions, and stops on anomalies.' },
      { title: 'AI Model', role: 'Reasoning Engine', detail: 'Interprets context, drafts deliverables, critiques gaps, and proposes next tool steps inside bounds.' },
    ];
    const sel = activeIdx % boxes.length;
    return (
      <div className="diagram-card">
        <div className="diagram-header">
          <div>
            <div className="diagram-kicker">Systems Architecture</div>
            <h3 className="diagram-title">Anatomy of a Safe Personal AI Agent</h3>
          </div>
          <span className="diagram-hint">Click any architectural component to inspect its boundary</span>
        </div>
        <div className="diagram-svg-wrap">
          <svg viewBox="0 0 680 180" role="img" aria-label="Three-box personal AI agent architecture">
            {boxes.map((b, i) => {
              const x = 18 + i * 226;
              const isSel = i === sel;
              return (
                <g key={b.title} onClick={() => setActiveIdx(i)} style={{ cursor: 'pointer' }}>
                  <rect
                    x={x}
                    y="28"
                    width="192"
                    height="112"
                    rx="10"
                    fill={isSel ? '#1b324b' : i === 0 ? '#fdf2e8' : i === 1 ? '#e9f4f2' : '#ffffff'}
                    stroke={isSel ? '#b85d19' : '#1b324b'}
                    strokeWidth={isSel ? 2.5 : 1.5}
                  />
                  <text x={x + 96} y="68" textAnchor="middle" fontFamily="Newsreader, serif" fontSize="18" fontWeight="600" fill={isSel ? '#ffffff' : '#122336'}>
                    {b.title}
                  </text>
                  <text x={x + 96} y="96" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={isSel ? '#f5c798' : '#b85d19'}>
                    {b.role}
                  </text>
                  {i < 2 && (
                    <>
                      <line x1={x + 194} y1="74" x2={x + 224} y2="74" stroke="#1b324b" strokeWidth="2" />
                      <line x1={x + 224} y1="96" x2={x + 194} y2="96" stroke="#1f6e65" strokeWidth="2" strokeDasharray="4 3" />
                    </>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
        <div className="diagram-detail-panel">
          <strong>
            {boxes[sel].title} — {boxes[sel].role}
          </strong>
          <span>{boxes[sel].detail}</span>
        </div>
      </div>
    );
  }

  if (diagramId === 'feedback-network' || diagramId === 'cooperation-map') {
    const isCoop = diagramId === 'cooperation-map';
    const spokes = isCoop
      ? [
          { name: 'Affected People', detail: 'Surface real lived pain and verify whether your draft actually helps.' },
          { name: 'Domain Experts', detail: 'Define true quality standards and spot flawed technical or policy assumptions.' },
          { name: 'Decision Owners', detail: 'Align scope, data permissions, and clear acceptance criteria early.' },
          { name: 'Collaborators', detail: 'Bring complementary craft and co-own execution milestones.' },
          { name: 'Reviewers', detail: 'Stress-test drafts against security, edge cases, and unintended harm.' },
        ]
      : [
          { name: 'Mentor', detail: 'Ask: "Which capability matters most for my next stage—and what blind spot do you see?"' },
          { name: 'Peer', detail: 'Ask: "What specific behavior helped or slowed down our collaboration this week?"' },
          { name: 'Collaborator', detail: 'Ask: "Where was my handoff or decision framing unclear?"' },
          { name: 'Customer / User', detail: 'Ask: "What was genuinely useful, confusing, or not worth switching for?"' },
          { name: 'AI Reviewer', detail: 'Ask: "List the 3 strongest counterarguments and missing tests in this draft."' },
        ];
    const sel = activeIdx % spokes.length;
    const cx = 340;
    const cy = 150;
    return (
      <div className="diagram-card">
        <div className="diagram-header">
          <div>
            <div className="diagram-kicker">{isCoop ? 'Collective Agency Map' : 'Multi-Perspective Signal Network'}</div>
            <h3 className="diagram-title">{isCoop ? 'Five Human Allies Around Every Outcome' : 'Your Five-Role Candid Feedback Network'}</h3>
          </div>
          <span className="diagram-hint">Click any outer node for exact ask guidance</span>
        </div>
        <div className="diagram-svg-wrap">
          <svg viewBox="0 0 680 300" role="img" aria-label="Five-node stakeholder network diagram">
            {spokes.map((s, i) => {
              const angle = ((i * 360) / 5 - 90) * (Math.PI / 180);
              const x = cx + 210 * Math.cos(angle);
              const y = cy + 108 * Math.sin(angle);
              const isSel = i === sel;
              return (
                <g key={s.name} onClick={() => setActiveIdx(i)} style={{ cursor: 'pointer' }}>
                  <line x1={cx} y1={cy} x2={x} y2={y} stroke={isSel ? '#b85d19' : '#c9bfa9'} strokeWidth={isSel ? 2.5 : 1.5} />
                  <rect x={x - 74} y={y - 22} width="148" height="44" rx="22" fill={isSel ? '#1b324b' : '#ffffff'} stroke={isSel ? '#b85d19' : '#1b324b'} strokeWidth={isSel ? 2.2 : 1.3} />
                  <text x={x} y={y + 5} textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12.5" fontWeight="700" fill={isSel ? '#ffffff' : '#171c26'}>
                    {s.name}
                  </text>
                </g>
              );
            })}
            <circle cx={cx} cy={cy} r="48" fill="#1f6e65" />
            <text x={cx} y={cy - 3} textAnchor="middle" fontFamily="Newsreader, serif" fontSize="15" fontWeight="600" fill="#ffffff">
              {isCoop ? 'Shared' : 'Your'}
            </text>
            <text x={cx} y={cy + 16} textAnchor="middle" fontFamily="Newsreader, serif" fontSize="15" fontWeight="600" fill="#ffffff">
              {isCoop ? 'Outcome' : 'Growth'}
            </text>
          </svg>
        </div>
        <div className="diagram-detail-panel">
          <strong>{spokes[sel].name}</strong>
          <span>{spokes[sel].detail}</span>
        </div>
      </div>
    );
  }

  if (diagramId === 'stage-gate-funnel') {
    const gates = [
      { stage: '1. Problem', gate: 'Recurring, painful need in a specific human segment.' },
      { stage: '2. Solution', gate: 'Consenting users finish the core job inside a minimum prototype.' },
      { stage: '3. Value', gate: 'Controlled pilot proves real improvement over current workaround.' },
      { stage: '4. Commercial', gate: 'Buyers commit money/budget & AI + support unit costs hold.' },
      { stage: '5. Fit & Scale', gate: 'Repeat retention, organic referrals, and reliable delivery.' },
    ];
    const sel = activeIdx % gates.length;
    return (
      <div className="diagram-card">
        <div className="diagram-header">
          <div>
            <div className="diagram-kicker">Scientific Stage-Gate Pipeline</div>
            <h3 className="diagram-title">Advance Only When Evidence Unlocks the Next Gate</h3>
          </div>
          <span className="diagram-hint">Click each gate to inspect required proof before expanding build</span>
        </div>
        <div className="diagram-svg-wrap">
          <svg viewBox="0 0 680 140" role="img" aria-label="Five-stage scientific evidence funnel">
            {gates.map((g, i) => {
              const x = 14 + i * 132;
              const h = 104 - i * 11;
              const y = (130 - h) / 2;
              const isSel = i === sel;
              return (
                <g key={g.stage} onClick={() => setActiveIdx(i)} style={{ cursor: 'pointer' }}>
                  <rect
                    x={x}
                    y={y}
                    width="120"
                    height={h}
                    rx="8"
                    fill={isSel ? '#1b324b' : '#ffffff'}
                    stroke={isSel ? '#b85d19' : '#1f6e65'}
                    strokeWidth={isSel ? 2.5 : 1.4}
                  />
                  <text x={x + 60} y={y + h / 2 + 5} textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="700" fill={isSel ? '#ffffff' : '#171c26'}>
                    {g.stage}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="diagram-detail-panel">
          <strong>Gate {gates[sel].stage} — Evidence Required to Advance</strong>
          <span>{gates[sel].gate}</span>
        </div>
      </div>
    );
  }

  if (diagramId === 'ninety-day-roadmap' || diagramId === 'independence-curve') {
    const isCurve = diagramId === 'independence-curve';
    const phases = isCurve
      ? [
          { label: 'Days 1–30', title: 'Borrowed Structure', desc: 'Weekly check-in with Accountability Partner; build daily cue & track evidence.' },
          { label: 'Days 31–60', title: 'Shared Navigation', desc: 'You initiate reviews & pick adjustments; partner helps on specific blockers.' },
          { label: 'Days 61–90', title: 'Self-Directed Execution', desc: 'You lead planning, audits, and value validation; partner joins Day-90 review.' },
          { label: 'Day 90+', title: 'Lifelong Flywheel', desc: 'Renew Cycle 2 independently—and offer encouragement to someone else beginning.' },
        ]
      : [
          { label: 'Days 1–30', title: 'Foundation', desc: 'Charter, Day-0 baseline, Explorer interviews, Learning Mode drill, Day-30 Go/Narrow Gate.' },
          { label: 'Days 31–60', title: 'Build & Amplify', desc: 'Minimum useful solution, 1 draft-only AI workflow, human feedback, Day-60 Continue/Pivot Gate.' },
          { label: 'Days 61–90', title: 'Validate & Share', desc: 'Narrow consenting release, real value audit, teach a peer unaided, Quarterly Retrospective.' },
        ];
    const sel = activeIdx % phases.length;
    return (
      <div className="diagram-card">
        <div className="diagram-header">
          <div>
            <div className="diagram-kicker">{isCurve ? 'Autonomy Shift (Days 1 → 90+)' : '90-Day Habit & Delivery Runway'}</div>
            <h3 className="diagram-title">{isCurve ? 'Gradual Transition from External Support to Self-Direction' : 'Three Phases of Your 90-Day Personal Operating System'}</h3>
          </div>
          <span className="diagram-hint">Click any phase to inspect deliverables &amp; gates</span>
        </div>
        <div className="diagram-svg-wrap">
          <svg viewBox="0 0 680 165" role="img" aria-label="90-day progression diagram">
            {isCurve && (
              <>
                <path d="M 40 130 Q 260 115 640 30" fill="none" stroke="#1f6e65" strokeWidth="3" />
                <path d="M 40 42 Q 280 58 640 132" fill="none" stroke="#b85d19" strokeWidth="2.2" strokeDasharray="6 4" />
                <text x="530" y="24" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="#1f6e65" fontWeight="600">
                  Self-Direction ↑
                </text>
                <text x="510" y="148" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="#b85d19" fontWeight="600">
                  External Prompts ↓
                </text>
              </>
            )}
            {phases.map((p, i) => {
              const w = isCurve ? 152 : 206;
              const x = 16 + i * (w + 14);
              const isSel = i === sel;
              return (
                <g key={p.label} onClick={() => setActiveIdx(i)} style={{ cursor: 'pointer' }}>
                  <rect
                    x={x}
                    y={isCurve ? 52 : 28}
                    width={w}
                    height="82"
                    rx="9"
                    fill={isSel ? '#1b324b' : 'rgba(255,255,255,0.92)'}
                    stroke={isSel ? '#b85d19' : '#1b324b'}
                    strokeWidth={isSel ? 2.5 : 1.4}
                  />
                  <text x={x + w / 2} y={isCurve ? 80 : 58} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600" fill={isSel ? '#f5c798' : '#b85d19'}>
                    {p.label}
                  </text>
                  <text x={x + w / 2} y={isCurve ? 105 : 86} textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13.5" fontWeight="700" fill={isSel ? '#ffffff' : '#171c26'}>
                    {p.title}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="diagram-detail-panel">
          <strong>
            {phases[sel].label} · {phases[sel].title}
          </strong>
          <span>{phases[sel].desc}</span>
        </div>
      </div>
    );
  }

  return null;
};
