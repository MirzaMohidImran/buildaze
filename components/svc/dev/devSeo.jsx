// SEO, AEO and GEO content for the Development category.
// Keywords from Semrush (US, Dec 2026); see keyword-research/ in project files.
// Rules: no prices, no invented numbers or claims. Pricing = quoted to scope,
// fixed scope preferred, hourly available. Links in text use [text](/url).

const B = '/services/development';

export const DEV_SEO = {
  hub: {
    path: B,
    name: 'Software development services',
    title: 'Software Development Company & Services | Buildaze',
    desc: 'Software development company building websites, SaaS, MVPs, web apps, mobile apps, ecommerce and custom software. Fixed-scope quotes, code you own.',
    ogTitle: 'Software Development Company — Buildaze',
    answer: {
      q: 'What does a software development company do?',
      a: 'A software development company plans, designs, builds, tests and maintains software for other businesses. Buildaze builds websites, SaaS products, MVPs, web apps, mobile apps, ecommerce stores and custom internal software, scoped around your users, delivered in weekly releases and handed over with the code, accounts and documentation in your name.',
      facts: [['7', 'Development services, one team'], ['Weekly', 'Working releases'], ['You own it', 'Code, data, accounts']],
    },
    guide: {
      title: <>{'Software development, '}<span className="it">explained</span></>,
      lead: 'What buyers ask before they hire a software development company or agency.',
      items: [
        ['Which type of development do you need?', 'Need people to find you and get in touch? That is [web development](/services/development/web-development). Selling software by subscription? [SaaS development](/services/development/saas-development). Testing an idea fast? An [MVP](/services/development/mvp-development). Portals, bookings or dashboards? [Web application development](/services/development/web-applications). Customers on their phones every day? [Mobile app development](/services/development/app-development). Selling products online beyond a theme? [Ecommerce development](/services/development/ecommerce-development). Running the business on spreadsheets? [Custom software](/services/development/custom-software).'],
        ['How much software development costs', 'Cost depends on features, integrations, data, design and how many platforms you need. There is no honest price without a scope. After a free call we write one, then quote it as a fixed scope with milestones, which is our preferred way to work. Hourly work is available for ongoing changes and support.'],
        ['How long development takes', 'A marketing website often takes 4–8 weeks, an MVP 6–12 weeks, web apps 6–16 weeks and larger SaaS or mobile builds several months. Your exact timeline is in the written scope, and you see working software every week.'],
        ['How to choose a software development agency', 'Ask whether you will own the code and accounts, whether you will see working releases weekly, how they test, who you will talk to day to day and what happens after launch. Ask for real case studies, not just logos. We answer each of these in writing before you sign.'],
        ['Development plus design, AI and growth', 'One team covers [design](/services/design), development, [AI features](/services/ai-development) and [digital marketing](/services/digital-marketing), and for online stores our [Shopify agency](/shopify-growth-agency). That means fewer handovers and one point of contact.'],
      ],
    },
    faq: [
      ['What is the difference between a software development company and an agency?', 'The terms are used interchangeably. Agencies often add design and marketing; development companies focus on engineering. Buildaze does both, so one team takes a product from idea to launch and growth.'],
      ['Do you work with startups and small businesses?', 'Yes. We often start with a small first version, such as an MVP or one module, so the first step is affordable and you can grow from real usage.'],
      ['Which technologies do you use?', 'Mostly Next.js, React, Node.js, TypeScript, React Native, Flutter, PostgreSQL and Stripe, plus WordPress, Webflow and Shopify where they fit. We choose the stack for your goals, not ours.'],
    ],
  },

  'web-development': {
    path: `${B}/web-development`,
    name: 'Web development services',
    title: 'Web Development Company & Services | Buildaze',
    desc: 'Web development company building fast, SEO-ready business websites on WordPress, Webflow or Next.js that your team can edit. Fixed-scope quote.',
    ogTitle: 'Web Development Company — Buildaze',
    answer: {
      q: 'What do web development services include?',
      a: 'Web development services cover planning, building, launching and looking after a website. Buildaze builds fast, SEO-ready business websites on WordPress, Webflow or Next.js, with a CMS your team can edit, redirects that protect your rankings, GA4 and conversion tracking set up, and 30 days of support after launch.',
      facts: [['4–8 wks', 'Typical website'], ['3 platforms', 'WordPress, Webflow, Next.js'], ['SEO-ready', 'Schema, speed, redirects']],
    },
    guide: {
      title: <>{'Web development, '}<span className="it">explained</span></>,
      lead: 'What to expect from a website development company, from platform to price.',
      items: [
        ['Web development company or freelancer?', 'A freelancer can be great for a small site. A web development agency brings design, development, SEO, QA and support under one roof, so nothing depends on one person. We work as a small senior team with one point of contact.'],
        ['WordPress, Webflow or Next.js?', 'WordPress suits content-heavy sites with many editors. Webflow suits marketing sites that change often and want visual editing. Next.js with a headless CMS suits high-traffic sites and sites that connect to apps or data. As a React and Next.js development company we also build the custom parts the others cannot.'],
        ['How much website development costs', 'It depends on the number of page templates, features such as booking or multilingual content, integrations and content work. We quote a fixed scope after a free call, so the price does not move unless the scope does. Hourly support is available after launch.'],
        ['Custom web development that ranks', 'Every site we build has clean headings, internal links, schema, fast Core Web Vitals and redirects from your old URLs. After launch, our [SEO team](/services/digital-marketing/seo) can grow traffic. If you only need a new look, see [website design](/services/design/website-design).'],
        ['Website or web app?', 'If visitors mainly read, compare and enquire, you need a website. If they log in to book, pay, manage or track something, you need a [web application](/services/development/web-applications). Many projects combine both.'],
      ],
    },
    faq: [
      ['What is the difference between web design and web development?', 'Web design decides how the site looks and works for visitors. Web development builds it: the code, CMS, integrations, speed and security. We do both in one team.'],
      ['Can you redesign or rebuild our existing website without losing rankings?', 'Yes. We map every old URL to a new one with redirects, keep or improve the content that ranks, and check Search Console after launch.'],
      ['Do you build React and Next.js websites?', 'Yes. Next.js is our default for fast, custom sites, usually with a headless CMS such as Sanity so your team can still edit content.'],
    ],
  },

  'saas-development': {
    path: `${B}/saas-development`,
    name: 'SaaS development services',
    title: 'SaaS Development Company & Services | Buildaze',
    desc: 'SaaS development services: multi-tenant SaaS products with sign-up, Stripe billing, roles, admin and analytics built in from v1. Fixed scope for v1.',
    ogTitle: 'SaaS Development Company — Buildaze',
    answer: {
      q: 'What is SaaS development?',
      a: 'SaaS development is building software that customers use online and pay for by subscription. Buildaze builds SaaS products with multi-tenant accounts, sign-up and login, Stripe billing, roles and permissions, an admin area and analytics from the first version, so you can launch, charge and grow without rebuilding the foundations.',
      facts: [['v1', 'Fixed scope'], ['Stripe', 'Billing built in'], ['Multi-tenant', 'From day one']],
    },
    guide: {
      title: <>{'SaaS development, '}<span className="it">explained</span></>,
      lead: 'What goes into a SaaS product, what it costs and how to avoid an early rebuild.',
      items: [
        ['What a SaaS product needs from day one', 'Accounts and teams (multi-tenancy), secure sign-up and login, subscription billing with trials and plan changes, roles and permissions, an admin panel, transactional emails, audit logs, analytics and a way to ship updates safely. Skipping these early is the most common reason SaaS products need a rebuild.'],
        ['SaaS development company or in-house team?', 'An external SaaS development company gets v1 out faster with a team that has built these foundations before. Many founders start with us, then hire in-house and keep us for specific modules. We hand over code and docs so the move is easy.'],
        ['How much SaaS development costs', 'It depends on the core workflow, integrations and how much of the foundation already exists. We agree a fixed scope and price for v1 after a free call and a short scoping phase, then continue with a monthly team if you want one.'],
        ['MVP first, or full SaaS?', 'If you are still testing whether people will pay, start with an [MVP](/services/development/mvp-development). If demand is proven, build SaaS foundations properly. AI features such as copilots and smart search can be added through [AI integration](/services/ai-development/ai-integration).'],
      ],
    },
    faq: [
      ['What tech stack do you use for SaaS?', 'Usually Next.js and React, Node.js and TypeScript, PostgreSQL and Stripe, hosted on AWS or Vercel. We adjust for your team and integrations.'],
      ['Can you take over an existing SaaS codebase?', 'Yes. We start with a code and architecture review, fix the riskiest issues first and then continue feature work.'],
      ['How do you handle security in SaaS products?', 'Tenant data isolation, role-based access, encrypted secrets, backups, dependency checks and OWASP Top 10 practices are built in, not added later.'],
    ],
  },

  'mvp-development': {
    path: `${B}/mvp-development`,
    name: 'MVP development services',
    title: 'MVP Development Services & Company for Startups | Buildaze',
    desc: 'MVP development services for startups: launch the smallest useful version of your product in 6–12 weeks, with analytics to prove it works. Fixed price.',
    ogTitle: 'MVP Development Company — Buildaze',
    answer: {
      q: 'What is MVP development?',
      a: 'MVP development is building the minimum viable product: the smallest version of a product that real users can use, so you learn whether it solves their problem before investing more. Buildaze scopes, designs, builds and launches MVPs in 6–12 weeks for a fixed price, with analytics set up to show what users actually do.',
      facts: [['6–12 wks', 'Typical MVP'], ['Fixed price', 'For the whole MVP'], ['Production-grade', 'Code you can grow']],
    },
    guide: {
      title: <>{'MVP development, '}<span className="it">explained</span></>,
      lead: 'How to scope an MVP, what it costs and what happens after launch.',
      items: [
        ['How to scope an MVP', 'Pick one user, one problem and the one workflow that solves it. Everything else is either faked, done by hand or left for later. A good MVP feels small to you and useful to the user. We run a short scoping phase to agree exactly what is in v1.'],
        ['How much MVP development costs', 'It depends on the core workflow and what must be real versus faked. After a free call and scoping, you get a fixed price for the whole MVP, so the budget is set before we start. That keeps cost low and decisions clear.'],
        ['MVP development for startups', 'We work with founders who need something real to show users and investors. The MVP is built on production-grade code, so if it works you grow it into a [SaaS product](/services/development/saas-development) or [mobile app](/services/development/app-development) instead of starting again.'],
        ['After launch: build, change or stop', 'Analytics and feedback show whether people use the core workflow. Then you decide to build more, change direction or stop, after weeks, not a year. [UI/UX design](/services/design/ui-ux-design) and prototypes can test ideas even before code.'],
      ],
    },
    faq: [
      ['What is the difference between a prototype and an MVP?', 'A prototype shows how a product could work and is usually not live. An MVP is a working product real users can sign up for and use, so you get real data.'],
      ['Can you build an MVP with AI features?', 'Yes. Many MVPs now include AI, such as a chatbot or document reading. We use proven model APIs so it is quick to test. See our AI development services.'],
      ['Do we own the MVP code and IP?', 'Yes. Code, designs, accounts and IP are yours.'],
    ],
  },

  'web-applications': {
    path: `${B}/web-applications`,
    name: 'Web application development',
    title: 'Custom Web Application Development Services | Buildaze',
    desc: 'Custom web application development: client portals, booking systems, dashboards and internal tools where every role sees what it needs. Fixed-scope quote.',
    ogTitle: 'Web Application Development — Buildaze',
    answer: {
      q: 'What is web application development?',
      a: 'Web application development is building software that runs in the browser and that people log in to, such as a client portal, booking system, dashboard or internal tool. Buildaze builds custom web apps with roles and permissions, connections to the tools you already use, and a clickable prototype first so you see it before it is built.',
      facts: [['Prototype', 'Before any code'], ['Roles', 'Each user sees their part'], ['6–16 wks', 'Typical build']],
    },
    guide: {
      title: <>{'Web apps, '}<span className="it">explained</span></>,
      lead: 'What custom web application development covers and when it beats off-the-shelf tools.',
      items: [
        ['Types of web apps we build', 'Client and partner portals, booking and scheduling systems, dashboards and reporting, quoting and ordering tools, membership areas and internal tools for operations. Each one is built around the roles that use it: admin, staff and customer.'],
        ['Custom web app or off-the-shelf software?', 'Off-the-shelf tools are cheaper when your process is standard. A custom web application pays off when the tool must match how you work, connect several systems, or when per-user licences get expensive. For back-office systems see [custom software](/services/development/custom-software).'],
        ['How much web app development costs', 'It depends on roles, screens, integrations and data. After a free call and a short mapping session you get a written scope and a fixed quote with milestones. Hourly support is available after launch.'],
        ['Web app development company: how we work', 'We start with a clickable prototype, then ship working releases every week. Apps are hosted in your own cloud account, with backups, monitoring and documentation. Need a mobile version too? See [app development](/services/development/app-development).'],
      ],
    },
    faq: [
      ['What is a web portal?', 'A web portal is a secure web app where customers, partners or staff log in to see their own information, such as orders, documents, invoices or bookings.'],
      ['Can a web app work on mobile?', 'Yes. Web apps are responsive and can be installed on phones as progressive web apps. If you need app-store features like push or offline mode, a native app may fit better.'],
      ['Can you build a dashboard on our existing data?', 'Yes. We connect to your database, spreadsheets or APIs and build dashboards with the numbers each role needs.'],
    ],
  },

  'app-development': {
    path: `${B}/app-development`,
    name: 'Mobile app development',
    title: 'Mobile App Development Company | iOS & Android | Buildaze',
    desc: 'Mobile app development company building iOS and Android apps with React Native, Flutter or native code. Designed, tested on real devices, published.',
    ogTitle: 'Mobile App Development Company — Buildaze',
    answer: {
      q: 'What does a mobile app development company do?',
      a: 'A mobile app development company designs, builds, tests and publishes apps for iPhone and Android. Buildaze builds cross-platform apps with React Native or Flutter, or native apps when you need deep device features, tests them on real devices, handles App Store and Google Play submission and supports them after launch.',
      facts: [['iOS + Android', 'One team'], ['React Native · Flutter', 'Or native'], ['Store launch', 'Submission included']],
    },
    guide: {
      title: <>{'App development, '}<span className="it">explained</span></>,
      lead: 'Choosing a platform, understanding cost and launching an app people keep.',
      items: [
        ['React Native, Flutter or native?', 'React Native and Flutter build iOS and Android apps from one codebase, which saves time and cost for most business apps. Native (Swift and Kotlin) is best when you rely on the newest device features, AR or heavy graphics. As a React Native and Flutter app development company we recommend the option that fits your app, not our habit.'],
        ['How much app development costs', 'It depends on screens, features, the back-end and integrations. After a free call and a short scoping phase you get a fixed quote and milestones for the first release. Ongoing updates can be fixed-scope or hourly.'],
        ['iOS and Android app development process', 'Scope, UX and [app design](/services/design/app-design), weekly builds you can install on your phone, testing on real devices, App Store and Google Play submission, then monitoring and updates. Many apps also need a [web app](/services/development/web-applications) or admin panel behind them, which we build too.'],
        ['Apps with AI features', 'Chat, smart search, document scanning and recommendations can run inside your app. See [AI integration](/services/ai-development/ai-integration).'],
      ],
    },
    faq: [
      ['How long does it take to build a mobile app?', 'A focused first release often takes 3–6 months, depending on features and the back-end. Your timeline is in the written scope.'],
      ['Do you publish the app to the App Store and Google Play?', 'Yes. We prepare listings and builds, handle review feedback and publish under your developer accounts.'],
      ['Can you take over an existing app?', 'Yes. We review the code, fix crashes and outdated libraries first, then continue with new features.'],
    ],
  },

  'ecommerce-development': {
    path: `${B}/ecommerce-development`,
    name: 'Ecommerce development',
    title: 'Ecommerce Development Company | Custom Stores | Buildaze',
    desc: 'Ecommerce development company building custom, headless and WooCommerce stores for B2B pricing, subscriptions and configurators, connected to your ERP.',
    ogTitle: 'Ecommerce Development Company — Buildaze',
    answer: {
      q: 'What is custom ecommerce development?',
      a: 'Custom ecommerce development is building an online store around how a business actually sells, beyond what a standard theme allows. Buildaze builds custom, headless and WooCommerce stores for B2B pricing, subscriptions, product configurators and marketplaces, with fast checkouts and live connections to stock, ERP and accounting systems.',
      facts: [['28 → 91', 'Mobile Lighthouse on a real rebuild'], ['B2B', 'Price lists and approvals'], ['ERP sync', 'Stock, orders, invoices']],
    },
    guide: {
      title: <>{'Ecommerce development, '}<span className="it">explained</span></>,
      lead: 'When a custom store makes sense, which platform to pick and what drives cost.',
      items: [
        ['Shopify, WooCommerce or custom?', 'Shopify suits most brands that want speed and reliability; our [Shopify agency](/shopify-growth-agency) builds and grows those stores. WooCommerce suits content-led stores on WordPress. Custom or headless ecommerce suits complex catalogues, B2B rules, configurators or marketplaces.'],
        ['B2B ecommerce development', 'Customer-specific price lists, quote requests, credit terms, order approvals, reorder lists and account hierarchies, all synced with your ERP. B2B stores are where custom development pays off most.'],
        ['Headless commerce development', 'A headless store uses a fast custom front end (often Next.js) on top of a commerce back end such as Shopify. It gives full design freedom and speed, at a higher build cost. See [Shopify headless](/shopify-growth-agency/headless).'],
        ['How much ecommerce website development costs', 'It depends on catalogue size, integrations and custom features such as B2B pricing or configurators. After a free call and a short discovery phase you get a fixed-scope quote and milestones. Design is covered by our [website design](/services/design/website-design) team and growth by [ecommerce marketing](/services/digital-marketing/ecommerce-growth-marketing).'],
      ],
    },
    faq: [
      ['Can you migrate our store without losing SEO?', 'Yes. We migrate products, customers and orders, map every URL with redirects and check rankings after launch.'],
      ['Do you build WooCommerce stores?', 'Yes, with lean custom themes so they stay fast, and integrations to your stock, shipping and accounting tools.'],
      ['Can you add AI search or recommendations?', 'Yes. Our AI for ecommerce team adds AI product search, recommendations and shopping assistants to custom and WooCommerce stores.'],
    ],
  },

  'custom-software': {
    path: `${B}/custom-software`,
    name: 'Custom software development',
    title: 'Custom Software Development Company & Services | Buildaze',
    desc: 'Custom software development company building internal tools, workflow systems, CRMs and ERP modules around how your team works. Fixed quote per module.',
    ogTitle: 'Custom Software Development Company — Buildaze',
    answer: {
      q: 'What is custom software development?',
      a: 'Custom software development is designing and building software for one organisation’s specific processes instead of buying a general tool. Buildaze builds internal tools, workflow systems, CRMs and ERP modules that replace spreadsheets and copy-paste, run alongside your old process during the switch and are quoted as fixed-price modules.',
      facts: [['Per module', 'Fixed quote'], ['Side by side', 'Runs with old process'], ['You own it', 'Code and data']],
    },
    guide: {
      title: <>{'Custom software, '}<span className="it">explained</span></>,
      lead: 'When bespoke software beats off-the-shelf, what it costs and how to switch safely.',
      items: [
        ['Custom software vs off-the-shelf', 'Off-the-shelf software is cheaper to start and fine for standard processes. Custom software wins when your process is your advantage, when you are paying for many tools that do not talk to each other, or when per-user fees keep growing. We will tell you honestly which is better.'],
        ['What we build', 'Internal tools and admin panels, job and workflow management, custom CRM development, ERP software development for specific modules (orders, stock, production, invoicing), reporting and integrations between existing systems. AI can read documents and automate steps; see [AI workflow automation](/services/ai-development/ai-workflow-automation).'],
        ['How much custom software development costs', 'It depends on the number of workflows, users and integrations. We start with a short mapping phase, then give a fixed quote per module, so you can start small and add more. Hourly work is available for later changes.'],
        ['Enterprise software development', 'For larger organisations we add single sign-on, audit logs, role-based access, data residency and integration with existing enterprise systems, plus documentation your IT team can maintain. Customer-facing tools are often [web applications](/services/development/web-applications).'],
        ['Switching without disruption', 'New modules run alongside the old spreadsheets or tools until the team trusts them. Data is migrated and checked, and people are trained before the old way is switched off.'],
      ],
    },
    faq: [
      ['What is bespoke software?', 'Bespoke software is another name for custom software: built for one business and its processes rather than sold to everyone.'],
      ['Can custom software connect to our existing tools?', 'Yes. We connect through APIs to accounting, CRM, ecommerce, email and spreadsheet tools, so data is entered once.'],
      ['Who maintains the software after launch?', 'We can, through a monthly or hourly plan, or your own team can, using the documentation and code we hand over.'],
    ],
  },
};
