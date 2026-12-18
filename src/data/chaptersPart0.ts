import type { ChapterData } from './types';

export const chaptersPart0: ChapterData[] = [
  {
    slug: 'preface',
    index: 0,
    label: 'Preface',
    partId: 'preface',
    partTitle: 'Start Here',
    title: 'The Compounding Human',
    subtitle: 'Designing the Feedback Loops That Turn Experience into Mastery and Value',
    epigraph: {
      text: 'The most important project of your life is not the next product you ship or the next title you earn. It is the person you are continually becoming.',
      attribution: 'Satya Gunampalli',
      context: 'Book One of the Self-Improving Systems Series',
    },
    heroImage: './images/hero-flywheel.jpg',
    heroCaption: 'Nine reinforcing practices turn everyday experience into compounding human capability.',
    readingMinutes: 5,
    flywheelStages: ['Explore', 'Observe', 'Reflect', 'Learn', 'Experiment', 'Build', 'Validate', 'Adapt', 'Share'],
    summaryBullets: [
      'Why an internal feedback system outlasts any single tool, credential, or profession.',
      'How to use this interactive book—and meet the three companions (Maya, Arjun, and Daniel) who grow across all nine chapters.',
      'Our anti-hype covenant: protecting rest, human judgment, relationships, and dignity while building capability.',
    ],
    leadIn: {
      heading: 'Why I wrote this book',
      paragraphs: [
        'Across more than three decades leading technology and enterprise transformation programs—and mentoring executives, students, parents, and builders through G5InfoTech and the Sunrise Foundation—I have watched a quiet divide separate two groups of equally talented people. Some gradually harden around what once made them successful. Others build an internal feedback engine: they stay curious, test their own assumptions, face mistakes without defensiveness, and turn every season of change into sharper judgment.',
        'Modern artificial intelligence turns that quiet divide into a decisive gulf. Almost overnight, any individual can summon a research collaborator, patient tutor, skeptical critic, or software builder on demand. Yet access to powerful tools never automatically made anyone wiser, kinder, or more effective. Tools will shift every twelve months; professions will reorganize; scarce technical skills will become abundant. The durable advantage belongs to the person who knows how to direct their own evolution.',
        'This volume is Book One of the Self-Improving Systems Series. Before we can build self-improving teams or enterprises, we must design the human operating model at the center of them. My aim is not to help you produce more noise faster. It is to help you amplify your judgment without outsourcing your thinking—and build a meaningful life without confusing constant motion for growth.',
      ],
    },
    sections: [
      {
        id: 'who-this-is-for',
        heading: 'Who this book is written for',
        paragraphs: [
          'Your present capabilities do not set a ceiling on your future contribution. You do not need to be an engineer, a startup founder, or an AI specialist to put these principles to work.',
        ],
        bullets: [
          {
            lead: 'Students and early-career builders (Arjun’s track):',
            text: 'Move past waiting for a degree or a manager to validate you. Learn how to learn deeply, ship tangible proof of skill, and enter any room with real agency.',
          },
          {
            lead: 'Experienced professionals and leaders (Maya’s track):',
            text: 'Combine hard-won domain judgment with fresh exploration and AI-assisted workflows—treating reinvention as an expansion of your wisdom, never a rejection of your past.',
          },
          {
            lead: 'Creators, intrapreneurs, and aspiring founders (Daniel’s track):',
            text: 'Turn sharp observations into tested problems, real customer conversations, disciplined experiments, and sustainable value.',
          },
          {
            lead: 'Parents, educators, and mentors:',
            text: 'Cultivate independent thinkers who know how to question, practice, collaborate, and take ethical ownership in a rapidly changing world.',
          },
        ],
        callout: {
          label: 'The Anti-Hype Covenant',
          title: 'What this book is not',
          body: 'This book does not promise identical outcomes for everyone, claim that AI erases structural barriers, or demand that you optimize every hour of your day. Rest, health, family, unmeasured joy, and caring for others are not obstacles to self-improvement—they are the point of a flourishing human life.',
          tone: 'sage',
        },
      },
      {
        id: 'how-to-use-book',
        heading: 'How to read and practice this book',
        paragraphs: [
          'Every framework, maturity rubric, and numeric walkthrough in these pages is a practical thinking instrument—never a clinical diagnosis or rigid prescription. Throughout the nine chapters, you will follow three recurring fictional companions whose stories progress rather than reset: Maya (an experienced technology leader), Arjun (a recent graduate building career traction), and Daniel (an aspiring founder testing a local-service venture). Use their choices—and their stumbles—as a mirror for your own.',
          'The book unfolds in three parts: Part I (Chapters 1–4) builds your internal evolution engine; Part II (Chapters 5–7) amplifies your impact through agency, AI delegation, and human leadership; Part III (Chapters 8–9) turns capability into validated value and a sustainable 90-day Personal Operating System. The Conclusion gives you a fifteen-minute launchpad to begin immediately.',
        ],
        diagramId: 'master-flywheel',
      },
    ],
    labId: 'preface-charter',
    labTitle: 'Choose Your Lens & Record Your Day-0 Intention',
    labSubtitle: 'Select your primary track to personalize examples across all chapters, and capture one starting question we will revisit on Day 90.',
    homework: {
      id: 'hw-00',
      title: 'Preface Starter Pack: Your Day-0 Reader Charter',
      duration: '15 minutes',
      habitGoal: 'Shift from passive reading to active experimentation before Chapter 1.',
      deliverables: [
        'One written 90-day curiosity or capability spark',
        'Your protected personal boundaries (rest, family, privacy)',
        'A scheduled 20-minute calendar block for Chapter 1',
      ],
      downloadFile: './downloads/00-preface-reader-charter-homework.md',
      calendarTitle: 'Flywheel Session 01: Read Chapter 1 & Run Baseline Audit',
      calendarDescription: 'Begin The Individual Improvement Flywheel with a 20-minute distraction-free reading and baseline exercise.',
    },
    closing: {
      heading: 'An invitation before you turn the page',
      paragraphs: [
        'Read these chapters with curiosity rather than compliance. Argue with the frameworks, test them against your real obligations, and keep what earns its place. Try one small habit before moving to the next chapter. Ask someone you respect for candid feedback. Build something small enough to finish and real enough to teach you.',
        'The future will not ask all of us to become the same kind of person. It invites each of us to discover what we can become. Let us build the system that makes that discovery deliberate.',
      ],
      nextBridge: 'Chapter 1 opens Part I by examining why experience alone stalls—and how to wire an internal feedback loop that compounds capability.',
    },
    research: [
      {
        citation: 'Zimmerman, B. J. (2002). Becoming a self-regulated learner: An overview. Theory Into Practice, 41(2), 64–70.',
        finding: 'Self-regulated learners outperform peers not through fixed talent, but through a repeatable forethought, performance, and self-reflection cycle.',
        implication: 'The book adapts self-regulation science into a nine-stage life and work flywheel.',
      },
      {
        citation: 'Wood, W., & Rünger, D. (2016). Psychology of habit. Annual Review of Psychology, 67, 289–314.',
        finding: 'Lasting behavioral change relies far more on repeatable context cues and system design than on willpower bursts.',
        implication: 'Every chapter pairs conceptual insight with a live lab and a downloadable habit assignment.',
        doiOrUrl: 'https://doi.org/10.1146/annurev-psych-122414-033417',
      },
    ],
  },

  {
    slug: 'chapter-01',
    index: 1,
    label: 'Chapter 1',
    partId: 'part-1',
    partTitle: 'Part I — Evolving Yourself',
    title: 'Becoming a Self-Improving Human',
    subtitle: 'Wiring the Internal Feedback Engine That Turns Experience into Capability',
    epigraph: {
      text: 'The first principle is that you must not fool yourself—and you are the easiest person to fool.',
      attribution: 'Richard P. Feynman',
      context: 'Caltech Commencement Address, 1974',
    },
    heroImage: './images/ch01.jpg',
    heroCaption: 'Growth compounds when every meaningful action loops back to refine your mental model.',
    readingMinutes: 9,
    flywheelStages: ['Observe', 'Reflect', 'Adapt'],
    summaryBullets: [
      'Why five years in a role can produce either five years of compounding judgment or one year repeated five times.',
      'How the 6-step micro feedback loop powers the 9-stage Individual Improvement Flywheel.',
      'Using metacognition and the Coach–Critic–Mentor triad without sliding into harsh self-judgment.',
      'Rating your baseline with concrete evidence rather than aspiration—and launching your first 7-day loop.',
    ],
    leadIn: {
      heading: 'The most important system you will ever build',
      paragraphs: [
        'Five years into the same career, two equally sharp colleagues often inhabit completely different worlds. One has accumulated five years of compounding judgment—new mental models, broader trust, sharper instincts under ambiguity. The other has worked just as hard, yet essentially lived the same first year five times.',
        'The separator is rarely raw intellect or pedigree. It is how each person processes reality. Every human being operates as an adaptive system: we take in signals, interpret them through existing beliefs and emotions, choose an action, and observe what happens. Growth begins only when the outcome rewires how we think and act the next time.',
        'AI raises the stakes of that choice. You can use an assistant to critique a weak argument, explain an unfamiliar domain, or pressure-test a plan—or you can let fluent output mask shallow understanding. The highest-leverage skill you can cultivate is the ability to continually upgrade your own capabilities.',
      ],
    },
    sections: [
      {
        id: 'ch1-experience-to-evolution',
        number: '01',
        heading: 'From carrying experience to processing experience',
        paragraphs: [
          'Longevity builds familiarity, not automatically mastery. Carrying experience means executing the familiar script slightly faster each quarter. Processing experience means pausing at pivotal moments to examine why friction exists, testing a structural improvement, and keeping what works.',
          'Early in my career leading complex enterprise delivery programs, I noticed that the program managers who rose fastest were never the ones who formatted status decks fastest. They were the ones who asked why project risks kept surfacing two weeks late—then redesigned how teams surfaced dependencies before a crisis hit. Stable routines still matter where safety and consistency rule; the art lies in protecting routines that work while deliberately upgrading the ones that bottleneck your growth.',
        ],
        table: {
          caption: 'Figure 1.1 — Two Ways to Process the Same Workweek',
          headers: ['Repeating Experience (Static)', 'Processing Experience (Evolving)'],
          rows: [
            ['Execute the familiar method', 'Execute and track observable outcomes'],
            ['Move straight to the next task', 'Compare actual results against original intent'],
            ['Treat unfamiliar work as an identity threat', 'Treat unfamiliar work as a bounded experiment'],
            ['Accumulate tenure in a role', 'Compound judgment, artifacts, and transferable skill'],
          ],
        },
        pullQuote: {
          text: 'At pivotal moments, ask not only whether the work was finished—ask whether you became more capable of doing it.',
          attribution: 'Satya Gunampalli',
        },
      },
      {
        id: 'ch1-feedback-mechanism',
        number: '02',
        heading: 'Build an internal feedback loop',
        paragraphs: [
          'Control engineers know a basic law: a system cannot self-correct if it never compares its actual output against its target state. Educational psychologist Barry Zimmerman (2002) documented the same dynamic in high-achieving learners—a deliberate cycle of forethought, performance monitoring, and reflective adjustment.',
          'Consider Maya, an experienced technology leader preparing a high-stakes architecture review for senior executives. After her previous deck left leaders debating minor details instead of approving the funding path, she stops treating the problem as "cutting word count." She defines a crisp intent—enable a funding decision inside five minutes—restructures the opening around the trade-off and single decision required, and asks two peers beforehand to state the core risk in their own words. When both still hesitate over one dependency, Maya gains hard evidence that her framing—not her slide length—needed repair.',
          'An unread journal or an AI chat full of clever advice changes nothing until it alters your next behavior. Closing the loop is what separates insight from evolution.',
        ],
        diagramId: 'internal-feedback-loop',
        personaHighlight: {
          track: 'leader',
          label: 'Leader Lens — Maya’s Shift',
          text: 'Measure communication by stakeholder clarity and decisions unblocked, not by slide polish or hours spent drafting.',
        },
      },
      {
        id: 'ch1-metacognition',
        number: '03',
        heading: 'Observe your own thinking in real time',
        paragraphs: [
          'Psychologist John Flavell (1979) coined the term metacognition for monitoring how you know what you know. In practice, it marks the shift from declaring "This plan will work" to stating "This plan rests on three assumptions, and here is the fastest way to discover if any of them fail."',
          'Arjun, a recent graduate sharpening his analytical instincts, reads an AI-generated breakdown of a retail turnaround case and feels a warm glow of comprehension. Before moving on, he closes the screen, writes the problem diagnosis from memory, names two pieces of missing data, and drafts his own recommendation. Comparing his draft against the source exposes three logical leaps that passive reading completely hid.',
        ],
        bullets: [
          { lead: 'What do I actually know?', text: 'Separate verifiable evidence from your narrative about it.' },
          { lead: 'What am I assuming?', text: 'Write down the hidden premises your conclusion relies on.' },
          { lead: 'What might I be missing?', text: 'Ask which stakeholder perspective or failure mode is absent.' },
          { lead: 'What would change my mind?', text: 'Name the specific observation that would force you to revise.' },
        ],
        personaHighlight: {
          track: 'student',
          label: 'Early-Career Lens — Arjun’s Habit',
          text: 'Close the AI summary and reconstruct the argument in your own words before trusting that you understand it.',
        },
      },
      {
        id: 'ch1-coach-critic-mentor',
        number: '04',
        heading: 'Balance your inner coach, critic, and mentor',
        paragraphs: [
          'Sustainable growth needs three distinct internal voices working in balance—while still welcoming real human allies:',
        ],
        bullets: [
          { lead: 'The Coach (Action):', text: 'Asks, "What realistic step can you take this week within your actual constraints?"' },
          { lead: 'The Critic (Rigor):', text: 'Asks, "Where is the evidence thin, and where could this break?"' },
          { lead: 'The Mentor (Horizon):', text: 'Asks, "What larger capability is this challenge quietly building in you?"' },
        ],
        callout: {
          label: 'Keeping the Triad Healthy',
          title: 'What happens when one voice takes over',
          body: 'Let the Critic dominate and growth curdles into harsh self-judgment. Let the Coach dominate and you chase busy output in the wrong direction. Let the Mentor dominate and ambition floats above action. Grounded self-motivation—supported by autonomy, competence, and human relatedness (Ryan & Deci, 2000)—thrives when all three voices speak honestly and kindly.',
          tone: 'ochre',
        },
      },
      {
        id: 'ch1-flywheel-and-maturity',
        number: '05',
        heading: 'From micro-loop to the nine-stage flywheel',
        paragraphs: [
          'The 6-step internal feedback loop runs inside a single decision or afternoon. Connect those loops across weeks and projects, and they form the nine-stage Individual Improvement Flywheel: Explore, Observe, Reflect, Learn, Experiment, Build, Validate, Adapt, and Share. Notice how the final stage—Share—surfaces fresh perspectives and questions that spark the next rotation.',
          'Before changing five habits at once, locate your starting point in one domain that genuinely matters to your life right now. Apply the Evidence Rule: never rate yourself on aspiration. Point to a concrete artifact or action from the past 30 days. Watching six online tutorials is evidence of exposure, not yet evidence of independent building.',
        ],
        diagramId: 'maturity-staircase',
        personaHighlight: {
          track: 'founder',
          label: 'Builder Lens — Daniel’s Reset',
          text: 'Daniel stopped admiring startup stories and anchored his motivation to one concrete pain: helping local service owners stop losing customer inquiries.',
        },
      },
    ],
    reusablePrompt: {
      title: '10-Minute End-of-Week Self-Coaching Prompt',
      purpose: 'Use AI as a structured reflection partner while keeping all decisions—and confidential details—firmly in your hands.',
      template:
        'Act as a constructive learning partner balancing three perspectives: Coach, Critic, and Mentor. Share no flattery. Ask me one question at a time about: (1) what I intended this week in [capability], (2) what observable evidence occurred, and (3) which assumptions might be wrong. Separate verified facts from inferences, ask clarifying questions when context is missing, propose two small reversible experiments for next week, and leave the final decision to me.',
    },
    labId: 'ch01-maturity-lab',
    labTitle: 'Live Lab: Evidence-Based Maturity Diagnostic & Personal Canvas',
    labSubtitle: 'Audit your real starting level using observable evidence (not aspiration), generate a Coach/Critic/Mentor prompt, and save your Personal Improvement Canvas.',
    homework: {
      id: 'hw-01',
      title: 'Chapter 1 Homework: Your First 7-Day Improvement Loop',
      duration: '15 min/day for 7 days',
      habitGoal: 'Close one complete Intent → Action → Evidence → Adjustment loop in a single real domain.',
      deliverables: [
        'Evidence-backed Baseline Rating (Levels 1–5) with one concrete artifact',
        'Completed Personal Improvement Canvas (6 fields)',
        '7-Day Loop Log (Days 1–7 check-ins + 1 reusable lesson)',
      ],
      downloadFile: './downloads/01-chapter-01-feedback-loop-homework.md',
      calendarTitle: 'Flywheel Ch. 1: Day 1 Intent & Baseline Check',
      calendarDescription: 'Pick one capability, record concrete starting evidence, and schedule your 7-day micro-experiment.',
    },
    closing: {
      heading: 'A life that keeps evolving',
      paragraphs: [
        'Self-improvement is never an endless race against machines or peers. It is the quiet freedom to direct your own development and contribute in alignment with your values. Once you can inspect your thinking, test an adjustment, and learn cleanly from evidence, you own something more durable than any job title.',
      ],
      nextBridge: 'Chapter 2 unlocks the first stage of the flywheel: cultivating an Explorer Mindset that replaces passive scrolling with catalytic questions.',
    },
    research: [
      {
        citation: 'Flavell, J. H. (1979). Metacognition and cognitive monitoring: A new area of cognitive-developmental inquiry. American Psychologist, 34(10), 906–911.',
        finding: 'Established metacognition—the active monitoring and regulation of one’s own thinking—as a trainable driver of effective problem-solving.',
        implication: 'Grounds the four metacognitive checkpoints ("What do I know, assume, miss, and test?").',
        doiOrUrl: 'https://doi.org/10.1037/0003-066X.34.10.906',
      },
      {
        citation: 'Zimmerman, B. J. (2002). Becoming a self-regulated learner: An overview. Theory Into Practice, 41(2), 64–70.',
        finding: 'Demonstrated that cyclical forethought, performance monitoring, and self-reflection distinguish proactive learners from reactive performers.',
        implication: 'Directly informs the 6-step internal feedback loop.',
        doiOrUrl: 'https://doi.org/10.1207/s15430421tip4102_2',
      },
      {
        citation: 'Ryan, R. M., & Deci, E. L. (2000). Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being. American Psychologist, 55(1), 68–78.',
        finding: 'Intrinsic motivation endures when people experience autonomy, genuine competence growth, and meaningful relatedness.',
        implication: 'Guides how we balance Coach, Critic, and Mentor voices without burnout.',
        doiOrUrl: 'https://doi.org/10.1037/0003-066X.55.1.68',
      },
    ],
  },

  {
    slug: 'chapter-02',
    index: 2,
    label: 'Chapter 2',
    partId: 'part-1',
    partTitle: 'Part I — Evolving Yourself',
    title: 'Developing the Explorer Mindset',
    subtitle: 'Asking Catalytic Questions and Turning Curiosity into Tested Opportunity',
    epigraph: {
      text: 'I learned very early the difference between knowing the name of something and knowing something.',
      attribution: 'Richard P. Feynman',
      context: 'The Pleasure of Finding Things Out',
    },
    heroImage: './images/ch02.jpg',
    heroCaption: 'Explorers map connections across unfamiliar islands instead of hoarding links in the harbor.',
    readingMinutes: 9,
    flywheelStages: ['Explore', 'Observe', 'Experiment'],
    summaryBullets: [
      'Why hoarding bookmarks and AI chats creates the illusion of curiosity without expanding understanding.',
      'Climbing the 6-Rung Question Ladder to turn surface frustrations into structural breakthroughs.',
      'Stripping away inherited conventions with first-principles thinking and careful cross-disciplinary transfer.',
      'Running a human-directed AI research workflow and filtering real opportunities from hype.',
    ],
    leadIn: {
      heading: 'A world of questions waiting to be asked',
      paragraphs: [
        'Whenever I walk into a sluggish workflow or encounter an emerging technology, a simple set of questions fires automatically: Why does this step still exist? Which constraint is real physics—and which is merely an old habit nobody challenged? What solution already working in aviation, medicine, or manufacturing solves this exact structural bottleneck?',
        'That posture is the explorer mindset. Chapter 1 wired your internal feedback loop; exploration expands the inputs feeding that loop. Reflect only on familiar routines with familiar peers, and you risk becoming superbly efficient inside a shrinking box.',
        'Hoarding two hundred browser tabs and fifty AI transcripts is not exploration—it is digital collecting. A true explorer returns from the frontier with a sharper question, verified evidence, or a disproven assumption that saves months of wasted motion.',
      ],
    },
    sections: [
      {
        id: 'ch2-curiosity-vs-consumption',
        number: '01',
        heading: 'Pursue a live question instead of feeding a scroll',
        paragraphs: [
          'Economist and psychologist George Loewenstein (1994) explained curiosity through the information-gap theory: curiosity ignites when we spot a crisp, specific gap between what we know and what we want to grasp. Broad resolutions ("learn AI" or "start a venture") rarely spark real inquiry. Specific gaps ("Why do capable AI models write clean code yet fail on simple multi-step handoffs?") pull you forward.',
          'Neuroscience reinforces the payoff. In a landmark fMRI study, Matthias Gruber, Bernard Gelman, and Charan Ranganath (2014) showed that states of high curiosity activate dopaminergic reward pathways and strengthen hippocampus-dependent memory—helping participants retain both the answers they sought and surrounding context. When Arjun traded passive evening tutorials for one live question—how local clinics lose bookings after hours—his retention and initiative jumped overnight.',
          'Protect room for non-commercial curiosity, too. Studying history, music, ecology, or another culture enriches your judgment and keeps your inner life larger than your calendar.',
        ],
        table: {
          caption: 'Figure 2.1 — Passive Consumption vs. Active Exploration',
          headers: ['Passive Consumption', 'Active Exploration'],
          rows: [
            ['Scroll whatever surfaces in the feed', 'Select one specific knowledge gap and investigate it'],
            ['Bookmark articles "for someday"', 'Capture in two sentences what the source actually explains'],
            ['Accept the first polished AI answer', 'Compare competing sources and test counterarguments'],
            ['Drift to the next shiny headline', 'Close every session with a sharper question or micro-test'],
          ],
        },
      },
      {
        id: 'ch2-question-ladder',
        number: '02',
        heading: 'Climb the six-rung question ladder',
        paragraphs: [
          'A narrow question optimizes yesterday’s design; a well-framed question exposes a better problem entirely. When Maya examined why cross-team product launches kept slipping by three weeks, asking "How can we speed up QA sign-offs?" pointed to overtime. Climbing higher—asking "What hidden dependency forces every team to discover integration conflicts during the final week?"—revealed an architecture bottleneck nobody had surfaced.',
          'Strong questions never smuggle in your preferred answer. Replace "Why is this new AI platform better than our current stack?" with "Under which exact operating conditions does each approach outperform, and where does each fail?"',
        ],
        diagramId: 'question-ladder',
        personaHighlight: {
          track: 'leader',
          label: 'Leader Lens — Maya’s Question Upgrade',
          text: 'Before approving a tool purchase, climb from Descriptive ("What is slow?") to Counterfactual ("What if this handoff vanished?").',
        },
      },
      {
        id: 'ch2-first-principles',
        number: '03',
        heading: 'Separate physics from inherited furniture',
        paragraphs: [
          'Most workflows blend genuine constraints (privacy laws, customer trust, physical latency) with inherited furniture (a recurring one-hour calendar invite, a twenty-slide status deck, sequential sign-offs built for paper memos). First-principles thinking strips a system down to its essential outcomes and true constraints, then reconstructs cleaner designs from the ground up.',
          'Cross-disciplinary borrowing accelerates that reconstruction—provided you respect where analogies break. Consider how surgical teams adapted aviation’s pre-flight checklists to sharply reduce preventable operating-room errors. The structural parallel held because both domains involve high-stakes, multi-role handoffs under time pressure. Yet importing a rigid surgical checklist directly into an early creative brainstorm would suffocate discovery. Always ask two questions when borrowing across fields: What underlying mechanism transfers? And what human or operational difference could invalidate the analogy?',
        ],
        pullQuote: {
          text: 'The recurring calendar invite, the twenty-slide deck, and the crowded status call are inherited furniture—not laws of physics.',
          attribution: 'Satya Gunampalli',
        },
      },
      {
        id: 'ch2-ai-research-workflow',
        number: '04',
        heading: 'Run a human-directed AI research workflow',
        paragraphs: [
          'Treat AI as a research collaborator, never an oracle. Start every serious investigation with a concise brief defining the decision you need to make, what you already know, and what evidence counts. You can assign distinct passes—a Researcher to map primary sources, a Synthesizer to contrast viewpoints, and a Critic to hunt blind spots—but remember that multiple prompts on the same model can echo the same hallucination. Always open primary passages, verify dates and numbers, and protect confidential data.',
          'Your true checkpoint is simple: close the research brief and explain the core findings, uncertainties, and trade-offs aloud in your own words.',
        ],
        diagramId: 'research-pipeline',
      },
      {
        id: 'ch2-opportunity-and-balance',
        number: '05',
        heading: 'Filter real opportunities—and balance exploration with execution',
        paragraphs: [
          'Curiosity uncovers hypotheses; reality decides which ones are opportunities. When Daniel noticed small service businesses juggling calls, texts, and voicemails, he resisted building an app on Day 1. Instead, he filtered the observation through five escalating gates—Observation, Hypothesis, Opportunity, Experiment, and Decision—speaking directly with affected owners before writing a single line of code (an arc we will unpack completely in Chapter 8).',
          'Organizational theorist James March (1991) demonstrated a timeless tension: pure exploration scatters energy without harvesting results, while pure exploitation locks you into obsolete habits. A sustainable rhythm protects two short weekly exploration blocks—one inside your craft, one outside it—plus a monthly review to pick a single promising question worth testing.',
        ],
        callout: {
          label: 'Signal vs. Hype Filter',
          title: 'Four questions for any emerging trend',
          body: 'Before chasing a viral tool or trend, ask: (1) What constraint genuinely changed? (2) Whose concrete problem does it solve? (3) What verified adoption evidence exists beyond demos? (4) What failure modes remain unresolved?',
          tone: 'navy',
        },
      },
    ],
    reusablePrompt: {
      title: 'Structured AI Research Brief Prompt',
      purpose: 'Force rigorous hypothesis comparison, primary sources, and explicit uncertainty tracking instead of shallow summaries.',
      template:
        'Investigate [question] so I can make a better decision about [decision]. First list 3 competing hypotheses, the evidence required to distinguish them, and a concise research plan. Prioritize credible primary sources. For each material claim, record source, publication year, supporting evidence, and limitations. Highlight counterarguments and unresolved gaps. Clearly label verified facts vs. interpretations, and conclude with the smallest reversible next experiment.',
    },
    labId: 'ch02-explorer-lab',
    labTitle: 'Live Lab: 6-Rung Question Ladder & AI Research Brief Builder',
    labSubtitle: 'Transform one real frustration into six ascending questions, star your highest-leverage inquiry, and generate a copy-ready Research Brief.',
    homework: {
      id: 'hw-02',
      title: 'Chapter 2 Homework: 7-Day Exploration Sprint & Question Journal',
      duration: '20 min/day (or 2 focused sessions)',
      habitGoal: 'Replace passive scrolling with one evidence-checked investigation and cross-disciplinary analogy.',
      deliverables: [
        'One 6-Rung Question Ladder completed on a live work or life friction',
        'One source-verified Research Brief (explained in your own words without notes)',
        'One Opportunity Funnel decision: Pursue, Park, or Stop',
      ],
      downloadFile: './downloads/02-chapter-02-explorer-mindset-homework.md',
      calendarTitle: 'Flywheel Ch. 2: Weekly Explorer Session',
      calendarDescription: 'Run one 30-minute question-driven investigation and log one verified insight in your Exploration Journal.',
    },
    closing: {
      heading: 'Become an explorer for life',
      paragraphs: [
        'None of us can predict which unexpected connection will reshape our next decade. We can, however, stay alert to friction, climb to sharper questions, strip away inherited habits, and verify what reality actually tells us.',
      ],
      nextBridge: 'Discovering an exciting frontier only pays off when you can master the skills to cross it. Chapter 3 tackles how to build durable understanding when instant answers are one click away.',
    },
    research: [
      {
        citation: 'Loewenstein, G. (1994). The psychology of curiosity: A review and reinterpretation. Psychological Bulletin, 116(1), 75–98.',
        finding: 'Formulated the information-gap theory: curiosity peaks when a specific, bridgeable gap in knowledge becomes salient.',
        implication: 'Explains why crisp questions outperform vague learning goals.',
        doiOrUrl: 'https://doi.org/10.1037/0033-2909.116.1.75',
      },
      {
        citation: 'Gruber, M. J., Gelman, B. D., & Ranganath, C. (2014). States of curiosity modulate hippocampus-dependent learning via the dopaminergic circuit. Neuron, 84(2), 486–496.',
        finding: 'High-curiosity states engaged dopaminergic midbrain regions and enhanced retention of both target answers and incidental context.',
        implication: 'Anchoring study around genuine questions accelerates retention.',
        doiOrUrl: 'https://doi.org/10.1016/j.neuron.2014.08.060',
      },
      {
        citation: 'March, J. G. (1991). Exploration and exploitation in organizational learning. Organization Science, 2(1), 71–87.',
        finding: 'Adaptive systems must continuously balance exploring new possibilities against exploiting existing strengths.',
        implication: 'Shapes the dual-block weekly exploration rhythm.',
        doiOrUrl: 'https://doi.org/10.1287/orsc.2.1.71',
      },
    ],
  },
];
