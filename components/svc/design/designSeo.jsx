// SEO, AEO and GEO content for the Design category (hub + six design services).
// Same model as Development and Marketing: metadata, Service/WebPage/Breadcrumb/FAQ
// JSON-LD, a quick answer strip, a long-form guide with internal links and extra FAQs.
// Rules: no prices, no invented numbers or claims. Facts used: design since 2019,
// 500+ projects since 2019 (design and Shopify are the largest share), design delivered
// with sister studio WERK.studio. Pricing = quoted to scope, fixed scope preferred,
// hourly available. Links in text use [text](/url).

const B = '/services/design';

export const DESIGN_SEO = {
  hub: {
    path: B,
    name: 'Design services',
    title: 'Design Agency: Web, UI/UX, App & Brand Design | Buildaze',
    desc: 'Design agency for website design, UI/UX, app design, branding, graphic design and illustration. Designed to be built, with a fixed quote after a free call.',
    ogTitle: 'Design Agency — Website, UI/UX, App & Brand Design | Buildaze',
    answer: {
      q: 'What does a design agency do?',
      a: 'A design agency plans and designs how a business looks and works: websites, product and app screens, brand identity, marketing graphics and illustration. Buildaze has done design since 2019, together with our sister studio WERK.studio, and because our own team builds what we design, every file is ready for development.',
      facts: [['Since 2019', 'Design is where we started'], ['6', 'Design services, one team'], ['Built to build', 'Designs ready for development']],
    },
    guide: {
      title: <>{'Design services, '}<span className="it">explained</span></>,
      lead: 'What buyers ask before they hire a design agency, answered plainly.',
      items: [
        ['Which design service do you need?', 'Want more enquiries from your site? Start with [website design](/services/design/website-design). Users get stuck in your product? [UI/UX design](/services/design/ui-ux-design). Launching an app? [App design](/services/design/app-design). New name, or a look that no longer fits? [Branding](/services/design/branding). Need ads, social posts or decks every month? [Graphic design](/services/design/graphic-design). Want artwork nobody else has? [Illustration](/services/design/illustration).'],
        ['How much design services cost', 'Cost depends on the number of screens or page templates, how much research is needed, the number of review rounds and what you need delivered. There is no honest price without a scope. After a free call we write one and quote it as a fixed scope, which is our preferred way to work. Hourly work is available for small jobs and ongoing design support.'],
        ['How long design takes', 'A landing page can take one to two weeks, a marketing website four to six weeks, an app or product design six to ten weeks, and a brand identity four to eight weeks. Your exact timeline is in the written scope, with review rounds agreed up front.'],
        ['How to choose a design agency', 'Ask who will actually design your project, how many review rounds are included, which files you will own at the end, and whether the designs have been checked by developers. Ask for real work, not mockups. Buildaze answers each of these in writing before you sign.'],
        ['Design that is ready to build', 'Many design projects stall at handover. Our [development team](/services/development) builds websites, web apps and mobile apps, and our [Shopify agency](/shopify-growth-agency) builds stores, so layouts, components and states are designed the way they will be coded. [Digital marketing](/services/digital-marketing) then brings people to the finished site.'],
      ],
    },
    faq: [
      ['Do you work with startups and small businesses?', 'Yes. Many projects start small, such as one landing page, a logo or a first set of app screens, and grow from there. You get the same team and the same process at every size.'],
      ['Who is WERK.studio?', 'WERK.studio is our sister design studio. Their designers work on Buildaze design projects, while Buildaze leads the project end to end: scope, timeline, feedback, quality and the handover to build.'],
      ['Which design tools do you use?', 'Mainly Figma for interface, web and app design, with Adobe tools for brand, print and illustration work. You get the source files at the end.'],
    ],
  },

  'website-design': {
    path: `${B}/website-design`,
    name: 'Website design services',
    title: 'Website Design Services That Convert | Buildaze',
    desc: 'Website design services for marketing sites, landing pages and redesigns: clear structure, mobile first and SEO-ready. Free call and a fixed quote.',
    ogTitle: 'Website Design Services — Buildaze',
    answer: {
      q: 'What are website design services?',
      a: 'Website design services plan and design the pages of a website: structure, layout, copy hierarchy, visuals and mobile views. Buildaze designs marketing websites, landing pages and redesigns around one clear next step, with SEO structure and mobile layouts from the start, ready for our developers or yours to build.',
      facts: [['Mobile first', 'Every layout'], ['SEO-ready', 'Headings, structure, speed'], ['4–6 weeks', 'Typical marketing site']],
    },
    guide: {
      title: <>{'Website design, '}<span className="it">explained</span></>,
      lead: 'The questions people ask before a new website or a redesign.',
      items: [
        ['What makes a website design convert?', 'One clear promise at the top, one primary action repeated where people are ready, proof near the decision and short forms. Most visitors arrive on a phone, so we design mobile layouts first. If you want to test what works after launch, see [conversion rate optimization](/services/digital-marketing/conversion-rate-optimization).'],
        ['Website design vs web development', 'Design decides what each page says, how it looks and how people move through it. [Web development](/services/development/web-development) turns that into a fast, editable website on WordPress, Webflow, Next.js or [Shopify](/shopify-growth-agency). Buildaze does both, so nothing gets lost at handover.'],
        ['Will a redesign hurt my Google rankings?', 'Not if it is planned. We keep pages and content that already rank, map any URL changes to redirects and design every template with clean heading structure. Our [SEO team](/services/digital-marketing/seo) can check the plan before launch.'],
        ['How website design is priced', 'Cost depends on the number of unique page templates, how much content needs structuring and the number of review rounds. After a free call you get a written scope and a fixed quote. Hourly work is available for small changes.'],
      ],
    },
    faq: [
      ['How long does a website design take?', 'A landing page usually takes one to two weeks and a marketing website four to six weeks, including review rounds. The exact timeline is in your written scope.'],
      ['Do you design landing pages for ads?', 'Yes. We design single-goal landing pages for Google, Meta and LinkedIn campaigns, without menus that pull people away, and can hand them to our Google Ads team.'],
    ],
  },

  'ui-ux-design': {
    path: `${B}/ui-ux-design`,
    name: 'UI/UX design services',
    title: 'UI/UX Design Services & UX Audits | Buildaze',
    desc: 'UI/UX design services: UX audits, user research, user flows, wireframes, prototypes and design systems for SaaS, web apps and products. Fixed quote.',
    ogTitle: 'UI/UX Design Services — Buildaze',
    answer: {
      q: 'What are UI/UX design services?',
      a: 'UI/UX design services improve how a digital product works (UX) and how it looks (UI). Buildaze runs UX audits and research, maps user flows, builds wireframes and clickable prototypes, and designs interfaces and design systems for SaaS products, web apps and websites, so friction is removed before anything is built.',
      facts: [['UX audit', 'A clear first step'], ['Prototypes', 'Tested before code'], ['Design system', 'Consistent screens']],
    },
    guide: {
      title: <>{'UI/UX design, '}<span className="it">explained</span></>,
      lead: 'What product teams ask before they hire a UI/UX design agency.',
      items: [
        ['What is the difference between UI and UX?', 'UX (user experience) is how the product works: the steps, the order of information and how easy it is to finish a task. UI (user interface) is what people see: layout, type, colour and components. Good products need both, designed together.'],
        ['When should you start with a UX audit?', 'When people sign up but do not activate, abandon a form or ask support the same questions. An audit reviews the key journeys, ranks the problems by impact and gives you a fix list. It is the fastest way to know where design will pay back.'],
        ['UI/UX for SaaS and web apps', 'For [SaaS products](/services/development/saas-development) and [web applications](/services/development/web-applications) we design onboarding, dashboards, settings and empty states, then build a component library your developers can reuse. For new ideas, we can design and build an [MVP](/services/development/mvp-development).'],
        ['How UI/UX design is priced', 'Cost depends on the number of journeys and screens, how much research you need and whether you need a design system. After a free call you get a fixed quote with the scope written down. Hourly design support is available after launch.'],
      ],
    },
    faq: [
      ['Do you do user research?', 'Yes. Depending on scope we run stakeholder interviews, user interviews, analytics reviews and usability tests on prototypes, and turn the findings into clear design decisions.'],
      ['Will developers be able to build your designs?', 'Yes. Our own developers build what we design, so every screen comes with components, states, spacing rules and a Figma handover that matches how it will be coded.'],
    ],
  },

  'app-design': {
    path: `${B}/app-design`,
    name: 'App design services',
    title: 'Mobile App Design Services: iOS & Android | Buildaze',
    desc: 'Mobile app design for iOS, Android and cross-platform apps: user flows, UI design, prototypes and handover your developers can build from. Fixed quote.',
    ogTitle: 'Mobile App Design Services — Buildaze',
    answer: {
      q: 'What do mobile app design services include?',
      a: 'Mobile app design services cover the user flows, screens and interactions of an app. Buildaze designs iOS, Android and cross-platform apps: onboarding, core journeys, payments, notifications and empty states, following Apple and Google guidelines, with a clickable prototype and a developer-ready handover.',
      facts: [['iOS + Android', 'Platform guidelines'], ['Prototype', 'Test before you build'], ['Handover', 'Ready for developers']],
    },
    guide: {
      title: <>{'App design, '}<span className="it">explained</span></>,
      lead: 'What founders and product teams ask before an app design project.',
      items: [
        ['Native iOS and Android, or one cross-platform design?', 'Most apps share one design that respects each platform’s patterns, such as navigation, back gestures and system sheets. We design for both from the start, and our [app development](/services/development/app-development) team builds with React Native, Flutter or native code.'],
        ['Which screens matter most?', 'Onboarding, the first useful action, payments and the screens people return to daily. We design those first and test them in a prototype, then design settings, profiles and edge cases.'],
        ['App design for an MVP', 'If you are testing an idea, we design the smallest set of screens that proves it, then build it as an [MVP](/services/development/mvp-development). You can add features once real users show what they need.'],
        ['How app design is priced', 'Cost depends on the number of screens and flows, platforms and how much research you need. After a free call you get a fixed quote with a written scope. Hourly design support is available for ongoing updates.'],
      ],
    },
    faq: [
      ['Can you redesign an existing app?', 'Yes. We start with a review of your current app and reviews in the app stores, fix the journeys that lose people, then refresh the interface without confusing existing users.'],
      ['Do you design app store screenshots?', 'Yes. App store screenshots and preview graphics can be added to the scope, designed to explain the app at a glance.'],
    ],
  },

  branding: {
    path: `${B}/branding`,
    name: 'Branding services',
    title: 'Branding Agency: Brand Identity & Logo Design | Buildaze',
    desc: 'Branding services: brand strategy, logo design, colour, typography, tone of voice and brand guidelines that keep every channel consistent. Fixed quote.',
    ogTitle: 'Branding Agency — Brand Identity & Logo Design | Buildaze',
    answer: {
      q: 'What do branding services include?',
      a: 'Branding services define how a business is recognised: positioning, name support, logo, colour, typography, imagery and tone of voice, written into brand guidelines. Buildaze creates brand identities for new and growing businesses and applies them to the website, social templates and pitch decks so the brand works from day one.',
      facts: [['Strategy first', 'Then the visuals'], ['Guidelines', 'Rules your team can follow'], ['Applied', 'Web, social, decks']],
    },
    guide: {
      title: <>{'Branding, '}<span className="it">explained</span></>,
      lead: 'What businesses ask before they hire a branding agency.',
      items: [
        ['Brand identity vs logo', 'A logo is one mark. A brand identity is the full system: logo suite, colours, type, imagery, icons and voice, with rules for using them. Without the system, a logo alone looks different on every channel.'],
        ['When is it time to rebrand?', 'When the business has outgrown how it looks, when you move upmarket, merge or add services, or when your materials all look different. A refresh keeps what people recognise; a rebrand starts again.'],
        ['Putting the brand to work', 'A brand only matters where customers see it. We apply it to your [website design](/services/design/website-design), [graphic design](/services/design/graphic-design) templates for social and ads, and [illustration](/services/design/illustration) if you want artwork of your own.'],
        ['How branding is priced', 'Cost depends on how much strategy work is needed, the number of logo routes, the size of the guidelines and which items you want applied. After a free call you get a fixed quote and a written scope.'],
      ],
    },
    faq: [
      ['How long does a brand identity take?', 'Usually four to eight weeks, from strategy and first logo routes to final guidelines. The timeline and review rounds are in your written scope.'],
      ['Do I own the logo and brand files?', 'Yes. You receive the source files and full rights to the final brand identity once the project is paid.'],
    ],
  },

  'graphic-design': {
    path: `${B}/graphic-design`,
    name: 'Graphic design services',
    title: 'Graphic Design Services: Social, Ads, Decks & Print | Buildaze',
    desc: 'Graphic design services for social media, ads, pitch decks, presentations and print, on brand and sized for every channel. Per project or monthly.',
    ogTitle: 'Graphic Design Services — Buildaze',
    answer: {
      q: 'What are graphic design services?',
      a: 'Graphic design services create the visuals a business uses every week: social media posts, ad creatives, pitch decks, presentations, email graphics, print and packaging. Buildaze designs them on brand and sized for every channel, as a single project or as monthly design support with a set amount of work.',
      facts: [['On brand', 'Every asset'], ['Every size', 'Channel-ready files'], ['Monthly', 'Or per project']],
    },
    guide: {
      title: <>{'Graphic design, '}<span className="it">explained</span></>,
      lead: 'What marketing teams ask before they hire graphic design support.',
      items: [
        ['Per project or monthly design support?', 'One-off needs, such as a pitch deck or a launch campaign, are quoted as a fixed project. If you need ads, social posts and emails every week, monthly support is usually simpler: an agreed amount of design time and a steady turnaround.'],
        ['Ad creatives that perform', 'Ad graphics are designed in sets so they can be tested. Our [Meta ads](/services/digital-marketing/meta-ads), [Google Ads](/services/digital-marketing/google-ads) and [TikTok ads](/services/digital-marketing/tiktok-ads) teams use the results to decide which designs to scale.'],
        ['Keeping everything on brand', 'If you have brand guidelines we follow them. If you do not, we can create a light set of templates and rules, or a full [brand identity](/services/design/branding), so every asset looks like it comes from the same company.'],
        ['How graphic design is priced', 'One-off projects get a fixed quote after a free call. Ongoing design is available as monthly scope or hourly, whichever fits your volume.'],
      ],
    },
    faq: [
      ['Which files do I receive?', 'Final files in the formats each channel needs, such as PNG, JPG, PDF and MP4, plus the editable source files.'],
      ['Do you design social media templates our team can edit?', 'Yes. We can design editable templates in Figma or Canva so your team can create new posts that stay on brand.'],
    ],
  },

  illustration: {
    path: `${B}/illustration`,
    name: 'Custom illustration services',
    title: 'Custom Illustration Services for Brands & Web | Buildaze',
    desc: 'Custom illustration services: brand artwork, website and app illustrations, icon sets and characters, drawn for you with full usage rights.',
    ogTitle: 'Custom Illustration Services — Buildaze',
    answer: {
      q: 'What are custom illustration services?',
      a: 'Custom illustration services create original artwork for one business: brand illustrations, website and app graphics, icon sets, characters and editorial images. Buildaze draws them in a style that fits your brand and hands over the source files with usage rights, so nobody else can use the same images.',
      facts: [['Original', 'No stock art'], ['Icon sets', 'Consistent style'], ['Rights', 'Yours to use']],
    },
    guide: {
      title: <>{'Illustration, '}<span className="it">explained</span></>,
      lead: 'What brands ask before they commission custom illustration.',
      items: [
        ['Why custom illustration instead of stock?', 'Stock images are used by many companies and rarely explain your product. Custom illustration shows exactly what you need, in one consistent style, and makes your [brand](/services/design/branding) easier to recognise.'],
        ['Where illustration works best', 'Website heroes and empty states, onboarding screens in [apps](/services/design/app-design), feature explainers, social posts, packaging and presentations. We plan the set together so the style works everywhere it is used.'],
        ['Icon sets and characters', 'Icon sets are drawn on one grid with matching stroke and detail, so they stay clear at small sizes. Characters come with a few poses and expressions you can reuse in [graphic design](/services/design/graphic-design) and marketing.'],
        ['How illustration is priced', 'Cost depends on the number of pieces, their detail and where they will be used. After a free call you get a fixed quote and a written scope.'],
      ],
    },
    faq: [
      ['Can illustrations be animated?', 'Yes. Illustrations can be prepared for simple web and app animation, such as Lottie files, when that is part of the scope.'],
      ['Do I own the illustrations?', 'Yes. You receive the source files and the rights to use the final artwork for your business once the project is paid.'],
    ],
  },
};
