import type { ChapterData } from './types';

export const chaptersPart1: ChapterData[] = [
  {
    slug: 'chapter-03',
    index: 3,
    label: 'Chapter 3',
    partId: 'part-1',
    partTitle: 'Part I — Evolving Yourself',
    title: 'Learning How to Learn When Answers Are Instant',
    subtitle: 'Building Durable Capability Without Outsourcing Your Thinking',
    epigraph: {
      text: 'What I cannot create, I do not understand.',
      attribution: 'Richard P. Feynman',
      context: 'Found on his Caltech blackboard, 1988',
    },
    heroImage: './images/ch03.jpg',
    heroCaption: 'Durable mastery moves across three shelves: external sources, internalized insights, and proven artifacts.',
    readingMinutes: 10,
    flywheelStages: ['Learn', 'Experiment', 'Build'],
    summaryBullets: [
      'Why fluency feels like mastery—and why unguarded AI shortcuts can erode unassisted performance by 17% (Bastani et al., 2025).',
      'Defining an observable capability baseline before collecting courses, videos, or prompts.',
      'The Production Mode vs. Learning Mode contract—and designing an AI tutor that refuses to steal your struggle.',
      'Organizing a three-shelf Learning Repository (Library → Insights → Portfolio) that nests inside your Chapter 9 Personal OS.',
    ],
    leadIn: {
      heading: 'Education is a living capability, not a finished phase',
      paragraphs: [
        'Traditional education trained us to treat learning as a front-loaded chapter of life: study a discipline, pass exams, collect credentials, and then spend decades applying what we banked. That model still builds valuable foundations, yet it no longer describes a full human trajectory.',
        'Software engineers now need fluency in business economics; operations leaders need to evaluate AI architectures and failure modes; educators are redesigning how students think alongside instant assistants; mid-career professionals are building second acts across unfamiliar domains. Your capacity to acquire a new capability matters more than any static inventory of skills you already hold.',
        'An AI vending machine hands you polished output and leaves your mind unchanged. A well-designed AI tutor makes you wrestle with the right friction—and leaves you measurably stronger.',
      ],
    },
    sections: [
      {
        id: 'ch3-capability-before-content',
        number: '01',
        heading: 'Define observable capability before collecting courses',
        paragraphs: [
          'Most stalled learners start backward: they collect ten playlists, buy three books, and earn completion badges without ever defining what they should be able to do unaided. Arjun broke that pattern when building business data skills. Instead of "finish a Python course," he wrote a concrete specification: given a messy, unfamiliar dataset, frame a decision-relevant question, audit data quality, run a sound analysis, and explain both findings and limits clearly.',
          'Before studying a single lecture, run a ten-minute baseline exercise without help. Arjun tackled a public retail dataset cold and logged exactly where he froze. Maya—expanding into AI systems leadership—sketched an agent architecture trade-off from scratch before reading reference docs. That unassisted baseline reveals the exact gaps worth practicing and protects you from endless preparation.',
        ],
        table: {
          caption: 'Figure 3.1 — Five Dimensions of Real Capability',
          headers: ['Dimension', 'Observable Evidence'],
          rows: [
            ['Knowledge', 'Explain the underlying principle accurately in plain words without notes'],
            ['Application', 'Complete a realistic task cleanly from start to finish'],
            ['Transfer', 'Apply the principle to an unfamiliar scenario rather than a memorized example'],
            ['Judgment', 'Articulate trade-offs, assumptions, and when a method should not be used'],
            ['Contribution', 'Deliver useful work or teach a peer accurately'],
          ],
        },
        personaHighlight: {
          track: 'student',
          label: 'Early-Career Lens — Arjun’s Baseline Rule',
          text: 'Attempt a messy real problem cold for 15 minutes before opening a tutorial—your friction points become your syllabus.',
        },
      },
      {
        id: 'ch3-durable-understanding',
        number: '02',
        heading: 'Choose methods that build durable retention',
        paragraphs: [
          'Clear explanations, highlighted notes, and fluent AI summaries create a seductive illusion of competence: the material feels effortless in the moment, so we assume we own it. Cognitive science tells a sharper story. In a landmark experiment by Henry Roediger and Jeffrey Karpicke (2006), students who repeatedly reread passages outperformed peers on an immediate five-minute quiz—yet one week later, students who practiced active recall retained 61% of the material compared with just 40% for the rereaders.',
          'John Dunlosky and colleagues (2013) evaluated ten popular study techniques across hundreds of studies and rated practice testing (retrieval) and distributed practice (spacing sessions across days) as the highest-utility strategies, with self-explanation and interleaving closely supporting deep transfer.',
        ],
        table: {
          caption: 'Figure 3.2 — Four Active Learning Engines',
          headers: ['Technique', 'How to Practice Today'],
          rows: [
            ['Retrieval practice', 'Close the material, reconstruct the concept or diagram from memory, then check gaps'],
            ['Spaced review', 'Revisit core concepts on Day +1, Day +4, Day +10, and Day +21 instead of cramming'],
            ['Self-explanation', 'Explain aloud why each step works and how it links to what you already know'],
            ['Interleaving', 'Mix related problem types once basics click so you practice selecting the right tool'],
          ],
        },
      },
      {
        id: 'ch3-deliberate-practice',
        number: '03',
        heading: 'Move from comfortable repetition to deliberate practice',
        paragraphs: [
          'Repeating what you already perform smoothly maintains a skill—it rarely elevates it. K. Anders Ericsson, Ralf Krampe, and Clemens Tesch-Römer (1993) distinguished mere repetition from deliberate practice: isolating a specific weak sub-skill, working at the edge of current competence, and applying immediate corrective feedback.',
          'When Maya set out to sharpen her technical judgment on AI workflows, she stopped attending general keynote overviews. She isolated one concrete skill: diagnosing failure modes in multi-step automation proposals. Each week she audited one real architecture spec, predicted its top three reliability risks before checking peer reviews, and compared her misses with principal engineers. Short, focused sessions paired with recovery outlast marathon grinding every time.',
        ],
        diagramId: 'deliberate-practice-loop',
        personaHighlight: {
          track: 'leader',
          label: 'Leader Lens — Maya’s Deliberate Drill',
          text: 'Isolate one technical or strategic judgment gap and practice diagnosing unfamiliar cases against an expert rubric.',
        },
      },
      {
        id: 'ch3-production-vs-learning',
        number: '04',
        heading: 'Separate Production Mode from Learning Mode',
        paragraphs: [
          'A pivotal 2025 field experiment published in PNAS by Hamsa Bastani, Osbert Bastani, and colleagues studied nearly one thousand high school mathematics students practicing with two AI designs. Students using an unrestricted chatbot ("GPT Base") solved practice problems dramatically faster—yet when the AI was removed on an unassisted exam, they scored 17% worse than students who never used AI at all. By contrast, students given a safeguarded "GPT Tutor" engineered to withhold answers and guide reasoning avoided that learning penalty completely.',
          'The lesson extends far beyond classrooms. Every time you open an AI tool, declare explicitly which mode you are entering:',
        ],
        callout: {
          label: 'Core Distinction',
          title: 'Production Mode vs. Learning Mode',
          body: 'In Production Mode, AI accelerates a deliverable where you already own the judgment to verify output. In Learning Mode, you deliberately instruct AI to withhold full answers, offer progressive hints, interrogate your reasoning, and test you on an unassisted transfer problem. Both modes are valuable—the fatal error is mistaking Production Mode for personal growth.',
          tone: 'ochre',
        },
        pullQuote: {
          text: 'An AI vending machine gives you polished answers and leaves you unchanged. A safeguarded tutor makes you wrestle—and leaves you stronger.',
          attribution: 'Satya Gunampalli',
        },
      },
      {
        id: 'ch3-projects-and-knowledge',
        number: '05',
        heading: 'Anchor learning in real projects and a three-shelf knowledge system',
        paragraphs: [
          'Projects turn abstract concepts into laboratories. When Daniel practiced customer discovery by interviewing real small-business owners rather than reading summaries, he caught himself asking leading questions that invited polite agreement—a flaw no textbook alone would have exposed. Teaching a concept to a peer acts as an equally sharp mirror: as Peter Drucker observed, no one learns as much about a subject as the person forced to teach it.',
          'To preserve what you earn without building an overwhelming archive, separate three distinct shelves: your Library (trusted external sources), your Insights (principles explained in your own words), and your Portfolio (tested artifacts and real results). Keep this five-area Learning Repository lightweight—it forms the core learning engine that plugs directly into the unified seven-collection Personal Workspace we assemble in Chapter 9.',
        ],
        diagramId: 'three-shelf-knowledge',
      },
    ],
    reusablePrompt: {
      title: 'Guardrailed AI Tutor Learning Contract',
      purpose: 'Switch AI out of "answer vending machine" mode and into a Socratic tutor modeled on proven learning science.',
      template:
        'Act as my tutor for [capability] in Learning Mode. First ask my current level and give me a short baseline task without hints. Teach one concept at a time using concrete examples. Do NOT reveal the full solution before I attempt it; give progressively helpful hints only when I ask. After I solve it, ask me to explain why my approach works, challenge one hidden assumption, and finish with a fresh unassisted transfer problem. Cite credible sources for factual claims and track gaps to revisit.',
    },
    labId: 'ch03-learning-lab',
    labTitle: 'Live Lab: Production vs. Learning Mode Helper & AI Tutor Contract Builder',
    labSubtitle: 'Decide which AI mode fits your task, assemble a customized Learning Contract prompt, and export a spaced-retrieval (.ics) review calendar.',
    homework: {
      id: 'hw-03',
      title: 'Chapter 3 Homework: Single-Skill Baseline & 4-Check Mastery Plan',
      duration: '30 min setup + 3 short sessions/week',
      habitGoal: 'Build one durable capability through baseline testing, active recall, and an unassisted transfer test.',
      deliverables: [
        'One 10-minute unassisted baseline attempt with logged friction points',
        'Completed Learning Plan Canvas (plugs directly into Chapter 9’s 90-day OS)',
        'One concept explained without notes + one unassisted transfer artifact',
      ],
      downloadFile: './downloads/03-chapter-03-learning-craft-homework.md',
      calendarTitle: 'Flywheel Ch. 3: Spaced Active-Recall Session',
      calendarDescription: 'Close your notes, explain your core concept from memory, and test transfer on a fresh example without AI.',
    },
    closing: {
      heading: 'The compounding prize of learning how to learn',
      paragraphs: [
        'No individual can master every field, and no algorithm replaces collaboration with seasoned experts. Yet once you combine clear capability specs, active retrieval, deliberate practice, and guardrailed AI tutoring, unfamiliar territory stops looking like a wall and starts looking like an open studio.',
      ],
      nextBridge: 'Chapter 4 completes Part I by building the reflection and feedback discipline that turns mistakes into reusable judgment—and makes career reinvention deliberate.',
    },
    research: [
      {
        citation: 'Bastani, H., Bastani, O., Sungu, A., Ge, H., Kabakcı, Ö., & Mariman, R. (2025). Generative AI without guardrails can harm learning: Evidence from high school mathematics. PNAS, 122(26), e2422633122.',
        finding: 'Students practicing with unguarded GPT Base performed 17% worse on unassisted exams than control peers, while safeguarded GPT Tutor preserved learning.',
        implication: 'Establishes the empirical case for separating Production Mode from Learning Mode.',
        doiOrUrl: 'https://doi.org/10.1073/pnas.2422633122',
      },
      {
        citation: 'Roediger, H. L., III, & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255.',
        finding: 'Active retrieval yielded 61% retention after one week versus 40% for repeated rereading, even though rereading felt easier initially.',
        implication: 'Powers the closed-book recall drills and spaced calendar exporter.',
        doiOrUrl: 'https://doi.org/10.1111/j.1467-9280.2006.01693.x',
      },
      {
        citation: 'Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving students’ learning with effective learning techniques. Psychological Science in the Public Interest, 14(1), 4–58.',
        finding: 'Practice testing and distributed practice consistently delivered the broadest learning gains across learners and domains.',
        implication: 'Shapes our spaced-practice habit cadence.',
        doiOrUrl: 'https://doi.org/10.1177/1529100612453266',
      },
      {
        citation: 'Ericsson, K. A., Krampe, R. T., & Tesch-Römer, C. (1993). The role of deliberate practice in the acquisition of expert performance. Psychological Review, 100(3), 363–406.',
        finding: 'Structured practice targeting specific weaknesses with corrective feedback—not raw hours—drives skill progression.',
        implication: 'Forms the blueprint for the 6-step Deliberate Practice Loop.',
        doiOrUrl: 'https://doi.org/10.1037/0033-295X.100.3.363',
      },
    ],
  },

  {
    slug: 'chapter-04',
    index: 4,
    label: 'Chapter 4',
    partId: 'part-1',
    partTitle: 'Part I — Evolving Yourself',
    title: 'Reflection, Feedback, and the Art of Reinvention',
    subtitle: 'Turning Everyday Experience and Hard Mistakes into Sharper Judgment',
    epigraph: {
      text: 'Listening for the signal that it is time to change is an essential skill for self-development.',
      attribution: 'Peter F. Drucker',
      context: 'Managing the Non-Profit Organization',
    },
    heroImage: './images/ch04.jpg',
    heroCaption: 'Clear reflection honors the bridge that brought you here while designing the span needed next.',
    readingMinutes: 10,
    flywheelStages: ['Observe', 'Reflect', 'Adapt'],
    summaryBullets: [
      'Why 15 minutes of structured written reflection boosted real-world employee performance by 23% over extra work alone (Di Stefano et al.).',
      'Separating camera-lens facts from defensive stories—and logging pre-decision predictions to beat hindsight bias.',
      'Building a candid five-role Feedback Network while maintaining firm boundaries against unfair criticism.',
      'Using the Three Reinvention Inventories to evolve from defending old tasks to owning higher-value outcomes.',
    ],
    leadIn: {
      heading: 'Why speed without reflection multiplies mistakes',
      paragraphs: [
        'A hard truth surfaces quickly in any high-velocity workplace: without reflection, faster tools simply help us repeat flawed assumptions at ten times the speed. Generating twenty documents, shipping three prototypes, and packing every calendar slot feels productive—yet activity volume proves nothing about growth.',
        'Chapters 1 through 3 gave you a feedback loop, an explorer’s compass, and a deliberate learning engine. Chapter 4 closes Part I with the discipline that binds them together: examining experience honestly, extracting clear signal from other people’s perspectives, converting setbacks into reusable lessons, and knowing when to reinvent not just your method, but your direction.',
      ],
    },
    sections: [
      {
        id: 'ch4-learning-by-thinking',
        number: '01',
        heading: 'Zoom into the reflection core of your feedback loop',
        paragraphs: [
          'Most busy professionals assume that if they have fifteen spare minutes, doing one more repetition beats pausing to think. Research by Giada Di Stefano, Francesca Gino, Gary Pisano, and Bradley Staats (Management Science; ten experimental studies, N = 4,340) overturned that instinct. In their workplace field experiment, employees who spent the last 15 minutes of each day reflecting in writing on what they had learned performed 23% better on a subsequent assessment than colleagues who spent that exact time practicing further—driven by sharper self-efficacy and clearer mental models.',
          'Consider Arjun after a tough technical interview. He nailed the coding syntax yet stumbled when explaining trade-offs aloud. His reflex was to grind another hundred algorithmic drills. Pausing for ten minutes of reflection pointed to a far sharper experiment: record three-minute spoken explanations of architectural trade-offs and have a peer score clarity. Reflection zoomed right into steps 3 through 6 of Chapter 1’s feedback loop—Observe, Interpret, Decide, and Integrate—preventing weeks of misdirected effort.',
        ],
        callout: {
          label: 'Research Spotlight',
          title: 'Learning by doing vs. learning by thinking',
          body: 'Across 4,340 participants in lab and field trials (Di Stefano et al.), pairing accumulated experience with structured written reflection consistently outperformed pure extra practice—and generated spillover gains on related tasks.',
          tone: 'sage',
        },
      },
      {
        id: 'ch4-fact-vs-story',
        number: '02',
        heading: 'Separate camera-lens facts from instant verdicts',
        paragraphs: [
          'Our brains fuse observation and interpretation inside milliseconds. A colleague challenges a timeline and we conclude they doubt our competence; a prospect declines a trial and we decide they resist innovation; a launch succeeds and we credit our brilliance while overlooking lucky timing.',
          'Break that reflex by writing three distinct columns: what a video camera would record, the story your mind jumped to, and one testable question worth investigating. Pair this with Pre-Decision Prediction Logging: before any consequential choice, write what you expect to happen, why, your confidence percentage, and what evidence would change your mind. Comparing outcomes against timestamped predictions cures hindsight bias faster than any lecture.',
        ],
        table: {
          caption: 'Figure 4.1 — Peeling Observation Away from Defensive Story',
          headers: ['Camera-Lens Observation', 'Automatic Story', 'Testable Question'],
          rows: [
            ['Three stakeholders asked for the decision to be restated', '"They didn’t read my pre-read"', 'Was the decision explicit in the first 60 seconds?'],
            ['A prospect declined the pilot after a demo', '"They are resistant to new tech"', 'Which cost, trust, or timing constraint outweighed the benefit?'],
            ['An AI draft looked crisp and persuasive', '"This memo is ready to send"', 'Which claims, dates, and assumptions have been verified?'],
          ],
        },
      },
      {
        id: 'ch4-feedback-and-aar',
        number: '03',
        heading: 'Build a five-role feedback network—and a reusable lesson log',
        paragraphs: [
          'Self-reflection alone has structural blind spots. John Hattie and Helen Timperley’s (2007) landmark synthesis showed that feedback accelerates growth when it targets specific behaviors, processes, and next steps—not sweeping verdicts on character. Cultivate five distinct feedback perspectives: a Mentor (horizon capability), a Peer (day-to-day blind spots), a Collaborator (handoff clarity), a Customer or User (real value), and an AI Reviewer (logical stress-testing).',
          'Ask surgical questions ("What did you think the core decision was after minute one?") rather than fishing for polite praise ("How did that go?"). Listen without interrupting, thank the giver, and close the loop when you act on useful input. Equally vital: protect your dignity. If feedback is discriminatory, demeaning, or misaligned with your values, you owe it zero authority over your self-worth.',
          'When mistakes happen—such as Daniel realizing he talked for 80% of his early demos instead of diagnosing customer workflows—run a crisp six-question After-Action Review and store the takeaway in a Lesson Log, never a catalog of regrets. In domains involving safety, privacy, or customer harm, accountability always comes before experimentation: report issues promptly, protect affected people, and learn through safe reviews.',
        ],
        diagramId: 'feedback-network',
        pullQuote: {
          text: 'Keep a lesson log, not a collection of regrets.',
          attribution: 'Satya Gunampalli',
        },
      },
      {
        id: 'ch4-reinvention',
        number: '04',
        heading: 'Reinvent your methods—and sometimes your direction',
        paragraphs: [
          'The deepest payoff of reflection arrives when you realize that perfecting yesterday’s task is no longer the right game. When AI tools began automating routine status compilation across Maya’s organization, she felt an initial jolt of displacement—for years, executive reporting rigor had been her signature strength. Instead of clinging defensively to manual slide assembly, Maya ran Three Reinvention Inventories: enduring strengths (cross-system judgment and executive trust), retiring tasks (manual data wrangling), and emerging needs (evaluating AI reliability and resolving cross-team risk dependencies).',
          'Her reinvention honored every decade of her experience while shifting her identity from "producer of status artifacts" to "architect of reliable organizational decisions." Test a new direction through low-risk projects and conversations before making irreversible leaps—and remember that confirming your current path is just as valid an outcome as pivoting.',
        ],
        table: {
          caption: 'Figure 4.2 — From Fixed Identity to Evolving Contribution',
          headers: ['Task-Bound Question', 'Outcome-Bound Question'],
          rows: [
            ['What job title defines me?', 'Which meaningful problems can I help solve?'],
            ['How do I protect my legacy tasks?', 'Which outcomes matter most, and how can I elevate them?'],
            ['Which tool must I memorize next?', 'What enduring judgment and capability must I build?'],
            ['How do I prove I was right?', 'What evidence would upgrade my view?'],
          ],
        },
        personaHighlight: {
          track: 'leader',
          label: 'Leader Lens — Maya’s Reinvention',
          text: 'Your domain wisdom does not evaporate when a task automates—re-anchor it to higher-order judgment, quality standards, and trust.',
        },
      },
      {
        id: 'ch4-rhythm-and-intentions',
        number: '05',
        heading: 'Establish a humane rhythm—and wire actions to triggers',
        paragraphs: [
          'Keep your reflection rhythm light enough for ordinary, messy weeks: 5–10 minutes daily to note one surprise, 30 minutes weekly to inspect evidence and pick one experiment, 60 minutes monthly to audit patterns, and 60–90 minutes quarterly to revisit direction (the exact unified cadence we embed into Chapter 9’s Personal OS).',
          'To convert reflection into behavior, use Peter Gollwitzer’s (1999) implementation intentions—linking a concrete situational trigger directly to a planned response: "When a project meeting reaches the final five minutes without an owner, I will ask who owns the next step and the review date." When life demands rest or caregiving, pause the metrics without guilt. The flywheel serves your life; it never measures your human worth.',
        ],
      },
    ],
    reusablePrompt: {
      title: 'Non-Flattering AI Reflection Partner Prompt',
      purpose: 'Challenge your first-person account, expose blind spots, and design one safe experiment—using anonymized details.',
      template:
        'Act as a candid, respectful reflection partner. I will share an anonymized event and my first interpretation. Do NOT flatter me or guess other people’s private motives. First separate observable facts from my assumptions. Ask 2 clarifying questions before drawing conclusions. Then offer 2 alternative explanations, point out missing evidence, and suggest one bounded, low-risk experiment I can test next week with an If-Then trigger. I will make the final decision.',
    },
    labId: 'ch04-reflection-lab',
    labTitle: 'Live Lab: Fact-vs-Story Reframer, Pre-Decision Forecast & Reinvention Matrix',
    labSubtitle: 'De-escalate a tough week into testable facts, log a timestamped Lesson Card, or map your Three Reinvention Inventories.',
    homework: {
      id: 'hw-04',
      title: 'Chapter 4 Homework: 30-Day Reflection, Feedback & Reinvention Cycle',
      duration: '10 min daily / 30 min weekly',
      habitGoal: 'Close Part I by turning one real setback and one candid feedback conversation into a verified behavior change.',
      deliverables: [
        'One Fact-vs-Story Reframe + Pre-Decision Prediction entry',
        'One specific feedback ask sent to a trusted peer or mentor (and loop closed)',
        'Completed Three Reinvention Inventories + one If-Then Implementation Intention',
      ],
      downloadFile: './downloads/04-chapter-04-reflection-reinvention-homework.md',
      calendarTitle: 'Flywheel Ch. 4: 30-Minute Weekly Reflection & Lesson Log',
      calendarDescription: 'Review one surprise, capture one reusable lesson, and set one If-Then experiment for next week.',
    },
    closing: {
      heading: 'Completing the first turn of your flywheel',
      paragraphs: [
        'With Chapter 4, Part I comes full circle. You now possess the four internal engines of a self-improving human: a closed feedback loop, an explorer’s inquiry, durable learning craft, and candid reflection.',
      ],
      nextBridge: 'Part II shifts from evolving yourself to amplifying your impact. Chapter 5 introduces Super Agency—turning clear intentions into responsible, measurable outcomes.',
    },
    research: [
      {
        citation: 'Di Stefano, G., Gino, F., Pisano, G. P., & Staats, B. R. (Management Science). Learning by thinking: The role of reflection in individual learning.',
        finding: 'Across 10 studies (N = 4,340), 15 minutes of structured written reflection boosted subsequent field performance by 23% over extra practice alone.',
        implication: 'Establishes reflection as a high-ROI performance multiplier, not passive journaling.',
        doiOrUrl: 'https://www.hbs.edu/faculty/Pages/item.aspx?num=63487',
      },
      {
        citation: 'Hattie, J., & Timperley, H. (2007). The power of feedback. Review of Educational Research, 77(1), 81–112.',
        finding: 'Feedback works best when anchored to specific task criteria, process adjustments, and self-regulation rather than personal judgments.',
        implication: 'Guides the specific-question scripts for your 5-role Feedback Network.',
        doiOrUrl: 'https://doi.org/10.3102/003465430298487',
      },
      {
        citation: 'Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. American Psychologist, 54(7), 493–503.',
        finding: 'Explicit "When situation X occurs, I will perform Y" plans substantially outperform vague goal intentions.',
        implication: 'Turns weekly reflections into automatic situational triggers.',
        doiOrUrl: 'https://doi.org/10.1037/0003-066X.54.7.493',
      },
    ],
  },

  {
    slug: 'chapter-05',
    index: 5,
    label: 'Chapter 5',
    partId: 'part-2',
    partTitle: 'Part II — Amplifying Yourself',
    title: 'Developing Super Agency',
    subtitle: 'Turning Clear Intentions into Accountable Real-World Outcomes',
    epigraph: {
      text: 'The most useful question at the start of any project is not what you intend to build—it is what should be different when you are done.',
      attribution: 'Satya Gunampalli',
    },
    heroImage: './images/ch05.jpg',
    heroCaption: 'Super agency applies focused leverage and invites collaborators to lock the keystone into place.',
    readingMinutes: 9,
    flywheelStages: ['Experiment', 'Build', 'Validate'],
    summaryBullets: [
      'What Super Agency really means—grounded in Albert Bandura’s individual, proxy, and collective agency, never reckless solo hustle.',
      'Writing a sharp Outcome Specification before touching any AI tool so you never fall into the "build an agent for its own sake" trap.',
      'Using Sarasvathy’s effectual reasoning to start with available means and kill the biggest uncertainty first.',
      'Extending your capacity without outrunning your organizational authority, and focusing execution with a WIP-limited Personal Board.',
    ],
    leadIn: {
      heading: 'From evolving yourself to moving the world around you',
      paragraphs: [
        'Walk into almost any organization and you will spot a familiar gap. Everyone sees the broken handoff, the delayed onboarding, or the stale manual workflow. Most people describe the symptom accurately in hallway conversations and wait for an executive sponsor or a new quarter to fix it. Occasionally, one person steps quietly into the gap—speaks with the people affected, frames a narrow test within existing permissions, builds a working proof using approved sample data, and brings tangible evidence to the decision owners.',
        'That disciplined posture is what I call Super Agency: the developed capacity to take responsible initiative, mobilize both human allies and AI leverage, shrink uncertainty through small tests, and turn an intention into a validated outcome. Part I built your internal engine; Part II puts that engine to work in the world.',
      ],
    },
    sections: [
      {
        id: 'ch5-agency-in-practice',
        number: '01',
        heading: 'Understand agency as individual, proxy, and collective action',
        paragraphs: [
          'Psychologist Albert Bandura (2001) mapped human agency across four core capacities—intentionality, forethought, self-reactiveness, and self-reflectiveness—and emphasized that humans exercise agency not only individually, but through allies (proxy agency) and together (collective agency). Genuine agency never means bulldozing boundaries or doing everything alone.',
          'Arjun practiced early-career agency without waiting for a formal job offer: he took a public municipal transit dataset, built a clean decision brief answering a real service bottleneck, sought mentor critique, and brought live proof into interviews. Maya—now owning cross-program execution—saw weekly status compilation draining hours across four engineering teams. Rather than unilaterally altering production reporting, she documented the workflow, obtained approval to test a prototype on sample records, and invited the decision owner to co-define success.',
        ],
        table: {
          caption: 'Figure 5.1 — Four Modes of Initiative',
          headers: ['Mode', 'Observable Behavior', 'When It Fits Best'],
          rows: [
            ['Reactive', 'Executes assigned tasks reliably', 'Safety-critical SOPs or clearly delegated work'],
            ['Proactive', 'Spots friction and proposes a clear next step', 'Everyday team bottlenecks'],
            ['Outcome-oriented', 'Owns a measurable goal end-to-end', 'Scoped deliverables with clear stakeholders'],
            ['Amplified (Super Agency)', 'Coordinates people, AI, and learning to validate outcomes', 'Ambiguous high-leverage opportunities'],
          ],
        },
      },
      {
        id: 'ch5-outcome-specification',
        number: '02',
        heading: 'Write an outcome specification before choosing any tool',
        paragraphs: [
          'Vague ambitions ("become AI-native," "improve team velocity") dissolve into scattered tutorials and impressive slide decks that change nothing. Anchor every project to a one-page Outcome Specification: Beneficiary, Problem, Desired Change, Acceptance Criteria, Boundaries, and First Milestone.',
          'Notice the discipline in Maya’s specification below: the objective is NOT "build an AI agent." The objective is a faster, equally accurate weekly program update reviewed by accountable leads. Sometimes an agent is the right answer; sometimes a cleaner shared template solves 80% of the pain with zero maintenance overhead.',
        ],
        table: {
          caption: 'Figure 5.2 — Worked Outcome Specification (Maya’s Program Reporting Pilot)',
          headers: ['Field', 'Maya’s Concrete Specification'],
          rows: [
            ['Beneficiary', 'Program leads and engineering managers preparing and reading weekly updates'],
            ['Problem', 'Manual collection across four trackers creates 90-minute prep delays and stale risk flags'],
            ['Target Outcome', 'A source-linked draft update cutting prep effort while preserving 100% claim traceability'],
            ['Acceptance Criteria', 'Track total prep + review minutes; audit 100% of risk claims against source records'],
            ['Hard Boundaries', 'Approved sample/authorized data only; draft-only output; mandatory human sign-off'],
            ['First Milestone', 'Run a controlled 2-week draft pilot on one active program'],
          ],
        },
      },
      {
        id: 'ch5-effectuation-and-uncertainty',
        number: '03',
        heading: 'Start with available means and kill the biggest risk first',
        paragraphs: [
          'People delay action believing they need full funding, executive sponsorship, or complete certainty before starting. Entrepreneurship scholar Saras Sarasvathy (2001) contrasted rigid prediction-driven planning with effectual reasoning: expert builders begin with who they are, what they know, and whom they know, taking affordable-loss steps that generate real commitments and reveal the path forward.',
          'Target the single uncertainty that could invalidate your entire idea. If the real unknown is whether anyone cares about the problem, coding extra features only delays truth. And remember: cleanly stopping an unpromising project after a fair test is a triumph of Super Agency, not a defeat. Super Agency is purposeful adaptation, never stubborn persistence.',
        ],
        diagramId: 'uncertainty-loop',
      },
      {
        id: 'ch5-capacity-not-authority',
        number: '04',
        heading: 'Use AI to extend your capacity, never your authority',
        paragraphs: [
          'One person using AI thoughtfully can explore alternatives, draft crisp specifications, build functional prototypes, and run critical stress-tests in a fraction of legacy timelines—the conceptual preview of the personal AI workforce we engineer operationally in Chapter 6.',
          'Yet speed never grants organizational authority. Maya cannot feed restricted customer records into unapproved models, publish automated status changes without owner approval, or bypass security reviews simply because a prototype looks clean. Keep every AI-assisted step inspectable: link primary sources, preserve assumptions, and place human judgment firmly at every consequential gate.',
        ],
        callout: {
          label: 'Governance Principle',
          title: 'Capacity ≠ Authority',
          body: 'AI multiplies what you can draft, explore, and prototype. It never expands your legal permissions, security clearance, ethical duties, or right to commit other people’s time.',
          tone: 'navy',
        },
        pullQuote: {
          text: 'AI makes it dangerously easy to mistake motion for progress. A thousand lines of generated code are worth zero if nobody’s problem actually got solved.',
          attribution: 'Satya Gunampalli',
        },
      },
      {
        id: 'ch5-execution-and-cooperation',
        number: '05',
        heading: 'Focus execution with WIP limits and mobilize real allies',
        paragraphs: [
          'Parallel AI generation tempts us to spin up ten half-finished initiatives at once—forgetting that every output still demands human review, verification, and stakeholder alignment. Run a lightweight five-column Personal Execution Board (Explore → Ready → In Progress → Review → Done) with a strict Work-In-Progress limit of one or two active items. Building directly on Gollwitzer’s implementation intentions from Chapter 4—confirmed across 94 studies in Gollwitzer and Sheeran’s (2006) meta-analysis—link every scheduled work block to your exact next step, and write a crisp five-line handoff note whenever you pause so neither you nor your AI starts cold.',
          'Finally, map the five human allies around your outcome: Affected People, Domain Experts, Decision Owners, Collaborators, and Reviewers. When Maya shared her reporting pilot early, an engineer exposed split data sources, a peer flagged ambiguous milestone definitions, and a security architect clarified data boundaries. Those weren’t roadblocks—they were free design requirements. Make specific, respectful asks, own misses openly, and credit every human contributor generously.',
        ],
        diagramId: 'cooperation-map',
      },
    ],
    reusablePrompt: {
      title: 'Session Handoff & Next-Step Resumption Template',
      purpose: 'Keep projects moving cleanly across interrupted days and fresh AI sessions without losing context.',
      template:
        'PROJECT HANDOFF — [Project Name] | Date: [YYYY-MM-DD]\n1. Target Outcome: [1 sentence]\n2. Completed This Session: [verified artifacts]\n3. Active Blocker / Unverified Assumption: [what still needs proof]\n4. Next Single Action (First 15 min of next session): [concrete step]\n5. Boundaries: [approved sources only; draft mode until human sign-off]',
    },
    labId: 'ch05-agency-lab',
    labTitle: 'Live Lab: Outcome Specification Builder & WIP-Limited Execution Board',
    labSubtitle: 'Draft an Outcome Spec with an automatic "Tool-Trap Check," manage a real interactive Kanban board with WIP warnings, and map your stakeholders.',
    homework: {
      id: 'hw-05',
      title: 'Chapter 5 Homework: 30-Day Super Agency Project Challenge',
      duration: '4 weeks (2–3 hrs/week)',
      habitGoal: 'Move one scoped, meaningful idea from Outcome Spec to a real, reviewed artifact—or an evidence-backed stop decision.',
      deliverables: [
        'One-page Outcome Specification (beneficiary + boundaries + acceptance criteria)',
        'Active Personal Execution Board (WIP limit ≤ 2) with weekly handoff notes',
        'One specific, respectful stakeholder ask sent + Week 4 reviewed decision note',
      ],
      downloadFile: './downloads/05-chapter-05-super-agency-homework.md',
      calendarTitle: 'Flywheel Ch. 5: Agency Project Execution Block',
      calendarDescription: 'Open your Execution Board, complete the single Ready card, and save a 5-line session handoff note.',
    },
    closing: {
      heading: 'Become a builder of meaningful outcomes',
      paragraphs: [
        'Measure your agency not by comparing yourself against people holding different resources, but by whether—within your own real circumstances—you are getting better at framing what matters, starting responsibly, inviting allies, and honoring commitments. Agency also includes the courage to decline noise and protect the people you love.',
      ],
      nextBridge: 'Chapter 6 turns personal leverage into an engineered operating model: building, directing, securing, and evaluating your own personal workforce of AI agents.',
    },
    research: [
      {
        citation: 'Bandura, A. (2001). Social cognitive theory: An agentic perspective. Annual Review of Psychology, 52, 1–26.',
        finding: 'Defined human agency across intentionality, forethought, self-regulation, and self-reflection—operating individually, by proxy, and collectively.',
        implication: 'Anchors Super Agency in ethical coordination rather than lone-wolf heroics.',
        doiOrUrl: 'https://doi.org/10.1146/annurev.psych.52.1.1',
      },
      {
        citation: 'Sarasvathy, S. D. (2001). Causation and effectuation: Toward a theoretical shift from economic inevitability to entrepreneurial contingency. Academy of Management Review, 26(2), 243–263.',
        finding: 'Expert builders navigate uncertainty by starting with available means and affordable-loss experiments rather than waiting for complete predictions.',
        implication: 'Powers the Uncertainty-Reduction Loop and Week 1 scoping discipline.',
        doiOrUrl: 'https://doi.org/10.5465/amr.2001.4378020',
      },
      {
        citation: 'Gollwitzer, P. M., & Sheeran, P. (2006). Implementation intentions and goal achievement: A meta-analysis of effects and processes. Advances in Experimental Social Psychology, 38, 69–119.',
        finding: 'Across 94 independent studies, implementation intentions produced a medium-to-large positive effect (d = 0.65) on goal completion.',
        implication: 'Reinforces linking calendar blocks directly to the single Ready task.',
        doiOrUrl: 'https://doi.org/10.1016/S0065-2601(06)38002-1',
      },
    ],
  },
];
