import type { MetadataRoute } from 'next';

const DISALLOWED_PATHS = [
  '/api/',
  '/admin/',
  '/dashboard/',
  '/private/',
  '/auth/',
  '/account/',
  '/login/',
  '/register/',
  '/cart/',
  '/checkout/',
  '/docs/',
  '/search',
];

/**
 * Crawler policy aligned with official vendor documentation:
 * - Search & AI search discovery crawlers are allowed on public pages.
 * - AI model-training crawlers/control tokens are disallowed by default;
 *   per vendor docs this does not block Search, ChatGPT Search, Claude Search,
 *   Perplexity, or Apple Siri/Spotlight discovery.
 *
 * Note: robots.txt is a crawl directive, not an access-control or security boundary.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: DISALLOWED_PATHS,
      },
      // Traditional & OS search discovery crawlers
      {
        userAgent: ['Googlebot', 'Bingbot', 'Applebot'],
        allow: '/',
        disallow: DISALLOWED_PATHS,
      },
      // AI search discovery & citation crawlers
      {
        userAgent: ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot'],
        allow: '/',
        disallow: DISALLOWED_PATHS,
      },
      // AI model-training crawlers & control tokens (opt-out by default)
      {
        userAgent: ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended'],
        disallow: '/',
      },
    ],
    sitemap: 'https://www.tamizhtech.in/sitemap.xml',
    host: 'https://www.tamizhtech.in',
  };
}
