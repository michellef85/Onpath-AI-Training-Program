export interface LearningOutcome {
  code: string;
  headline: string;
  description: string;
}

export interface ModulePlateImage {
  kind: 'image';
  src: string;
  alt: string;
  plateNumber: string;
  caption: string;
}

export interface ModulePlateDiagram {
  kind: 'diagram';
  variant: 'rctfc' | 'fullstack' | 'enterprise';
  plateNumber: string;
  caption: string;
}

export type ModulePlate = ModulePlateImage | ModulePlateDiagram;

export interface CourseModule {
  id: string;
  week: number;
  weekLabel: string;
  month: 1 | 2;
  monthTitle: string;
  topicsLabel: string;
  title: string;
  deck: string;
  summary: string;
  learningOutcomes: LearningOutcome[];
  coreFrameworks: string[];
  practicalLab: string;
  deliverable: string;
  plate: ModulePlate;
}

export interface ProgrammeMetric {
  label: string;
  value: string;
  detail: string;
}

export interface EnterpriseDepartment {
  department: string;
  focus: string;
  applications: string[];
}

export interface GovernancePillar {
  index: string;
  title: string;
  description: string;
}

export const HERO_PLATE = {
  src: '/src/assets/images/hero_ai_catalogue_1796460143588.jpg',
  alt: 'Sculpted midnight navy glass planes intersected by brushed brass neural lines on matte stone',
  plateNumber: 'Plate 01',
  caption: 'Architectural study of layered neural geometry and structured applied intelligence.',
};

export const PROGRAMME_METRICS: ProgrammeMetric[] = [
  {
    label: 'Duration',
    value: '8 Weeks',
    detail: 'Two structured monthly phases',
  },
  {
    label: 'Live Learning',
    value: '2 Hours / Wk',
    detail: 'Guided instructor-led sessions',
  },
  {
    label: 'Lab Practice',
    value: '2–3 Hours / Wk',
    detail: 'Hands-on applied exercises',
  },
  {
    label: 'Enquiries',
    value: '050 128 8593',
    detail: 'OnPath Learning Solutions',
  },
];

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 'week-1',
    week: 1,
    weekLabel: 'Week 01',
    month: 1,
    monthTitle: 'Month 1 · Foundations, Prompting & Media',
    topicsLabel: 'Topics 01 & 02',
    title: 'AI, Deep Learning & Neural Foundations',
    deck: 'From classical machine learning to self-attention transformers and model alignment.',
    summary:
      'Establish a rigorous mental model of how modern artificial intelligence works beneath the interface. Explore how artificial neurons, backpropagation, and transformer self-attention transform raw data into generative language intelligence.',
    learningOutcomes: [
      {
        code: 'LO 1.1',
        headline: 'Distinguish Core AI Paradigms',
        description:
          'Differentiate rule-based software, Machine Learning, Deep Learning, and Generative AI to frame problems accurately.',
      },
      {
        code: 'LO 1.2',
        headline: 'Explain Neural Network Mechanics',
        description:
          'Trace how inputs, weights, biases, and non-linear activation functions (ReLU, GELU, Softmax) compute predictions.',
      },
      {
        code: 'LO 1.3',
        headline: 'Understand Transformer Training Stages',
        description:
          'Compare Pre-training, Supervised Fine-Tuning (SFT), and alignment (RLHF / DPO) in shaping model behavior.',
      },
      {
        code: 'LO 1.4',
        headline: 'Calibrate Sampling & Determinism',
        description:
          'Control temperature settings to balance factual precision against creative variation in real classification tasks.',
      },
    ],
    coreFrameworks: [
      'AI → ML → DL → GenAI Hierarchy',
      'Perceptron Computation & Loss Functions',
      'Backpropagation & Gradient Descent',
      'Transformer Self-Attention & RLHF',
    ],
    practicalLab:
      'Trace a real classification workflow (inputs, features, false positives) and test temperature shifts (0.0 vs. 1.0) on token probability.',
    deliverable: 'Classification Feature Map & Sampling Benchmark',
    plate: {
      kind: 'image',
      src: '/src/assets/images/module_neural_foundations_1796460144271.jpg',
      alt: 'Layered translucent sapphire glass plates etched with golden neural network nodes',
      plateNumber: 'Plate 02',
      caption: 'Layered attention planes illustrating hierarchical feature extraction in deep neural networks.',
    },
  },
  {
    id: 'week-2',
    week: 2,
    weekLabel: 'Week 02',
    month: 1,
    monthTitle: 'Month 1 · Foundations, Prompting & Media',
    topicsLabel: 'Topics 03 & 04',
    title: 'Prompting & Context Engineering',
    deck: 'Designing reliable instructions, managing context windows, and grounding outputs in verified sources.',
    summary:
      'Move beyond ad-hoc chatting to repeatable production prompting. Master tokenization economics, the R-C-T-F-C prompt architecture, reasoning strategies, and Retrieval-Augmented Generation (RAG) to eliminate hallucinations.',
    learningOutcomes: [
      {
        code: 'LO 2.1',
        headline: 'Manage Tokens & Context Budgets',
        description:
          'Estimate token consumption across text and code while mitigating "Lost in the Middle" accuracy degradation.',
      },
      {
        code: 'LO 2.2',
        headline: 'Author R-C-T-F-C System Prompts',
        description:
          'Construct structured Role, Context, Task, Format, and Constraint templates for consistent, schema-valid outputs.',
      },
      {
        code: 'LO 2.3',
        headline: 'Select Optimal Reasoning Patterns',
        description:
          'Apply Zero-Shot, Few-Shot demonstrations, and Chain-of-Thought prompting based on task complexity.',
      },
      {
        code: 'LO 2.4',
        headline: 'Engineer Grounded RAG Workflows',
        description:
          'Inject verified SOPs and source records into active context with strict citation and verification loops.',
      },
    ],
    coreFrameworks: [
      'R-C-T-F-C Prompt Blueprint',
      'Zero-Shot, Few-Shot & Chain-of-Thought',
      'Context Window & Token Economics',
      'Grounding & Iterative Co-Working Loop',
    ],
    practicalLab:
      'Convert an informal one-line prompt into a reusable R-C-T-F-C few-shot template for summarizing client meetings into structured action items.',
    deliverable: 'Production System Prompt Template & Comparison Audit',
    plate: {
      kind: 'diagram',
      variant: 'rctfc',
      plateNumber: 'Plate 03',
      caption: 'R-C-T-F-C Context Architecture: structuring verified inputs and reasoning constraints inside the token window.',
    },
  },
  {
    id: 'week-3',
    week: 3,
    weekLabel: 'Week 03',
    month: 1,
    monthTitle: 'Month 1 · Foundations, Prompting & Media',
    topicsLabel: 'Topics 05 & 06',
    title: 'Model Selection & Media Generation',
    deck: 'Choosing models by capability, latency, and privacy alongside directed image and video synthesis.',
    summary:
      'Match every workload to the right model class—balancing frontier reasoning, lightweight speed, multimodal comprehension, and open-weights privacy. Direct diffusion imagery and Image-to-Video pipelines with studio-grade precision.',
    learningOutcomes: [
      {
        code: 'LO 3.1',
        headline: 'Evaluate Models Across Four Trade-Offs',
        description:
          'Select between Frontier Reasoning, Fast/Lightweight, Multimodal Native, and Open-Weights models by cost, speed, and compliance.',
      },
      {
        code: 'LO 3.2',
        headline: 'Compose Structured Visual Prompts',
        description:
          'Direct diffusion generators using subject, environment, lighting, lens composition, and artistic medium cues.',
      },
      {
        code: 'LO 3.3',
        headline: 'Maintain Visual Brand Consistency',
        description:
          'Apply seed locking, reference anchors, inpainting, and outpainting to refine assets without full regeneration.',
      },
      {
        code: 'LO 3.4',
        headline: 'Produce Image-to-Video Storyboards',
        description:
          'Animate high-resolution reference keyframes with controlled camera motion and synchronized audio pacing.',
      },
    ],
    coreFrameworks: [
      '4-Quadrant Model Selection Matrix',
      '5-Part Diffusion Prompt Anatomy',
      'Seed Locking, Inpainting & Outpainting',
      'Keyframed Image-to-Video (I2V) Workflows',
    ],
    practicalLab:
      'Design a 3-shot product launch storyboard: generate a consistent hero keyframe and animate sequential scenes with deliberate camera movement cues.',
    deliverable: '3-Shot Branded Visual & Video Storyboard',
    plate: {
      kind: 'image',
      src: '/src/assets/images/module_prompt_multimodal_1796460144758.jpg',
      alt: 'Optical glass prism refracting light onto travertine stone and studio camera lenses',
      plateNumber: 'Plate 04',
      caption: 'Refracted light and precision optics: controlling visual parameters across generative media workflows.',
    },
  },
  {
    id: 'week-4',
    week: 4,
    weekLabel: 'Week 04',
    month: 1,
    monthTitle: 'Month 1 · Foundations, Prompting & Media',
    topicsLabel: 'Topics 08 & 09',
    title: 'Content Pipelines & Interactive Dashboards',
    deck: 'Orchestrating multi-tool multimedia production and translating raw datasets into executive KPIs.',
    summary:
      'Bridge creative production and business intelligence. Chain specialized AI tools into multi-format content engines, then clean raw spreadsheets and build interactive stakeholder dashboards backed by verified aggregations.',
    learningOutcomes: [
      {
        code: 'LO 4.1',
        headline: 'Build Multi-Tool Media Pipelines',
        description:
          'Chain research LLMs, voice synthesis, visual generators, and localization editors into a cohesive four-stage workflow.',
      },
      {
        code: 'LO 4.2',
        headline: 'Automate Data Hygiene & Profiling',
        description:
          'Detect missing values, duplicates, outliers, and schema mismatches across raw CSV and Excel exports.',
      },
      {
        code: 'LO 4.3',
        headline: 'Surface Decision-Grade KPIs',
        description:
          'Identify revenue drivers, cohort anomalies, and operational trends using AI-assisted Python and SQL analysis.',
      },
      {
        code: 'LO 4.4',
        headline: 'Verify & Present Interactive Dashboards',
        description:
          'Generate dynamic charts and summary cards while independently auditing underlying aggregation formulas.',
      },
    ],
    coreFrameworks: [
      '4-Stage Content Production Pipeline',
      'Data Hygiene & Anomaly Detection',
      'KPI & Cohort Metric Discovery',
      'Interactive Charting & Calculation Audit',
    ],
    practicalLab:
      'Clean an operational CSV dataset with AI and produce an executive dashboard containing 4 KPI cards, 2 trend charts, and an audited narrative brief.',
    deliverable: 'Executive KPI Dashboard & Written Insight Brief',
    plate: {
      kind: 'image',
      src: '/src/assets/images/module_data_dashboards_1796460145054.jpg',
      alt: 'Sculpted porcelain, smoked glass, and brushed bronze stepped analytical bars on limestone',
      plateNumber: 'Plate 05',
      caption: 'Material study in proportion and telemetry: transforming raw datasets into executive clarity.',
    },
  },
  {
    id: 'week-5',
    week: 5,
    weekLabel: 'Week 05',
    month: 2,
    monthTitle: 'Month 2 · Engineering, Agents & Enterprise',
    topicsLabel: 'Topics 07, 10 & 11',
    title: 'Vibe Coding & Web Deployment',
    deck: 'Translating natural-language specifications into full-stack web applications live in the cloud.',
    summary:
      'Step into the role of Product Architect and Specification Writer. Learn how to scope clear PRDs, build full-stack interfaces in vertical slices, secure environment secrets, and publish applications via Git and cloud hosting.',
    learningOutcomes: [
      {
        code: 'LO 5.1',
        headline: 'Scope Functional Mini-PRDs',
        description:
          'Define user personas, data fields, and core flows clearly before generating application code.',
      },
      {
        code: 'LO 5.2',
        headline: 'Develop in Vertical Slices',
        description:
          'Build, test, and debug features incrementally using console error context rather than monolithic single-shot prompts.',
      },
      {
        code: 'LO 5.3',
        headline: 'Architect Full-Stack Layers',
        description:
          'Coordinate Frontend UI, Backend API logic, and persistent databases into cohesive web tools.',
      },
      {
        code: 'LO 5.4',
        headline: 'Deploy Securely to Production',
        description:
          'Manage version control with Git, isolate API keys in environment variables (.env), and ship over HTTPS via CI/CD.',
      },
    ],
    coreFrameworks: [
      'Natural-Language PRD Scoping',
      'Incremental Vertical-Slice Building',
      'Frontend / Backend / Database Triad',
      'Git, .env Secrets & Cloud CI/CD',
    ],
    practicalLab:
      'Author a 1-page PRD for an internal tool (e.g., Expense Tracker or Client Intake Portal), build it through vibe coding, and deploy a live shareable URL.',
    deliverable: 'Deployed Full-Stack Web Application URL',
    plate: {
      kind: 'diagram',
      variant: 'fullstack',
      plateNumber: 'Plate 06',
      caption: 'Full-Stack Deployment Blueprint: moving from natural-language PRD through Git and .env isolation to live cloud hosting.',
    },
  },
  {
    id: 'week-6',
    week: 6,
    weekLabel: 'Week 06',
    month: 2,
    monthTitle: 'Month 2 · Engineering, Agents & Enterprise',
    topicsLabel: 'Topic 12',
    title: 'APIs, MCP & Harness Engineering',
    deck: 'Programmatic JSON integration, Model Context Protocol connectivity, and production guardrails.',
    summary:
      'Transform standalone AI models into dependable software infrastructure. Enforce strict JSON schemas, connect live data sources through the universal Model Context Protocol (MCP), and build harnesses with sandboxing and evals.',
    learningOutcomes: [
      {
        code: 'LO 6.1',
        headline: 'Enforce Structured API Contracts',
        description:
          'Configure request payloads, streaming responses, JSON schemas, and function calling for deterministic software integration.',
      },
      {
        code: 'LO 6.2',
        headline: 'Connect Tools via Model Context Protocol',
        description:
          'Leverage MCP Resources, Tools, and Prompts to standardize read/write access across files, databases, and SaaS systems.',
      },
      {
        code: 'LO 6.3',
        headline: 'Engineer Sandboxes & Guardrails',
        description:
          'Implement execution retries, container isolation, permission gates, and PII/prompt-injection filters.',
      },
      {
        code: 'LO 6.4',
        headline: 'Measure Quality with Automated Evals',
        description:
          'Author repeatable test suites scoring accuracy, latency, and cost across prompt revisions and model upgrades.',
      },
    ],
    coreFrameworks: [
      'JSON Schema & Tool Calling APIs',
      'MCP (Resources, Tools & Prompts)',
      'Retry Loops & Execution Sandboxing',
      'Guardrails & Evaluation Suites',
    ],
    practicalLab:
      'Connect an AI client to a live MCP server (filesystem, GitHub, or database) and author a 5-case evaluation checklist to score output reliability.',
    deliverable: 'Live MCP Integration & 5-Case Evaluation Rubric',
    plate: {
      kind: 'image',
      src: '/src/assets/images/module_vibe_apis_1796460146096.jpg',
      alt: 'Interlocking anodized navy aluminum and frosted glass modular blocks connected by brass pins',
      plateNumber: 'Plate 07',
      caption: 'Modular anodized aluminum and frosted glass interconnects symbolizing standardized APIs and MCP architecture.',
    },
  },
  {
    id: 'week-7',
    week: 7,
    weekLabel: 'Week 07',
    month: 2,
    monthTitle: 'Month 2 · Engineering, Agents & Enterprise',
    topicsLabel: 'Topic 13',
    title: 'Automation & Agentic Workflows',
    deck: 'Balancing deterministic pipelines against autonomous planning, memory, and human oversight.',
    summary:
      'Know when to build predictable step-by-step automations versus adaptive AI agents. Architect planning loops, tool orchestration, short- and long-term memory, self-reflection, and mandatory Human-in-the-Loop checkpoints.',
    learningOutcomes: [
      {
        code: 'LO 7.1',
        headline: 'Choose Deterministic vs. Agentic Design',
        description:
          'Select fixed trigger-action pipelines for standardized processes and autonomous agents for ambiguous, multi-step goals.',
      },
      {
        code: 'LO 7.2',
        headline: 'Architect Core Agent Components',
        description:
          'Integrate task decomposition, live tool use, scratchpad/vector memory, and self-critique reflection loops.',
      },
      {
        code: 'LO 7.3',
        headline: 'Coordinate Multi-Agent Teams',
        description:
          'Structure manager-orchestrator workflows delegating across specialized researcher, analyst, writer, and QA agents.',
      },
      {
        code: 'LO 7.4',
        headline: 'Enforce Human-in-the-Loop Gates',
        description:
          'Insert mandatory human approval checkpoints prior to high-stakes external communications or financial actions.',
      },
    ],
    coreFrameworks: [
      'Deterministic Pipeline vs. Agent Spectrum',
      'Planning, Tools, Memory & Reflection',
      'Manager–Specialist Multi-Agent Pattern',
      'Human-in-the-Loop (HITL) Checkpoints',
    ],
    practicalLab:
      'Build an automated workflow triggered by an intake form or email that enriches context, drafts a tailored response, and pauses for human approval.',
    deliverable: 'HITL-Gated Automated Agentic Workflow',
    plate: {
      kind: 'image',
      src: '/src/assets/images/module_agentic_enterprise_1796460146824.jpg',
      alt: 'Brass astrolabe compass surrounded by aligned obsidian and alabaster geometric satellites on navy linen',
      plateNumber: 'Plate 08',
      caption: 'Orchestrated satellites around a calibrated brass compass: autonomous agents governed by human checkpoints.',
    },
  },
  {
    id: 'week-8',
    week: 8,
    weekLabel: 'Week 08',
    month: 2,
    monthTitle: 'Month 2 · Engineering, Agents & Enterprise',
    topicsLabel: 'Topic 14 & Capstone',
    title: 'Enterprise AI Use Cases & Final Capstone',
    deck: 'Departmental ROI blueprints, governance checklists, and an end-to-end applied solution.',
    summary:
      'Synthesize every skill across five core business functions—Admin & HR, Operations, Sales & Marketing, Finance, and Customer Service. Validate privacy, ROI, and staff readiness while delivering your live end-to-end business capstone.',
    learningOutcomes: [
      {
        code: 'LO 8.1',
        headline: 'Map High-ROI Departmental Blueprints',
        description:
          'Identify high-leverage AI deployments across HR, Operations, Sales & Marketing, Finance, and Customer Support.',
      },
      {
        code: 'LO 8.2',
        headline: 'Apply Enterprise Governance Pillars',
        description:
          'Audit solutions against measurable ROI baselines, data privacy, fallback guardrails, ownership, and change management.',
      },
      {
        code: 'LO 8.3',
        headline: 'Integrate Multi-Skill AI Systems',
        description:
          'Combine at least three programme capabilities—such as a grounded assistant, interactive dashboard, and automated workflow.',
      },
      {
        code: 'LO 8.4',
        headline: 'Present Executive Value & Live Demo',
        description:
          'Articulate problem framing, system architecture, live demonstration, and projected business return to stakeholders.',
      },
    ],
    coreFrameworks: [
      '5-Department Enterprise AI Blueprint',
      '5-Pillar Adoption & Governance Checklist',
      'Multi-Skill End-to-End Architecture',
      'Executive ROI & Live Capstone Defence',
    ],
    practicalLab:
      'Select a real department or client challenge and deliver an end-to-end AI prototype uniting at least three skills from Weeks 1–7.',
    deliverable: 'Live End-to-End Business Capstone & ROI Presentation',
    plate: {
      kind: 'diagram',
      variant: 'enterprise',
      plateNumber: 'Plate 09',
      caption: 'Enterprise Adoption Architecture: mapping five departmental value streams under unified governance and ROI.',
    },
  },
];

export const ENTERPRISE_DEPARTMENTS: EnterpriseDepartment[] = [
  {
    department: 'Admin & HR',
    focus: 'Talent & Policy Speed',
    applications: [
      'Structured resume parsing & rubric scoring',
      'RAG-grounded employee handbook assistants',
      'Executive meeting synthesis & action tracking',
    ],
  },
  {
    department: 'Operations',
    focus: 'Process & Supplier Rigor',
    applications: [
      'Automated SOP & safety checklist generation',
      'Seasonal inventory & stockout forecasting',
      'SLA & renewal extraction across vendor contracts',
    ],
  },
  {
    department: 'Sales & Marketing',
    focus: 'Pipeline & Campaign Velocity',
    applications: [
      'Account-researched personalized outbound',
      'Multi-channel campaign repurposing engines',
      'Automated call notes & CRM hygiene scoring',
    ],
  },
  {
    department: 'Finance',
    focus: 'Reconciliation & Narrative',
    applications: [
      'PDF invoice line-item & PO reconciliation',
      'Monthly P&L variance executive commentary',
      'Rapid pricing & cash-flow scenario modeling',
    ],
  },
  {
    department: 'Customer Service',
    focus: 'Triage & Resolution Quality',
    applications: [
      'Sentiment & urgency omnichannel routing',
      'Grounded Tier-1 resolution across chat & email',
      'Voice of Customer (VoC) defect analytics',
    ],
  },
];

export const GOVERNANCE_PILLARS: GovernancePillar[] = [
  {
    index: '01',
    title: 'Measurable Business Value',
    description: 'Anchor every workflow to hours saved, error reduction, or revenue lift before launch.',
  },
  {
    index: '02',
    title: 'Data Privacy & Security',
    description: 'Isolate sensitive financial and customer records so proprietary data never trains public models.',
  },
  {
    index: '03',
    title: 'Accuracy & Fallbacks',
    description: 'Pair grounding with explicit uncertainty fallbacks that escalate edge cases safely.',
  },
  {
    index: '04',
    title: 'Human Oversight',
    description: 'Assign clear operational owners accountable for reviewing and approving high-stakes outputs.',
  },
  {
    index: '05',
    title: 'Staff Readiness',
    description: 'Equip teams through practical training and clear co-working workflows for lasting adoption.',
  },
];
