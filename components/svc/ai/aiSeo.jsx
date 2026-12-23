// SEO, AEO and GEO content for the AI category.
// One entry per page: metadata, the quick answer (AEO), long-form guide blocks
// (depth + internal links) and extra FAQs that target "People also ask" and the
// questions people put to ChatGPT, Claude, Perplexity and Google AI.
// Rules: no prices, no invented numbers, no fake claims. Pricing = quoted to
// scope, fixed scope preferred, hourly available. Links in text use [text](/url).

export const SITE = 'https://www.buildaze.com';
export const AI_BASE = '/services/ai-development';

export const AI_SEO = {
  hub: {
    path: AI_BASE,
    name: 'AI development services',
    title: 'AI Agency & AI Development Services | Buildaze',
    desc: 'AI agency and AI development company building AI agents, chatbots, voice agents, document AI and automation for business on your own data.',
    ogTitle: 'AI Agency & AI Development Company — Buildaze',
    answer: {
      q: 'What does an AI development company do?',
      a: 'An AI development company designs, builds and runs AI software for a business. Buildaze builds AI agents, chatbots, voice agents, document processing, workflow automation and custom AI on your own data and tools, tests accuracy on your real cases before launch, and keeps a person in the loop for sensitive decisions.',
      facts: [['9', 'AI services, one team'], ['Pilot first', 'Proof on your data'], ['Fixed scope', 'Preferred way to quote']],
    },
    guide: {
      title: <>{'AI development, '}<span className="it">explained</span></>,
      lead: 'Straight answers to what buyers ask before they hire an AI development company.',
      items: [
        ['What AI development services include', 'AI development covers everything from picking the right use case to running it in production: [AI consulting](/services/ai-development/ai-consulting) to find where AI pays, [custom AI development](/services/ai-development/custom-ai-development) on your documents and data, [AI agents](/services/ai-development/ai-agents) that complete tasks, [AI chatbots](/services/ai-development/ai-chatbots) for customers and staff, [AI integration](/services/ai-development/ai-integration) into the app you already have, [workflow automation](/services/ai-development/ai-workflow-automation), [document processing](/services/ai-development/ai-document-processing), [AI for ecommerce](/services/ai-development/ai-for-ecommerce) and the [Aiva voice agent](/ai-voice-agent).'],
        ['How much AI development costs', 'There is no honest fixed price for “an AI project”. Cost depends on the use case, how clean your data is, how many systems it connects to, the accuracy you need and where it runs. We quote to scope after a free call, and prefer fixed-scope pricing so you know the number before work starts. Hourly work is available for ongoing changes. Model running costs are estimated during the pilot.'],
        ['How long an AI project takes', 'A short assessment usually takes 1–2 weeks. A pilot on your real data usually takes 3–6 weeks. A production build with integrations, roles and monitoring usually takes 6–12 weeks. Each step ends with a go or no-go decision, so you never pay for a full build before the AI has proved itself.'],
        ['How to choose an AI development company', 'Ask four things: Will they test on your data before launch and show you the pass rate? Do you own the code, prompts and data? Can the model be swapped later without a rebuild? Will they tell you when AI is the wrong answer? We answer yes to all four, and we will point you to a simpler fix, often [custom software](/services/development/custom-software), when that is better value.'],
      ],
    },
    faq: [
      ['What is the difference between AI agents, chatbots and automation?', 'A chatbot answers questions in a conversation. An AI agent plans steps and uses your tools to finish a task. Workflow automation moves data between apps on a trigger, with AI handling the steps that need reading or judgment. Many projects combine all three.'],
      ['What is an AI agency?', 'An AI agency plans, builds and runs AI solutions for other businesses, such as AI agents, chatbots, automation and custom AI. Buildaze is an AI agency and development company that also builds the software around the AI, so projects go from idea to production with one team.'],
      ['Do you work with small businesses?', 'Yes. Smaller teams often see the fastest return, because one good automation or chatbot removes hours of repeated work. We start small with a pilot, so the first step is affordable and measurable.'],
      ['Which countries do you work with?', 'We work remotely with clients in the US, UK, Europe, Australia, the UAE, Singapore and Malaysia, with calls in your time zone.'],
    ],
  },

  'ai-agents': {
    name: 'AI agent development',
    title: 'AI Agent Development Company & Services | Buildaze',
    desc: 'AI agent development services: custom AI agents for business, sales and customer service that use your CRM, email and data, with approval steps.',
    ogTitle: 'AI Agent Development — Buildaze',
    answer: {
      q: 'What is AI agent development?',
      a: 'AI agent development is building software that uses a large language model to plan steps, call your tools such as a CRM, inbox or database, and complete a task on its own. Buildaze builds custom AI agents with spending limits, approval steps and a full action log, starting with one repeated task and a pilot on your real data.',
      facts: [['1 task', 'First agent scope'], ['3–6 wks', 'Typical pilot'], ['4 levels', 'Of autonomy you control']],
    },
    guide: {
      title: <>{'AI agents, '}<span className="it">explained</span></>,
      lead: 'What custom AI agents are, what they cost to build and how to start without risk.',
      items: [
        ['What an AI agent is, in plain words', 'An AI agent is an AI that acts, not just answers. You give it a goal, such as “qualify today’s leads”. It plans the steps, calls the tools it is allowed to use, checks the results and either finishes the job or stops for approval. This is often called agentic AI, and it is what an agentic AI development company builds. A [chatbot](/services/ai-development/ai-chatbots) answers a question; an agent completes the work behind it.'],
        ['AI agents for business: where to start', 'The best first agents are AI sales agents that research and follow up on leads, AI customer service agents that resolve routine tickets, and operations agents. They suit tasks that repeat every day, follow clear rules, and use tools the agent can reach through an API: lead research and CRM updates, ticket triage, refunds within a policy, invoice matching, rescheduling and report summaries. Tasks that need reading documents pair well with [document processing](/services/ai-development/ai-document-processing).'],
        ['How much AI agent development costs', 'Cost depends on how many tools the agent uses, how many steps the task has and how much autonomy it gets. We quote to scope after a free call and prefer a fixed price. Most clients start with a fixed-scope pilot on one task, measure the time saved, then decide on the production build. Every agent we build is a custom AI agent, shaped around your tools and rules.'],
        ['How we keep AI agents safe', 'Every agent gets the least access it needs, read-only by default. You set limits on what it can spend, refund or send, and which actions need a person. Every run is logged step by step. Agents start at “draft” and only earn more freedom once accuracy is proven on your own test cases.'],
        ['Agent frameworks and models', 'We use proven model APIs from OpenAI, Anthropic and Google, standard tool calling and, where it fits, the Model Context Protocol (MCP) to connect tools. We keep the design simple so it is easy to test, and the model can be swapped later without a rebuild.'],
      ],
    },
    faq: [
      ['How do you choose an AI agent development company?', 'Look for a team that starts with one real task, tests the agent on your own examples before launch, sets spending and approval limits, logs every action and hands you the code. Ask to see how they measure accuracy and what happens when the agent is unsure.'],
      ['What is agentic AI?', 'Agentic AI describes AI systems that pursue a goal over several steps: they plan, use tools, check results and adjust, instead of giving a single reply. An AI agent is one such system built for a specific task.'],
      ['Can AI agents work with our CRM and email?', 'Yes. Agents can use most tools with an API, including CRMs such as HubSpot or Salesforce, email, calendars, helpdesks, spreadsheets and databases. We connect only what the task needs.'],
      ['Do we need a lot of data to build an agent?', 'No. Agents mostly need access to your tools and clear rules for the task. We write a test set from real examples so we can measure how well it performs before launch.'],
      ['Should we build an AI agent or hire a person?', 'Agents suit high-volume, rule-based work. People stay best for judgment, relationships and unusual cases. Most teams use agents to remove the repetitive part so people spend time on the work that needs them.'],
    ],
  },

  'ai-chatbots': {
    name: 'AI chatbot development',
    title: 'AI Chatbot Development Services | Custom Chatbots | Buildaze',
    desc: 'Custom AI chatbot development for your website, WhatsApp and Slack. Answers from your own documents, cites sources and hands over to a person.',
    ogTitle: 'AI Chatbot Development — Buildaze',
    answer: {
      q: 'What is a custom AI chatbot?',
      a: 'A custom AI chatbot is an assistant trained to answer from your own content, such as help articles, policies, product data and documents, instead of general internet knowledge. Buildaze builds AI chatbots for websites, WhatsApp, Slack and Teams that cite their sources, say when they are unsure and hand over to a person with the full conversation.',
      facts: [['Your content', 'Answers with sources'], ['3–6 wks', 'Typical website pilot'], ['Human handover', 'Built in']],
    },
    guide: {
      title: <>{'AI chatbots, '}<span className="it">explained</span></>,
      lead: 'How a knowledge-base chatbot works, what it costs and how to stop it making things up.',
      items: [
        ['How a knowledge-base chatbot works', 'Your documents, help center and product data are split into passages and indexed. When someone asks a question, the chatbot finds the most relevant passages and writes an answer from them, with a link to the source. This method is called retrieval-augmented generation (RAG). For deeper internal search across large document sets, see [custom AI development](/services/ai-development/custom-ai-development).'],
        ['AI customer service chatbot or internal assistant', 'Customer service chatbots answer questions about orders, products, bookings and policies on your website or WhatsApp. Internal assistants answer staff questions about HR, IT, processes and past projects inside Slack or Teams. Most businesses start with one, then add the other on the same knowledge base.'],
        ['How much AI chatbot development costs', 'Cost depends on the number of channels, the content sources, the languages and whether the chatbot takes actions such as checking an order. We quote to scope after a free call, with fixed-scope pricing preferred. A pilot on your real content comes first so you judge real answers before rolling out.'],
        ['Chatbot or AI agent?', 'If people mainly need answers, a chatbot is enough. If they need something done, such as a refund processed or a booking moved, you need a chatbot that can act, which is an [AI agent](/services/ai-development/ai-agents). Phone calls are handled by our [voice agent, Aiva](/ai-voice-agent).'],
        ['Enterprise AI chatbot development', 'For larger teams we add single sign-on, role-based access so people only get answers from content they may see, audit logs, data residency options and integration with helpdesks such as Zendesk, Intercom or Salesforce. Custom AI chatbot development services like this suit companies with large knowledge bases or strict security needs.'],
        ['Chatbots for online stores', 'For Shopify and other stores, a shopping assistant can recommend products, answer sizing and shipping questions and track orders. See [AI for ecommerce](/services/ai-development/ai-for-ecommerce).'],
      ],
    },
    faq: [
      ['Can you build a ChatGPT-style chatbot for our website?', 'Yes. We use the same kind of large language models behind ChatGPT, but limited to your approved content, styled to your brand and connected to your systems, so answers stay accurate and on-topic.'],
      ['Can the chatbot work on WhatsApp?', 'Yes. The same assistant can answer on your website, WhatsApp, Messenger, Slack and Microsoft Teams, from one knowledge base.'],
      ['Can it hand over to a live agent?', 'Yes. Refunds, complaints and unclear questions go to a person in your helpdesk or inbox, with the full conversation and a short summary attached.'],
      ['Do you build chatbots on platforms or custom?', 'Both. When an off-the-shelf platform fits, we set it up properly. When you need your own data, actions or control over hosting, we build a custom chatbot.'],
    ],
  },

  'ai-consulting': {
    name: 'AI consulting services',
    title: 'AI Consulting Services & AI Strategy Consulting | Buildaze',
    desc: 'AI consulting services: a fixed-scope AI readiness assessment that finds where AI pays off, checks your data and delivers a roadmap you can build.',
    ogTitle: 'AI Consulting & Strategy — Buildaze',
    answer: {
      q: 'What does an AI consultant do?',
      a: 'An AI consultant finds where AI will save time or make money in a business, checks whether the data and processes are ready, estimates the return and writes a roadmap to build it. Buildaze runs a short, fixed-scope AI assessment, ranks use cases by impact and effort, and can then build the first one with you.',
      facts: [['1–2 wks', 'Typical assessment'], ['Ranked', 'Use cases by return'], ['Yours', 'Roadmap, no lock-in']],
    },
    guide: {
      title: <>{'AI consulting, '}<span className="it">explained</span></>,
      lead: 'What an AI strategy engagement covers, who it suits and what you walk away with.',
      items: [
        ['What an AI readiness assessment covers', 'We interview the people who do the work, map the processes that eat the most time, check where your data lives and how clean it is, and look at your security and compliance needs. Each use case is scored on value, effort and risk, then plotted so the best first project is obvious.'],
        ['What you get at the end', 'A ranked list of AI use cases, a data readiness check, a recommended first pilot with success measures, a build roadmap and, if you want it, a practical AI usage policy for your team. The roadmap is yours to build with anyone.'],
        ['How much AI consulting costs', 'The assessment is quoted as a fixed scope based on the size of the business and how many teams we review. You get the price before we start. Ongoing advisory can be hourly. There are no hidden fees in the roadmap; build work is quoted separately.'],
        ['AI consulting for small businesses', 'You do not need an AI team or a big budget. For smaller companies we focus on two or three quick wins, often [workflow automation](/services/ai-development/ai-workflow-automation) or a [customer chatbot](/services/ai-development/ai-chatbots), that pay back fast.'],
        ['Generative AI consulting that also builds', 'Many AI consultancies stop at slides. Our generative AI consulting services cover strategy and delivery. We build too, from [custom AI](/services/ai-development/custom-ai-development) to [AI agents](/services/ai-development/ai-agents), so the roadmap is grounded in what is realistic to ship.'],
      ],
    },
    faq: [
      ['What services do AI consulting firms offer?', 'Typically an AI readiness assessment, use-case discovery and prioritisation, data and architecture review, a build roadmap, AI policy and governance, team training, and help choosing vendors or building the first solution. Buildaze covers all of these and can also build what the roadmap recommends.'],
      ['Is AI consulting useful for startups?', 'Yes. For startups we keep it short and practical: pick the one or two AI features that matter for your product or operations, check the data and costs, and plan a pilot you can ship quickly.'],
      ['What is an AI strategy?', 'An AI strategy is a short plan that says which business problems AI should solve first, what data and tools are needed, how success is measured and what the rules are for using AI safely.'],
      ['How do we know if our business is ready for AI?', 'You are ready if the same tasks repeat often, the information to do them exists in documents or systems, and mistakes can be caught by a person. The assessment checks all three.'],
      ['Can you train our team to use AI tools?', 'Yes. We run practical workshops on using tools such as ChatGPT, Claude and Copilot safely in daily work, based on your own tasks.'],
    ],
  },

  'ai-document-processing': {
    name: 'AI document processing',
    title: 'AI & Intelligent Document Processing Services | Buildaze',
    desc: 'AI and intelligent document processing (IDP): extract data from invoices, receipts, claims and forms into your ERP, with human review when unsure.',
    ogTitle: 'AI Document Processing — Buildaze',
    answer: {
      q: 'What is AI document processing?',
      a: 'AI document processing, also called intelligent document processing (IDP), uses AI to read documents such as invoices, receipts, claims, contracts and forms, pull out the fields you need and send clean data to your systems. Buildaze builds pipelines that check every field, send uncertain ones to a person and log where each value came from.',
      facts: [['No templates', 'New layouts handled'], ['Per field', 'Accuracy measured'], ['Human review', 'For low confidence']],
    },
    guide: {
      title: <>{'Document AI, '}<span className="it">explained</span></>,
      lead: 'How AI data extraction works, how it differs from OCR and what it takes to go live.',
      items: [
        ['AI document processing vs OCR', 'OCR turns an image of text into text. It does not know which number is the invoice total or which date is the due date. AI document processing reads the page like a person: it understands layout and meaning, extracts named fields, checks them against rules and handles suppliers or form versions it has never seen.'],
        ['Documents we automate', 'Invoices and receipts, purchase orders, bank statements, insurance claims, contracts, delivery notes, ID and onboarding forms, medical and lab forms, and emails with attachments. We test on a sample of your real documents first.'],
        ['How the pipeline works', 'Documents arrive by email, upload or API. AI classifies each one, extracts the fields, validates them against your rules and other systems, and sends clean data to your accounting tool, ERP, CRM or database. Anything below the confidence bar goes to a reviewer. Steps that need decisions after extraction can be handled by an [AI agent](/services/ai-development/ai-agents) or [workflow automation](/services/ai-development/ai-workflow-automation).'],
        ['How much document processing costs', 'Cost depends on document types, volume, accuracy targets and the systems the data goes to. We quote the build to scope, with fixed-scope pricing preferred, and estimate running cost per page upfront from your volumes.'],
      ],
    },
    faq: [
      ['What is intelligent document processing (IDP)?', 'IDP is the use of AI to classify documents, extract data, validate it and send it to other systems with little manual work. It goes beyond OCR by understanding what each value means.'],
      ['How does intelligent document processing work?', 'Documents are captured from email, uploads or scanners, classified by type, read by AI to extract the fields you need, checked against rules and other systems, and exported to your software. Low-confidence fields are sent to a person to confirm.'],
      ['Should we buy IDP software or build a custom solution?', 'Off-the-shelf intelligent document processing software works well for common documents like standard invoices. A custom pipeline makes sense when your documents are unusual, you need specific validation rules or you want to avoid per-page licence costs at high volume. We will recommend the cheaper path.'],
      ['Can AI read handwritten documents?', 'Often yes, but accuracy depends on the handwriting and scan quality. We test on your samples and route unclear fields to a person.'],
      ['Can it extract tables and line items from invoices?', 'Yes. Line items, quantities, prices and tax lines can be extracted and matched against purchase orders.'],
      ['Does it work with QuickBooks, Xero or our ERP?', 'Yes. Extracted data can go straight into accounting tools such as QuickBooks and Xero, into ERPs, or into any system with an API or import.'],
    ],
  },

  'ai-for-ecommerce': {
    name: 'AI for ecommerce',
    title: 'AI for Ecommerce: AI Search & Shopping Assistants | Buildaze',
    desc: 'AI for ecommerce: AI product search, recommendations and AI shopping assistants for Shopify, WooCommerce and custom stores, measured on your data.',
    ogTitle: 'AI for Ecommerce — Buildaze',
    answer: {
      q: 'How can AI help an ecommerce store?',
      a: 'AI helps an online store sell more by understanding what shoppers mean when they search, recommending relevant products, answering pre-sale questions through a shopping assistant and cleaning up product data at scale. Buildaze adds these to Shopify, WooCommerce and custom stores, and measures results against your own baseline.',
      facts: [['+12%', 'Add-to-cart on a real build'], ['Shopify', 'Plus, Woo and custom'], ['Baseline', 'Measured before and after']],
    },
    guide: {
      title: <>{'Ecommerce AI, '}<span className="it">explained</span></>,
      lead: 'Where AI makes the biggest difference in an online store, and what it needs to work.',
      items: [
        ['AI product search for ecommerce', 'Keyword search fails when shoppers type “linen shirt for a beach wedding” or misspell a product. AI search understands intent, synonyms and attributes, so fewer searches return zero results. It is usually the first thing we fix, because search users are often the highest-intent visitors.'],
        ['Recommendations and shopping assistants', 'AI recommendations use product data and behaviour to suggest what fits. A shopping assistant answers sizing, shipping and comparison questions and tracks orders, built on the same approach as our [AI chatbots](/services/ai-development/ai-chatbots).'],
        ['Catalogue enrichment', 'AI search and recommendations depend on good product data. We use AI to write and clean descriptions, fill missing attributes and tags, and standardise titles at scale, with your team approving changes. Clean product data also helps your [Shopify SEO](/shopify-growth-agency/seo).'],
        ['AI for Shopify stores', 'We build on Shopify and Shopify Plus, WooCommerce and headless stores, and keep page speed in check. If the store itself needs work, our [Shopify agency](/shopify-growth-agency) team builds and optimises it.'],
        ['How much ecommerce AI costs', 'It depends on catalogue size, traffic and which features you need. We quote to scope, with fixed-scope pricing preferred, and usually start with search on one store before adding more.'],
      ],
    },
    faq: [
      ['Which AI tools are best for Shopify?', 'It depends on catalogue size and goals. For many stores a well-configured app is enough. Custom AI makes sense when you have a large or complex catalogue, specific merchandising rules or need control over data. We will tell you which fits.'],
      ['Can AI write our product descriptions?', 'Yes. We generate descriptions from your product data in your brand voice, with your team reviewing before anything goes live.'],
      ['Will AI features slow down our store?', 'They should not. We load AI features asynchronously and test Core Web Vitals before and after launch.'],
    ],
  },

  'ai-integration': {
    name: 'AI integration services',
    title: 'AI Integration Services: Add AI to Your App | Buildaze',
    desc: 'AI integration services: add copilots, AI search and smart features to your app or SaaS with OpenAI or LLM integration, no rebuild needed.',
    ogTitle: 'AI Integration Services — Buildaze',
    answer: {
      q: 'What are AI integration services?',
      a: 'AI integration services add AI features to software you already have, such as a copilot panel, smart search, summaries, auto-fill or content generation, by connecting your app to large language model APIs. Buildaze builds the AI layer next to your existing code, checks permissions on every request and keeps models swappable.',
      facts: [['No rebuild', 'Works with your stack'], ['3–6 wks', 'Typical first feature'], ['Swappable', 'OpenAI, Anthropic, Google']],
    },
    guide: {
      title: <>{'AI integration, '}<span className="it">explained</span></>,
      lead: 'How to add AI to an existing product without breaking it or blowing the budget.',
      items: [
        ['AI features we add to existing apps', 'In-app copilots that answer questions about the user’s own data, natural-language search, summaries of records and threads, smart form filling, draft replies, classification and tagging, and content generation. Each feature is tested on real data before it reaches users.'],
        ['How AI and LLM integration works', 'We add a small AI service next to your backend. It calls a model API such as OpenAI, Anthropic or Google, pulls only the data the current user may see, and returns results through your existing API. Your team keeps full control of the code, and we can work inside your repo with code reviews.'],
        ['How much AI integration costs', 'Build cost depends on the number of features, data sources and the security needs of your product. We quote to scope, fixed scope preferred. Running cost depends on usage, so we estimate it during the pilot and keep it low with the right model per task, caching and limits.'],
        ['Integration or a new AI product?', 'If you want AI inside an existing product, integration is faster and cheaper. If you need a new AI tool on your own documents, see [custom AI development](/services/ai-development/custom-ai-development). For new products, our [SaaS development](/services/development/saas-development) team can build AI in from day one.'],
      ],
    },
    faq: [
      ['Can you integrate ChatGPT into our website or app?', 'Yes. We connect your product to the OpenAI API, or to Anthropic or Google models, with your own instructions, data access rules and usage limits, so it behaves like part of your product.'],
      ['Can AI be added to legacy systems?', 'Usually yes. If the system has an API or a database we can read safely, we can add an AI layer on top without replacing it.'],
      ['How do you stop the AI showing users data they should not see?', 'The AI only receives data the current user is allowed to access, checked on every request against your existing permissions.'],
    ],
  },

  'ai-workflow-automation': {
    name: 'AI workflow automation',
    title: 'AI Automation Agency & AI Workflow Automation | Buildaze',
    desc: 'AI automation agency for business process automation: connect your CRM, inbox and apps with n8n, Make, Zapier or custom code, with AI checks.',
    ogTitle: 'AI Workflow Automation — Buildaze',
    answer: {
      q: 'What is AI workflow automation?',
      a: 'AI workflow automation connects your business apps so data moves between them automatically, and uses AI for the steps that used to need a person to read, sort or decide, such as understanding an email or extracting data from a PDF. Buildaze builds these workflows in n8n, Make, Zapier or custom code, with retries, alerts and human review.',
      facts: [['n8n · Make · Zapier', 'Or custom code'], ['Logged', 'Every run, every step'], ['Human checks', 'On unusual cases']],
    },
    guide: {
      title: <>{'AI automation, '}<span className="it">explained</span></>,
      lead: 'What to automate first, which platform to use and how to keep it reliable.',
      items: [
        ['What our AI automation agency services include', 'We map how work moves between your tools today, find the copy-paste and manual checks, and replace them with workflows that run on triggers. AI handles reading emails, classifying requests, extracting data and drafting replies. People approve anything unusual.'],
        ['n8n vs Make vs Zapier vs custom code', 'We work as n8n, Make and Zapier experts. Zapier is quickest for simple, low-volume workflows. Make handles more complex logic visually. n8n suits higher volumes and can be self-hosted for data control. Custom code fits heavy volume or strict requirements. We pick based on volume, complexity and who will maintain it.'],
        ['Business process automation: what to automate first', 'Lead capture to CRM with enrichment, invoice intake to accounting (see [document processing](/services/ai-development/ai-document-processing)), support email triage, order and stock syncs, onboarding checklists and weekly reports. When a workflow needs to plan and use tools on its own, it becomes an [AI agent](/services/ai-development/ai-agents).'],
        ['How much workflow automation costs', 'Simple workflows are small fixed-scope projects. Larger systems start with a short mapping session and a fixed quote. Hourly support is available for changes. Platform subscription and AI usage costs are listed separately so you see the full running cost.'],
      ],
    },
    faq: [
      ['What is the difference between RPA and AI automation?', 'RPA copies clicks and keystrokes on fixed screens and breaks when layouts change. AI automation works through APIs and uses AI to understand content, so it handles variation such as new email wording or new document layouts.'],
      ['Can you fix or take over our existing Zapier or Make workflows?', 'Yes. We audit existing workflows, fix failures, add error handling and document them, or move them to a better-suited platform.'],
      ['Is n8n self-hosting secure?', 'It can be. Self-hosting n8n in your own cloud keeps data inside your accounts. We set up access control, updates and backups.'],
    ],
  },

  'custom-ai-development': {
    name: 'Custom AI development',
    title: 'Custom AI Solutions & Generative AI Development | Buildaze',
    desc: 'Custom AI development and generative AI development services: custom AI solutions, RAG and LLM apps on your own data, with measured accuracy.',
    ogTitle: 'Custom AI Development — Buildaze',
    answer: {
      q: 'What is custom AI development?',
      a: 'Custom AI development is building AI software around a company’s own data, documents and rules instead of using a generic tool. Buildaze builds generative AI applications such as RAG search, expert assistants and LLM-powered tools that answer with sources, respect who can see what, and are scored against a test set agreed with your experts.',
      facts: [['RAG', 'Answers with sources'], ['Test set', 'Accuracy measured'], ['You own it', 'Code, prompts, data']],
    },
    guide: {
      title: <>{'Custom AI, '}<span className="it">explained</span></>,
      lead: 'When a custom build beats an off-the-shelf AI tool, and how we make it accurate.',
      items: [
        ['Custom AI vs off-the-shelf AI tools', 'Tools like ChatGPT Enterprise or Copilot are a good start for general writing and search. Custom AI makes sense when answers must come from your own data, follow your rules, respect access rights, connect to your systems or be measured for accuracy. We will tell you if a ready-made tool is enough.'],
        ['RAG, fine-tuning or both', 'Retrieval-augmented generation (RAG) looks up the right passages in your documents before answering, so answers stay current and cite sources. Fine-tuning changes how a model writes or classifies, and suits narrow, repeated tasks. Most business problems are solved with RAG; we fine-tune only when tests show it helps.'],
        ['Generative AI and enterprise AI solutions', 'Expert assistants for policies, contracts or technical manuals, proposal and report drafting, research across large document sets, risk and claims review, and internal search. Customer-facing versions become [AI chatbots](/services/ai-development/ai-chatbots); versions inside your product are [AI integration](/services/ai-development/ai-integration).'],
        ['How much custom AI development costs', 'Cost depends on data volume and quality, accuracy targets, integrations and hosting (our cloud, yours or private). We quote to scope, fixed scope preferred, and start with a pilot on a slice of your data so accuracy is proven before the full build.'],
      ],
    },
    faq: [
      ['What is an LLM application?', 'An LLM application is software built on a large language model, such as GPT, Claude or Gemini, combined with your data, rules and interface to do a specific job reliably.'],
      ['Can custom AI run privately in our own cloud?', 'Yes. We can deploy in your AWS, Azure or Google Cloud account and use private model endpoints or open-source models, so data does not leave your environment.'],
      ['Can you build generative AI for regulated industries?', 'Yes, with access control, audit logs, data masking and human review built in. We follow your compliance requirements and work with your legal team on formal sign-off.'],
    ],
  },
};
