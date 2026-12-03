import fs from 'node:fs';
import path from 'node:path';
import { ALL_SERVICES_FLAT } from '../src/data/servicesData.js';
import { SERVICE_SLUG_ALIASES, getServiceImage } from '../src/data/serviceImages.js';
import { getServiceSeoProfile } from '../src/data/serviceSeoSpecs.js';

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
    .replace(/<meta\s+name="title"\s+content="[^"]*"\s*\/>/, `<meta name="title" content="${escapedTitle}" />`)
    .replace(/<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/>/, `<meta name="description" content="${escapedDesc}" />`)
    .replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/>/, `<meta name="robots" content="${robotsValue}" />`)
    .replace(/<meta\s+name="googlebot"\s+content="[^"]*"\s*\/>/, `<meta name="googlebot" content="${googlebotValue}" />`)
    .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/, `<link rel="canonical" href="${escapeHtml(canonicalHref)}" />`)
    .replace(/<link\s+rel="alternate"\s+hreflang="en-IN"\s+href="[^"]*"\s*\/>/, `<link rel="alternate" hreflang="en-IN" href="${escapeHtml(canonicalHref)}" />`)
    .replace(/<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/>/, `<link rel="alternate" hreflang="x-default" href="${escapeHtml(canonicalHref)}" />`)
    .replace(/\s*<!-- 2\. WebSite Schema with Sitelinks SearchBox -->[\s\S]*?<\/script>/, '')
    .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/, `<meta property="og:url" content="${escapeHtml(fullUrl)}" />`)
    .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapedTitle}" />`)
    .replace(/<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapedDesc}" />`)
    .replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/, `<meta property="og:image" content="${escapeHtml(fullImg)}" />`)
    .replace(/<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:url" content="${escapeHtml(fullUrl)}" />`)
    .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapedTitle}" />`)
    .replace(/<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapedDesc}" />`)
    .replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${escapeHtml(fullImg)}" />`);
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
    title: 'Home Services in Jaipur | Electrician, Plumber, AC Repair & Cleaning - VisvasaHome',
    description: 'Explore verified home services in Jaipur on VisvasaHome: electricians, plumbers, carpenters, AC repair, bathroom and home cleaning, painting, and hourly maintenance.'
  },
  {
    path: '/cities',
    canonical: '/cities',
    title: 'Home Services in Jaipur Areas | Vaishali Nagar, Mansarovar, Jagatpura, Malviya Nagar - VisvasaHome',
    description: 'Explore VisvasaHome service coverage across Jaipur, including Vaishali Nagar, Mansarovar, Jagatpura, Malviya Nagar, C-Scheme, Raja Park, and surrounding areas.'
  },
  {
    path: '/frequently-asked-questions',
    canonical: '/frequently-asked-questions',
    title: 'Frequently Asked Questions (FAQ) | Visvasahome',
    description: 'Get instant answers about VisvasaHome 15-minute home services, police background verification, upfront pricing, rescheduling, and support in Jaipur.'
  },
  {
    path: '/support',
    canonical: '/support',
    title: 'Customer Support & Help Center | Visvasahome',
    description: '24x7 customer support, booking inquiries, grievance redressal, and safety assistance for Visvasahome users in Jaipur.'
  },
  {
    path: '/blog',
    canonical: '/blog',
    hasDir: true,
    title: 'Home Care Blog & Jaipur Maintenance Guides | VisvasaHome',
    description: 'Expert electrician, plumbing, AC care, cleaning, and home maintenance guides for Jaipur households from VisvasaHome.'
  },
  {
    path: '/blog/1',
    canonical: '/blog/1',
    title: 'VisvasaHome: Our Journey in the Pink City | VisvasaHome Blog',
    description: 'How we started building the most reliable home services platform in Jaipur, and our vision for the future of local services in India.'
  },
  {
    path: '/blog/2',
    canonical: '/blog/2',
    title: '5 Tips for Maintaining Your AC During Summer | VisvasaHome Blog',
    description: 'Keep your cooling systems running efficiently with these simple, expert-approved maintenance tips before the intense summer hits.'
  },
  {
    path: '/blog/3',
    canonical: '/blog/3',
    title: 'Why We Background Check Every Professional | VisvasaHome Blog',
    description: 'Trust is the foundation of VisvasaHome. Learn about our rigorous multi-step verification process for every service partner we onboard.'
  },
  {
    path: '/blog/4',
    canonical: '/blog/4',
    title: 'Monsoon Home Prep: Preventing Dampness, Pests & Leaks | VisvasaHome Blog',
    description: 'A practical Jaipur homeowner checklist for clearing balcony drains, sealing seepage points, and keeping pests out during monsoon rains.'
  },
  {
    path: '/blog/5',
    canonical: '/blog/5',
    title: 'How Hourly Bookings Save Time for Busy Households | VisvasaHome Blog',
    description: 'Why stacking dusting, utensils, laundry folding, and kitchen prep into a single 60-minute booking beats juggling multiple schedules.'
  },
  {
    path: '/blog/6',
    canonical: '/blog/6',
    title: 'How to Choose a Reliable Electrician in Jaipur | VisvasaHome Blog',
    description: 'Safety checks, transparent scope, and what to look for before hiring an electrician for switchboards, MCB repairs, or appliance wiring in Jaipur.'
  },
  {
    path: '/blog/7',
    canonical: '/blog/7',
    title: '7 Signs Your Home Needs Professional Plumbing Repairs | VisvasaHome Blog',
    description: 'From slow bathroom drains to damp wall patches and dripping mixers, spot plumbing faults early before water damage escalates.'
  },
  {
    path: '/blog/8',
    canonical: '/blog/8',
    title: 'AC Servicing vs AC Repair: What Does Your Home Need? | VisvasaHome Blog',
    description: 'Understand the difference between routine AC filter/coil servicing and targeted AC repair for cooling loss or indoor water leaks.'
  },
  {
    path: '/about',
    canonical: '/about',
    title: 'About VisvasaHome | Trusted Home Services & Construction Platform in Jaipur',
    description: 'Learn about VisvasaHome Technologies Private Limited (CIN: U49219RJ2026PTC118954) — a Jaipur-based home services and construction platform for electricians, plumbers, carpenters, AC repair, cleaning, and renovation.'
  },
  {
    path: '/official',
    canonical: '/about',
    title: 'About VisvasaHome | Trusted Home Services & Construction Platform in Jaipur',
    description: 'Learn about VisvasaHome Technologies Private Limited (CIN: U49219RJ2026PTC118954) — a Jaipur-based home services and construction platform for electricians, plumbers, carpenters, AC repair, cleaning, and renovation.'
  },
  {
    path: '/founder',
    canonical: '/founder',
    title: 'Founder Message | Visvasahome',
    description: 'A note from Kunal, Founder of Visvasahome, on modernizing domestic help and building dignity, trust, and transparency for home services.'
  },
  {
    path: '/careers',
    canonical: '/careers',
    hasDir: true,
    title: 'Careers & Developer Roles | Join the Visvasahome Team in Jaipur',
    description: 'We are hiring Android Developers, Full Stack Developers, Database Engineers, UI/UX Designers, and Operations Associates at Visvasahome in Jaipur.'
  },
  {
    path: '/jobs',
    canonical: '/careers',
    title: 'Careers & Developer Roles | Join the Visvasahome Team in Jaipur',
    description: 'We are hiring Android Developers, Full Stack Developers, Database Engineers, UI/UX Designers, and Operations Associates at Visvasahome in Jaipur.'
  },
  {
    path: '/internships',
    canonical: '/careers',
    title: 'Careers & Developer Roles | Join the Visvasahome Team in Jaipur',
    description: 'We are hiring Android Developers, Full Stack Developers, Database Engineers, UI/UX Designers, and Operations Associates at Visvasahome in Jaipur.'
  },
  {
    path: '/careers/apply',
    canonical: '/careers',
    title: 'Careers & Developer Roles | Join the Visvasahome Team in Jaipur',
    description: 'We are hiring Android Developers, Full Stack Developers, Database Engineers, UI/UX Designers, and Operations Associates at Visvasahome in Jaipur.'
  },
  {
    path: '/partner',
    canonical: '/partner',
    hasDir: true,
    ogImage: '/visvasa_partner_hero.png',
    title: 'Join as Service Partner | Visvasahome',
    description: 'Earn up to ₹55,000/month as a verified Visvasahome partner in Jaipur. Free 3-day training, health insurance, weekly/monthly payouts, and flexible shifts.'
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
    title: 'Customer Terms and Conditions | Visvasahome',
    description: 'Official Customer Terms and Conditions, Privacy Policy, and legal governance for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/terms',
    canonical: '/terms',
    title: 'Customer Terms and Conditions | Visvasahome',
    description: 'Official Customer Terms and Conditions for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/terms-and-conditions',
    canonical: '/terms-and-conditions',
    title: 'Customer Terms and Conditions | Visvasahome',
    description: 'Official Customer Terms and Conditions for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/terms-of-use',
    canonical: '/terms-of-use',
    title: 'Customer Terms and Conditions | Visvasahome',
    description: 'Official Customer Terms of Use for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/privacy',
    canonical: '/privacy',
    title: 'Customer Privacy Policy | Visvasahome',
    description: 'Official Privacy Policy for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/privacy-policy',
    canonical: '/privacy-policy',
    title: 'Customer Privacy Policy | Visvasahome',
    description: 'Official Privacy Policy for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/cancellation',
    canonical: '/cancellation',
    title: 'Cancellation & Refund Policy | Visvasahome',
    description: 'Official Cancellation & Refund Policy for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/cancellation-policy',
    canonical: '/cancellation-policy',
    title: 'Cancellation & Refund Policy | Visvasahome',
    description: 'Official Cancellation & Refund Policy for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/safety',
    canonical: '/safety',
    title: 'Safety Guidelines | Visvasahome',
    description: 'Official Safety Guidelines and background verification standards for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/safety-guidelines',
    canonical: '/safety-guidelines',
    title: 'Safety Guidelines | Visvasahome',
    description: 'Official Safety Guidelines and background verification standards for VisvasaHome Technologies Private Limited in India.'
  },
  {
    path: '/photo-credits',
    canonical: '/photo-credits',
    title: 'Photo & Media Credits | Visvasahome',
    description: 'Official Photo & Media Credits for VisvasaHome Technologies Private Limited.'
  },
  {
    path: '/delete-account',
    canonical: '/delete-account',
    noindex: true,
    title: 'Delete Your Account | Visvasahome',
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
  const seoProfile = getServiceSeoProfile(svc.id, svc);
  const html = buildHtml(templateHtml, {
    title: seoProfile.title,
    description: seoProfile.description,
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
  const seoProfile = getServiceSeoProfile(targetId, targetSvc);
  const html = buildHtml(templateHtml, {
    title: seoProfile.title,
    description: seoProfile.description,
    canonical: `/services/${targetId}`,
    ogImage: img
  });
  writeHtmlFile(path.join('services', `${alias}.html`), html);
  writeHtmlFile(path.join('service', `${alias}.html`), html);
  count += 2;
}

console.log(`Generated ${count} static HTML route entry files in dist/.`);
