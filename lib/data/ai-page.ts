import { buildContactHref } from "../contact/paths";
import type { ServicePageContent } from "./services";

/** Established AI hub route — preserve `/services/ai-development`. */
const HUB_PATH = "/services/ai-development";
const VOICE_PATH = "/voice-agent";

const LEAF = {
  applications: `${HUB_PATH}/ai-applications`,
  chatbots: `${HUB_PATH}/ai-chatbots`,
  solutions: `${HUB_PATH}/custom-ai-solutions`,
  automation: `${HUB_PATH}/business-automation`,
  voice: VOICE_PATH,
} as const;

function enquiry(service: string, problem?: string) {
  return buildContactHref({ service: "ai", capability: service, problem });
}

/**
 * Artificial Intelligence hub for `/services/ai-development`.
 * Copy direction from Buildaze AI SEO research (12 Oct 2026).
 * Voice Agents remain on `/voice-agent`; other leaves nest under this hub.
 */
export const aiPageContent: ServicePageContent = {
  metaTitle: "Conversational AI & Custom AI Development | Buildaze",
  metaDescription:
    "Buildaze builds conversational AI assistants, AI chatbots and custom LLM applications connected to your data, with clear scope and documented handover.",
  ogImage: "/og/ai-development-og.png",
  eyebrow: "Applications, conversations, knowledge and automation",
  headline: "Conversational AI and Custom AI Development Services",
  subheadline:
    "Buildaze designs and builds conversational AI assistants, AI chatbots and workflow automation that work with your data, your systems and your team's review process.",
  ctaLabel: "Discuss Your AI Project",
  secondaryCtaLabel: "Explore AI Services",

  problems: {
    eyebrow: "Starting points",
    headline: "Which AI problem should we solve first?",
    intro: [
      "Start with the person and the task — not the model name. Match the situation below to a service, then discuss the simplest useful scope.",
    ],
    problems: [
      {
        id: "product-feature",
        index: "01",
        name: "Our product needs an AI feature",
        title: "An AI-powered product or feature people can use.",
        description:
          "Define the user task, expected output and integrations before choosing architecture. Broader software builds may also involve Development.",
        serviceLabel: "AI Applications",
        enquiryHref: enquiry("AI Applications", "Product needs an AI feature"),
      },
      {
        id: "text-questions",
        index: "02",
        name: "Customers or staff ask the same text questions",
        title: "A chatbot over approved information.",
        description:
          "Help people find answers through a text conversation, with a path to a person when needed. Spoken conversations belong on Voice Agents.",
        serviceLabel: "AI Chatbots",
        enquiryHref: enquiry(
          "AI Chatbots",
          "Repeated text questions from customers or staff",
        ),
      },
      {
        id: "routine-calls",
        index: "03",
        name: "Routine calls interrupt the team",
        title: "A custom voice agent for spoken enquiries.",
        description:
          "Handle routine spoken questions and collect useful context. Browser demo and production telephony are different scopes — see the Voice Agent page.",
        serviceLabel: "AI Voice Agents",
        enquiryHref: `/contact?service=ai&capability=${encodeURIComponent("AI Voice Agents")}`,
      },
      {
        id: "buried-knowledge",
        index: "04",
        name: "Useful knowledge is buried in documents",
        title: "Grounded retrieval over approved sources — with evaluation.",
        description:
          "RAG (retrieval-augmented generation) uses your approved documents and systems to answer or draft — with source design, permissions, citations, freshness and evaluation owned by Custom AI Solutions.",
        serviceLabel: "Custom AI Solutions",
        enquiryHref: enquiry("Custom AI Solutions", "Knowledge buried in documents"),
      },
      {
        id: "repetitive-handoffs",
        index: "05",
        name: "Repeated data entry and handoffs between tools",
        title: "Automation with clear rules and exceptions.",
        description:
          "Connect steps across tools. Use AI only where interpretation helps — predictable rules often do not need a model.",
        serviceLabel: "Business Automation",
        enquiryHref: enquiry(
          "Business Automation",
          "Repeated data entry and handoffs between tools",
        ),
      },
      {
        id: "not-sure",
        index: "06",
        name: "Not sure where to start",
        title: "Tell us what your team is trying to achieve.",
        description:
          "Describe the users, the task and what “good” looks like. Discovery helps pick the simplest useful service without forcing every AI category.",
        serviceLabel: "Not Sure Yet",
        enquiryHref: enquiry("Not Sure Yet", "Not sure which AI service fits"),
      },
    ],
    closingTitle: "Need ordinary software without AI?",
    closingBody:
      "Websites, apps and business systems without an AI feature remain under Development. We will say when AI is not the right starting point.",
    ctaLabel: "Discuss your AI use case",
    ctaHref: enquiry("Not Sure Yet"),
  },

  selectedWork: {
    eyebrow: "Portfolio",
    headline: "Selected AI-related work",
    intro: [
      "Projects where Buildaze contributed AI product features, retrieval or operational tooling. Read each case study for measurement notes — outcome figures are published when evidence is approved.",
    ],
    cases: [
      {
        id: "support-copilot",
        index: "01",
        category: "Application / copilot",
        title: "A support product feature grounded in live account context.",
        relevance:
          "Relevant to AI Applications, internal copilots and LLM integrations with RAG.",
        description:
          "A SaaS support team needed drafted replies with account context. Buildaze delivered a production web application feature that uses retrieval and live integrations — agents review before send.",
        outcome: {
          value: "Result",
          label:
            "TODO: approved metric pending — production feature with grounded drafts and human review (see case study).",
        },
        tags: ["AI Applications", "Custom AI Solutions", "RAG"],
        cta: "View case study",
        href: "/work/support-copilot",
        visual: "build",
      },
      {
        id: "underwriting-copilot",
        index: "02",
        category: "Document intelligence / tooling",
        title: "Claims summarization underwriters can adopt.",
        relevance:
          "Relevant to Custom AI Solutions, document intelligence and decision-support interfaces.",
        description:
          "Underwriters spent hours summarizing claims. Buildaze built operational software that summarizes claims and surfaces risk signals for day-to-day use — with human review in the loop.",
        outcome: {
          value: "Result",
          label:
            "TODO: approved metric pending — document intelligence with review in the loop (see case study).",
        },
        tags: ["Custom AI Solutions", "Document intelligence"],
        cta: "View case study",
        href: "/work/underwriting-risk-copilot",
        visual: "build",
      },
      {
        id: "catalog-intelligence",
        index: "03",
        category: "Product AI feature",
        title: "Product discovery that understands attributes.",
        relevance:
          "Relevant to AI Applications and knowledge retrieval inside a shopping experience.",
        description:
          "Shoppers could not find products when search ignored attributes. Buildaze cleaned catalogue data, built a retrieval layer and shipped a shopping experience integration.",
        outcome: {
          value: "Result",
          label:
            "TODO: approved metric pending — attribute-aware retrieval in shopping UX (see case study).",
        },
        tags: ["AI Applications", "Retrieval"],
        cta: "View case study",
        href: "/work/catalog-intelligence-engine",
        visual: "build",
      },
    ],
  },

  capabilities: {
    eyebrow: "AI services",
    headline: "Choose the AI service that fits",
    intro: [
      "Five focused destinations. Capabilities such as RAG, LLM integrations, document intelligence, internal copilots and workflow agents are covered under the owners below — not as thin extra pages.",
    ],
    capabilities: [
      {
        id: "ai-applications",
        index: "01",
        name: "AI Applications",
        title: "Build an AI-powered product or add a useful AI feature.",
        bestFor:
          "Teams shipping a new AI product experience or adding search, summarization or assistant features inside an existing app.",
        boundaries:
          "Deep knowledge/RAG systems sit under Custom AI Solutions. Ordinary website or app builds without AI remain under Development.",
        description:
          "Start with the user task, expected output and integration needs before choosing the model or architecture. LLM integrations and product copilots often live here when the deliverable is a usable application interface.",
        items: [
          "Use-case and feature scope",
          "Integration design",
          "AI feature implementation",
          "Evaluation cases and fallbacks",
          "Handover and cost visibility",
        ],
        cta: "Discuss Your AI Application",
        href: enquiry("AI Applications"),
        detailHref: LEAF.applications,
        detailLabel: "Explore AI Applications",
      },
      {
        id: "ai-chatbots",
        index: "02",
        name: "AI Chatbots",
        title: "Text conversations over approved information.",
        bestFor:
          "Customer support, lead intake or staff knowledge questions that should stay in a text channel.",
        boundaries:
          "Spoken conversations belong on Voice Agents. Deeper retrieval design lives on Custom AI Solutions — chatbots can use approved documents when scoped.",
        description:
          "Map conversation goals, prepare knowledge, implement the chatbot interface, define handoff and test representative conversations. Channels beyond website chat are added when scoped.",
        items: [
          "Conversation mapping",
          "Approved knowledge",
          "Chatbot implementation",
          "Handoff and fallbacks",
          "Conversation tests",
        ],
        cta: "Discuss Your Chatbot Use Case",
        href: enquiry("AI Chatbots"),
        detailHref: LEAF.chatbots,
        detailLabel: "Explore AI Chatbots",
      },
      {
        id: "ai-voice",
        index: "03",
        name: "AI Voice Agents",
        title: "Spoken enquiries with a path to a person.",
        bestFor:
          "Businesses that need routine calls answered with approved information and clear escalation.",
        boundaries:
          "The public browser demo shows conversation behaviour; production telephony and calendar booking integrations are scoped separately when needed.",
        description:
          "Configure business information, test realistic conversations and implement the agreed channel. Production handoff and telephony are written into the project scope.",
        items: [
          "Conversation design",
          "Approved knowledge and tone",
          "Browser or telephony as agreed",
          "Intake and handoff",
          "Evaluation of test conversations",
        ],
        cta: "Discuss Your Voice Agent",
        href: "/contact?service=ai&capability=AI%20Voice%20Agents",
        detailHref: LEAF.voice,
        detailLabel: "Explore Voice Agent",
      },
      {
        id: "custom-ai-solutions",
        index: "04",
        name: "Custom AI Solutions",
        title: "RAG, documents and problem-specific knowledge systems.",
        bestFor:
          "Teams whose core problem is grounded retrieval, document workflows, internal copilots or LLM systems tied to a specific business task — not only a chat skin.",
        boundaries:
          "RAG retrieves from approved sources rather than training a new model. Chat UI alone may sit on AI Chatbots or Applications. Fine-tuning, computer vision and compliance certifications are included only when scoped.",
        description:
          "Define the output, inventory approved sources, design retrieval with permissions and citations where useful, then evaluate on representative hard cases before treating a demo as production-ready.",
        items: [
          "Source and permission assessment",
          "RAG / knowledge retrieval design",
          "Citations and freshness controls",
          "Document intelligence workflows",
          "Task evaluation and handover",
        ],
        cta: "Discuss Your Custom AI Solution",
        href: enquiry("Custom AI Solutions"),
        detailHref: LEAF.solutions,
        detailLabel: "Explore Custom AI Solutions",
      },
      {
        id: "business-automation",
        index: "05",
        name: "Business Automation",
        title: "Workflows that connect tools, tasks and exceptions.",
        bestFor:
          "Teams repeating data entry, routing, follow-ups or record updates across systems.",
        boundaries:
          "Many workflows succeed with clear rules alone. Specific automation platforms are named only when confirmed for a project; agent behaviour stays within the agreed steps and exceptions.",
        description:
          "Map the workflow, choose a bounded starting scope, implement triggers and actions, and define exception handling. AI agents that carry out workflow steps belong here when the buyer intent is process automation.",
        items: [
          "Workflow mapping",
          "Triggers and integrations",
          "Rules and AI steps as needed",
          "Exception handling",
          "Logs and handover",
        ],
        cta: "Discuss Your Automation Workflow",
        href: enquiry("Business Automation"),
        detailHref: LEAF.automation,
        detailLabel: "Explore Business Automation",
      },
    ],
    closingTitle: "Capabilities across services",
    closingBody:
      "LLM integrations, RAG, document intelligence, internal copilots and scoped AI workflow agents appear under the owner that matches the deliverable — with brief mentions and links from related pages.",
    ctaLabel: "Discuss your AI use case",
    ctaHref: enquiry("Not Sure Yet"),
  },

  deliveryProcess: {
    eyebrow: "How we work",
    headline: "From use case to a system you can evaluate",
    intro: [
      "Discover the task → define scope and evaluation → build and test → hand over with ownership and operating notes. Delivery dates are set once requirements are clear enough to estimate.",
    ],
    steps: [
      {
        id: "discover",
        index: "01",
        shortName: "Discover",
        name: "Discover",
        title: "Users, tasks, data and what “correct” means.",
        description:
          "We clarify who uses the system, which inputs and outputs matter, and what integrations or permissions exist.",
        itemsLabel: "What we review",
        items: [
          "User tasks and channels",
          "Available data and access",
          "Integration constraints",
          "Evaluation criteria",
        ],
        outcome: "A shared definition of the problem to solve.",
      },
      {
        id: "scope",
        index: "02",
        shortName: "Scope",
        name: "Scope",
        title: "Smallest useful build with clear boundaries.",
        description:
          "Deliverables, fallbacks, ownership and what is out of scope are written down before a larger build.",
        itemsLabel: "What we agree",
        items: [
          "Service and deliverables",
          "Evaluation examples",
          "Dependencies and risks",
          "Handover expectations",
        ],
        outcome: "A written scope you can approve.",
      },
      {
        id: "build",
        index: "03",
        shortName: "Build",
        name: "Build and evaluate",
        title: "Working increments against agreed tests.",
        description:
          "We implement the agreed work and review representative cases so progress is judged against the scope, not a single demo.",
        itemsLabel: "What happens",
        items: [
          "Agreed implementation",
          "Representative tests",
          "Fallback behaviour",
          "Review points",
        ],
        outcome: "Progress you can inspect against the scope.",
      },
      {
        id: "handover",
        index: "04",
        shortName: "Handover",
        name: "Validate and hand over",
        title: "Access, documentation and operating notes.",
        description:
          "You receive the agreed custom deliverables and documentation. Third-party models and platforms keep their own terms. Ongoing support is optional and scoped separately.",
        itemsLabel: "What you receive",
        items: [
          "Agreed custom work and access",
          "Documentation in scope",
          "Monitoring/cost notes as agreed",
          "Optional support explained",
        ],
        outcome: "Practical handover with clear ownership of agreed custom work.",
      },
    ],
    closingTitle: "Our approach and limits",
    closingBody:
      "Useful AI work defines how quality will be judged, includes fallbacks for missing information, and keeps human review where the task needs it. We scope what we can verify — and we say when ordinary software is the better starting point.",
    ctaLabel: "Discuss your AI use case",
    ctaHref: "/contact?service=ai",
  },

  why: {
    eyebrow: "Why Buildaze",
    headline: "Practical AI delivery you can verify",
    intro: [
      "Buildaze combines product, retrieval and automation delivery with clear scope and handover. Review our Clutch profile for third-party feedback, then talk through the use case with the team.",
    ],
    differentiators: [
      {
        id: "clutch",
        index: "01",
        name: "Clutch profile",
        summary: "Independent reviews on Clutch.",
        title: "Check Buildaze on Clutch.",
        description:
          "Read client reviews on our Clutch profile for an external view of how we work.",
        panelStatement: "Third-party reviews sit on Clutch — not invented on this page.",
        panelNote: "https://clutch.co/profile/buildaze",
      },
      {
        id: "projects",
        index: "02",
        name: "Project depth",
        summary: "TODO: confirm public project count.",
        title: "Shipped AI and software work.",
        description:
          "TODO: confirm the public project or case-study count to show here. Until approved, see selected AI work on this page and the Work section for real examples.",
        panelStatement: "Case studies stay evidence-led.",
        panelNote: "TODO: approved project count",
      },
      {
        id: "team",
        index: "03",
        name: "Team",
        summary: "TODO: confirm public team size / roles.",
        title: "A delivery team matched to the scope.",
        description:
          "TODO: confirm the public team size, roles or locations to publish. Engagements are staffed against the written scope rather than a generic bench claim.",
        panelStatement: "Staffing follows the agreement.",
        panelNote: "TODO: approved team details",
      },
      {
        id: "evaluation",
        index: "04",
        name: "Evaluation first",
        summary: "Agree what “good” looks like.",
        title: "Define evaluation before launch.",
        description:
          "Representative examples and acceptable performance belong in scope so demos are not mistaken for production readiness.",
        panelStatement: "A single impressive answer is not an evaluation set.",
        panelNote: "Task-specific quality over slogans.",
      },
    ],
    closingTitle: "Ready to describe the use case?",
    closingBody:
      "Share the users, the task and the systems involved. We will suggest a practical starting service.",
    pillars: ["Task", "Scope", "Evaluate", "Handover"],
    closingNote: "AI only where it adds value.",
    ctaLabel: "Discuss Your AI Use Case",
    ctaHref: "/contact?service=ai",
  },

  industries: {
    eyebrow: "Industries",
    headline: "Industries we work with",
    intro: [
      "AI engagements follow the same delivery approach across verticals. The examples below are already evidenced by published case studies on this site — not a claim of every industry under the sun.",
    ],
    items: [
      {
        name: "Ecommerce",
        description:
          "Product discovery, catalogue intelligence and shopping experiences where retrieval and attributes matter — see the catalogue intelligence case study.",
      },
      {
        name: "SaaS",
        description:
          "In-product copilots and support features grounded in live account context — see the support copilot case study.",
      },
      {
        name: "Insurance",
        description:
          "Document intelligence and underwriting support tooling with human review in the loop — see the underwriting risk copilot case study.",
      },
      {
        name: "Other knowledge-heavy teams",
        description:
          "Operations and product teams with approved documents, repetitive questions or workflow handoffs that fit chatbots, RAG or automation.",
      },
    ],
  },

  overviewTitle: "What custom AI development covers",
  overview: [
    "Custom AI development is the design and build of AI features or assistants around your own data, workflows and risk requirements, rather than adding a generic chatbot to your site. It covers use-case scoping, conversation and workflow design, model and data integration, testing on real examples, deployment and handover.",
    "Conversational AI assistants answer questions, complete tasks and hand over to a person when a request needs judgment. We design what the assistant may do, which sources it can use and how its answers are reviewed, so the result fits a real workflow.",
    [
      "Our work includes AI chatbots, support and review copilots, voice agents and automation for enquiries and repetitive work. If the AI is the core of a subscription product, see our ",
      {
        type: "link",
        href: "/services/saas-development",
        label: "SaaS development services",
      },
      ". If it supports an internal workflow, see our ",
      {
        type: "link",
        href: "/services/development/custom-software",
        label: "custom software development services",
      },
      ".",
    ],
  ],
  overviewBlocks: [
    {
      title: "What we build",
      items: [
        [
          {
            type: "link",
            href: "/services/ai-development/ai-chatbots",
            label: "Conversational AI assistants and AI chatbots",
          },
          " for support and enquiries",
        ],
        [
          "AI copilots that help agents or reviewers work from live account data or documents",
        ],
        [
          { type: "link", href: "/voice-agent", label: "AI voice agents" },
          " for calls and enquiries",
        ],
        ["LLM assistants that work from your approved documents and internal systems"],
        ["Workflow automation for enquiries and repetitive tasks"],
        ["Human review and escalation paths for sensitive requests"],
      ],
    },
    {
      title: "What you receive",
      items: [
        ["A scoped use case with success measures agreed up front"],
        ["Conversation and workflow design, including escalation to a person"],
        ["A working assistant connected to the agreed systems"],
        ["Testing on realistic requests before launch"],
        ["Documentation and a practical handover"],
      ],
    },
    {
      title: "When custom AI makes sense",
      items: [
        ["Repeat requests or reviews take up your team's time and follow clear rules."],
        ["Answers must come from your own data, with source evidence or human review."],
        ["A generic chatbot cannot reach the systems where the work happens."],
      ],
    },
  ],
  solutionsTitle: "AI services",
  solutions: [
    "AI Applications",
    "AI Chatbots",
    "AI Voice Agents",
    "Custom AI Solutions",
    "Business Automation",
  ],
  deliverables: [
    "Scoped AI application, conversation or workflow deliverables",
    "Integrations and retrieval as agreed",
    "Evaluation approach for representative cases",
    "Documentation and access handover for agreed custom work",
  ],
  included: [
    "Discovery of users, tasks and data",
    "Written scope and evaluation criteria",
    "Build with defined review points",
    "Optional support scoped separately",
  ],
  stackTags: ["OpenAI", "Anthropic Claude", "RAG", "LLM integrations", "AI Agents"],
  process: [
    {
      index: "01",
      name: "Discover",
      duration: "Scoped",
      description: "Users, tasks, data access and evaluation criteria.",
    },
    {
      index: "02",
      name: "Scope",
      duration: "Scoped",
      description: "Deliverables, boundaries and dependencies before build.",
    },
    {
      index: "03",
      name: "Build and evaluate",
      duration: "Scoped",
      description: "Implement agreed work against representative tests.",
    },
    {
      index: "04",
      name: "Handover",
      duration: "Scoped",
      description: "Access, documentation and operating notes as agreed.",
    },
  ],
  relatedWorkIds: ["support-copilot", "underwriting-copilot", "catalog-intelligence"],
  faqEyebrow: "AI FAQs",
  faqHeadline: "Conversational AI and custom AI development questions, answered.",
  faqIntro: [
    "Short answers about conversational AI, integrations, delivery and ownership.",
  ],
  faqs: [
    {
      question: "What is conversational AI development?",
      answer:
        "Conversational AI development is the design and build of assistants that understand natural-language requests, respond in context and complete tasks across text or voice. It typically covers use-case scoping, conversation design, language-model integration, connection to business systems, testing and launch.",
    },
    {
      question: "What is the difference between a chatbot and conversational AI?",
      answer:
        "A basic chatbot follows fixed rules or decision trees. Conversational AI uses language models to understand varied phrasing and respond in context. Many projects combine both, with rules for sensitive steps and AI for understanding and drafting.",
    },
    {
      question: "How much does custom AI development cost?",
      answer:
        "Cost depends on the use case, how many systems the assistant connects to, the quality and format of your data, the review and escalation rules, and the testing needed before launch. We agree scope and cost after reviewing those factors with you, so the budget matches a defined first release.",
    },
    {
      question: "How long does an AI assistant project take?",
      answer:
        "Timeline depends on the number of systems involved, the state of your data, the review process and how much testing the use case needs. A focused single-workflow assistant is planned differently from a multi-system rollout. We agree milestones once the scope is clear.",
    },
    {
      question: "Can the assistant connect to our existing systems and data?",
      answer:
        "Yes, when your tools provide suitable APIs or another supported way to share data. We agree which sources the assistant can use, what it may do with them and what it should do when information is missing or a system is unavailable.",
    },
    {
      question: "How do you reduce wrong or made-up answers?",
      answer:
        "We limit the assistant to the sources and actions you approve, test it on realistic requests and design review or escalation for sensitive cases. No AI system is error-free, so the design focuses on making mistakes visible and easy to correct.",
    },
    {
      question: "How do you handle data privacy and security?",
      answer:
        "We agree what data the assistant may access before the build and design access and review around it. Specific privacy or compliance requirements are identified at the start so they are reflected in the scope.",
    },
    {
      question: "Do you build AI voice agents?",
      answer:
        "Yes. You can try our AI voice agent demo, and we can scope a voice agent for enquiries or support when it fits your workflow.",
      answerParts: [
        "Yes. You can try our ",
        { type: "link", href: "/voice-agent", label: "AI voice agent demo" },
        ", and we can scope a voice agent for enquiries or support when it fits your workflow.",
      ],
    },
    {
      question: "Do we own what you build?",
      answer:
        "Ownership is set out in your project agreement. You receive the code, documentation and access defined in your project scope. Third-party AI services and models follow their own terms.",
    },
    {
      question: "Can AI features be added to an existing product or software?",
      answer:
        "Yes, when the product exposes the data and actions the AI feature needs. We review how the feature fits your existing workflow before scoping the build. If the AI is the core of a new subscription product, see our SaaS development services.",
      answerParts: [
        "Yes, when the product exposes the data and actions the AI feature needs. We review how the feature fits your existing workflow before scoping the build. If the AI is the core of a new subscription product, see our ",
        {
          type: "link",
          href: "/services/saas-development",
          label: "SaaS development services",
        },
        ".",
      ],
    },
  ],
  faqClosingTitle: "Still choosing a starting point?",
  faqClosingBody:
    "Include the goal in the enquiry form and we will answer in the context of your systems and data.",
  faqCtaLabel: "Discuss your AI use case",
  faqCtaHref: "/contact?service=ai",
};

export const AI_LEAF_PATHS = LEAF;
