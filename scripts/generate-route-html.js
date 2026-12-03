import fs from 'node:fs';
import path from 'node:path';
import { ALL_SERVICES_FLAT } from '../src/data/servicesData.js';
import { SERVICE_SLUG_ALIASES, getServiceImage } from '../src/data/serviceImages.js';

const BASE_URL = 'https://www.visvasahome.com';
const DIST_DIR = path.resolve('dist');
const templatePath = path.join(DIST_DIR, 'index.html');

if (!fs.existsSync(templatePath)) {
  throw new Error('dist/index.html not found. Run vite build before generate-route-html.js.');
}

const templateHtml = fs.readFileSync(templatePath, 'utf8');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHtml(template, { title, description, canonical, ogImage, noindex = false }) {
  const escapedTitle = escapeHtml(title);
  const escapedDesc = escapeHtml(description);
  const fullUrl = `${BASE_URL}${canonical === '/' ? '/' : canonical}`;
  const fullImg = ogImage
    ? (ogImage.startsWith('http') ? ogImage : `${BASE_URL}${ogImage}`)
    : `${BASE_URL}/visvasa_partner_hero.png`;
  const robotsValue = noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const googlebotValue = noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-snippet:-1, max-image-preview:large';

  const canonicalHref = `${BASE_URL}${canonical === '/' ? '/' : canonical}`;

  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`)
    .replace(/<meta name="title" content="[^"]*"\s*\/>/, `<meta name="title" content="${escapedTitle}" />`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escapedDesc}" />`)
    .replace(/<meta name="robots" content="[^"]*"\s*\/>/, `<meta name="robots" content="${robotsValue}" />`)
    .replace(/<meta name="googlebot" content="[^"]*"\s*\/>/, `<meta name="googlebot" content="${googlebotValue}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${escapeHtml(canonicalHref)}" />`)
    .replace(/<link rel="alternate" hreflang="en-IN" href="[^"]*"\s*\/>/, `<link rel="alternate" hreflang="en-IN" href="${escapeHtml(canonicalHref)}" />`)
    .replace(/<link rel="alternate" hreflang="x-default" href="[^"]*"\s*\/>/, `<link rel="alternate" hreflang="x-default" href="${escapeHtml(canonicalHref)}" />`)
    .replace(/\s*<!-- 2\. WebSite Schema with Sitelinks SearchBox -->[\s\S]*?<\/script>/, '')
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${escapeHtml(fullUrl)}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapedTitle}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapedDesc}" />`)
    .replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${escapeHtml(fullImg)}" />`)
    .replace(/<meta name="twitter:url" content="[^"]*"\s*\/>/, `<meta name="twitter:url" content="${escapeHtml(fullUrl)}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapedTitle}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapedDesc}" />`)
    .replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${escapeHtml(fullImg)}" />`);
}

function writeHtmlFile(relPath, html) {
  const outPath = path.join(DIST_DIR, relPath);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
}

const coreRoutes = [
  {
    path: '/services',
    canonical: '/services',
    hasDir: true,
    title: 'All Home Services & Upfront Pricing | Visvasa Home',
    description: 'Browse 100+ verified home services in Jaipur: home cleaning, bathroom cleaning, kitchen prep, maid help, AC servicing, plumbing, and electrical works.'
  },
  {
    path: '/cities',
    canonical: '/cities',
    title: 'Service Areas & Localities in Jaipur | Visvasa Home',
    description: '15-minute home service availability across Jaipur: Vaishali Nagar, Mansarovar, Malviya Nagar, C-Scheme, Raja Park, Jagatpura, Bani Park, and Tonk Road.'
  },
  {
    path: '/frequently-asked-questions',
    canonical: '/frequently-asked-questions',
    title: 'Frequently Asked Questions (FAQ) | Visvasa Home',
    description: 'Get instant answers about VisvasaHome 15-minute home services, police background verification, upfront pricing, rescheduling, and support in Jaipur.'
  },
  {
    path: '/support',
    canonical: '/support',
    title: 'Customer Support & Help Center | Visvasa Home',
    description: '24x7 customer support, booking inquiries, grievance redressal, and safety assistance for Visvasa Home users in Jaipur.'
  },
  {
    path: '/blog',
    canonical: '/blog',
    hasDir: true,
    title: 'Home Care Blog & Maintenance Guides | Visvasa Home',
    description: 'Expert cleaning tips, seasonal home maintenance, electrical safety, and urban living advice for Jaipur households.'
  },
  {
    path: '/blog/1',
    canonical: '/blog/1',
    title: 'VisvasaHome: Our Journey in the Pink City | Visvasa Home Blog',
    description: 'How we started building the most reliable home services platform in Jaipur, and our vision for the future of local services in India.'
  },
  {
    path: '/blog/2',
    canonical: '/blog/2',
    title: '5 Tips for Maintaining Your AC During Summer | Visvasa Home Blog',
    description: 'Keep your cooling systems running efficiently with these simple, expert-approved maintenance tips before the intense summer hits.'
  },
  {
    path: '/blog/3',
    canonical: '/blog/3',
    title: 'Why We Background Check Every Professional | Visvasa Home Blog',
    description: 'Trust is the foundation of VisvasaHome. Learn about our rigorous multi-step verification process for every service partner we onboard.'
  },
  {
    path: '/blog/4',
    canonical: '/blog/4',
    title: 'Monsoon Home Prep: Preventing Dampness, Pests & Leaks | Visvasa Home Blog',
    description: 'A practical Jaipur homeowner checklist for clearing balcony drains, sealing seepage points, and keeping pests out during monsoon rains.'
  },
  {
    path: '/blog/5',
    canonical: '/blog/5',
    title: 'How Hourly Bookings Save Time for Busy Households | Visvasa Home Blog',
    description: 'Why stacking dusting, utensils, laundry folding, and kitchen prep into a single 60-minute booking beats juggling multiple schedules.'
  },
  {
    path: '/about',
    canonical: '/about',
    title: 'About VisvasaHome Technologies Private Limited | Corporate Hub Jaipur',
    description: 'Official corporate identity, leadership, registration, safety ethics, and company details of VisvasaHome Technologies Private Limited.'
  },
  {
    path: '/official',
    canonical: '/about',
    title: 'About VisvasaHome Technologies Private Limited | Corporate Hub Jaipur',
    description: 'Official corporate identity, leadership, registration, safety ethics, and company details of VisvasaHome Technologies Private Limited.'
  },
  {
    path: '/founder',
    canonical: '/founder',
    title: 'Founder Message | Visvasa Home',
    description: 'A note from Kunal, Founder of Visvasa Home, on modernizing domestic help and building dignity, trust, and transparency for home services.'
  },
  {
    path: '/careers',
    canonical: '/careers',
    hasDir: true,
    title: 'Careers & Developer Roles | Join the Visvasa Home Team in Jaipur',
    description: 'We are hiring Android Developers, Full Stack Developers, Database Engineers, UI/UX Designers, and Operations Associates at Visvasa Home in Jaipur.'
  },
  {
    path: '/jobs',
    canonical: '/careers',
    title: 'Careers & Developer Roles | Join the Visvasa Home Team in Jaipur',
    description: 'We are hiring Android Developers, Full Stack Developers, Database Engineers, UI/UX Designers, and Operations Associates at Visvasa Home in Jaipur.'
  },
  {
    path: '/internships',
    canonical: '/careers',
    title: 'Careers & Developer Roles | Join the Visvasa Home Team in Jaipur',
    description: 'We are hiring Android Developers, Full Stack Developers, Database Engineers, UI/UX Designers, and Operations Associates at Visvasa Home in Jaipur.'
  },
  {
    path: '/careers/apply',
    canonical: '/careers',
    title: 'Careers & Developer Roles | Join the Visvasa Home Team in Jaipur',
    description: 'We are hiring Android Developers, Full Stack Developers, Database Engineers, UI/UX Designers, and Operations Associates at Visvasa Home in Jaipur.'
  },
  {
    path: '/partner',
    canonical: '/partner',
    hasDir: true,
    ogImage: '/visvasa_partner_hero.png',
    title: 'Join as Service Partner | Visvasa Home',
    description: 'Earn up to ₹55,000/month as a verified Visvasa Home partner in Jaipur. Free 3-day training, health insurance, weekly/monthly payouts, and flexible shifts.'
  },
  {
    path: '/buddy',
    canonical: '/buddy',
    hasDir: true,
    ogImage: '/visvasa_partner_hero.png',
    title: 'Visvasa Buddy Program | Refer Partners & Earn',
    description: 'Join the Visvasa Buddy Program. Refer verified service professionals in Jaipur and earn up to ₹3,000 per referral.'
  },
  {
    path: '/partner/buddy',
    canonical: '/buddy',
    ogImage: '/visvasa_partner_hero.png',
    title: 'Visvasa Buddy Program | Refer Partners & Earn',
    description: 'Join the Visvasa Buddy Program. Refer verified service professionals in Jaipur and earn up to ₹3,000 per referral.'
  },
  {
    path: '/policies',
    canonical: '/policies',
    title: 'Customer Terms and Conditions | Visvasa Home',
    description: 'Official Customer Terms and Conditions, Privacy Policy, and legal governance for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/terms',
    canonical: '/terms',
    title: 'Customer Terms and Conditions | Visvasa Home',
    description: 'Official Customer Terms and Conditions for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/terms-and-conditions',
    canonical: '/terms-and-conditions',
    title: 'Customer Terms and Conditions | Visvasa Home',
    description: 'Official Customer Terms and Conditions for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/terms-of-use',
    canonical: '/terms-of-use',
    title: 'Customer Terms and Conditions | Visvasa Home',
    description: 'Official Customer Terms of Use for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/privacy',
    canonical: '/privacy',
    title: 'Customer Privacy Policy | Visvasa Home',
    description: 'Official Privacy Policy for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/privacy-policy',
    canonical: '/privacy-policy',
    title: 'Customer Privacy Policy | Visvasa Home',
    description: 'Official Privacy Policy for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/cancellation',
    canonical: '/cancellation',
    title: 'Cancellation & Refund Policy | Visvasa Home',
    description: 'Official Cancellation & Refund Policy for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/cancellation-policy',
    canonical: '/cancellation-policy',
    title: 'Cancellation & Refund Policy | Visvasa Home',
    description: 'Official Cancellation & Refund Policy for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/safety',
    canonical: '/safety',
    title: 'Safety Guidelines | Visvasa Home',
    description: 'Official Safety Guidelines and background verification standards for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/safety-guidelines',
    canonical: '/safety-guidelines',
    title: 'Safety Guidelines | Visvasa Home',
    description: 'Official Safety Guidelines and background verification standards for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/photo-credits',
    canonical: '/photo-credits',
    title: 'Photo & Media Credits | Visvasa Home',
    description: 'Official Photo & Media Credits for VisvasaHome Technologies Private Limited.'
  },
  {
    path: '/delete-account',
    canonical: '/delete-account',
    noindex: true,
    title: 'Delete Your Account | Visvasa Home',
    description: 'Submit a permanent account and personal data deletion request for VisvasaHome.'
  }
];

let count = 0;

for (const route of coreRoutes) {
  const html = buildHtml(templateHtml, route);
  const slug = route.path.replace(/^\/+/, '');
  writeHtmlFile(`${slug}.html`, html);
  count++;
  if (route.hasDir) {
    writeHtmlFile(path.join(slug, 'index.html'), html);
    count++;
  }
}

const seenServices = new Set();
for (const svc of ALL_SERVICES_FLAT) {
  if (seenServices.has(svc.id)) continue;
  seenServices.add(svc.id);
  const img = getServiceImage(svc);
  const html = buildHtml(templateHtml, {
    title: `${svc.name} in Jaipur | Under 15 Min Arrival | Visvasa Home`,
    description: `Book verified ${svc.name} in Jaipur starting at ₹${svc.price || 299}. 15-minute doorstep arrival, background-checked pros, transparent pricing.`,
    canonical: `/services/${svc.id}`,
    ogImage: img
  });
  writeHtmlFile(path.join('services', `${svc.id}.html`), html);
  writeHtmlFile(path.join('service', `${svc.id}.html`), html);
  count += 2;
}

for (const [alias, targetId] of Object.entries(SERVICE_SLUG_ALIASES)) {
  if (seenServices.has(alias)) continue;
  const targetSvc = ALL_SERVICES_FLAT.find((s) => s.id === targetId) || { id: targetId, name: 'Home Service', price: 299 };
  const img = getServiceImage(targetSvc);
  const html = buildHtml(templateHtml, {
    title: `${targetSvc.name} in Jaipur | Under 15 Min Arrival | Visvasa Home`,
    description: `Book verified ${targetSvc.name} in Jaipur starting at ₹${targetSvc.price || 299}. 15-minute doorstep arrival, background-checked pros, transparent pricing.`,
    canonical: `/services/${targetId}`,
    ogImage: img
  });
  writeHtmlFile(path.join('services', `${alias}.html`), html);
  writeHtmlFile(path.join('service', `${alias}.html`), html);
  count += 2;
}

console.log(`Generated ${count} static HTML route entry files in dist/.`);
