import type { ChapterData } from '../data/types';
import { AUTHOR_PROFILE } from '../data/chapters';
import type { FlywheelState } from '../context/FlywheelContext';

export function downloadTextFile(filename: string, content: string, mime = 'text/markdown;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadIcsEvent(title: string, description: string, startDateStr?: string, durationMin = 25) {
  const base = startDateStr ? new Date(`${startDateStr}T09:00:00`) : new Date(Date.now() + 86400000);
  if (Number.isNaN(base.getTime())) return;
  const end = new Date(base.getTime() + durationMin * 60000);
  const fmt = (d: Date) =>
    d
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Individual Improvement Flywheel//Satya Gunampalli//EN',
    'BEGIN:VEVENT',
    `UID:flywheel-${Date.now()}@g5infotech.com`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(base)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${title.replace(/\n/g, ' ')}`,
    `DESCRIPTION:${description.replace(/\n/g, '\\n')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  downloadTextFile(`${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`, ics, 'text/calendar;charset=utf-8');
}

export function downloadSpacedReviewIcs(topic: string, startDateStr: string) {
  const base = startDateStr ? new Date(`${startDateStr}T09:00:00`) : new Date();
  const offsets = [1, 4, 10, 21];
  const fmt = (d: Date) =>
    d
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z');

  const events = offsets.map((days, idx) => {
    const start = new Date(base.getTime() + days * 86400000);
    const end = new Date(start.getTime() + 20 * 60000);
    return [
      'BEGIN:VEVENT',
      `UID:flywheel-spaced-${idx}-${Date.now()}@g5infotech.com`,
      `DTSTAMP:${fmt(new Date())}`,
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:Active Recall #${idx + 1} (Day +${days}): ${topic}`,
      `DESCRIPTION:Close notes and explain ${topic} from memory, check gaps, and test one unfamiliar example (Roediger & Karpicke, 2006).`,
      'END:VEVENT',
    ].join('\r\n');
  });

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Individual Improvement Flywheel//Spaced Retrieval//EN',
    ...events,
    'END:VCALENDAR',
  ].join('\r\n');

  downloadTextFile(
    `spaced-retrieval-${topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 32)}.ics`,
    ics,
    'text/calendar;charset=utf-8'
  );
}

export function openPrintableHomework(ch: ChapterData) {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${ch.homework.title}</title>
<style>
  body { font-family: Georgia, serif; max-width: 760px; margin: 36px auto; padding: 0 24px; color: #171C26; line-height: 1.6; }
  h1 { font-size: 24px; border-bottom: 2px solid #1B324B; padding-bottom: 8px; color: #1B324B; margin-bottom: 6px; }
  .meta { font-family: -apple-system, sans-serif; font-size: 13px; color: #475163; margin-bottom: 22px; }
  h2 { font-family: -apple-system, sans-serif; font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; color: #B85D19; margin-top: 24px; }
  .box { border: 1px solid #cbd5e1; border-radius: 6px; padding: 14px 16px; margin: 10px 0 18px; min-height: 54px; background: #faf8f4; }
  table { width: 100%; border-collapse: collapse; margin: 14px 0; font-family: -apple-system, sans-serif; font-size: 13px; }
  th, td { border: 1px solid #cbd5e1; padding: 10px 12px; text-align: left; }
  th { background: #1B324B; color: #fff; }
  .prompt { font-family: monospace; font-size: 12px; background: #f3efe7; padding: 14px; border-left: 3px solid #1F6E65; white-space: pre-wrap; }
  .footer { margin-top: 32px; padding-top: 12px; border-top: 1px solid #cbd5e1; font-size: 12px; color: #6B7485; font-family: -apple-system, sans-serif; }
  @media print { .no-print { display: none; } body { margin: 12px auto; } }
</style>
</head>
<body>
  <div class="no-print" style="margin-bottom:18px;">
    <button onclick="window.print()" style="background:#1B324B;color:#fff;border:none;padding:10px 18px;border-radius:6px;cursor:pointer;font-weight:600;">Print or Save as PDF</button>
  </div>
  <h1>${ch.homework.title}</h1>
  <div class="meta"><strong>${ch.label}:</strong> ${ch.title} · <strong>Time:</strong> ${ch.homework.duration} · <strong>Habit Goal:</strong> ${ch.homework.habitGoal}</div>
  <h2>1. Action Deliverables</h2>
  <ul>${ch.homework.deliverables.map((d) => `<li style="margin-bottom:6px;">&#9744; ${d}</li>`).join('')}</ul>
  <h2>2. Guided Skill & Habit Worksheet</h2>
  <p><strong>Focus Skill or Workflow:</strong></p><div class="box"></div>
  <p><strong>Observable Day-0 Baseline Evidence:</strong></p><div class="box"></div>
  <p><strong>Smallest Reversible Experiment &amp; If-Then Trigger:</strong></p><div class="box"></div>
  <p><strong>Candid Feedback Partner &amp; End-of-Week Lesson:</strong></p><div class="box"></div>
  <h2>3. 7-Day Habit Momentum Log</h2>
  <table>
    <thead><tr><th style="width:80px;">Day</th><th style="width:110px;">Completed</th><th>Observation, Friction, or Lesson</th></tr></thead>
    <tbody>${[1, 2, 3, 4, 5, 6, 7].map((d) => `<tr><td>Day ${d}</td><td>&#9744; Yes</td><td></td></tr>`).join('')}</tbody>
  </table>
  ${
    ch.reusablePrompt
      ? `<h2>4. Copy-Ready AI Practice Prompt (${ch.reusablePrompt.title})</h2><div class="prompt">${ch.reusablePrompt.template}</div>`
      : ''
  }
  <div class="footer">The Compounding Human · ${AUTHOR_PROFILE.name} (${AUTHOR_PROFILE.email}) · ${AUTHOR_PROFILE.profileUrl}</div>
</body>
</html>`;
  const w = window.open('', '_blank');
  if (w) {
    w.document.write(html);
    w.document.close();
  }
}

export function exportFullPlaybookMarkdown(state: FlywheelState) {
  const level = Math.max(1, state.maturityChecks.filter(Boolean).length);
  const netSaved = state.agentRoi.baselineMin - (state.agentRoi.setupMin + state.agentRoi.reviewMin);
  const aiEff = state.unitEcon.stress2x ? state.unitEcon.aiCost * 2 : state.unitEcon.aiCost;
  const contrib = state.unitEcon.price - aiEff - state.unitEcon.supportCost;

  const md = [
    `# The Compounding Human — Complete Personal OS Playbook`,
    `**Generated:** ${new Date().toLocaleDateString()} · **Track:** ${state.persona}`,
    `**Companion to:** *The Compounding Human: Designing the Feedback Loops That Turn Experience into Mastery and Value* by ${AUTHOR_PROFILE.name} (${AUTHOR_PROFILE.email})`,
    ``,
    `---`,
    ``,
    `## Day-0 Opening Intention (Preface)`,
    state.openingIntention || '_(Not yet recorded)_',
    ``,
    `## Chapter 1 · Baseline Maturity & Personal Improvement Canvas`,
    `- **Domain:** ${state.maturityDomain}`,
    `- **Evidence-Backed Maturity Level:** Level ${level} / 5`,
    `- **Priority Capability:** ${state.improvementCanvas.capability || '—'}`,
    `- **Baseline Evidence:** ${state.improvementCanvas.baseline || '—'}`,
    `- **Blind Spot / Constraint:** ${state.improvementCanvas.blindSpot || '—'}`,
    `- **Feedback Source:** ${state.improvementCanvas.feedbackSource || '—'}`,
    `- **First Small Experiment:** ${state.improvementCanvas.experiment || '—'}`,
    ``,
    `## Chapter 2 · Explorer Question Ladder`,
    `- **Starting Friction:** ${state.frustration || '—'}`,
    `- **Starred High-Leverage Question:** ${state.questionLadder[state.starredRung] || '—'}`,
    `- **Target Decision:** ${state.researchDecision || '—'}`,
    ``,
    `## Chapter 3 · Learning Craft`,
    `- **Target Capability:** ${state.learningCapability || '—'} (${state.learningLevel})`,
    ``,
    `## Chapter 4 · Reflection, Lesson Log & Reinvention`,
    `- **If-Then Implementation Intention:** When ${state.ifThenCue}, I will ${state.ifThenAction}.`,
    `- **Enduring Strengths:** ${state.reinvention.strengths || '—'}`,
    `- **Retiring Methods:** ${state.reinvention.retiring || '—'}`,
    `- **Emerging Opportunities:** ${state.reinvention.emerging || '—'}`,
    `- **Logged Lesson Cards:** ${state.lessons.length}`,
    ...state.lessons.map((l) => `  - [${l.date}] Fact: ${l.observation} → Next test: ${l.nextExperiment}`),
    ``,
    `## Chapter 5 · Super Agency Outcome Spec & Execution Board`,
    `- **Beneficiary:** ${state.outcomeSpec.beneficiary || '—'}`,
    `- **Desired Outcome:** ${state.outcomeSpec.outcome || '—'}`,
    `- **Acceptance Criteria:** ${state.outcomeSpec.criteria || '—'}`,
    `- **Boundaries:** ${state.outcomeSpec.boundaries || '—'}`,
    `- **Board Cards:** ${state.kanban.map((k) => `[${k.column}] ${k.title}`).join('; ')}`,
    ``,
    `## Chapter 6 · Personal AI Agent Contract & Net ROI`,
    `- **Role:** ${state.agentContract.roleName}`,
    `- **Outcome:** ${state.agentContract.outcome || '—'}`,
    `- **Approved Inputs:** ${state.agentContract.approvedInputs}`,
    `- **Estimated Net Time Saved per Run:** ${netSaved} minutes (after ${state.agentRoi.setupMin + state.agentRoi.reviewMin} min setup & human review)`,
    ``,
    `## Chapter 7 · Decision-First Brief & Trust Pulse`,
    `- **Decision Needed:** ${state.decisionBrief.decision || '—'}`,
    `- **Trust Self-Audit (1–5):** Competence ${state.trustRatings.competence}, Reliability ${state.trustRatings.reliability}, Candor ${state.trustRatings.candor}, Care ${state.trustRatings.care}, Accountability ${state.trustRatings.accountability}`,
    ``,
    `## Chapter 8 · Founder Unit Economics & Discovery`,
    `- **Model Contribution / Customer:** $${contrib}/month (${state.unitEcon.price > 0 ? ((contrib / state.unitEcon.price) * 100).toFixed(1) : '0'}% margin; AI cost ${state.unitEcon.stress2x ? '2x stressed' : 'baseline'})`,
    `- **Logged Real Human Interviews:** ${state.discoveryLogs.length}`,
    ``,
    `## Chapter 9 · Quarterly Personal Operating System Charter`,
    `- **Start Date:** ${state.osCharter.startDate}`,
    `- **What Matters Most:** ${state.osCharter.mattersMost}`,
    `- **One Meaningful 90-Day Outcome:** ${state.osCharter.ninetyDayOutcome || '—'}`,
    `- **Protected Boundaries:** ${state.osCharter.protect}`,
    `- **Deliberately Deprioritized:** ${state.osCharter.deprioritize}`,
    `- **12-Week Progress:** ${state.weeklyChecks.filter(Boolean).length} / 12 weeks checked off`,
    ``,
    `## Conclusion · Signed Personal Commitment`,
    `- **First Scheduled Action:** ${state.commitment.firstAction || '—'}`,
    `- **Start Date:** ${state.commitment.startDate} · **First Review:** ${state.commitment.reviewDate}`,
    `- **Accountability Partner:** ${state.commitment.partnerName || '—'} (${state.commitment.partnerType})`,
    `- **Signed:** ${state.commitment.signature || '_(Unsigned)_'}`,
  ].join('\n');

  downloadTextFile('my-individual-improvement-flywheel-playbook.md', md);
}
