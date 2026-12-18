import React, { createContext, useContext, useEffect, useState } from 'react';
import type { PersonaTrack } from '../data/types';

export interface KanbanCard {
  id: string;
  title: string;
  column: 'explore' | 'ready' | 'in-progress' | 'review' | 'done';
}

export interface LessonEntry {
  id: string;
  date: string;
  observation: string;
  story: string;
  question: string;
  nextExperiment: string;
}

export interface DiscoveryEntry {
  id: string;
  personRole: string;
  painSummary: string;
  signalType: 'compliment' | 'sample-data' | 'pilot' | 'paid';
}

export interface FlywheelState {
  persona: PersonaTrack;
  completedChapters: string[];
  openingIntention: string;
  // Ch 1
  maturityDomain: string;
  maturityChecks: boolean[];
  improvementCanvas: {
    capability: string;
    baseline: string;
    blindSpot: string;
    feedbackSource: string;
    experiment: string;
    evalDate: string;
  };
  // Ch 2
  frustration: string;
  questionLadder: string[];
  starredRung: number;
  researchDecision: string;
  // Ch 3
  learningCapability: string;
  learningLevel: string;
  learningModeScore: { urgency: number; unaidedFuture: number; highStakesVerify: number };
  // Ch 4
  lessons: LessonEntry[];
  reinvention: { strengths: string; retiring: string; emerging: string };
  ifThenCue: string;
  ifThenAction: string;
  // Ch 5
  outcomeSpec: {
    beneficiary: string;
    problem: string;
    outcome: string;
    criteria: string;
    boundaries: string;
    milestone: string;
  };
  kanban: KanbanCard[];
  // Ch 6
  agentContract: {
    roleName: string;
    outcome: string;
    approvedInputs: string;
    deliverable: string;
    acceptance: string;
    escalation: string;
  };
  agentRoi: { baselineMin: number; setupMin: number; reviewMin: number; acceptancePct: number };
  agentSafetyChecks: boolean[];
  // Ch 7
  decisionBrief: {
    purpose: string;
    decision: string;
    evidence: string;
    tradeoffs: string;
    nextStep: string;
  };
  trustRatings: { competence: number; reliability: number; candor: number; care: number; accountability: number };
  // Ch 8
  unitEcon: { price: number; aiCost: number; supportCost: number; fixedCost: number; customers: number; stress2x: boolean };
  discoveryLogs: DiscoveryEntry[];
  // Ch 9
  osCharter: {
    mattersMost: string;
    ninetyDayOutcome: string;
    protect: string;
    deprioritize: string;
    startDate: string;
  };
  weeklyChecks: boolean[];
  // Ch 10
  commitment: {
    firstAction: string;
    startDate: string;
    reviewDate: string;
    partnerName: string;
    partnerType: 'friend' | 'mentor' | 'colleague' | 'family';
    signature: string;
  };
}

const DEFAULT_STATE: FlywheelState = {
  persona: 'all',
  completedChapters: [],
  openingIntention: '',
  maturityDomain: 'AI-Assisted Decision & Workflow Design',
  maturityChecks: [true, true, false, false, false],
  improvementCanvas: {
    capability: '',
    baseline: '',
    blindSpot: '',
    feedbackSource: '',
    experiment: '',
    evalDate: '',
  },
  frustration: '',
  questionLadder: ['', '', '', '', '', ''],
  starredRung: 2,
  researchDecision: '',
  learningCapability: '',
  learningLevel: 'Intermediate practitioner',
  learningModeScore: { urgency: 2, unaidedFuture: 4, highStakesVerify: 4 },
  lessons: [],
  reinvention: { strengths: '', retiring: '', emerging: '' },
  ifThenCue: 'a key meeting hits the final 5 minutes without a clear owner',
  ifThenAction: 'ask who owns the next step and confirm the review date',
  outcomeSpec: {
    beneficiary: '',
    problem: '',
    outcome: '',
    criteria: '',
    boundaries: 'Approved non-confidential sources only; draft mode until human sign-off',
    milestone: '',
  },
  kanban: [
    { id: 'k1', title: 'Interview 2 people affected by the bottleneck', column: 'ready' },
    { id: 'k2', title: 'Draft one-page Outcome Specification', column: 'in-progress' },
    { id: 'k3', title: 'Test draft workflow on 5 sample records', column: 'explore' },
  ],
  agentContract: {
    roleName: 'Weekly Research & Decision Briefing Analyst',
    outcome: '',
    approvedInputs: 'Approved project notes and dated public sources only',
    deliverable: '1-page source-linked briefing highlighting decisions, risks, and open questions',
    acceptance: 'Every factual claim linked to a primary source; facts separated from inferences',
    escalation: 'Stop if sources conflict, dates are missing, or an external action is requested',
  },
  agentRoi: { baselineMin: 90, setupMin: 12, reviewMin: 30, acceptancePct: 80 },
  agentSafetyChecks: [true, true, false, false, false],
  decisionBrief: { purpose: '', decision: '', evidence: '', tradeoffs: '', nextStep: '' },
  trustRatings: { competence: 4, reliability: 4, candor: 3, care: 4, accountability: 4 },
  unitEcon: { price: 150, aiCost: 35, supportCost: 20, fixedCost: 500, customers: 10, stress2x: false },
  discoveryLogs: [],
  osCharter: {
    mattersMost: 'Meaningful craft, curiosity, family presence, and helping others grow',
    ninetyDayOutcome: '',
    protect: 'Sleep, family dinners, privacy boundaries, and unscheduled rest',
    deprioritize: 'Chasing weekly tool hype and starting unvalidated side projects',
    startDate: new Date().toISOString().slice(0, 10),
  },
  weeklyChecks: Array(12).fill(false),
  commitment: {
    firstAction: '',
    startDate: new Date().toISOString().slice(0, 10),
    reviewDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
    partnerName: '',
    partnerType: 'peer' as unknown as 'friend',
    signature: '',
  },
};

// Fix default partnerType cleanly
DEFAULT_STATE.commitment.partnerType = 'friend';

const STORAGE_KEY = 'flywheel_personal_os_v1';

interface ContextValue {
  state: FlywheelState;
  updateState: <K extends keyof FlywheelState>(key: K, value: FlywheelState[K]) => void;
  toggleChapterComplete: (slug: string) => void;
  resetAll: () => void;
  importState: (raw: Partial<FlywheelState>) => void;
  savedCount: number;
}

const FlywheelContext = createContext<ContextValue | null>(null);

export const FlywheelProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<FlywheelState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return DEFAULT_STATE;
      const parsed = JSON.parse(saved);
      return {
        ...DEFAULT_STATE,
        ...parsed,
        improvementCanvas: { ...DEFAULT_STATE.improvementCanvas, ...(parsed.improvementCanvas || {}) },
        reinvention: { ...DEFAULT_STATE.reinvention, ...(parsed.reinvention || {}) },
        outcomeSpec: { ...DEFAULT_STATE.outcomeSpec, ...(parsed.outcomeSpec || {}) },
        agentContract: { ...DEFAULT_STATE.agentContract, ...(parsed.agentContract || {}) },
        agentRoi: { ...DEFAULT_STATE.agentRoi, ...(parsed.agentRoi || {}) },
        decisionBrief: { ...DEFAULT_STATE.decisionBrief, ...(parsed.decisionBrief || {}) },
        trustRatings: { ...DEFAULT_STATE.trustRatings, ...(parsed.trustRatings || {}) },
        unitEcon: { ...DEFAULT_STATE.unitEcon, ...(parsed.unitEcon || {}) },
        osCharter: { ...DEFAULT_STATE.osCharter, ...(parsed.osCharter || {}) },
        commitment: { ...DEFAULT_STATE.commitment, ...(parsed.commitment || {}) },
      };
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const updateState = <K extends keyof FlywheelState>(key: K, value: FlywheelState[K]) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const toggleChapterComplete = (slug: string) => {
    setState((prev) => {
      const exists = prev.completedChapters.includes(slug);
      return {
        ...prev,
        completedChapters: exists
          ? prev.completedChapters.filter((s) => s !== slug)
          : [...prev.completedChapters, slug],
      };
    });
  };

  const resetAll = () => setState(DEFAULT_STATE);

  const importState = (raw: Partial<FlywheelState>) => {
    setState((prev) => ({ ...prev, ...raw }));
  };

  const savedCount =
    (state.openingIntention.trim() ? 1 : 0) +
    (state.improvementCanvas.capability.trim() ? 1 : 0) +
    (state.frustration.trim() ? 1 : 0) +
    (state.learningCapability.trim() ? 1 : 0) +
    (state.lessons.length > 0 ? 1 : 0) +
    (state.outcomeSpec.outcome.trim() ? 1 : 0) +
    (state.agentContract.outcome.trim() ? 1 : 0) +
    (state.decisionBrief.decision.trim() ? 1 : 0) +
    (state.discoveryLogs.length > 0 ? 1 : 0) +
    (state.osCharter.ninetyDayOutcome.trim() ? 1 : 0) +
    (state.commitment.signature.trim() ? 1 : 0);

  return (
    <FlywheelContext.Provider
      value={{ state, updateState, toggleChapterComplete, resetAll, importState, savedCount }}
    >
      {children}
    </FlywheelContext.Provider>
  );
};

export function useFlywheel(): ContextValue {
  const ctx = useContext(FlywheelContext);
  if (!ctx) throw new Error('useFlywheel must be used within FlywheelProvider');
  return ctx;
}
