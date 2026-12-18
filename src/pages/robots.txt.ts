import type { APIRoute } from 'astro';
import { absolute } from '../lib/site';

// Explicit allowlist for AI crawlers. A crawler with its own group ignores `*`, so each group repeats the rules.
const AI_CRAWLERS = ['GPTBot', 'ChatGPT-User', 'OAI-SearchBot', 'ClaudeBot', 'Claude-Web', 'anthropic-ai', 'PerplexityBot', 'Google-Extended'];

export const GET: APIRoute = ({ site }) => {
  const groups = ['*', ...AI_CRAWLERS]
    .map((agent) => `User-agent: ${agent}\nAllow: /\nContent-Signal: ai-train=yes, search=yes, ai-input=yes\n`)
    .join('\n');
  // check-seo-discovery.mjs requires the exact `Sitemap: <origin+base>sitemap.xml` line.
  const body = `${groups}\n# LLM guidance: ${absolute('/llms.txt', site)}\n\nSitemap: ${absolute('/sitemap.xml', site)}\nSitemap: ${absolute('/sitemap-locales.xml', site)}\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
