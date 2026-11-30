import { buildContactHref } from "../contact/paths";
import type { Service, ServicePageContent } from "./services";

const HUB = "/services/development";

function enquiry(capability: string, problem?: string) {
  return buildContactHref({
    service: "development",
    capability,
    problem,
  });
}

function base(
  partial: Omit<ServicePageContent, "relatedWorkIds"> & {
    relatedWorkIds?: string[];
  },
): ServicePageContent {
  return { ...partial, relatedWorkIds: partial.relatedWorkIds ?? [] };
}

const appPath = `${HUB}/app-development`;
const softwarePath = `${HUB}/custom-software`;
const webAppsPath = `${HUB}/web-applications`;

/**
 * Development specialist destinations under `/services/development/*`.
 * Web / SaaS / Ecommerce pillars remain on existing `/services/*` routes.
 * Candidate keyword targets — volumes/difficulty unverified.
 */
export const developmentLeaves: Service[] = [
  {
    id: "dev-app",
    slug: "app-development",
    path: appPath,
    role: "detail",
    index: "01",
    name: "App Development",
    shortName: "Apps",
    oneLiner:
      "Mobile application development around the journeys your users need.",
    description:
      "Mobile app development with scoped platforms, key journeys, backend needs and release preparation — distinct from app UI/UX design.",
    capabilities: [
      "Mobile journeys",
      "Platform scoping",
      "Backend and auth",
      "Release preparation",
    ],
    flow: ["Journeys", "Scope", "Build", "Release"],
    cta: "Discuss app development",
    relatedServiceIds: [
      "development",
      "design-app",
      "dev-software",
      "dev-web-apps",
      "saas",
    ],
    page: base({
      metaTitle: "Mobile App Development Services | Buildaze",
      metaDescription:
        "Build mobile applications with Buildaze. Scope platforms, user journeys, backend needs and release preparation before choosing a stack.",
      eyebrow: "Mobile application development",
      headline: "App development built around the tasks users must complete.",
      subheadline:
        "Create a mobile application around the journeys your customers or team need. Platforms, backend requirements and store submission expectations are confirmed during scoping — not promised as universal guarantees.",
      ctaLabel: "Discuss Your App",
      secondaryCtaLabel: "Back to Development",
      problems: {
        eyebrow: "App development needs",
        headline: "When a responsive website is not enough",
        intro: [
          "Use this service for mobile application builds. UI/UX-only mobile design lives on App Design. Broader product platforms may fit SaaS or Web Applications.",
        ],
        problems: [
          {
            id: "mobile",
            index: "01",
            name: "Users need a mobile app, not only a website",
            title: "Journeys designed for mobile use.",
            description:
              "Define the tasks that justify an app before choosing native or cross-platform approaches.",
            enquiryHref: enquiry("App Development", "Need a mobile application"),
          },
          {
            id: "backend",
            index: "02",
            name: "The app depends on accounts, data or integrations",
            title: "Backend and auth planned with the product.",
            description:
              "Scope APIs, authentication and third-party connections early.",
            enquiryHref: enquiry(
              "App Development",
              "App backend and integrations",
            ),
          },
          {
            id: "release",
            index: "03",
            name: "Release and store requirements are unclear",
            title: "Testing and release preparation in scope.",
            description:
              "Store approval is never guaranteed. We prepare against agreed platform requirements.",
            enquiryHref: enquiry(
              "App Development",
              "App release preparation",
            ),
          },
        ],
        closingTitle: "Need design without development?",
        closingBody:
          "Mobile App UI/UX Design covers flows, screens and prototypes for your development team. Custom software and dashboards have their own destinations.",
        ctaLabel: "Discuss app development",
        ctaHref: enquiry("App Development"),
      },
      overviewTitle: "What app development covers",
      overview: [
        "App development owns mobile application implementation — key journeys, supported platforms, backend needs where required, integrations and release preparation.",
        "Supported platforms are agreed in scope. Native or cross-platform choices follow project requirements. App Store or Play Store approval is never guaranteed.",
        "Design-only mobile work remains on App Design so design and engineering intents stay distinct.",
      ],
      solutionsTitle: "App work we deliver",
      solutions: [
        "User journey definition for mobile",
        "Mobile interface implementation in scope",
        "Backend and authentication where required",
        "Integrations with agreed systems",
        "Testing and release preparation",
      ],
      deliverables: [
        "Scoped mobile application build",
        "Agreed platform targets",
        "Working journeys for prioritized use cases",
        "Handover access and documentation",
      ],
      included: [
        "Discovery of users and must-have journeys",
        "Technical scope and constraints",
        "Implementation with progress reviews",
        "Release preparation within agreed platforms",
      ],
      stackTags: [
        "Mobile apps",
        "Platforms scoped per project",
        "APIs",
        "Release QA",
      ],
      process: [
        {
          index: "01",
          name: "Discover",
          duration: "Scoped",
          description: "Confirm users, journeys and platform constraints.",
        },
        {
          index: "02",
          name: "Scope",
          duration: "Scoped",
          description: "Agree MVP journeys, backend needs and out-of-scope items.",
        },
        {
          index: "03",
          name: "Build",
          duration: "Scoped",
          description: "Implement with reviews against the agreed journeys.",
        },
        {
          index: "04",
          name: "Release prep",
          duration: "Scoped",
          description: "Test and prepare for store or distribution steps in scope.",
        },
      ],
      relatedWorkIds: ["support-copilot"],
      faqs: [
        {
          question: "How is this different from App Design?",
          answer:
            "App Design delivers mobile UI/UX, flows and prototypes. App Development implements the application, backend needs and release preparation.",
        },
        {
          question: "Do you always build native iOS and Android apps?",
          answer:
            "Platforms are confirmed during scoping against real requirements. We do not publish a single stack promise for every project.",
        },
        {
          question: "Can you guarantee App Store approval?",
          answer:
            "No. We prepare against agreed platform guidelines, but store approval decisions belong to Apple and Google.",
        },
      ],
      faqEyebrow: "App development FAQs",
      faqHeadline: "Questions before you commission a mobile app",
      faqCtaLabel: "Discuss Your App",
      faqCtaHref: enquiry("App Development"),
    }),
  },
  {
    id: "dev-software",
    slug: "custom-software",
    path: softwarePath,
    role: "detail",
    index: "02",
    name: "Custom Software",
    shortName: "Software",
    oneLiner:
      "Custom business software for workflows that off-the-shelf tools cannot cover.",
    description:
      "Custom software development for operational tooling, internal systems and product features grounded in real workflows.",
    capabilities: [
      "Operational tooling",
      "Workflow software",
      "System integrations",
      "Ownership-focused delivery",
    ],
    flow: ["Workflow", "Design", "Build", "Hand over"],
    cta: "Discuss custom software",
    relatedServiceIds: [
      "development",
      "dev-web-apps",
      "dev-app",
      "saas",
      "ai",
    ],
    page: base({
      metaTitle: "Custom Software Development Services | Buildaze",
      metaDescription:
        "Buildaze develops custom software for business operations, from internal tools and workflow automation to system integrations and documented handover.",
      eyebrow: "Custom Business Software",
      headline: "Custom Software Development for Business Operations",
      subheadline:
        "Buildaze designs and builds software around the way your team works. Put requests, approvals and exceptions in one workflow, connect the systems you already use, and give your team the documentation it needs to run the software after launch.",
      ctaLabel: "Discuss Your Software Project",
      secondaryCtaLabel: "View Case Studies",
      problems: {
        eyebrow: "Software starting points",
        headline: "When Should You Build Custom Software?",
        intro: [
          "Custom software makes sense when an important workflow has rules, permissions or integrations that your existing tools cannot support. If a standard product or an integration can cover the workflow, start there.",
        ],
        problems: [
          {
            id: "manual",
            index: "01",
            name: "Spreadsheets and email",
            title: "Give requests and approvals a clear owner",
            description:
              "If a purchase request moves through a spreadsheet, email and chat, create a single place to see who owns it, who can approve it and where exceptions go.",
            enquiryHref: enquiry(
              "Software Development",
              "Replace spreadsheet-heavy workflow",
            ),
            ctaLabel: "Discuss an Approval Workflow",
          },
          {
            id: "tools",
            index: "02",
            name: "Disconnected systems",
            title: "Connect the tools your team already uses",
            description:
              "If your CRM holds customer records and another tool handles fulfillment, decide which system owns each field and what should happen when a sync fails.",
            enquiryHref: enquiry(
              "Software Development",
              "Off-the-shelf tools do not fit",
            ),
            ctaLabel: "Discuss a System Integration",
          },
          {
            id: "ownership",
            index: "03",
            name: "Hard-to-maintain software",
            title: "Improve the system your team depends on",
            description:
              "If an existing app is hard to update, review its code, data and integrations to see whether a focused improvement or a phased replacement fits the workflow.",
            enquiryHref: enquiry(
              "Software Development",
              "Need owned custom software",
            ),
            ctaLabel: "Discuss an Existing System",
          },
        ],
        closingTitle: "Start with one workflow",
        closingBody:
          "Tell us which users are involved, where work stalls and what a useful first release would change. We can use that to define the first scope.",
        ctaLabel: "Discuss Your Software Project",
        ctaHref: enquiry("Software Development"),
      },
      overviewTitle: "What Is Custom Software Development?",
      overview: [
        "Custom software development is the design, build and testing of software for a specific organization or workflow. Buildaze focuses on operational systems such as approval tools, staff-facing applications and integrations that connect existing business software.",
        "We map who can create, review and approve records, which system owns each data item and how the team handles exceptions. That gives you a way to check that the build supports the real workflow before it goes live.",
        [
          "If you are building a subscription product for multiple customer organizations, explore our ",
          {
            type: "link",
            href: "/services/saas-development",
            label: "SaaS development services",
          },
          " for onboarding, billing and tenant-level permissions.",
        ],
      ],
      solutionsTitle: "Custom Software We Build and Integrate",
      solutions: [
        "Internal tools for tracking requests, cases and work queues",
        "Approval workflows with routing, status updates and exception handling",
        "API integrations between existing business systems, subject to access and feasibility",
        "Role-based permissions for staff, reviewers and administrators where needed",
        "Targeted improvements or phased replacement for existing operational software",
      ],
      deliverablesHeading: "What You Receive",
      deliverables: [
        "Written scope with workflows, deliverables and acceptance criteria",
        "Working software for the agreed release",
        "Integration and permission checks for the scenarios in scope",
        "Source code, agreed access and operating documentation at handover",
      ],
      includedHeading: "What We Plan Before the Build",
      included: [
        "Which workflows and users belong in the first release",
        "Which systems stay in place and what data they need to share",
        "How approvals, exceptions and integration failures should be handled",
        "Who will own deployment, updates and support after launch",
      ],
      stackTags: [
        "Internal Tools",
        "Workflow Automation",
        "API Integrations",
        "Documented Handover",
      ],
      processTitle: "How We Scope, Build and Hand Over Your Software",
      process: [
        {
          index: "01",
          name: "Map the current workflow",
          duration: "Discovery",
          description:
            "Walk through the process with the people who use it. Identify handoffs, exceptions, source systems and what the first release needs to accomplish.",
        },
        {
          index: "02",
          name: "Agree on the first release",
          duration: "Scope",
          description:
            "Define what to build or integrate, which roles need access, how existing data will be handled and which scenarios the software must pass.",
        },
        {
          index: "03",
          name: "Build and test with your team",
          duration: "Delivery",
          description:
            "Review working versions as the project progresses. Test realistic requests, access rules and integration failures before release.",
        },
        {
          index: "04",
          name: "Launch and transfer ownership",
          duration: "Handover",
          description:
            "Release through the agreed process and hand over the scoped code, documentation and access. Define maintenance responsibilities if ongoing support is part of the engagement.",
        },
      ],
      relatedWorkIds: ["support-copilot", "underwriting-copilot"],
      relatedWorkTitle: "Custom Software Case Studies",
      relatedWorkCtaLabel: "View All Case Studies",
      relatedWorkDescriptions: {
        "support-copilot":
          "Buildaze connected live account information to the support workflow so agents could review drafted replies with the relevant customer context.",
        "underwriting-copilot":
          "Buildaze built a claims triage tool that summarizes documents and highlights risk signals while keeping the source evidence available to underwriters.",
      },
      relatedServicesTitle: "Related Development Services",
      relatedServiceDescriptions: {
        development:
          "Explore website, app and software development for projects that span more than one service.",
        "dev-web-apps":
          "Build a browser-based application, reporting dashboard or portal for a defined group of users.",
        "dev-app":
          "Build a mobile app around tasks users need to complete on a phone or tablet.",
        saas: "Build a subscription product with customer onboarding, billing and account-level permissions.",
        ai: "Explore AI applications, assistants and automation for specific business workflows.",
      },
      contactHeading: "Discuss Your Custom Software Project",
      contactIntro:
        "Tell us who will use the software, what slows the workflow down today and which systems need to stay in place. If you already have a process map or an example request, include it with your inquiry. A short description is enough to start.",
      contactWorkLabel: "View Our Case Studies",
      faqs: [
        {
          question: "How much does custom software development cost?",
          answer:
            "Cost depends on the number of workflows, user roles and integrations, plus any data migration or launch requirements. Buildaze agrees the scope and cost after reviewing those dependencies. If budget is fixed, we can define which workflow should be included in the first release.",
        },
        {
          question: "How long does a custom software project take?",
          answer:
            "The timeline depends on what the first release needs to do, how quickly your team can provide access and feedback, and how much integration or migration testing is needed. We agree milestones once we understand the scope and dependencies.",
        },
        {
          question: "Can you connect the software to our existing systems?",
          answer:
            "Yes, when the current tools provide suitable APIs or another supported way to exchange data. We check permissions, field mappings and which system should own each record. The scope also covers what users should see or do if a sync fails.",
        },
        {
          question: "Can you improve existing software or migrate our data?",
          answer:
            "Yes. We start by reviewing the current code, workflows and data. If data needs to move, we agree which records and fields are in scope, how to validate them and how to schedule the cutover before migration work begins.",
        },
        {
          question:
            "Who owns the source code, and what do we receive at handover?",
          answer:
            "You receive the agreed custom source code, documentation and access defined in your project scope. Third-party services and licensed components follow their own terms. Ongoing maintenance can be scoped separately.",
        },
        {
          question:
            "What is the difference between custom software and SaaS development?",
          answer:
            "This custom software service focuses on systems that run a business workflow, such as approvals, case handling or order operations. SaaS development is the closer fit when you are building a subscription product that serves multiple customer organizations and needs onboarding, billing and separate customer workspaces.",
        },
        {
          question: "Can AI be part of a custom software project?",
          answer:
            "Yes. We can scope AI features for tasks such as summarizing documents or drafting replies when they fit the workflow. Discovery defines which sources the feature can use, when a person reviews its output and how it will be tested.",
        },
      ],
      faqHeadline: "Custom Software Development FAQs",
      faqCtaLabel: "Discuss Your Software Project",
      faqCtaHref: enquiry("Software Development"),
    }),
  },
  {
    id: "dev-web-apps",
    slug: "web-applications",
    path: webAppsPath,
    role: "detail",
    index: "03",
    name: "Web Applications & Dashboards",
    shortName: "Web Apps",
    oneLiner:
      "Web applications, dashboards and management systems for teams and customers.",
    description:
      "Web application development including dashboards, portals and management systems — distinct from marketing websites.",
    capabilities: [
      "Web applications",
      "Dashboards",
      "Management systems",
      "Role-based access",
    ],
    flow: ["Users", "Model", "Build", "Launch"],
    cta: "Discuss a web application",
    relatedServiceIds: [
      "development",
      "web",
      "dev-software",
      "saas",
      "dev-app",
    ],
    page: base({
      metaTitle: "Web Application & Dashboard Development | Buildaze",
      metaDescription:
        "Build web applications, dashboards and management systems with Buildaze. Scoped around users, permissions and the decisions the interface must support.",
      eyebrow: "Web applications and dashboards",
      headline: "Web applications and dashboards for real operational decisions.",
      subheadline:
        "When people need accounts, workflows or reporting — not only a marketing site — we scope a web application around roles, data and the actions users must complete.",
      ctaLabel: "Discuss Your Web Application",
      secondaryCtaLabel: "Back to Development",
      problems: {
        eyebrow: "Web application needs",
        headline: "When the interface is a working system",
        intro: [
          "This page owns dashboards, portals and management systems. Marketing websites remain on Web Development. Multi-tenant commercial products remain on SaaS Development.",
        ],
        problems: [
          {
            id: "dashboard",
            index: "01",
            name: "Teams need a dashboard, not another spreadsheet export",
            title: "Reporting and actions in one place.",
            description:
              "Define the decisions the dashboard must support before designing charts for their own sake.",
            enquiryHref: enquiry(
              "Dashboards",
              "Need an operational dashboard",
            ),
          },
          {
            id: "portal",
            index: "02",
            name: "Customers or staff need a portal",
            title: "Role-aware web application journeys.",
            description:
              "Accounts, permissions and core tasks are scoped before expanding feature lists.",
            enquiryHref: enquiry(
              "Web Applications",
              "Customer or staff portal",
            ),
          },
          {
            id: "management",
            index: "03",
            name: "Operations need a management system",
            title: "Management workflows with clear ownership.",
            description:
              "Model records, statuses and exceptions the team already uses.",
            enquiryHref: enquiry(
              "Management Systems",
              "Need a management system",
            ),
          },
        ],
        closingTitle: "Is this a SaaS product?",
        closingBody:
          "If you are selling a multi-tenant product with billing and customer onboarding, start on SaaS Development. Marketing websites stay on Web Development.",
        ctaLabel: "Discuss web application",
        ctaHref: enquiry("Web Applications"),
      },
      overviewTitle: "What web applications and dashboards cover",
      overview: [
        "Dashboards, management systems and web applications share one destination here so near-identical synonym pages are not created. The buyer intent is an interactive system with roles and data — not a brochure site.",
        "We define users, permissions, core records and success criteria before expanding the feature list.",
        "Relevant Buildaze case studies include production web application features and operational tooling with published project metrics on their case-study pages.",
      ],
      solutionsTitle: "Application work we deliver",
      solutions: [
        "Internal and customer web applications",
        "Operational dashboards",
        "Management systems and admin tools",
        "Authentication and role-based access",
        "Integrations with source systems",
      ],
      deliverables: [
        "Scoped application or dashboard build",
        "Role-aware journeys in agreed scope",
        "Data views and actions users need",
        "Handover access and documentation",
      ],
      included: [
        "User and workflow discovery",
        "Information architecture for core records",
        "Implementation with progress reviews",
        "Launch support within scope",
      ],
      stackTags: [
        "Web applications",
        "Dashboards",
        "RBAC",
        "APIs",
      ],
      process: [
        {
          index: "01",
          name: "Users & jobs",
          duration: "Scoped",
          description: "Who uses the system and which decisions it supports.",
        },
        {
          index: "02",
          name: "Model",
          duration: "Scoped",
          description: "Core records, permissions and integration boundaries.",
        },
        {
          index: "03",
          name: "Build",
          duration: "Scoped",
          description: "Ship prioritized journeys with review checkpoints.",
        },
        {
          index: "04",
          name: "Launch",
          duration: "Scoped",
          description: "Validate access, critical paths and handover notes.",
        },
      ],
      relatedWorkIds: [
        "support-copilot",
        "underwriting-copilot",
        "catalog-intelligence",
      ],
      faqs: [
        {
          question: "Why are dashboards and management systems on one page?",
          answer:
            "They share the same buyer intent: an interactive system with roles and data. Splitting every synonym into thin pages creates overlap without adding useful distinction.",
        },
        {
          question: "How is this different from Web Development?",
          answer:
            "Web Development focuses on marketing and company websites. This page focuses on applications people log into to complete work.",
        },
        {
          question: "Can this become a commercial SaaS product later?",
          answer:
            "Sometimes. If multi-tenant billing and customer onboarding are primary from day one, start on SaaS Development instead.",
        },
      ],
      faqEyebrow: "Web application FAQs",
      faqHeadline: "Choosing the right development destination",
      faqCtaLabel: "Discuss Your Web Application",
      faqCtaHref: enquiry("Web Applications"),
    }),
  },
];

export const DEVELOPMENT_LEAF_IDS = developmentLeaves.map((s) => s.id);
