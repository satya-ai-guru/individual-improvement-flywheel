import type { ChapterData } from './types';

export const chaptersPart3: ChapterData[] = [
  {
    slug: 'chapter-09',
    index: 9,
    label: 'Chapter 9',
    partId: 'part-3',
    partTitle: 'Part III — Creating Value',
    title: 'Building Your Personal Operating System',
    subtitle: 'A Calm 90-Day Blueprint for Compounding Self-Improvement in Ordinary Life',
    epigraph: {
      text: 'You cannot manage other people unless you manage yourself first.',
      attribution: 'Peter F. Drucker',
      context: 'Managing Oneself, Harvard Business Review',
    },
    heroImage: './images/ch09.jpg',
    heroCaption: 'Seven tidy alcoves surrounding one steady flywheel—designed for ordinary weeks, not heroic bursts.',
    readingMinutes: 10,
    flywheelStages: ['Explore', 'Observe', 'Reflect', 'Learn', 'Experiment', 'Build', 'Validate', 'Adapt', 'Share'],
    summaryBullets: [
      'Why real habits take a median of 66 days—not 21—and why missing a single day does not break the chain (Lally et al., 2010).',
      'Drafting a one-page Personal Charter that names what you will protect and deprioritize before optimizing any routine.',
      'Assembling the unified 7-Collection Personal Workspace (nesting Chapter 3’s Learning Repository cleanly inside it).',
      'Executing the three-phase, 12-week 90-Day Roadmap with explicit Day 30 and Day 60 course-correction gates.',
    ],
    leadIn: {
      heading: 'Ninety days from today',
      paragraphs: [
        'Fast-forward ninety days from this morning. You have explored an unfamiliar domain with sharp questions, built a tangible skill you can demonstrate unaided, shipped one small artifact real people actually tested, integrated a bounded AI workflow without surrendering your judgment, and helped at least one peer grow. No miraculous personality transplant happened—you simply wired a lightweight operating model that turns ordinary weeks into compounding progress.',
        'A Personal Operating System is not another bloated productivity app. It is the small, coherent weave of direction, routines, curated context, trusted relationships, and feedback gates that helps you choose wisely and follow through without burning out. This chapter brings every framework from Chapters 1 through 8 into one unified blueprint—setting the stage for your 15-minute launch ritual in the Conclusion.',
      ],
    },
    sections: [
      {
        id: 'ch9-charter-before-routines',
        number: '01',
        heading: 'Define your personal charter before optimizing routines',
        paragraphs: [
          'A computer will gladly execute a useless script forever without once asking why. Humans fall into the exact same trap when we polish habits that no longer serve what we value. Before building dashboards or commissioning AI agents, write a concise quarterly Personal Charter anchored to five questions: What matters most right now? Which single capability will I build? What one 90-day outcome makes this quarter worthwhile? What non-negotiable boundaries (family, rest, privacy, ethics) will I protect? And what promising distractions will I deliberately deprioritize?',
          'Select ONE primary 90-day outcome and at most ONE supporting capability. Narrow focus finishes projects and teaches real lessons; ten simultaneous resolutions produce only guilt.',
        ],
        table: {
          caption: 'Figure 9.1 — Sample Quarterly Personal Charter',
          headers: ['Charter Pillar', 'Illustrative Commitment'],
          rows: [
            ['What matters most', 'Meaningful craft, deep curiosity, family presence, and uplifting others'],
            ['Capability to develop', 'Designing and auditing reliable AI-assisted workflows in my domain'],
            ['One 90-day outcome', 'Build and validate one practical tool or workflow with consenting users'],
            ['What I will protect', 'Family dinners, sleep, data confidentiality, and unscheduled rest'],
            ['Deliberately deprioritized', 'Chasing weekly tool hype and starting unrelated side projects'],
          ],
        },
      },
      {
        id: 'ch9-habit-science-and-rhythm',
        number: '02',
        heading: 'Design a rhythm built for ordinary, imperfect weeks',
        paragraphs: [
          'Popular self-help lore insists habits solidify in 21 days. Real behavioral science tells a far wiser, kinder story. Phillippa Lally, Cornelia van Jaarsveld, Henry Potts, and Jane Wardle (2010) tracked real-world habit formation and found that reaching automaticity took a median of 66 days—spanning 18 to 254 days depending on complexity. Just as encouragingly, missing an occasional single day had almost zero negative impact on long-term habit strength. Coupled with Wendy Wood and Dennis Rünger’s (2016) review showing that stable context cues beat willpower, the design lesson is unmistakable: give yourself a full 90-day runway, tie rituals to existing daily anchors, and never treat an interrupted week as a failed life.',
          'Harmonizing the reflection cadence introduced in Chapter 4 into your full Personal Operating System gives four clean rhythms: Daily (5–10 min: pick one priority, note one surprise), Weekly (30 min: run the 4-step Look Back → Learn → Choose → Connect review), Monthly (60 min: audit capabilities, AI quality, and relationships), and Quarterly (60–90 min: compare outcomes against Day-0 baseline and renew your charter).',
        ],
        callout: {
          label: 'The 66-Day Truth (Lally et al., 2010)',
          title: 'Why this roadmap spans 90 days—not 21',
          body: 'Real habits take a median of 66 days to stabilize, and single missed days do not erase progress. An interrupted week is never a failed life—simply shrink the next action to 10 minutes and restart cleanly.',
          tone: 'sage',
        },
      },
      {
        id: 'ch9-unified-workspace',
        number: '03',
        heading: 'Assemble your seven-collection personal workspace',
        paragraphs: [
          'You do not need expensive software; seven cleanly named folders in Markdown, Notion, or Google Drive are enough. Notice how this unified workspace directly absorbs the five-area Learning Repository from Chapter 3 (inside Collections 2 and 7) and the 5-Layer Agent Context Architecture from Chapter 6 (inside Collection 6)—one coherent home, zero duplicate systems:',
        ],
        table: {
          caption: 'Figure 9.2 — The Minimum Viable 7-Collection Personal Workspace',
          headers: ['Collection', 'What Lives Here'],
          rows: [
            ['01 · Direction', 'Quarterly Personal Charter, single 90-day outcome, and protected boundaries'],
            ['02 · Learning', 'Chapter 3 Learning Repository: questions, primary sources, own-word insights, recall drills'],
            ['03 · Projects', 'Outcome Specifications, WIP-limited Execution Board, and session handoff notes'],
            ['04 · Decisions', 'Timestamped Pre-Decision Predictions, rejected alternatives, and review dates'],
            ['05 · Reflection', 'Weekly review logs, After-Action Reviews, feedback notes, and Lesson Cards'],
            ['06 · AI Workflows', 'Approved Agent Contracts, curated context briefs, evaluation scorecards, and safety gates'],
            ['07 · Portfolio', 'Reviewed artifacts, real outcomes, contributor credits, and shareable lessons'],
          ],
        },
      },
      {
        id: 'ch9-balanced-scorecard',
        number: '04',
        heading: 'Measure capability without confusing it with busyness',
        paragraphs: [
          'Counting books bought, AI prompts run, or hours logged rewards motion rather than growth. Pick three to five outcome indicators from the Balanced Scorecard (Exploration, Learning, Reflection, Execution, AI Amplification, Collaboration, Value Creation) and compare honestly against your Day-0 baseline. Always remember the boundary between measuring an experiment and judging yourself: metrics exist to steer your system, never to grade your worth as a human being.',
        ],
        diagramId: 'ninety-day-roadmap',
      },
      {
        id: 'ch9-ninety-day-phases',
        number: '05',
        heading: 'Walk the 12-week roadmap—with three Day-90 snapshots',
        paragraphs: [
          'Your 90-day cycle unfolds across three disciplined 30-day phases with two explicit stop-or-steer checkpoints:',
        ],
        bullets: [
          {
            lead: 'Phase 1 — Days 1–30 (Foundation):',
            text: 'Week 1: Write Charter & Day-0 baseline. Week 2: Run Explorer interviews & Question Ladder. Week 3: Practice one core capability with guardrailed AI tutoring. Week 4: Lock Outcome Spec & hit the Day-30 Go/Narrow Gate.',
          },
          {
            lead: 'Phase 2 — Days 31–60 (Build & Amplify):',
            text: 'Week 5: Build minimum useful version. Week 6: Introduce ONE draft-only AI workflow with explicit tests. Week 7: Gather candid human feedback (listen before explaining). Week 8: Assess review burden, accuracy, and safety boundaries at the Day-60 Continue/Pivot Gate.',
          },
          {
            lead: 'Phase 3 — Days 61–90 (Validate & Share):',
            text: 'Week 9: Deliver to a narrow consenting audience. Week 10: Measure actual behavioral change—not polite compliments. Week 11: Fold lessons into reusable templates and retire unhelpful rituals. Week 12 & Days 85–90: Teach one peer unaided, run your Quarterly Retrospective, and pick Cycle 2.',
          },
        ],
        callout: {
          label: 'Ninety Days Later — Three Different Journeys',
          title: 'How Maya, Arjun, and Daniel closed Cycle 1',
          body: 'Maya’s technology leadership pilot cut weekly program-update prep from 90 to 55 minutes (including full human verification) while catching cross-team risks a week earlier—and her peer leads adopted the template. Arjun shipped his municipal transit brief, earned strong mentor critique, launched a small campus study tool, and entered interviews explaining every architectural trade-off cold. Daniel completed 18 contractor interviews, pivoted specifically to high-volume service teams, signed his first two paying pilot customers, and tuned his AI model routing to hold a 60%+ margin. Three different lives; one living flywheel.',
          tone: 'navy',
        },
      },
    ],
    labId: 'ch09-os-lab',
    labTitle: 'Live Lab: Your Auto-Assembled Personal Operating System Command Center',
    labSubtitle: 'Everything you saved across Chapters 1–8 automatically syncs here—plus a dated 12-week Roadmap Generator, Weekly Review Timer, and 7-Folder Starter Vault download.',
    homework: {
      id: 'hw-09',
      title: 'Chapter 9 Homework: Personal OS Blueprint & 7-Folder Starter Vault',
      duration: '45-minute setup + 30 min/week',
      habitGoal: 'Unify your charter, workspace folders, balanced scorecard, and dated 12-week milestones into one calm home.',
      deliverables: [
        'One-page Quarterly Personal Charter & 10-Component Personal OS Canvas',
        'Downloaded & initialized 7-Collection Workspace folders (starter vault zip)',
        'Dated 12-Week Roadmap with Day 30 & Day 60 review invites on your calendar',
      ],
      downloadFile: './downloads/09-chapter-09-personal-os-homework.md',
      calendarTitle: 'Flywheel Ch. 9: Weekly 30-Min Personal OS Review',
      calendarDescription: 'Run the 4-step Weekly Review: Look Back, Learn, Choose one priority, and Connect with one ally.',
    },
    closing: {
      heading: 'A system built to evolve with you',
      paragraphs: [
        'A filled canvas changes nothing until it meets Monday morning. You now hold the complete architecture of your Personal Operating System—your direction, your workspace, your AI safeguards, and your 90-day map.',
      ],
      nextBridge: 'Turn directly to the Conclusion for your 15-minute Day-1 Launch Ritual, your Accountability Partner toolkit, and your personal commitment to begin.',
    },
    research: [
      {
        citation: 'Lally, P., van Jaarsveld, C. H. M., Potts, H. W. W., & Wardle, J. (2010). How are habits formed: Modelling habit formation in the real world. European Journal of Social Psychology, 40(6), 998–1009.',
        finding: 'Daily behaviors reached habit automaticity in a median of 66 days (range 18–254), and isolated missed days did not derail formation.',
        implication: 'Scientifically justifies a compassionate 90-day runway over 21-day gimmicks.',
        doiOrUrl: 'https://doi.org/10.1002/ejsp.674',
      },
      {
        citation: 'Wood, W., & Rünger, D. (2016). Psychology of habit. Annual Review of Psychology, 67, 289–314.',
        finding: 'Durable habits are driven by repeating behaviors inside consistent environmental cues rather than relying on fragile daily motivation.',
        implication: 'Shapes the ordinary-life anchor rhythm and environment design.',
        doiOrUrl: 'https://doi.org/10.1146/annurev-psych-122414-033417',
      },
      {
        citation: 'Drucker, P. F. (1999). Managing oneself. Harvard Business Review, March–April 1999.',
        finding: 'Knowledge workers sustain decades of growth through feedback analysis—recording expected outcomes and comparing them against results.',
        implication: 'Informs the Decisions collection and Quarterly Retrospective.',
      },
    ],
  },

  {
    slug: 'conclusion',
    index: 10,
    label: 'Conclusion',
    partId: 'conclusion',
    partTitle: 'Launchpad & Call to Action',
    title: 'The Commitment to Keep Evolving',
    subtitle: 'Your 15-Minute Day-1 Launchpad, Human Support System, and Seven Commitments',
    epigraph: {
      text: 'The future of humanity alongside AI will be shaped not only by the machines we build, but by the humans we choose to become.',
      attribution: 'Satya Gunampalli',
    },
    heroImage: './images/ch10.jpg',
    heroCaption: 'Start where you stand, bring one trusted ally for the first stretch, and take the first deliberate step today.',
    readingMinutes: 7,
    flywheelStages: ['Experiment', 'Validate', 'Adapt', 'Share'],
    summaryBullets: [
      'Breaking the inspiration trap in 15 minutes: locking your Day-1 calendar action from your Chapter 9 OS.',
      'Zooming into Week 1 day-by-day—and designing your physical and digital environment to support follow-through.',
      'Borrowing human support without shame using the Accountability Partner script—and graduating smoothly to self-direction.',
      'Five behavioral signals the flywheel has taken root, the Seven Commitments, and your signed personal pledge.',
    ],
    leadIn: {
      heading: 'The book ends here. Your practice begins now.',
      paragraphs: [
        'There is a quiet danger built into every book on human growth: we can mistake the warm rush of inspiration for the act of changing our lives. We highlight sharp paragraphs, close the cover feeling energized, and let Monday morning pull us straight back into old grooves.',
        'Knowledge transforms us only when it alters a calendar block, a conversation, or an experiment. Do not wait for the next model release, the ideal course, a new title, or someone else’s permission. Take fifteen minutes right now—before closing this page—to turn your Chapter 9 Personal Operating System into motion.',
      ],
    },
    sections: [
      {
        id: 'conc-first-action',
        number: '01',
        heading: 'Turn your Chapter 9 outcome into one scheduled Day-1 block',
        paragraphs: [
          'Pull the single 90-day outcome you defined in your Chapter 9 Personal Charter and convert it into one concrete 20-minute calendar appointment within the next 48 hours—for example: "Tuesday at 7:00 p.m.: spend 20 minutes drafting my problem brief and listing three people to interview." Prepare the single notebook or folder ahead of time so starting requires zero friction.',
          'Break Week 1 of your 90-day roadmap into seven compact daily beats—just 15 to 20 minutes a day (or two focused sessions if your week is tight): Day 1 Commit & schedule; Day 2 Run baseline; Day 3 Learn one core concept in your own words; Day 4 Build a tiny first draft; Day 5 Gather one external check; Day 6 Refine from evidence; Day 7 Run your first 5-minute pulse review.',
        ],
        table: {
          caption: 'Worksheet C.1 — Your 5-Minute Weekly Pulse Check (Companion to Chapter 9’s Monthly Scorecard)',
          headers: ['Pulse Dimension', 'Question to Score (On Course / Adjust / Blocked)'],
          rows: [
            ['Learning', 'Can I demonstrate or explain one new capability unaided?'],
            ['Action', 'Did I complete my single scheduled next step?'],
            ['Value', 'Did someone benefit, or did I validate a real hypothesis?'],
            ['Reflection', 'Did I adjust my method based on honest evidence?'],
          ],
        },
      },
      {
        id: 'conc-borrow-support',
        number: '02',
        heading: 'Borrow human support while building independence',
        paragraphs: [
          'A self-improving human is never someone who refuses help. It is someone who knows what support unlocks momentum—and steadily grows into self-direction. Invite one friend, peer, mentor, parent, or colleague to hold a light 10-minute weekly check-in during your first month. Keep the arrangement voluntary, honest, and safe: accountability should make setbacks easier to share, never tempting to hide.',
          'For parents, teachers, and mentors supporting someone else’s 90-day journey: resist micromanaging every task. Ask what outcome excites them, guard quiet time for safe experiments, offer crisp respectful feedback, and celebrate honest lessons alongside wins.',
        ],
        callout: {
          label: 'Ready-to-Send Invitation Script',
          title: 'Ask one trusted person to be your Month-1 Accountability Partner',
          body: '"I am starting a 90-day personal improvement cycle focused on [my goal]. For the next four weeks, would you be willing to do a brief 10-minute weekly check-in? I will share what I planned, what actually happened, what I learned, and my single next step. Your honest feedback and encouragement would mean a lot as I get the routine rolling."',
          tone: 'ochre',
        },
      },
      {
        id: 'conc-transition-independence',
        number: '03',
        heading: 'Graduate from external structure to self-direction',
        paragraphs: [
          'Support scaffolds independence—it does not replace it. Notice how responsibility shifts naturally across your first ninety days, and watch for five unmistakable signs that your flywheel is now turning under its own power:',
        ],
        diagramId: 'independence-curve',
        bullets: [
          { lead: 'You initiate:', text: 'You pick a meaningful next action without waiting for a nudge.' },
          { lead: 'You notice:', text: 'You spot the difference between busy activity and real evidence.' },
          { lead: 'You adjust:', text: 'You update your approach cleanly when reality pushes back.' },
          { lead: 'You seek help wisely:', text: 'You know when to bring in a human expert or a bounded AI tool.' },
          { lead: 'You restart cleanly:', text: 'After an interrupted week, you shrink the next step and begin again without guilt.' },
        ],
      },
      {
        id: 'conc-seven-commitments',
        number: '04',
        heading: 'The seven commitments of a lifelong builder',
        paragraphs: [
          'Do not allow the person you have been to become a ceiling on the person you can become. Carry these seven mutually reinforcing commitments into every season ahead:',
        ],
        bullets: [
          { lead: 'Be an explorer:', text: 'Keep asking questions that open doors and challenge comfortable assumptions.' },
          { lead: 'Be a learner:', text: 'Earn understanding through active recall, real projects, and teaching—never passive scrolling.' },
          { lead: 'Be reflective:', text: 'Face mistakes and wins honestly, and convert every experience into sharper judgment.' },
          { lead: 'Be an agent of change:', text: 'Act on meaningful intentions within ethical boundaries and own real outcomes.' },
          { lead: 'Be a wise director of AI:', text: 'Supply crisp intent and context, verify rigorously, and never outsource your conscience.' },
          { lead: 'Be deeply human:', text: 'Listen with presence, earn trust, welcome dissent, and lift the capability of others.' },
          { lead: 'Be a creator of value:', text: 'Start with real human needs, test honestly, and build what genuinely serves.' },
        ],
        pullQuote: {
          text: 'My hope is that, years from now, you will not remember every framework in this book. You will remember the moment you stopped waiting and began building your own future.',
          attribution: 'Satya Gunampalli',
        },
      },
    ],
    labId: 'ch10-launch-lab',
    labTitle: 'Live Lab: Day-1 Calendar Launcher, Partner Invite Builder & Signed Commitment Certificate',
    labSubtitle: 'Compare your Day-0 Preface intention against your final 90-day goal, schedule Day 1 onto your calendar, invite a partner, and download your complete signed Personal Flywheel Playbook.',
    homework: {
      id: 'hw-10',
      title: 'Conclusion Launch Kit: Signed Commitment, Week-1 Sprint & Partner Guide',
      duration: '15 minutes today + 7-day launch',
      habitGoal: 'Cross the gap from finishing the book to completing your first scheduled 20-minute action within 48 hours.',
      deliverables: [
        'Signed Personal Commitment Certificate (PNG/Printable PDF)',
        'Scheduled Day-1 Calendar Block (.ics) + Partner Invitation sent',
        'Complete Exported Personal Flywheel Playbook (all 11 sections unified)',
      ],
      downloadFile: './downloads/10-conclusion-launch-commitment-homework.md',
      calendarTitle: 'Flywheel Day 1 Launch: My First 20-Minute Action',
      calendarDescription: 'Begin your 90-day Individual Improvement Flywheel with one focused, concrete step.',
    },
    closing: {
      heading: 'The next step belongs to you',
      paragraphs: [
        'Do not wait for the world to become predictable—it never will. Do not wait until you feel completely ready—readiness is forged in motion. Start with one honest question, one small project, one candid conversation, and one scheduled twenty-minute block.',
        'Keep exploring. Keep learning. Keep creating. Keep evolving. The next step belongs to you—take it.',
        '— Satya Gunampalli (Book One of the Self-Improving Systems Series · Upcoming volumes extend this flywheel from the self-improving individual to self-improving teams and enterprises.)',
      ],
    },
    research: [
      {
        citation: 'Lally, P., van Jaarsveld, C. H. M., Potts, H. W. W., & Wardle, J. (2010). How are habits formed: Modelling habit formation in the real world. European Journal of Social Psychology, 40(6), 998–1009.',
        finding: 'Sustained context-cued repetition builds automaticity steadily across two to three months even with occasional missed days.',
        implication: 'Grounds the Restart-Without-Guilt rule and 90-day transition to self-direction.',
        doiOrUrl: 'https://doi.org/10.1002/ejsp.674',
      },
      {
        citation: 'Gollwitzer, P. M., & Sheeran, P. (2006). Implementation intentions and goal achievement. Advances in Experimental Social Psychology, 38, 69–119.',
        finding: 'Specifying exact day, time, and physical cue turns abstract commitment into executed action.',
        implication: 'Powers the 1-click Day-1 Calendar Launcher.',
        doiOrUrl: 'https://doi.org/10.1016/S0065-2601(06)38002-1',
      },
    ],
  },
];
