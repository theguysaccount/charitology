import type { APIRoute } from 'astro';
import { LOCALE_CODES, getHubHreflangs } from '../lib/locales';
import { absolute } from '../lib/site';

const LASTMOD = '2026-12-04';

export const GET: APIRoute = ({ site }) => {
  const alts = getHubHreflangs(site);
  const altXml = Object.entries(alts)
    .map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}" />`)
    .join('\n');
  const locs = [absolute('/', site), ...LOCALE_CODES.map((c) => absolute(`/lang/${c}/`, site))];
  const entries = locs
    .map(
      (loc, idx) =>
        `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${idx === 0 ? '1.0' : '0.85'}</priority>\n${altXml}\n  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
