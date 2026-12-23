// SEO, AEO and GEO content for the Digital Marketing category.
// Keywords from Semrush (US, Dec 2026); see keyword-research/semrush-us-marketing-2026-12-13.tsv.
// Rules: no prices, no invented numbers, case studies or guarantees. Pricing is
// quoted to scope (fixed scope preferred, hourly available); media spend is separate.
// Links in text use [text](/url).

const B = '/services/digital-marketing';
const H = (a, b) => <>{a}<span className="it">{b}</span></>;

export const MKT_SEO = {
  hub: {
    path: B,
    name: 'Digital marketing services',
    title: 'Digital Marketing Agency & Services | Buildaze',
    desc: 'Digital marketing agency for SEO, AI search, Google, Meta, LinkedIn and TikTok ads, email, CRO and analytics. One plan, one budget, plain reports.',
    ogTitle: 'Digital Marketing Agency — Buildaze',
    answer: {
      q: 'What does a digital marketing agency do?',
      a: 'A digital marketing agency plans and runs the online channels that bring you customers: SEO, paid ads, social media, email and conversion work. Buildaze plans those channels as one budget aimed at leads and sales, fixes tracking first, and reports every month in plain language against your own starting numbers.',
      facts: [['13', 'Marketing services, one team'], ['Tracking first', 'Before any spend'], ['Your accounts', 'Ads, analytics, data']],
    },
    guide: {
      title: H('Digital marketing, ', 'explained'),
      lead: 'What buyers ask before they hire a digital marketing company.',
      items: [
        ['Which digital marketing services do you need?', 'Want free traffic from Google? Start with [SEO](/services/digital-marketing/seo) or [local SEO](/services/digital-marketing/local-seo). Want to appear in ChatGPT and AI Overviews? [AI SEO](/services/digital-marketing/ai-search-optimization). Want buyers now? [Google Ads](/services/digital-marketing/google-ads) or [Facebook and Instagram ads](/services/digital-marketing/meta-ads). Selling B2B? [LinkedIn Ads](/services/digital-marketing/linkedin-ads). Have traffic but few leads? [Conversion rate optimization](/services/digital-marketing/conversion-rate-optimization).'],
        ['How digital marketing is priced', 'Fees depend on the channels, the amount of creative and content, and how much tracking work is needed. We quote a fixed monthly or project scope after a free call, which is our preferred way to work; hourly help is available for smaller jobs. Media spend is always separate and paid straight to Google, Meta and the other platforms.'],
        ['Full-service agency or specialists?', 'Specialists go deep on one channel but often blame each other when results stall. A full-service digital marketing agency plans every channel together. We combine both: channel specialists, one plan, one report, and in-house [design](/services/design) and [development](/services/development) for landing pages and site fixes.'],
        ['How to choose a digital marketing company', 'Ask who owns the ad and analytics accounts, how results are tracked, what the report shows, and whether anyone promises rankings or ROAS (a warning sign). Ask for real examples, and check reviews on independent sites. We answer each of these in writing before you sign.'],
        ['Digital marketing for small businesses', 'Smaller budgets work best on two or three channels, not ten. For local firms that is often local SEO plus Google Ads; for online stores, Meta Ads plus [email and SMS](/services/digital-marketing/email-sms-marketing). For Shopify brands, our [Shopify agency](/shopify-growth-agency) covers the store side too.'],
      ],
    },
    faq: [
      ['What is the difference between a digital marketing agency and an online marketing agency?', 'They mean the same thing. Both plan and run online channels such as SEO, paid ads, social media and email. Some focus on one channel; Buildaze plans them all as one budget.'],
      ['Do you work with small businesses?', 'Yes. We start with the two or three channels most likely to pay back, keep the plan realistic for your budget and add channels only when the first ones work.'],
      ['Can you also build our website and landing pages?', 'Yes. Our design and development teams build landing pages, fix speed and set up tracking, so marketing is not held back by the site.'],
    ],
  },

  seo: {
    path: `${B}/seo`,
    name: 'SEO services',
    title: 'SEO Agency & SEO Services | Technical SEO | Buildaze',
    desc: 'SEO agency offering technical SEO, keyword-to-page mapping, on-page fixes and content, implemented by our own developers. Measured in enquiries.',
    ogTitle: 'SEO Agency & SEO Services — Buildaze',
    answer: {
      q: 'What do SEO services include?',
      a: 'SEO services improve how often your site appears in Google for searches your buyers make. Buildaze runs a technical SEO audit, maps every important keyword to one page, fixes titles, content, internal links and schema, has our developers fix speed and indexing, and plans content, reported in Search Console clicks and enquiries.',
      facts: [['Audit first', 'Ranked fix list'], ['Devs in-house', 'Fixes actually shipped'], ['3–6 months', 'Typical time to build']],
    },
    guide: {
      title: H('SEO services, ', 'explained'),
      lead: 'What to know before hiring an SEO company or SEO consultant.',
      items: [
        ['SEO agency, SEO company or SEO consultant?', 'An SEO consultant advises; your team does the work. An SEO agency or company does the work for you. We do both: we write the plan and our developers and writers implement it, so the audit does not sit in a drawer.'],
        ['What technical SEO services cover', 'Crawling and indexing, site structure, redirects, Core Web Vitals, mobile issues, duplicate pages and structured data. These are the foundation: content cannot rank if Google cannot crawl and trust the page. If your site needs a rebuild, our [web development](/services/development/web-development) team handles it.'],
        ['How SEO is priced', 'By the size of the site, the competition and how much content and development work is needed. We quote a fixed audit or a fixed monthly scope; hourly consulting is available. We never sell link packages by the hundred.'],
        ['SEO for small businesses', 'Start with the pages closest to a sale, your service and product pages, and with [local SEO](/services/digital-marketing/local-seo) if you serve an area. Add [content](/services/digital-marketing/content-strategy) once those pages are strong.'],
        ['SEO and AI search', 'Google AI Overviews and ChatGPT lean on the same trusted, well-structured pages. Good SEO is the base of [AI search optimization](/services/digital-marketing/ai-search-optimization), and we plan both together. Shopify stores can also use our dedicated [Shopify SEO](/shopify-growth-agency/seo) service.'],
      ],
    },
    faq: [
      ['What does an SEO agency do each month?', 'Fixes technical issues, improves existing pages, publishes new pages from the keyword map, earns mentions and links where they help, and reports clicks, rankings and enquiries against your baseline.'],
      ['Is SEO worth it for a small business?', 'Usually, if people search for what you sell. Organic traffic keeps coming without paying per click, though it takes months to build, so many small firms pair it with Google Ads at the start.'],
      ['What is technical SEO?', 'The behind-the-scenes work that helps search engines crawl, understand and trust your site: speed, indexing, structure, redirects and structured data.'],
    ],
  },

  'local-seo': {
    path: `${B}/local-seo`,
    name: 'Local SEO services',
    title: 'Local SEO Services & Local SEO Agency | Buildaze',
    desc: 'Local SEO services: Google Business Profile optimization, reviews, citations and location pages to win the map pack and near me searches. Real reviews only.',
    ogTitle: 'Local SEO Services — Buildaze',
    answer: {
      q: 'What are local SEO services?',
      a: 'Local SEO services help a business appear in Google Maps, the local map pack and “near me” searches in the areas it serves. Buildaze optimizes your Google Business Profile, fixes your business details across directories, builds location pages, helps you ask real customers for reviews, and reports calls, direction requests and bookings.',
      facts: [['Map pack', 'Top 3 local results'], ['Real reviews', 'Never fake'], ['Multi-location', 'One plan, one report']],
    },
    guide: {
      title: H('Local SEO, ', 'explained'),
      lead: 'How a local SEO company gets you into the map pack, honestly.',
      items: [
        ['Google Business Profile optimization', 'The right primary category, accurate services, hours and service area, regular photos and posts, and answers to common questions. This is the single biggest lever for Google Maps SEO, and it costs nothing but time.'],
        ['Reviews that follow Google’s rules', 'We set up a simple way to ask happy customers for a review at the right moment, and help you reply to every one. We never buy, write or gate reviews, because that can get a profile suspended.'],
        ['Citations and consistent details', 'Your name, phone and website must match on every directory and map. Mismatched details make Google less sure about you. We audit and fix them.'],
        ['Location pages on your website', 'Each area or branch gets a useful page with real details, not copy-and-paste city swaps. Our [SEO team](/services/digital-marketing/seo) and [web developers](/services/development/web-development) build them properly.'],
        ['Local SEO plus local ads', 'Local SEO builds over months. To get calls sooner, many local businesses add [Google Ads](/services/digital-marketing/google-ads) with location targeting, tracked with proper [call and form tracking](/services/digital-marketing/web-analytics-data-tracking).'],
      ],
    },
    faq: [
      ['What is a local SEO agency?', 'A team that helps businesses rank in Google Maps and local searches by improving their Google Business Profile, reviews, directory listings and location pages.'],
      ['How do I rank higher on Google Maps?', 'Choose the right category, complete every profile field, keep details consistent across the web, earn steady real reviews, post updates and have a strong website page for that location.'],
      ['Do I need a physical address for local SEO?', 'No. Service-area businesses can hide their address and still rank across the areas they cover, as long as the profile follows Google’s guidelines.'],
    ],
  },

  'ai-search-optimization': {
    path: `${B}/ai-search-optimization`,
    name: 'AI search optimization (AI SEO, GEO and AEO)',
    title: 'AI SEO Services: GEO & Answer Engine Optimization | Buildaze',
    desc: 'AI SEO services: generative engine optimization (GEO) and answer engine optimization (AEO) so ChatGPT, Gemini, Perplexity and AI Overviews cite you.',
    ogTitle: 'AI SEO, GEO & AEO Services — Buildaze',
    answer: {
      q: 'What is AI search optimization?',
      a: 'AI search optimization, also called AI SEO, GEO or AEO, makes your brand easy for ChatGPT, Gemini, Perplexity and Google AI Overviews to understand, trust and mention. Buildaze audits which buyer prompts mention you, cleans up your brand facts, writes answer-ready pages, earns mentions on trusted sites and tracks results prompt by prompt.',
      facts: [['5 AI tools', 'Tracked monthly'], ['Prompt-level', 'Share of mentions'], ['Built on SEO', 'No tricks']],
    },
    guide: {
      title: H('AI SEO, GEO and AEO, ', 'explained'),
      lead: 'Plain answers on generative and answer engine optimization.',
      items: [
        ['GEO vs AEO vs AI SEO', 'Generative engine optimization (GEO) targets AI tools that write answers, like ChatGPT and Gemini. Answer engine optimization (AEO) targets direct answers, like featured snippets, voice and AI Overviews. AI SEO is the umbrella term. In practice the work overlaps: clear facts, structured pages and trusted mentions.'],
        ['How AI tools choose which brands to mention', 'They lean on pages and sites that search engines already trust: reviews, comparison lists, directories, forums and well-structured brand pages. That is why AI search optimization builds on [SEO](/services/digital-marketing/seo) and [content strategy](/services/digital-marketing/content-strategy), not on hacks.'],
        ['What an AI SEO agency actually does', 'Tests the questions your buyers ask AI tools, records who gets named, fixes inconsistent brand information, adds structured data and an llms.txt file, writes pages AI can quote, and earns mentions on the sites those tools cite.'],
        ['LLM SEO and ChatGPT SEO', 'There is no special ChatGPT ranking setting. ChatGPT search and other LLMs pull from the web, so being crawlable, clear and mentioned by trusted sources is what moves the needle. We also make sure AI crawlers are allowed on your site.'],
        ['AI search for online stores and AI products', 'Stores need clear product data and reviews that shopping answers can use; see [AI for ecommerce](/services/ai-development/ai-for-ecommerce). If you want AI features inside your own product, our [AI development](/services/ai-development) team builds them.'],
      ],
    },
    faq: [
      ['What is generative engine optimization (GEO)?', 'GEO is the practice of making your brand and content easy for generative AI tools such as ChatGPT, Gemini and Perplexity to find, trust and cite in their answers.'],
      ['What is answer engine optimization (AEO)?', 'AEO structures your content so search and AI tools can lift a direct answer from it, for featured snippets, voice answers and AI Overviews.'],
      ['How do you get your brand mentioned by ChatGPT?', 'Make your brand facts clear and consistent, publish pages that answer buyer questions directly, allow AI crawlers, and earn mentions on reviews, lists and sites AI tools already trust.'],
    ],
  },

  'content-strategy': {
    path: `${B}/content-strategy`,
    name: 'Content marketing and content strategy services',
    title: 'Content Marketing Services & Content Strategy | Buildaze',
    desc: 'Content marketing services: content strategy, topic clusters, briefs and SEO content writing by people, planned around sales and built for search and AI.',
    ogTitle: 'Content Marketing & Content Strategy — Buildaze',
    answer: {
      q: 'What do content marketing services include?',
      a: 'Content marketing services plan, write and publish content that brings buyers. Buildaze starts with a content strategy built from real searches and sales questions, plans topic clusters, writes detailed briefs, produces SEO content written and edited by people, refreshes old pages, and measures each piece by the leads it helps create.',
      facts: [['Bottom-up', 'Sales pages first'], ['Human-written', 'AI for research only'], ['Clusters', 'One job per page']],
    },
    guide: {
      title: H('Content marketing, ', 'explained'),
      lead: 'What a content strategy agency does and how to judge the work.',
      items: [
        ['Content strategy vs content marketing', 'Content strategy decides what to publish, for whom, in what order and why. Content marketing is the ongoing work of creating and promoting it. Without a strategy, content turns into random blog posts that nobody reads.'],
        ['SEO content writing services', 'Every brief starts from a real search, the intent behind it and what already ranks. Writers then add expertise from interviews with your team, so the page is more useful than what is out there. Our [SEO team](/services/digital-marketing/seo) handles the technical side.'],
        ['Content that AI tools quote', 'Clear definitions, direct answers, comparison tables and FAQs help both Google and AI tools use your content. This is how content feeds [AI search optimization](/services/digital-marketing/ai-search-optimization).'],
        ['How content is priced', 'By the number and depth of pieces, research and interviews, design and promotion. We quote a fixed monthly scope after planning the first quarter; one-off strategy projects are also available.'],
        ['Getting content seen', 'Publishing is half the job. We repurpose content for [social media](/services/digital-marketing/social-media-marketing), [email](/services/digital-marketing/email-sms-marketing) and [LinkedIn](/services/digital-marketing/linkedin-ads), and link it into your service pages.'],
      ],
    },
    faq: [
      ['What does a content marketing agency do?', 'It plans which content to create, writes and designs it, publishes and promotes it, and measures how it brings traffic, leads and sales.'],
      ['How often should we publish content?', 'Consistency matters more than volume. A few strong, well-planned pieces a month usually beat daily thin posts. Your plan sets a realistic pace.'],
      ['Do you write content for B2B and SaaS companies?', 'Yes. B2B and SaaS content often focuses on comparison pages, use cases and expert guides that support a longer sales cycle.'],
    ],
  },

  'google-ads': {
    path: `${B}/google-ads`,
    name: 'Google Ads and PPC management',
    title: 'PPC Agency & Google Ads Management Services | Buildaze',
    desc: 'PPC agency for Google Ads management: Search, Shopping and Performance Max with clean conversion tracking and weekly cuts to wasted spend. Your account.',
    ogTitle: 'PPC Agency & Google Ads Management — Buildaze',
    answer: {
      q: 'What does PPC management include?',
      a: 'PPC management is the setup and ongoing running of pay-per-click ads, mostly Google Ads. Buildaze fixes conversion tracking first, builds Search, Shopping and Performance Max campaigns around high-intent searches, reviews search terms and bids every week, tests ads and landing pages, and reports cost per lead or sale in plain language.',
      facts: [['Weekly', 'Search-term reviews'], ['Your account', 'Always in your name'], ['Spend separate', 'Paid to Google']],
    },
    guide: {
      title: H('Google Ads and PPC, ', 'explained'),
      lead: 'What to expect from a Google Ads agency or consultant.',
      items: [
        ['PPC agency vs Google Ads consultant', 'A consultant usually audits and advises; an agency runs the account day to day. We do both: a one-off audit if you have an in-house team, or full Google Ads management if you want it handled.'],
        ['Search, Shopping and Performance Max', 'Search ads catch people typing what you sell. Shopping ads show products with image and price. Performance Max runs across Search, YouTube, Display and Maps. Online stores often need all three; service businesses usually start with Search.'],
        ['How PPC management is priced', 'By the number of campaigns, platforms, creative needs and tracking work. You get a fixed monthly fee quoted to scope, and your ad spend goes straight to Google, never through us.'],
        ['Landing pages that make clicks pay', 'A cheaper click means little if the page does not convert. Our [CRO team](/services/digital-marketing/conversion-rate-optimization) and [web developers](/services/development/web-development) build fast, focused landing pages for each campaign.'],
        ['PPC for ecommerce', 'Shopping feeds, product titles and margins decide profit. We plan Google Shopping alongside [Meta Ads](/services/digital-marketing/meta-ads) and [ecommerce growth](/services/digital-marketing/ecommerce-growth-marketing), and Shopify stores can lean on our [Shopify agency](/shopify-growth-agency).'],
      ],
    },
    faq: [
      ['What does a Google Ads agency do?', 'Plans campaigns, researches keywords, writes ads, sets up conversion tracking, manages bids and budgets, removes wasted search terms, tests ads and landing pages, and reports results.'],
      ['Is Google Ads worth it for small businesses?', 'Often, when people search for what you sell and you can track leads or sales. Start with a tight set of high-intent keywords in your area and expand only what pays.'],
      ['What is the difference between PPC and SEO?', 'PPC buys clicks now and stops when spend stops. SEO earns free clicks over time. Many businesses use PPC for fast results while SEO builds.'],
    ],
  },

  'meta-ads': {
    path: `${B}/meta-ads`,
    name: 'Meta Ads (Facebook and Instagram ads) management',
    title: 'Facebook Ads Agency & Meta Ads Management | Buildaze',
    desc: 'Facebook ads agency for Meta ads management on Facebook and Instagram: creative testing, audiences, Conversions API tracking and honest monthly reports.',
    ogTitle: 'Facebook & Instagram Ads Agency — Buildaze',
    answer: {
      q: 'What does a Facebook ads agency do?',
      a: 'A Facebook ads agency plans, creates and manages ads on Facebook and Instagram through Meta Ads Manager. Buildaze sets up the pixel and Conversions API, builds audiences, produces and tests creative every week, moves budget to the ads that bring sales or leads, and reports results against your own baseline.',
      facts: [['Weekly', 'Creative tests'], ['Pixel + CAPI', 'Tracking you can trust'], ['FB + IG', 'One Meta plan']],
    },
    guide: {
      title: H('Facebook and Instagram ads, ', 'explained'),
      lead: 'What matters most in Meta ads today, and how we manage it.',
      items: [
        ['Creative is the targeting now', 'Meta’s system finds buyers largely from the ad itself. That is why steady creative testing, new hooks, formats and offers, matters more than audience tricks. Our [design team](/services/design/graphic-design) makes ads in-house.'],
        ['Tracking after privacy changes', 'Browser limits hide many conversions. We set up the Meta pixel with the Conversions API and check events against your store or CRM, so decisions rest on real numbers. See [analytics and tracking](/services/digital-marketing/web-analytics-data-tracking).'],
        ['Instagram ads and Facebook ads together', 'Both run from one Meta account. We plan placements, formats like Reels and Stories, and budgets as one, rather than separate Instagram and Facebook campaigns.'],
        ['How Meta ads management is priced', 'By the number of campaigns, markets and how much creative you need each month. You get a fixed fee quoted to scope; ad spend is paid directly to Meta.'],
        ['Meta ads for online stores', 'For ecommerce, Meta ads work best with strong product pages and follow-up [email and SMS](/services/digital-marketing/email-sms-marketing). We plan them together in [ecommerce growth marketing](/services/digital-marketing/ecommerce-growth-marketing). Testing short-form video too? Add [TikTok Ads](/services/digital-marketing/tiktok-ads).'],
      ],
    },
    faq: [
      ['Is Meta Ads the same as Facebook Ads?', 'Yes. Meta is the company behind Facebook and Instagram. Meta Ads Manager runs ads on Facebook, Instagram, Messenger and Audience Network.'],
      ['Are Facebook ads still worth it?', 'For many online stores and local businesses, yes, as long as tracking is set up well and creative is tested regularly.'],
      ['Do you create the ad creative?', 'Yes. Our designers and writers produce static, carousel and short video ads, and we test new versions every month.'],
    ],
  },

  'linkedin-ads': {
    path: `${B}/linkedin-ads`,
    name: 'LinkedIn Ads management',
    title: 'LinkedIn Ads Agency for B2B Lead Generation | Buildaze',
    desc: 'LinkedIn ads agency for B2B: reach decision-makers by job title, company and industry with lead gen forms and thought leader ads, synced to your CRM.',
    ogTitle: 'LinkedIn Ads Agency — Buildaze',
    answer: {
      q: 'What does a LinkedIn ads agency do?',
      a: 'A LinkedIn ads agency plans and runs paid campaigns that reach business buyers by job title, company, industry and seniority. Buildaze builds target account lists, creates lead gen form, document and thought leader ads, syncs leads to HubSpot or Salesforce, and reports qualified leads and pipeline rather than clicks.',
      facts: [['B2B', 'Decision-makers'], ['CRM sync', 'HubSpot, Salesforce'], ['Pipeline', 'Not cost per click']],
    },
    guide: {
      title: H('LinkedIn advertising, ', 'explained'),
      lead: 'When B2B LinkedIn ads make sense, and how to run them well.',
      items: [
        ['When LinkedIn ads are worth it', 'When one customer is worth a lot and your buyers are easy to define by role or company. Clicks cost more than on other platforms, so we judge LinkedIn on pipeline and deals, not cost per click.'],
        ['Ad formats that work for B2B', 'Lead gen forms reduce friction. Document ads share a useful guide in the feed. Thought leader ads promote your founder or expert’s own posts. Conversation ads offer clear next steps in the inbox.'],
        ['Account-based marketing on LinkedIn', 'Upload your target accounts, warm them up with useful content, then make an offer to the people who engaged. Sales sees every lead in the CRM with its campaign.'],
        ['How LinkedIn ads management is priced', 'By audience size, number of campaigns and how much content and creative you need. You get a fixed fee quoted to scope; ad spend is paid directly to LinkedIn.'],
        ['LinkedIn plus content and search', 'LinkedIn works best with strong [content](/services/digital-marketing/content-strategy) and [SEO](/services/digital-marketing/seo) behind it. SaaS companies often combine it with Google Ads and product work from our [SaaS development](/services/development/saas-development) team.'],
      ],
    },
    faq: [
      ['Are LinkedIn ads good for B2B lead generation?', 'Yes, when deals are valuable and buyers are easy to target by title or company. The precise targeting usually makes up for higher click costs.'],
      ['What is a LinkedIn thought leader ad?', 'An ad that promotes a post from a real person, such as your founder or an expert on your team, instead of the company page.'],
      ['How do you track LinkedIn leads to revenue?', 'We sync lead forms and website conversions to your CRM with campaign details, so you can see which ads created meetings and deals.'],
    ],
  },

  'tiktok-ads': {
    path: `${B}/tiktok-ads`,
    name: 'TikTok Ads management',
    title: 'TikTok Ads Agency & TikTok Marketing Agency | Buildaze',
    desc: 'TikTok ads agency: native short-form video ads, Spark Ads, creator content and TikTok Shop support, tested weekly and tracked with pixel and Events API.',
    ogTitle: 'TikTok Ads Agency — Buildaze',
    answer: {
      q: 'What does a TikTok ads agency do?',
      a: 'A TikTok ads agency plans, creates and manages paid video campaigns on TikTok. Buildaze writes hooks, produces or briefs native-looking short videos, runs Spark Ads with creator content, tests new creative every week, sets up the TikTok pixel and Events API, and reports sales or leads, not just views.',
      facts: [['3 seconds', 'To earn attention'], ['Weekly', 'New creative tests'], ['Pixel + API', 'Real conversions']],
    },
    guide: {
      title: H('TikTok advertising, ', 'explained'),
      lead: 'How TikTok ads differ from other platforms, and how to make them pay.',
      items: [
        ['Ads that look like TikTok', 'Polished TV-style ads get skipped. Ads that feel like real posts, with a strong hook, a person on camera and captions, usually perform better. We script and test many short variations.'],
        ['Spark Ads and creators', 'Spark Ads boost real posts from your account or a creator’s, keeping likes and comments. We brief creators, manage rights and turn the best organic posts into ads.'],
        ['Who TikTok ads suit', 'Consumer brands, apps and stores with products that are easy to show on video. It is often a strong channel for reaching younger buyers. B2B companies usually do better on [LinkedIn](/services/digital-marketing/linkedin-ads).'],
        ['How TikTok ads management is priced', 'By campaigns, markets and how much video you need each month. You get a fixed fee quoted to scope; ad spend is paid directly to TikTok.'],
        ['TikTok as part of the mix', 'TikTok creates demand; [Meta Ads](/services/digital-marketing/meta-ads), [Google Ads](/services/digital-marketing/google-ads) and [email](/services/digital-marketing/email-sms-marketing) often close the sale. We plan them together and track every channel in one report.'],
      ],
    },
    faq: [
      ['What is a TikTok marketing agency?', 'An agency that plans organic content, creator partnerships and paid ads on TikTok. Buildaze focuses on paid TikTok ads and the creative that feeds them.'],
      ['Are TikTok ads worth it for small brands?', 'They can be, if your product shows well on video and you can keep testing new creative. Start small, track properly and scale only what sells.'],
      ['What are TikTok Spark Ads?', 'Ads that use an existing organic post, from your account or a creator’s, so engagement and the creator’s voice stay with the ad.'],
    ],
  },

  'social-media-marketing': {
    path: `${B}/social-media-marketing`,
    name: 'Social media marketing services',
    title: 'Social Media Marketing & Management Services | Buildaze',
    desc: 'Social media marketing services: strategy, content calendars, design, posting and community management on the right channels, measured beyond likes.',
    ogTitle: 'Social Media Marketing Services — Buildaze',
    answer: {
      q: 'What do social media marketing services include?',
      a: 'Social media marketing services plan, create and publish content for your brand on platforms like Instagram, LinkedIn, Facebook and TikTok. Buildaze sets a channel strategy, builds a monthly content calendar, designs posts and short videos in-house, schedules and posts, replies to your community, and reports reach, engagement and leads.',
      facts: [['Monthly', 'Content calendar'], ['In-house', 'Design and video'], ['2–3 channels', 'Done well']],
    },
    guide: {
      title: H('Social media marketing, ', 'explained'),
      lead: 'What a social media marketing agency does, and what to expect.',
      items: [
        ['Social media marketing vs management', 'Social media management is the day-to-day work: planning, posting and replying. Social media marketing adds the strategy, campaigns and paid promotion that turn attention into customers. We do both.'],
        ['Choosing the right channels', 'Being everywhere spreads you thin. B2B brands usually focus on LinkedIn; consumer brands on Instagram and TikTok. We pick two or three channels where your buyers spend time.'],
        ['Content that people engage with', 'Useful tips, behind-the-scenes, customer stories and short videos tend to work better than ads dressed as posts. Our [graphic designers](/services/design/graphic-design) and writers keep every post on brand.'],
        ['How social media services are priced', 'By the number of channels, posts and videos per month, and how much community management you need. You get a fixed monthly quote; no long lock-ins.'],
        ['Organic plus paid', 'Organic posts build trust; paid ads reach new people. When posts work, we promote them through [Meta Ads](/services/digital-marketing/meta-ads), [TikTok Ads](/services/digital-marketing/tiktok-ads) or [LinkedIn Ads](/services/digital-marketing/linkedin-ads).'],
      ],
    },
    faq: [
      ['What does a social media marketing agency do?', 'Plans your social strategy, creates and schedules posts and videos, manages comments and messages, runs paid social campaigns and reports on what works.'],
      ['How often should a business post on social media?', 'It depends on the channel, but a steady rhythm you can keep up matters more than volume. Your plan sets a realistic number of posts per week.'],
      ['Do you reply to comments and messages?', 'Yes, community management can be included, with clear rules for what we answer and what we pass to your team.'],
    ],
  },

  'email-sms-marketing': {
    path: `${B}/email-sms-marketing`,
    name: 'Email, SMS and marketing automation',
    title: 'Email Marketing Agency, SMS & Klaviyo Automation | Buildaze',
    desc: 'Email marketing agency for email, SMS and automation: Klaviyo and HubSpot flows, campaigns, deliverability and in-house design, measured in revenue.',
    ogTitle: 'Email & SMS Marketing Agency — Buildaze',
    answer: {
      q: 'What does an email marketing agency do?',
      a: 'An email marketing agency plans, designs and sends emails and automated flows that bring customers back. Buildaze builds welcome, abandoned cart, post-purchase and win-back flows in Klaviyo, HubSpot and similar tools, adds SMS where it fits, fixes deliverability with SPF, DKIM and DMARC, and reports revenue or leads per flow.',
      facts: [['6 core flows', 'Running every day'], ['SPF · DKIM · DMARC', 'Inbox ready'], ['Klaviyo, HubSpot', 'And more']],
    },
    guide: {
      title: H('Email and SMS marketing, ', 'explained'),
      lead: 'How email marketing services and automation work in practice.',
      items: [
        ['Flows before campaigns', 'Automated flows, triggered by sign-ups, carts, orders and inactivity, run every day without new work. Campaigns are the one-off sends. Most stores and B2B firms get the most value by building flows first.'],
        ['SMS marketing that people welcome', 'SMS works well for cart reminders, delivery updates and launches. We follow consent rules, keep messages short, and avoid over-sending, so people stay subscribed.'],
        ['Klaviyo agency work for online stores', 'For Shopify and ecommerce brands, Klaviyo connects email, SMS and store data. We set up segments, product feeds and flows, and our [Shopify team](/shopify-growth-agency) handles the store side.'],
        ['Marketing automation for B2B', 'For longer sales cycles, HubSpot or ActiveCampaign nurture leads with useful content and hand them to sales at the right time. Want AI in the loop? See [AI workflow automation](/services/ai-development/ai-workflow-automation).'],
        ['How email marketing services are priced', 'By the number of flows, campaigns per month, design work and SMS. We quote a fixed setup project and a fixed monthly scope. Platform fees are paid directly to the tool.'],
      ],
    },
    faq: [
      ['What is the best email marketing platform for ecommerce?', 'For most online stores, Klaviyo, because it connects closely with store data. B2B teams often use HubSpot or ActiveCampaign. We recommend one based on your needs.'],
      ['What is email marketing automation?', 'Emails sent automatically when someone takes an action, such as signing up, leaving a cart or not ordering for a while, so the right message arrives at the right time.'],
      ['Is SMS marketing legal?', 'Yes, with clear consent and an easy way to opt out. Rules differ by country, and we set up consent and opt-outs to match.'],
    ],
  },

  'conversion-rate-optimization': {
    path: `${B}/conversion-rate-optimization`,
    name: 'Conversion rate optimization services',
    title: 'Conversion Rate Optimization Agency & CRO Services | Buildaze',
    desc: 'Conversion rate optimization agency: research, A/B testing and landing page optimization that turn more visitors into leads and sales, built in-house.',
    ogTitle: 'CRO Agency — Buildaze',
    answer: {
      q: 'What are conversion rate optimization services?',
      a: 'Conversion rate optimization (CRO) services increase the share of visitors who buy, book or enquire. Buildaze studies analytics, heatmaps, recordings and surveys to find where people drop off, ranks ideas by impact and effort, then designs, builds and A/B tests changes to pages, forms and checkouts.',
      facts: [['Research first', 'Not opinions'], ['A/B tested', 'Where traffic allows'], ['Built in-house', 'Design and dev']],
    },
    guide: {
      title: H('Conversion rate optimization, ', 'explained'),
      lead: 'What a CRO agency does and how to tell good CRO from guesswork.',
      items: [
        ['What CRO really is', 'CRO is not button colours. It is finding why visitors do not act, fixing those reasons and proving the fix worked. Good CRO starts with research and ends with a measured result.'],
        ['Landing page optimization', 'Each campaign deserves a page that matches the ad, loads fast and asks for one action. Our [designers](/services/design/website-design) and [developers](/services/development/web-development) build and test them.'],
        ['A/B testing, when it makes sense', 'A/B tests need enough traffic for a clear answer. With less traffic, we use research-led fixes and measure before and after instead. We tell you which fits your site.'],
        ['CRO for Shopify and ecommerce', 'Product pages, cart and checkout are where most stores lose sales. Shopify stores can use our dedicated [Shopify CRO](/shopify-growth-agency/conversion-rate-optimization) and [Shopify A/B testing](/shopify-growth-agency/ab-testing) services.'],
        ['CRO makes every channel cheaper', 'When more visitors convert, each click from [Google Ads](/services/digital-marketing/google-ads), [Meta](/services/digital-marketing/meta-ads) or SEO is worth more. That is why we plan CRO alongside paid and organic traffic.'],
      ],
    },
    faq: [
      ['What does a CRO agency do?', 'Researches why visitors do not convert, plans and prioritizes tests, designs and builds variations, runs A/B tests and reports what changed.'],
      ['What is a good conversion rate?', 'It varies widely by industry, traffic source and offer. The useful comparison is your own baseline: we aim to improve it step by step.'],
      ['How is CRO different from UX design?', 'UX design shapes the overall experience. CRO focuses on measurable actions like purchases and leads, and tests changes to prove their effect.'],
    ],
  },

  'ecommerce-growth-marketing': {
    path: `${B}/ecommerce-growth-marketing`,
    name: 'Ecommerce growth marketing',
    title: 'Ecommerce Marketing Agency & Growth Services | Buildaze',
    desc: 'Ecommerce marketing agency planning ads, SEO, CRO, email and SMS as one growth system for Shopify and online stores, aimed at profit, not just revenue.',
    ogTitle: 'Ecommerce Marketing Agency — Buildaze',
    answer: {
      q: 'What does an ecommerce marketing agency do?',
      a: 'An ecommerce marketing agency grows an online store’s sales through ads, search, email and on-site improvements. Buildaze plans acquisition, conversion and retention as one system for Shopify and other stores, watches margin, customer value and acquisition cost, and reports profit-focused results every month.',
      facts: [['Acquire · Convert · Retain', 'One plan'], ['LTV : CAC', 'The number we watch'], ['Shopify team', 'In-house']],
    },
    guide: {
      title: H('Ecommerce marketing, ', 'explained'),
      lead: 'How growth marketing for online stores works when it is done well.',
      items: [
        ['Ecommerce marketing services in one plan', 'Paid ads on [Meta](/services/digital-marketing/meta-ads), [Google Shopping](/services/digital-marketing/google-ads) and [TikTok](/services/digital-marketing/tiktok-ads), [SEO](/services/digital-marketing/seo), [CRO](/services/digital-marketing/conversion-rate-optimization) and [email and SMS](/services/digital-marketing/email-sms-marketing), with one budget and one report instead of separate agencies.'],
        ['Profit over revenue', 'Scaling ads that lose money on each order is easy. We look at margins, returns, repeat purchase and customer lifetime value, so growth is profitable.'],
        ['Shopify marketing agency work', 'Most of our ecommerce clients run on Shopify. Store speed, product pages and apps matter as much as ads, and our [Shopify agency](/shopify-growth-agency) fixes them in the same plan.'],
        ['Ecommerce PPC', 'Shopping feeds, product titles, prices and reviews decide how Shopping and Performance Max campaigns perform. We improve the feed as much as the bids.'],
        ['How ecommerce marketing is priced', 'By channels, store size and creative needs. We quote a fixed monthly scope; ad spend is paid directly to the platforms. Want AI search and shopping assistants? See [AI for ecommerce](/services/ai-development/ai-for-ecommerce).'],
      ],
    },
    faq: [
      ['What is ecommerce growth marketing?', 'Planning acquisition, conversion and retention together, so new customers cost less, more visitors buy and more buyers come back.'],
      ['Do you work only with Shopify stores?', 'No. Most clients are on Shopify, but we also work with WooCommerce and custom stores.'],
      ['Which marketing channel is best for an online store?', 'It depends on the product and margins. Many stores start with Meta Ads or Google Shopping for new buyers and email and SMS for repeat sales.'],
    ],
  },

  'web-analytics-data-tracking': {
    path: `${B}/web-analytics-data-tracking`,
    name: 'Web analytics and data tracking',
    title: 'GA4 & Google Analytics Consultant Services | Buildaze',
    desc: 'Google Analytics consultant services: GA4 setup, Google Tag Manager, conversion tracking, server-side tracking and dashboards you can trust and read.',
    ogTitle: 'GA4 & Analytics Consultant — Buildaze',
    answer: {
      q: 'What does a Google Analytics consultant do?',
      a: 'A Google Analytics consultant makes sure your marketing data is accurate and useful. Buildaze audits and sets up GA4 and Google Tag Manager, tracks forms, calls and purchases, connects ad pixels and conversion APIs, adds server-side tracking and consent mode where needed, and builds dashboards that show which channels bring sales.',
      facts: [['GA4 + GTM', 'Set up properly'], ['Server-side', 'Where it helps'], ['Consent mode', 'Privacy-ready']],
    },
    guide: {
      title: H('Analytics and tracking, ', 'explained'),
      lead: 'Why tracking comes first, and what a good setup includes.',
      items: [
        ['GA4 setup and audit', 'Many GA4 accounts double-count, miss key events or mix test traffic with real data. We audit, fix and document the setup so everyone reads the same numbers.'],
        ['Conversion tracking for ads', 'Google Ads, Meta, LinkedIn and TikTok all need clean conversion data to optimize. We set up tags, the Meta Conversions API and offline conversions from your CRM.'],
        ['Server-side tracking', 'Moving tags to a server you control improves data quality, page speed and privacy control. It is worth it for stores and sites with meaningful ad spend; we tell you honestly if you do not need it yet.'],
        ['Dashboards people actually use', 'One dashboard with leads, sales and cost by channel, built in Looker Studio or your BI tool, so decisions take minutes. Need custom data products? Our [web app developers](/services/development/web-applications) build them.'],
        ['Tracking before marketing', 'Every channel we run, from [Google Ads](/services/digital-marketing/google-ads) to [SEO](/services/digital-marketing/seo), starts with a tracking check. Without it, nobody knows what works.'],
      ],
    },
    faq: [
      ['What is the difference between GA4 and Google Tag Manager?', 'GA4 stores and reports your data. Google Tag Manager is the tool that sends data from your site to GA4 and ad platforms without code changes each time.'],
      ['What is server-side tracking?', 'Sending tracking data through your own server before it reaches tools like GA4 or Meta, which gives more control over data quality and privacy.'],
      ['Do you set up consent mode?', 'Yes. We connect your cookie banner to Google consent mode and other tags so tracking respects each visitor’s choice.'],
    ],
  },
};
