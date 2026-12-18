export type PartId = 'preface' | 'part-1' | 'part-2' | 'part-3' | 'conclusion';

export type PersonaTrack = 'all' | 'student' | 'leader' | 'founder' | 'educator';

export interface ResearchNote {
  citation: string;
  finding: string;
  implication: string;
  doiOrUrl?: string;
}

export interface PullQuote {
  text: string;
  attribution: string;
  context?: string;
}

export interface ComparisonRow {
  left: string;
  right: string;
  note?: string;
}

export interface ChapterSection {
  id: string;
  number?: string;
  heading: string;
  paragraphs: string[];
  callout?: {
    label: string;
    title: string;
    body: string;
    tone?: 'sage' | 'ochre' | 'navy';
  };
  dialogue?: {
    context: string;
    lines: { speaker: string; text: string }[];
  };
  bullets?: { lead: string; text: string }[];
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  diagramId?: string;
  pullQuote?: PullQuote;
  personaHighlight?: {
    track: Exclude<PersonaTrack, 'all'>;
    label: string;
    text: string;
  };
}

export interface HomeworkMeta {
  id: string;
  title: string;
  duration: string;
  habitGoal: string;
  deliverables: string[];
  downloadFile: string;
  calendarTitle: string;
  calendarDescription: string;
}

export interface ChapterData {
  slug: string;
  index: number;
  label: string;
  partId: PartId;
  partTitle: string;
  title: string;
  subtitle: string;
  epigraph: PullQuote;
  heroImage: string;
  heroCaption: string;
  readingMinutes: number;
  flywheelStages: string[];
  summaryBullets: string[];
  leadIn: {
    heading: string;
    paragraphs: string[];
  };
  sections: ChapterSection[];
  reusablePrompt?: {
    title: string;
    purpose: string;
    template: string;
  };
  labId: string;
  labTitle: string;
  labSubtitle: string;
  homework: HomeworkMeta;
  closing: {
    heading: string;
    paragraphs: string[];
    nextBridge?: string;
  };
  research: ResearchNote[];
}
