import fs from 'fs';
import { ALL_SERVICES_FLAT } from '../src/data/servicesData.js';

const baseUrl = 'https://www.visvasahome.com';
const today = new Date().toISOString().split('T')[0];

const corePages = [
  { url: '/', priority: '1.0', changefreq: 'daily' },
  { url: '/services', priority: '0.9', changefreq: 'daily' },
  { url: '/cities', priority: '0.9', changefreq: 'weekly' },
  { url: '/careers', priority: '0.8', changefreq: 'weekly' },
  { url: '/partner', priority: '0.8', changefreq: 'weekly' },
  { url: '/buddy', priority: '0.8', changefreq: 'weekly' },
  { url: '/about', priority: '0.8', changefreq: 'monthly' },
  { url: '/frequently-asked-questions', priority: '0.8', changefreq: 'weekly' },
  { url: '/blog', priority: '0.7', changefreq: 'weekly' },
  { url: '/blog/1', priority: '0.6', changefreq: 'monthly' },
  { url: '/blog/2', priority: '0.6', changefreq: 'monthly' },
  { url: '/blog/3', priority: '0.6', changefreq: 'monthly' },
  { url: '/blog/4', priority: '0.6', changefreq: 'monthly' },
  { url: '/blog/5', priority: '0.6', changefreq: 'monthly' },
  { url: '/blog/6', priority: '0.7', changefreq: 'monthly' },
  { url: '/blog/7', priority: '0.7', changefreq: 'monthly' },
  { url: '/blog/8', priority: '0.7', changefreq: 'monthly' },
  { url: '/founder', priority: '0.7', changefreq: 'monthly' },
  { url: '/support', priority: '0.7', changefreq: 'monthly' },
  { url: '/policies', priority: '0.6', changefreq: 'monthly' },
  { url: '/terms', priority: '0.6', changefreq: 'monthly' },
  { url: '/privacy', priority: '0.6', changefreq: 'monthly' },
  { url: '/cancellation', priority: '0.6', changefreq: 'monthly' },
  { url: '/safety-guidelines', priority: '0.6', changefreq: 'monthly' },
  { url: '/photo-credits', priority: '0.5', changefreq: 'monthly' }
];

let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
`;

for (const p of corePages) {
  xml += `  <url>
    <loc>${baseUrl}${p.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>
`;
}

const seenIds = new Set();
for (const svc of ALL_SERVICES_FLAT) {
  if (!seenIds.has(svc.id)) {
    seenIds.add(svc.id);
    xml += `  <url>
    <loc>${baseUrl}/services/${encodeURIComponent(svc.id)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
`;
  }
}

xml += `</urlset>\n`;

fs.writeFileSync('public/sitemap.xml', xml, 'utf8');
console.log(`Generated sitemap.xml with ${corePages.length + seenIds.size} URLs.`);
