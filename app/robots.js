// Allow search engines and AI answer engines (ChatGPT, Claude, Perplexity, Gemini) to read the site.
const SITE = 'https://www.buildaze.com';
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      ...AI_BOTS.map((ua) => ({ userAgent: ua, allow: '/' })),
    ],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
