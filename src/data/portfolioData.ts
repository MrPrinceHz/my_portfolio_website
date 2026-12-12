import { brandLabels, d } from "@/data/disclosure";

export type ProjectFilterCategory =
  | "all"
  | "conversational-ai"
  | "microservices-streaming"
  | "data-evaluation";

export interface ContributionGroup {
  title: string;
  points: string[];
}

export interface EngineeringChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  isCaveated?: boolean;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel?: string;
  lane: number;
  kind: "input" | "core" | "guardrail" | "data" | "output";
  detail: string;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ArchitectureDiagramSpec {
  id: "autocrm" | "askai" | "askai-streaming" | "text2sql";
  title: string;
  caption: string;
  note?: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  mermaidSource: string;
}

export interface FeaturedProject {
  id: string;
  orderLabel: string;
  title: string;
  subtitle: string;
  category: string;
  filterCategory: Exclude<ProjectFilterCategory, "all">;
  summary: string;
  businessContext: string;
  overview: string;
  contributions: ContributionGroup[];
  engineeringChallenges: EngineeringChallenge[];
  architectureDiagramId: ArchitectureDiagramSpec["id"];
  secondaryDiagramId?: ArchitectureDiagramSpec["id"];
  technologyBuiltWith: string[];
  technologyIntegrated: string[];
  attributionNote: string;
  metrics: ProjectMetric[];
  metricCaveats: string[];
  confidentialityLevel: "configurable-client-names" | "internal-r-and-d";
  featured: true;
  displayOrder: number;
}

export interface OtherWorkProject {
  id: string;
  title: string;
  type: string;
  summary: string;
  technologies: string[];
  attributionNote?: string;
  verifiedFinding?: string;
}

export interface EngineeringHighlight {
  id: string;
  title: string;
  projectLabel: string;
  relatedProjectId: string;
  context: string;
  contribution: string;
  outcome: string;
  caveat?: string;
  tags: string[];
}

export interface ExpertiseGroup {
  id: string;
  title: string;
  summary: string;
  items: string[];
  iconKey:
    | "sparkles"
    | "bot"
    | "server"
    | "database"
    | "radio"
    | "flask"
    | "layers";
}

export interface SkillItem {
  name: string;
  attribution: "built" | "integrated";
}

export interface SkillGroup {
  id: string;
  category: string;
  skills: SkillItem[];
}

export interface ExperienceRole {
  id: string;
  title: string;
  organization: string;
  period: string;
  employmentType: string;
  highlightBadge?: string;
  summary: string;
  highlights: string[];
}

export const heroData = {
  eyebrow: "AI/ML Engineer",
  headline: "Engineering reliable intelligence into real-world products.",
  subheadline:
    "AI/ML Engineer building production-ready Generative AI systems.",
  description:
    "I design and engineer intelligent applications by combining LLM reasoning with reliable backend systems, deterministic workflows, and practical product engineering.",
  expertiseLine:
    "GenAI · Multi-Agent Systems · LLM Orchestration · Python · Azure · AWS",
  profileCard: {
    name: "Prince Hazarika",
    role: "AI/ML Engineer at DaveAI",
    positioning:
      "Generative AI · Multi-Agent Systems · Backend Architecture",
    imageSrc: "/images/prince-hazarika.jpg",
    imageAlt: "Portrait of Prince Hazarika, AI/ML Engineer",
    focusPillars: [
      {
        label: "Orchestration",
        value: "Hybrid LLM + deterministic guardrails",
      },
      {
        label: "Messaging & Streaming",
        value: "Voice, WhatsApp, WebChat & Service Bus",
      },
      {
        label: "Data & Eval",
        value: "PostgreSQL JSONB & Text2SQL tooling",
      },
    ],
  },
};

export const aboutData = {
  heading: "Building practical AI systems that hold up in production.",
  paragraphs: [
    "I am an AI/ML Engineer with hands-on experience across Generative AI, conversational systems, backend engineering, and data-driven applications. My work focuses on turning AI capabilities into practical software: orchestrating LLM-driven workflows, building reliable service integrations, handling asynchronous communication, and creating systems that behave predictably under real application constraints.",
    "I enjoy working at the intersection of AI and software architecture—where model behavior, application logic, data systems, security, and user experience must work together.",
    "My experience includes building enterprise automotive AI workflows, orchestrating multi-service LLM pipelines, implementing real-time response streaming, developing omnichannel automation, and engineering Text2SQL dataset and evaluation pipelines.",
  ],
  themes: [
    "Production-oriented Generative AI engineering",
    "Multi-agent and workflow orchestration",
    "Hybrid LLM + deterministic system design",
    "Conversational AI across Voice, WhatsApp, and WebChat",
    "Python backend and distributed worker systems",
    "Real-time LLM streaming and asynchronous messaging",
    "PostgreSQL and JSONB data engineering",
    "Azure and AWS application architecture",
    "LLM dataset engineering and evaluation",
    "Full-stack engineering for AI-enabled operator tools",
  ],
  principles: [
    {
      title: "Deterministic Guardrails",
      description:
        "Wrap probabilistic LLM reasoning with strict state checks, verification gates, and schema validation before touching sensitive workflows or lead state.",
    },
    {
      title: "Clear System Boundaries",
      description:
        "Decouple channel adaptation, prompt preparation, async message buses, and worker hot paths so conversational experiences stay responsive and maintainable.",
    },
    {
      title: "Grounded Evaluation",
      description:
        "Pair LLM-as-a-judge checks with live execution and schema verification, and distinguish mocked warm-cache benchmarks from live production metrics.",
    },
  ],
};

export const expertiseGroups: ExpertiseGroup[] = [
  {
    id: "genai-llm",
    title: "Generative AI & LLM Systems",
    summary:
      "Designing structured, dependable model workflows across enterprise providers.",
    iconKey: "sparkles",
    items: [
      "LLM orchestration and prompt engineering",
      "Multi-step planning and tool/dependency workflows",
      "Structured output handling and guardrails",
      "Azure OpenAI and model-provider integrations",
    ],
  },
  {
    id: "multi-agent-conversational",
    title: "Multi-Agent & Conversational AI",
    summary:
      "Coordinating stateful customer journeys across voice and messaging channels.",
    iconKey: "bot",
    items: [
      "Workflow-driven agent systems",
      "Voice, WhatsApp, and WebChat experiences",
      "Conversation state and post-processing",
      "Intent routing and deterministic fallbacks",
    ],
  },
  {
    id: "backend-distributed",
    title: "Backend & Distributed Systems",
    summary:
      "Engineering fault-tolerant Python services, queues, and scheduled worker pipelines.",
    iconKey: "server",
    items: [
      "Python services and APIs",
      "Distributed workers and scheduled jobs",
      "Async processing and message queues",
      "Reliability, retries, caching, and state management",
    ],
  },
  {
    id: "data-db",
    title: "Data & Database Engineering",
    summary:
      "Optimizing relational JSONB workloads, distributed caching, and batch tooling.",
    iconKey: "database",
    items: [
      "PostgreSQL and JSONB",
      "Query optimization and batch processing",
      "Redis and Cosmos DB integrations",
      "Data validation and evaluation pipelines",
    ],
  },
  {
    id: "realtime-ai",
    title: "Real-Time AI Applications",
    summary:
      "Streaming structured model output cleanly across asynchronous event transports.",
    iconKey: "radio",
    items: [
      "Streaming LLM responses",
      "Azure Service Bus",
      "Ordered event delivery and chunk processing",
      "Channel-aware streaming behavior",
    ],
  },
  {
    id: "ai-data-eval",
    title: "AI Data & Evaluation",
    summary:
      "Creating domain datasets, reasoning traces, and execution-grounded benchmarks.",
    iconKey: "flask",
    items: [
      "Text2SQL dataset engineering",
      "Hinglish and multi-tone augmentation",
      "Reasoning-data preparation",
      "LLM-as-a-judge and execution-based evaluation",
    ],
  },
  {
    id: "fullstack-ai-product",
    title: "Full-Stack AI Product Engineering",
    summary:
      "Building operator interfaces and validation workflows around AI pipelines.",
    iconKey: "layers",
    items: [
      "Next.js, React, and TypeScript",
      "Internal operator tooling",
      "API integrations and interactive workflows",
    ],
  },
];

export const architectureDiagrams: Record<
  ArchitectureDiagramSpec["id"],
  ArchitectureDiagramSpec
> = {
  autocrm: {
    id: "autocrm",
    title: `${brandLabels.autocrmShort()} — Conceptual Architecture`,
    caption: "Conceptual architecture — selected components and contributions",
    note: "Illustrates selected campaign routing, conversation guardrails, lead post-processing, and template worker components rather than the complete underlying platform.",
    nodes: [
      {
        id: "events",
        label: "Customer / Lead Events",
        lane: 0,
        kind: "input",
        detail: "Inbound/outbound lead triggers and scheduled workflow events.",
      },
      {
        id: "engine",
        label: "Campaign Workflow Engine",
        lane: 1,
        kind: "core",
        detail:
          "Disposition-driven routing, cooldown windows, scheduling, and continuous campaign resolution.",
      },
      {
        id: "channel",
        label: "Channel Selection",
        lane: 2,
        kind: "core",
        detail:
          "Selects eligible outreach channel and applies fallback logic across channels.",
      },
      {
        id: "voice",
        label: "Voice",
        lane: 3,
        kind: "output",
        detail:
          "Voice outreach & inbound handling (core telephony/Go relay owned by teammates; selected prompt/cache optimizations contributed).",
      },
      {
        id: "whatsapp",
        label: "WhatsApp / RCS",
        lane: 3,
        kind: "output",
        detail:
          "Interactive CTAs, visit reminders/CSAT templates, and multi-provider messaging.",
      },
      {
        id: "email",
        label: "Email",
        lane: 3,
        kind: "output",
        detail: "Automated campaign email outreach and personalized copy.",
      },
      {
        id: "template-ui",
        label: "Template Management UI",
        lane: 1,
        kind: "input",
        detail:
          "Next.js + TypeScript interface with client-side image header validation, JPEG normalization, variable mapping, and carousel builder.",
      },
      {
        id: "template-workers",
        label: "Template Workers",
        lane: 2,
        kind: "core",
        detail: `Dedicated worker path adapting schemas for ${brandLabels.airtelIq()} and ${brandLabels.routeMobile()}.`,
      },
      {
        id: "conv-proc",
        label: "Conversation Processing",
        lane: 4,
        kind: "core",
        detail:
          "Turn-history prompt refresh, visit response scoping, and channel reply routing.",
      },
      {
        id: "llm-extract",
        label: "LLM-assisted Extraction",
        lane: 5,
        kind: "core",
        detail:
          "Structured disposition, visit intent, and personalization extraction.",
      },
      {
        id: "guardrails",
        label: "Deterministic Guardrails",
        lane: 6,
        kind: "guardrail",
        detail:
          "Numbered selection parsing, off-topic redirection, template-slug anti-leakage, and rank-based disposition checks.",
      },
      {
        id: "state",
        label: "Lead / Session State",
        lane: 7,
        kind: "data",
        detail:
          "PostgreSQL JSONB lead state with monotonic rank protection and TTL cache warming.",
      },
      {
        id: "retarget",
        label: "Follow-up & Retargeting",
        lane: 8,
        kind: "output",
        detail:
          "Schedules morning visit reminders, evening CSAT follow-ups, or retargeting loops.",
      },
    ],
    edges: [
      { from: "events", to: "engine" },
      { from: "engine", to: "channel" },
      { from: "channel", to: "voice" },
      { from: "channel", to: "whatsapp" },
      { from: "channel", to: "email" },
      { from: "template-ui", to: "template-workers" },
      { from: "template-workers", to: "whatsapp" },
      { from: "voice", to: "conv-proc" },
      { from: "whatsapp", to: "conv-proc" },
      { from: "email", to: "conv-proc" },
      { from: "conv-proc", to: "llm-extract" },
      { from: "llm-extract", to: "guardrails" },
      { from: "guardrails", to: "state" },
      { from: "state", to: "retarget" },
    ],
    mermaidSource: `flowchart LR
    A[Customer / Lead Events] --> B[Campaign Workflow Engine]
    B --> C[Channel Selection]
    C --> D[Voice]
    C --> E[WhatsApp / RCS]
    C --> F[Email]
    D --> G[Conversation Processing]
    E --> G
    F --> G
    G --> H[LLM-assisted Extraction]
    H --> I[Deterministic Guardrails]
    I --> J[Lead / Session State]
    J --> K[Follow-up and Retargeting]
    L[Template Management UI] --> M[Template Workers]
    M --> E`,
  },
  askai: {
    id: "askai",
    title: `${brandLabels.msilAskAi()} — Conceptual Architecture`,
    caption:
      "Conceptual view — high-level orchestration across three Azure microservices",
    note: "Conceptual view only; omits internal API endpoints, security implementation details, and proprietary payload schemas.",
    nodes: [
      {
        id: "channel",
        label: "Customer Channel",
        sublabel: brandLabels.retailChannelsSummary(),
        lane: 0,
        kind: "input",
        detail: "WebChat and WhatsApp user journeys.",
      },
      {
        id: "orchestrator",
        label: "Query Orchestrator",
        sublabel: brandLabels.askAiQueryOrch(),
        lane: 1,
        kind: "core",
        detail:
          "Coordinates user intent routing, static fast paths, and deterministic verification gating.",
      },
      {
        id: "planner",
        label: "Journey Classification & Planning",
        lane: 2,
        kind: "guardrail",
        detail:
          "Classifies user journey, applies static Smart Finance fast paths, and gates OTP-dependent tasks.",
      },
      {
        id: "sales",
        label: "Sales Advisor Workflows",
        sublabel: brandLabels.askAiSalesAdvisor(),
        lane: 3,
        kind: "core",
        detail:
          "Executes Smart Finance (primary-to-secondary channel fallback), Extended Warranty state machine, and Offers journeys.",
      },
      {
        id: "product",
        label: "Product Insight Service",
        sublabel: brandLabels.askAiProductInsight(),
        lane: 3,
        kind: "core",
        detail:
          "Processes product knowledge, recommendations, and channel-aware streaming behavior.",
      },
      {
        id: "apis",
        label: "Enterprise APIs / Data Services",
        sublabel: "Redis · Cosmos DB · Core APIs",
        lane: 4,
        kind: "data",
        detail:
          "Vehicle details, eligibility rules, regional master lookups, and distributed caching.",
      },
      {
        id: "llm",
        label: "LLM & Knowledge Processing",
        sublabel: "Azure OpenAI",
        lane: 4,
        kind: "core",
        detail:
          "Knowledge-backed product synthesis and structured response generation.",
      },
      {
        id: "structured",
        label: "Structured Response",
        lane: 5,
        kind: "core",
        detail: "JSON-structured model output with media and text fields.",
      },
      {
        id: "parser",
        label: "Streaming Parser",
        lane: 6,
        kind: "guardrail",
        detail:
          "Extracts user-facing text cleanly across token/escape boundaries; suppresses media-only responses.",
      },
      {
        id: "servicebus",
        label: "Azure Service Bus",
        lane: 7,
        kind: "data",
        detail:
          "Publishes batched chunks and lifecycle events with ordering, retries, and timeouts.",
      },
      {
        id: "client",
        label: "Ordered Client Updates",
        lane: 8,
        kind: "output",
        detail:
          "Streams live updates to WebChat while keeping complete structured payloads on WhatsApp.",
      },
    ],
    edges: [
      { from: "channel", to: "orchestrator" },
      { from: "orchestrator", to: "planner" },
      { from: "planner", to: "sales" },
      { from: "planner", to: "product" },
      { from: "sales", to: "apis" },
      { from: "product", to: "llm" },
      { from: "llm", to: "structured" },
      { from: "structured", to: "parser" },
      { from: "parser", to: "servicebus" },
      { from: "servicebus", to: "client" },
    ],
    mermaidSource: `flowchart LR
    A[Customer Channel] --> B[Query Orchestrator]
    B --> C[Journey Classification and Planning]
    C --> D[Sales Advisor Workflows]
    C --> E[Product Insight Service]
    D --> F[Enterprise APIs / Data Services]
    E --> G[LLM and Knowledge Processing]
    G --> H[Structured Response]
    H --> I[Streaming Parser]
    I --> J[Azure Service Bus]
    J --> K[Ordered Client Updates]`,
  },
  "askai-streaming": {
    id: "askai-streaming",
    title: "Real-Time Structured LLM Streaming Pipeline",
    caption:
      "Conceptual streaming flow — structured JSON parsing over Azure Service Bus",
    note: "WhatsApp follows a non-streaming structured-response path where required, while WebChat consumes ordered Service Bus stream events.",
    nodes: [
      {
        id: "req",
        label: "User Request",
        lane: 0,
        kind: "input",
        detail: "Incoming customer query routed to ProductInsight.",
      },
      {
        id: "pi",
        label: "ProductInsight Service",
        lane: 1,
        kind: "core",
        detail: "Checks channel streaming eligibility and initiates streamed completion.",
      },
      {
        id: "stream",
        label: "LLM Structured Stream",
        lane: 2,
        kind: "core",
        detail: "Token deltas arriving inside a structured JSON envelope.",
      },
      {
        id: "parser",
        label: "TextResponse Parser",
        lane: 3,
        kind: "guardrail",
        detail:
          "Handles JSON delimiters, cross-chunk escaped characters, and media-only response suppression.",
      },
      {
        id: "batch",
        label: "Chunk Batching",
        lane: 4,
        kind: "core",
        detail: "Batches extracted text into configurable character chunks.",
      },
      {
        id: "sb",
        label: "Azure Service Bus",
        lane: 5,
        kind: "data",
        detail: "Delivers ordered events with retries, timeouts, and lifecycle tracking.",
      },
      {
        id: "listener",
        label: "Ordered Listener",
        lane: 6,
        kind: "core",
        detail: "Consumes session-ordered chunks cleanly in sequence.",
      },
      {
        id: "webchat",
        label: "WebChat",
        lane: 7,
        kind: "output",
        detail:
          "Progressive real-time user experience (WhatsApp retains complete structured payloads).",
      },
    ],
    edges: [
      { from: "req", to: "pi" },
      { from: "pi", to: "stream" },
      { from: "stream", to: "parser" },
      { from: "parser", to: "batch" },
      { from: "batch", to: "sb" },
      { from: "sb", to: "listener" },
      { from: "listener", to: "webchat" },
    ],
    mermaidSource: `flowchart LR
    A[User request] --> B[ProductInsight service]
    B --> C[LLM structured stream]
    C --> D[TextResponse parser]
    D --> E[Chunk batching]
    E --> F[Azure Service Bus]
    F --> G[Ordered listener]
    G --> H[WebChat]`,
  },
  text2sql: {
    id: "text2sql",
    title: `${brandLabels.autoInsightsShort()} — Text2SQL Data & Eval Pipeline`,
    caption:
      "Conceptual architecture — dataset synthesis, validation, and execution evaluation",
    note: "Illustrates Prince's dataset engineering and TestingFramework pipeline; model fine-tuning execution and the downstream production data-insights service were teammate-owned.",
    nodes: [
      {
        id: "schema",
        label: "Telemetry Schema & Examples",
        sublabel: "14 EV / Hybrid / ICE tables",
        lane: 0,
        kind: "input",
        detail:
          "PostgreSQL JSONB tables covering vehicles, trips, telemetry, charging, and related metrics.",
      },
      {
        id: "gen",
        label: "Dataset Generation",
        lane: 1,
        kind: "core",
        detail: "Automated query-pair generation and schema-grounded recreation.",
      },
      {
        id: "aug",
        label: "English / Hinglish Augmentation",
        lane: 2,
        kind: "core",
        detail:
          "Multi-tone English and Hinglish phrasings preserving exact SQL intent.",
      },
      {
        id: "cot",
        label: "Reasoning Data Prep",
        sublabel: "<think> traces",
        lane: 3,
        kind: "core",
        detail:
          "Prepares structured <think> reasoning examples for Qwen-family supervised fine-tuning workflows.",
      },
      {
        id: "val",
        label: "Dataset Validation",
        lane: 4,
        kind: "guardrail",
        detail:
          "JSON/schema validation, separator correction, duplicate removal, and variation filtering.",
      },
      {
        id: "eval",
        label: "Model Evaluation",
        sublabel: "TestingFramework + FineTunedLLM",
        lane: 5,
        kind: "core",
        detail: "Queries candidate models served via vLLM endpoints.",
      },
      {
        id: "sql",
        label: "Generated SQL",
        lane: 6,
        kind: "core",
        detail: "Candidate PostgreSQL JSONB queries produced by evaluated models.",
      },
      {
        id: "pg",
        label: "PostgreSQL Execution",
        lane: 7,
        kind: "data",
        detail: "Live query execution against the telemetry database.",
      },
      {
        id: "intent",
        label: "Result & Intent Validation",
        lane: 8,
        kind: "guardrail",
        detail:
          "Combines LLM-as-a-judge scoring with actual execution outputs vs user intent.",
      },
      {
        id: "report",
        label: "Evaluation Report",
        lane: 9,
        kind: "output",
        detail:
          "Actionable diagnostics reused inside the team's data-insights service.",
      },
    ],
    edges: [
      { from: "schema", to: "gen" },
      { from: "gen", to: "aug" },
      { from: "aug", to: "cot" },
      { from: "cot", to: "val" },
      { from: "val", to: "eval" },
      { from: "eval", to: "sql" },
      { from: "sql", to: "pg" },
      { from: "pg", to: "intent" },
      { from: "intent", to: "report" },
    ],
    mermaidSource: `flowchart LR
    A[Telemetry Schema and Query Examples] --> B[Dataset Generation]
    B --> C[English / Hinglish Augmentation]
    C --> D[Reasoning Data Preparation]
    D --> E[Dataset Validation]
    E --> F[Model Evaluation]
    F --> G[Generated SQL]
    G --> H[PostgreSQL Execution]
    H --> I[Result and Intent Validation]
    I --> J[Evaluation Report]`,
  },
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: "autocrm",
    orderLabel: "PROJECT 01",
    title: brandLabels.autocrm(),
    subtitle: "Omnichannel AI platform for automotive customer engagement",
    category: "Enterprise Conversational AI · Omnichannel Automation",
    filterCategory: "conversational-ai",
    summary:
      "Contributed core orchestration, conversational intelligence, post-processing, and full-stack template tooling to an automotive dealership engagement platform spanning Voice, WhatsApp, RCS, and Email.",
    businessContext:
      "Automotive dealerships handle pre-sales leads, test drives, post-sales service schedules, and customer feedback across multiple channels. Without automated routing, guardrails, and state integrity, customer follow-ups drop, reminders duplicate, and stale session updates corrupt lead status.",
    overview: `${brandLabels.autocrm()} supports dealership customer journeys across pre-sales, post-sales, and visit follow-up workflows. The platform coordinates customer outreach, AI-driven conversations, structured interaction outcomes, reminders, feedback collection, and messaging-template operations. Prince's work focused on important application layers across campaign orchestration, conversation handling, lead post-processing, scheduled workflows, WhatsApp integrations, and the Next.js template-management interface.`,
    contributions: [
      {
        title: "1. Campaign orchestration and workflow routing",
        points: [
          "Implemented and extended disposition-driven campaign workflow logic.",
          "Worked on routing and retargeting behavior across customer engagement channels.",
          "Added workflow resolution, scheduling behavior, cooldowns, and channel fallback logic.",
          "Contributed continuous campaign resolution and language propagation behavior.",
        ],
      },
      {
        title: "2. Conversation guardrails and post-processing",
        points: [
          "Implemented deterministic handling for numbered customer selections.",
          "Improved conversation-history refresh behavior for cached prompts.",
          "Added off-topic redirection and safeguards against internal template identifiers appearing in customer-facing content.",
          "Worked on structured lead disposition extraction and persistence.",
        ],
      },
      {
        title: "3. Lead state integrity",
        points: [
          "Implemented rank-based disposition protection so stale or lower-priority session outcomes do not overwrite more advanced lead states such as converted.",
          "Added safeguards around confirmation handling and concurrent interaction outcomes.",
          "Developed batch-oriented PostgreSQL JSONB backfill tooling with dry-run and verification options.",
        ],
      },
      {
        title: "4. WhatsApp templates and carousel tooling",
        points: [
          "Built/extended a Next.js and TypeScript template-management interface.",
          "Implemented image-header detection and client-side image normalization workflows.",
          "Worked on carousel configuration, variable mapping, and interactive button handling.",
          `Developed backend adapters and worker integrations for ${brandLabels.airtelIq()} and ${brandLabels.routeMobile()} template workflows.`,
        ],
      },
      {
        title: "5. Visit reminders and CSAT follow-ups",
        points: [
          "Developed morning visit reminder and evening follow-up workflow components.",
          "Implemented WhatsApp response handling for visit confirmation, feedback, and rescheduling paths.",
          "Added pipeline scoping and cooldown/duplicate-call safeguards.",
        ],
      },
      {
        title: "6. AI campaign and personalization agents",
        points: [
          "Developed CampaignIdeaCreatorAgent and PersonalizationAgent components.",
          "Worked with customer propensity, sentiment, competitor comparison, and prioritization inputs to generate structured campaign ideas and personalized outreach content.",
        ],
      },
      {
        title: "7. Backend performance and worker improvements",
        points: [
          "Optimized campaign-routing data access by bypassing expensive model hydration in selected hot paths.",
          "Consolidated PostgreSQL lookups and added cache-warming/TTL-cache mechanisms.",
          "Contributed to moving WhatsApp template tasks into a dedicated core worker path.",
          "Offloaded selected voice debug/prompt metadata from a frequently accessed session record into a cache structure.",
        ],
      },
    ],
    engineeringChallenges: [
      {
        challenge:
          "Cold ORM hydration and sequential lookups slowed campaign-routing hot paths.",
        solution:
          "Bypassed expensive model hydration in selected routing readers, consolidated PostgreSQL lookups, and added cache-warming and TTL-cache mechanisms.",
      },
      {
        challenge:
          "Out-of-order async sessions and provider media/schema mismatches caused disposition regressions and template rejections.",
        solution:
          `Added rank-based disposition protection, batch-oriented JSONB backfill tooling with dry-run verification, client-side image header detection/JPEG normalization, and unified adapters for ${brandLabels.airtelIq()} and ${brandLabels.routeMobile()}.`,
      },
    ],
    architectureDiagramId: "autocrm",
    technologyBuiltWith: [
      "Python",
      "PostgreSQL & JSONB",
      "Flask",
      "FastAPI",
      "Next.js",
      "React",
      "TypeScript",
      "Distributed worker/task processing",
      "Scheduled jobs",
      "Prompt guardrails & agents",
    ],
    technologyIntegrated: [
      "AWS RDS",
      "AWS S3",
      "AWS SQS",
      "Docker",
      "Kubernetes",
      "Databricks-hosted models",
      "Azure OpenAI",
      brandLabels.airtelIq(),
      brandLabels.routeMobile(),
      "Voice & messaging integrations",
    ],
    attributionNote:
      `Prince contributed substantially to campaign workflows, post-processing, prompt guardrails, visit follow-ups, template/carousel tooling, selected voice optimizations, and AI campaign/personalization agents. The core telephony/voice stack, Go relay, brochure RAG engine, cohort systems, creative generation systems, document processor, and analytics stored procedures were primarily teammate-owned or existing infrastructure.`,
    metrics: [
      {
        label: "Campaign-routing repository benchmark (52 scenarios)",
        value: "49.557 ms total (~0.953 ms/scenario)",
        isCaveated: true,
      },
    ],
    metricCaveats: [
      "Mocked benchmark; warm cache; not a production latency measurement.",
      "Do not interpret as live database latency, end-to-end request latency, or production throughput.",
    ],
    confidentialityLevel: "configurable-client-names",
    featured: true,
    displayOrder: 1,
  },
  {
    id: "askai",
    orderLabel: "PROJECT 02",
    title: brandLabels.msilAskAi(),
    subtitle:
      "Enterprise automotive conversational AI and transactional workflows",
    category: "Enterprise GenAI · Azure Microservices",
    filterCategory: "microservices-streaming",
    summary:
      "Developed core orchestration, transactional workflows, authentication safeguards, and real-time LLM streaming components across an enterprise automotive conversational AI microservices suite supporting multi-channel retail customer journeys.",
    businessContext:
      "Customers across primary and secondary automotive retail channels need fast answers on product specs alongside transactional self-service flows (loan status, extended warranty, offers) that must strictly respect verification gates and channel constraints.",
    overview: `The ${d("AskAI", "conversational AI")} ecosystem consists of three services: ${brandLabels.askAiQueryOrch()}, ${brandLabels.askAiSalesAdvisor()}, and ${brandLabels.askAiProductInsight()}. Together they coordinate user-journey classification, multi-step planning, transactional automotive workflows, product knowledge/recommendation processing, and asynchronous response delivery.`,
    contributions: [
      {
        title: "1. Query orchestration and journey planning",
        points: [
          "Developed and refined User Journey Classification and multi-step planner prompts.",
          "Implemented static fast paths for selected Smart Finance intents to avoid unnecessary planner LLM calls.",
          "Added structured interactive action/button response behavior.",
          "Extended selected automotive journey and fallback handling.",
        ],
      },
      {
        title: "2. Authentication and deterministic execution safeguards",
        points: [
          "Strengthened authentication integrity in an LLM-driven orchestration pipeline through deterministic verification gates for sensitive transactional workflows.",
          "Added prompt-level extraction constraints as a secondary safeguard.",
        ],
      },
      {
        title: "3. Smart Finance workflow",
        points: [
          "Implemented loan-status lookup behavior that checks the primary retail channel and retries the secondary channel under defined not-found conditions.",
          "Added input normalization and response handling with unit test coverage around lookup behavior.",
        ],
      },
      {
        title: "4. Extended Warranty workflow",
        points: [
          "Developed a multi-action workflow/state-machine implementation for warranty-related transactional journeys.",
          "Integrated vehicle-detail lookup, eligibility checks, OTP-related steps, Redis caching, and Cosmos DB data access.",
        ],
      },
      {
        title: "5. Real-time LLM streaming",
        points: [
          "Implemented streaming logic to extract user-facing text from structured JSON LLM responses.",
          "Handled JSON delimiters and escaped characters across arbitrary token/chunk boundaries.",
          "Added suppression behavior for media-only responses.",
          "Batched output into configurable character chunks and published ordered events over Azure Service Bus.",
          "Added retries, timeouts, and lifecycle events.",
          "Added channel-aware behavior so WebChat could stream while the relevant WhatsApp path retained complete structured responses.",
        ],
      },
    ],
    engineeringChallenges: [
      {
        challenge:
          "Structured JSON LLM responses split escaped characters and JSON keys across arbitrary token deltas, risking broken markdown or raw JSON exposure.",
        solution:
          "Built a stateful parser handling delimiter detection, cross-chunk backslash escapes, media-only suppression, configurable chunk batching, ordered Azure Service Bus publishing, and channel-aware streaming bypass.",
      },
      {
        challenge:
          "LLM-based dependency extraction alone cannot serve as the final authority for OTP-gated transactional actions.",
        solution:
          "Introduced deterministic verification gating before downstream dependent execution alongside secondary prompt-level extraction constraints.",
      },
    ],
    architectureDiagramId: "askai",
    secondaryDiagramId: "askai-streaming",
    technologyBuiltWith: [
      "Python",
      "asyncio",
      "Prompt engineering",
      "Structured LLM outputs",
      "Stateful stream parsing",
      "Transactional state machines",
      "REST API integrations",
    ],
    technologyIntegrated: [
      "Azure Functions",
      "Azure OpenAI",
      "Azure Service Bus",
      "Azure Cosmos DB",
      "Azure Redis Cache",
      "Jenkins-based CI integration",
    ],
    attributionNote:
      "Prince's contributions span selected orchestration prompts and logic, Smart Finance and Extended Warranty workflows, OTP execution safeguards, and ProductInsight streaming/query-processing components. Base Azure Functions scaffolding, shared core libraries, Jenkins pipelines, and sibling async queue/tagging infrastructure were existing or teammate-built.",
    metrics: [
      {
        label: "Service footprint",
        value: "3 coordinated Azure microservices",
      },
    ],
    metricCaveats: [
      "Production latency, user traffic, adoption, and conversion metrics are omitted because they require external confirmation.",
    ],
    confidentialityLevel: "configurable-client-names",
    featured: true,
    displayOrder: 2,
  },
  {
    id: "text2sql",
    orderLabel: "PROJECT 03",
    title: brandLabels.autoInsights(),
    subtitle:
      "Text2SQL dataset engineering and evaluation for automotive telemetry",
    category: "LLM Data Engineering · Text2SQL · Evaluation",
    filterCategory: "data-evaluation",
    summary:
      "Built a data-generation, multilingual augmentation, reasoning-data preparation, validation, and evaluation toolkit for compact language models translating natural-language questions into PostgreSQL JSONB queries over automotive telemetry data.",
    businessContext:
      "Compact language models frequently struggle with PostgreSQL JSONB extraction syntax, multi-table joins, type casting, and conversational phrasing—particularly when users mix English and Hinglish over connected-vehicle telemetry schemas.",
    overview:
      "The project focused on natural-language-to-SQL for a PostgreSQL schema covering EV, Hybrid, and ICE vehicle data, including vehicle records, trips, telemetry, charging, and related information across 14 tables. The toolkit was engineered to raise training-data hygiene and evaluate generated SQL against both live database execution and user intent.",
    contributions: [
      {
        title: "1. Dataset generation and augmentation",
        points: [
          "Built scripts for query-pair generation and recreation.",
          "Added multi-tone English and Hinglish query variations while preserving SQL intent.",
          "Prepared schema-grounded examples for automotive telemetry questions.",
        ],
      },
      {
        title: "2. Reasoning-data preparation",
        points: [
          "Developed scripts to add <think> reasoning structures to training examples.",
          "Prepared data formatted for Qwen-family supervised fine-tuning workflows.",
        ],
      },
      {
        title: "3. Dataset validation and hygiene",
        points: [
          "Implemented JSON/schema validation, separator correction, duplicate removal, and variation filtering.",
          "Addressed malformed examples and inconsistent query structures before downstream use.",
        ],
      },
      {
        title: "4. Evaluation framework",
        points: [
          "Built a TestingFramework that evaluates generated SQL through LLM-based correctness assessment, live PostgreSQL execution, and output/intent validation.",
          "Added a FineTunedLLM wrapper for testing models served through vLLM endpoints.",
          "The evaluation framework was subsequently reused in the team's data-insights service.",
        ],
      },
    ],
    engineeringChallenges: [
      {
        challenge:
          "Compact models can produce syntactically valid SQL that either fails on JSONB telemetry fields or executes without actually answering the user's question.",
        solution:
          "Combined multi-tone English/Hinglish augmentation and <think> reasoning data prep with a multi-stage TestingFramework checking LLM SQL judgment, live PostgreSQL execution, and output-to-intent alignment.",
      },
    ],
    architectureDiagramId: "text2sql",
    technologyBuiltWith: [
      "Python",
      "PostgreSQL & JSONB",
      "Pandas",
      "Synthetic dataset engineering",
      "SQL evaluation",
      "Prompt engineering",
      "LLM-as-a-judge methods",
    ],
    technologyIntegrated: ["Qwen2.5", "Qwen3", "vLLM endpoints"],
    attributionNote:
      "Prince developed the dataset preparation, augmentation, validation, and evaluation toolkit. The referenced fine-tuned Qwen models and the main data-insights service were teammate-owned. LoRA/PEFT training execution is not claimed.",
    metrics: [
      {
        label: "Schema scope",
        value: "14 EV / Hybrid / ICE telemetry tables",
      },
      {
        label: "Downstream reuse",
        value: "Evaluation framework adopted in team data-insights service",
      },
    ],
    metricCaveats: [
      "Dataset sample counts, model accuracy improvements, and external training execution claims require separate confirmation and are not fabricated.",
    ],
    confidentialityLevel: "internal-r-and-d",
    featured: true,
    displayOrder: 3,
  },
];

export const otherWorkProjects: OtherWorkProject[] = [
  {
    id: "resume-analyzer",
    title: "AI Resume Analyzer",
    type: "Experimental GenAI prototype",
    summary:
      "Built a Streamlit application that extracts text from PDF resumes and evaluates them against job descriptions using structured scoring for ATS compatibility, formatting, sections, and keyword matching. Implemented a custom LangChain chat-model adapter around the Hugging Face Inference API for Qwen3-4B, conversational follow-up Q&A, and an alternate Groq Llama 3.3 70B implementation.",
    technologies: [
      "Python",
      "Streamlit",
      "LangChain",
      "Hugging Face Inference API",
      "Qwen3-4B",
      "Groq Llama 3.3 70B",
      "PyPDF2",
    ],
  },
  {
    id: "virtual-showroom",
    title: "Automotive Virtual Showroom and 3D Avatar Demos",
    type: "Client conversational-flow integrations and demo customizations",
    summary:
      "Worked on automotive conversational slot-filling flows for vehicle exploration and test-drive scheduling, including variant/color/price API lookups and data-posting helpers. Also customized web demo shells embedding 3D Babylon.js avatars and chat widgets, including Shadow DOM and MutationObserver-based UI adjustments.",
    technologies: [
      "Python",
      "JavaScript",
      "REST API integration",
      "Babylon.js",
      "Vercel",
      "DOM/Shadow DOM",
      "MutationObserver",
    ],
    attributionNote:
      "Integration and customization work building on starter templates; not claimed as sole development of the underlying avatar or chat platform.",
  },
  {
    id: "mistral-movie-nlp",
    title: "Mistral-7B Movie NLP Benchmark",
    type: "Experimental ML notebook",
    summary:
      "Evaluated Mistral-7B-Instruct-v0.2 for movie-description rewriting, zero-shot multi-genre classification, and plot-twist generation.",
    technologies: [
      "Python",
      "PyTorch",
      "Hugging Face Transformers",
      "Mistral-7B",
      "scikit-learn",
    ],
    verifiedFinding:
      "0.856 classification accuracy reported in the notebook's evaluation loop (notebook experiment, not a production model).",
  },
  {
    id: "dublin-ebike-eda",
    title: "Dublin Dockless E-Bike Fleet and Spatial Telemetry Analysis",
    type: "Data science / exploratory analysis",
    summary:
      "Analyzed 18,597 cleaned e-bike telemetry observations. Work included spatial feature engineering, battery-readiness grouping, time-of-day analysis, Kruskal-Wallis non-parametric testing, a pseudo-replication methodological audit, and visual reporting.",
    technologies: [
      "Python",
      "Pandas",
      "SciPy",
      "Matplotlib",
      "Seaborn",
      "Geospatial & statistical analysis",
    ],
    verifiedFinding: "18,597 cleaned telemetry observations audited and analyzed.",
  },
];

export const engineeringHighlights: EngineeringHighlight[] = [
  {
    id: "otp-safeguards",
    title: "Deterministic safeguards in LLM-driven transactional workflows",
    projectLabel: brandLabels.msilAskAi(),
    relatedProjectId: "askai",
    context:
      "LLM-based dependency extraction must not be the final authority for authentication-sensitive execution.",
    contribution:
      "Added deterministic verification gates and secondary prompt-level extraction constraints to protect downstream transactional steps.",
    outcome:
      "Strengthened authentication integrity in an LLM-driven orchestration pipeline and prevented dependent actions from proceeding without successful verification.",
    tags: ["Python", "Orchestration", "Deterministic Guardrails"],
  },
  {
    id: "stateful-streaming",
    title: "Stateful LLM streaming over Azure Service Bus",
    projectLabel: brandLabels.msilAskAi(),
    relatedProjectId: "askai",
    context:
      "Structured JSON streaming can expose JSON syntax, split escaped characters, and produce malformed user-facing chunks.",
    contribution:
      "Built a stateful parser, cross-chunk escape handling, media-only suppression, configurable chunk batching, ordered event publishing, retries, timeouts, and channel-aware streaming behavior.",
    outcome:
      "Enabled clean text streaming to WebChat while preserving complete structured response payloads for channels requiring them.",
    tags: ["Azure Service Bus", "asyncio", "Streaming Parser"],
  },
  {
    id: "pg-routing-optimization",
    title: "PostgreSQL campaign-routing optimization",
    projectLabel: brandLabels.autocrm(),
    relatedProjectId: "autocrm",
    context:
      "Repeated model hydration and sequential database lookups added overhead to campaign-routing paths.",
    contribution:
      "Implemented lightweight PostgreSQL readers, consolidated lookups, cache warming, and TTL caches.",
    outcome:
      "A mocked, warm-cache repository benchmark covering 52 scenarios reported 49.557 ms total (approximately 0.953 ms per scenario).",
    caveat: "Mocked benchmark; warm cache; not production latency.",
    tags: ["PostgreSQL", "Caching", "Python"],
  },
  {
    id: "lead-disposition-protection",
    title: "Lead disposition state protection",
    projectLabel: brandLabels.autocrm(),
    relatedProjectId: "autocrm",
    context:
      "Delayed or out-of-order session outcomes could overwrite more advanced lead dispositions such as converted.",
    contribution:
      "Implemented rank-based disposition protection, confirmation safeguards, and batch-oriented PostgreSQL JSONB backfill tooling with dry-run and verification options.",
    outcome:
      "Improved consistency of lead state updates across asynchronous communication workflows.",
    tags: ["PostgreSQL JSONB", "State Integrity", "Batch Tooling"],
  },
  {
    id: "whatsapp-carousel-pipeline",
    title: "Multi-provider WhatsApp carousel pipeline",
    projectLabel: brandLabels.autocrm(),
    relatedProjectId: "autocrm",
    context:
      "WhatsApp template providers have different payload schemas and strict media format requirements.",
    contribution:
      `Built/extended a Next.js template UI and backend adapters, image-header detection and client-side normalization, variable mapping, carousel configuration, and provider-specific workflow handling for ${brandLabels.airtelIq()} and ${brandLabels.routeMobile()}.`,
    outcome:
      `Unified selected template lifecycle operations across ${brandLabels.airtelIq()} and ${brandLabels.routeMobile()} integrations.`,
    tags: ["Next.js", "TypeScript", "Worker Adapters"],
  },
  {
    id: "text2sql-eval-quality",
    title: "Text2SQL evaluation and data quality",
    projectLabel: brandLabels.autoInsights(),
    relatedProjectId: "text2sql",
    context:
      "Compact models can generate invalid JSONB SQL or queries that execute without answering the original question.",
    contribution:
      "Built dataset augmentation/validation (including Hinglish and <think> reasoning prep) and an evaluation framework combining LLM judging with live PostgreSQL execution and output-intent checks.",
    outcome:
      "Produced a reusable evaluation toolkit that was adopted into a related team data-insights service.",
    tags: ["Text2SQL", "LLM-as-a-Judge", "PostgreSQL"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    category: "Programming",
    skills: [
      { name: "Python", attribution: "built" },
      { name: "TypeScript", attribution: "built" },
      { name: "JavaScript", attribution: "built" },
      { name: "SQL", attribution: "built" },
      { name: "HTML/CSS", attribution: "built" },
    ],
  },
  {
    id: "backend",
    category: "Backend & Application Frameworks",
    skills: [
      { name: "Flask", attribution: "built" },
      { name: "FastAPI", attribution: "built" },
      { name: "Azure Functions", attribution: "integrated" },
      { name: "Streamlit", attribution: "built" },
      { name: "AsyncIO", attribution: "built" },
    ],
  },
  {
    id: "frontend",
    category: "Frontend",
    skills: [
      { name: "Next.js", attribution: "built" },
      { name: "React", attribution: "built" },
      { name: "Tailwind CSS", attribution: "built" },
      { name: "Radix UI", attribution: "integrated" },
    ],
  },
  {
    id: "genai-llms",
    category: "Generative AI & LLMs",
    skills: [
      { name: "Prompt engineering", attribution: "built" },
      { name: "Structured outputs", attribution: "built" },
      { name: "Multi-step orchestration", attribution: "built" },
      { name: "LLM evaluation", attribution: "built" },
      { name: "Azure OpenAI", attribution: "integrated" },
      {
        name: "Databricks-hosted GPT/Gemini integrations",
        attribution: "integrated",
      },
      {
        name: "Google Gemini / Vertex AI integrations",
        attribution: "integrated",
      },
      { name: "Qwen2.5 / Qwen3", attribution: "integrated" },
      { name: "Mistral-7B", attribution: "integrated" },
      { name: "Groq-hosted Llama", attribution: "integrated" },
    ],
  },
  {
    id: "ai-data-eng",
    category: "AI Data Engineering",
    skills: [
      { name: "Text2SQL", attribution: "built" },
      { name: "Synthetic dataset generation", attribution: "built" },
      { name: "Hinglish and multi-tone augmentation", attribution: "built" },
      { name: "Reasoning-data preparation", attribution: "built" },
      { name: "LLM-as-a-judge", attribution: "built" },
      { name: "vLLM inference/evaluation", attribution: "integrated" },
    ],
  },
  {
    id: "databases-data",
    category: "Databases & Data",
    skills: [
      { name: "PostgreSQL", attribution: "built" },
      { name: "PostgreSQL JSONB", attribution: "built" },
      { name: "Redis", attribution: "integrated" },
      { name: "Azure Cosmos DB", attribution: "integrated" },
      { name: "Pandas", attribution: "built" },
      { name: "NumPy", attribution: "built" },
      { name: "SciPy", attribution: "built" },
    ],
  },
  {
    id: "cloud-infra",
    category: "Cloud & Infrastructure",
    skills: [
      { name: "Azure Service Bus", attribution: "integrated" },
      { name: "AWS S3 / RDS / SQS", attribution: "integrated" },
      { name: "Microsoft Azure", attribution: "integrated" },
      { name: "AWS", attribution: "integrated" },
      { name: "Docker", attribution: "integrated" },
      { name: "Kubernetes", attribution: "integrated" },
      { name: "Jenkins", attribution: "integrated" },
    ],
  },
  {
    id: "integrations",
    category: "Integrations & Communication",
    skills: [
      { name: "WhatsApp Business integrations", attribution: "built" },
      { name: brandLabels.airtelIq(), attribution: "integrated" },
      { name: brandLabels.routeMobile(), attribution: "integrated" },
      { name: "Twilio integrations", attribution: "integrated" },
      {
        name: "CRM and external REST API integrations",
        attribution: "integrated",
      },
    ],
  },
];

export const experienceData = {
  company: "DaveAI",
  overallPeriod: "May 12, 2025 – Present",
  conversionNote:
    "Started on a 3-month internship track and converted early to full-time AI/ML Engineer in 2 months based on performance.",
  roles: [
    {
      id: "daveai-engineer",
      title: "AI/ML Engineer",
      organization: "DaveAI",
      period: "July 21, 2025 – Present",
      employmentType: "Full-Time",
      highlightBadge: "Early Full-Time Conversion",
      summary:
        "Designing and shipping production Generative AI systems, multi-agent conversational workflows, distributed Python backends, and operator tooling across enterprise automotive platforms.",
      highlights: [
        "Engineered campaign orchestration, deterministic guardrails, monotonic lead state protection, visit follow-up pipelines, and Next.js WhatsApp template/carousel workflows on AutoNgage.",
        "Built orchestration prompts, deterministic OTP verification gates, Smart Finance and Extended Warranty workflows, and real-time structured LLM streaming over Azure Service Bus on AskAI.",
        "Developed Text2SQL dataset synthesis, Hinglish/multi-tone augmentation, reasoning-data prep, and dual-judge PostgreSQL evaluation tooling reused in team insights workflows.",
      ],
    },
    {
      id: "daveai-intern",
      title: "AI/ML Intern",
      organization: "DaveAI",
      period: "May 12, 2025 – July 21, 2025",
      employmentType: "Internship (Converted in 2 Months)",
      highlightBadge: "3-Month Track → Converted Early",
      summary:
        "Joined on a 3-month AI/ML internship track and transitioned to full-time AI/ML Engineer on July 21, 2025 after 2 months based on strong engineering performance.",
      highlights: [
        "Contributed to LLM evaluation tooling, Text2SQL data engineering R&D, and conversational AI workflow prototyping.",
        "Earned accelerated full-time conversion ahead of the original 3-month internship timeline.",
      ],
    },
  ] satisfies ExperienceRole[],
};

export const contactData = {
  heading: "Have an interesting AI or engineering problem?",
  description:
    "I’m interested in building practical AI systems, solving complex backend challenges, and working on products where intelligent software meets real-world requirements.",
};
