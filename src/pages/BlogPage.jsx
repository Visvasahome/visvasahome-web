import React, { useState } from 'react';
import SEO from '../components/SEO.jsx';
import { ArrowRight, ArrowLeft, Calendar, User, Clock } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import founderImg from '../assets/founder_kunal.jpg';

const blogPosts = [
  {
    id: 1,
    title: 'VisvasaHome: Our Journey in the Pink City',
    excerpt: 'How we started building the most reliable home services platform in Jaipur, and our vision for the future of local services in India.',
    date: 'Oct 8, 2026',
    readTime: '4 min read',
    author: 'Kunal Mittal',
    category: 'Company News',
    imageUrl: founderImg,
    imagePosition: 'center 70%',
    content: [
      'When we launched VisvasaHome in Jaipur, our goal was simple: make booking a trustworthy, trained domestic professional as reliable and transparent as ordering groceries in 15 minutes.',
      'Across Vaishali Nagar, Mansarovar, Malviya Nagar, and C-Scheme, families told us the same story — unpredictable absences, unclear pricing, and constant anxiety about letting unverified help into their homes.',
      'We spent months listening to both sides: households seeking peace of mind, and hardworking domestic professionals seeking dignity, timely bank payouts, and safety protections. Today, every Visvasa Pro completes identity authentication, permanent address verification, and practical SOP training before their first booking.',
      'Jaipur is our launchpad, and we are expanding neighborhood by neighborhood with one promise: transparent pricing, verified professionals, and doorstep arrival in minutes.'
    ]
  },
  {
    id: 2,
    title: '5 Tips for Maintaining Your AC During Summer',
    excerpt: 'Keep your cooling systems running efficiently with these simple, expert-approved maintenance tips before the intense summer hits.',
    date: 'Sep 24, 2026',
    readTime: '3 min read',
    author: 'Operations Team',
    category: 'Home Care',
    imageUrl: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&q=80',
    imagePosition: 'center center',
    content: [
      'Jaipur summers push air conditioners to peak load for months on end. A clogged filter or dusty condenser coil forces your compressor to work 30% harder, driving up electricity bills and causing sudden water leaks.',
      '1. Wash indoor mesh filters every 2–3 weeks during peak dust storms. Clean filters restore airflow immediately.',
      '2. Book a foam-jet deep service once before peak summer to clear evaporator coils and flush the drain line.',
      '3. Keep the outdoor condenser unit shaded and unobstructed so hot air exhausts freely.',
      '4. Set your thermostat to 24°C paired with a ceiling fan — it cuts power draw while keeping rooms evenly cool.',
      '5. Check refrigerant pressure if cooling drops noticeably rather than running the unit continuously on low.'
    ]
  },
  {
    id: 3,
    title: 'Why We Background Check Every Professional',
    excerpt: 'Trust is the foundation of VisvasaHome. Learn about our rigorous multi-step verification process for every service partner we onboard.',
    date: 'Sep 15, 2026',
    readTime: '3 min read',
    author: 'Trust & Safety',
    category: 'Safety',
    imageUrl: 'https://images.unsplash.com/photo-1584433144859-1fc3ab64a957?w=800&q=80',
    imagePosition: 'center center',
    content: [
      'Inviting someone into your personal living space requires complete confidence. That is why background verification at VisvasaHome is non-negotiable.',
      'Every partner completes government-issued ID verification (Aadhaar & PAN), permanent address checks, reference screening, and an in-person skills orientation at our Jaipur hub.',
      'Once live, every job is backed by OTP start verification, live arrival tracking, an in-app SOS safety line, and continuous post-visit customer ratings.'
    ]
  },
  {
    id: 4,
    title: 'Monsoon Home Prep: Preventing Dampness, Pests & Leaks',
    excerpt: 'A practical Jaipur homeowner checklist for clearing balcony drains, sealing seepage points, and keeping pests out during monsoon rains.',
    date: 'Aug 29, 2026',
    readTime: '4 min read',
    author: 'Home Care Desk',
    category: 'Maintenance',
    imageUrl: '/media/services/catalog/pest-control.jpg',
    imagePosition: 'center center',
    content: [
      'A few hours of preventive checks before heavy monsoon showers can save thousands in wall repairs and appliance damage.',
      'Clear terrace and balcony drain traps of dry leaves and dust so rainwater never backs up toward wooden doors.',
      'Inspect bathroom silicone joints, under-sink pipes, and window tracks for early seepage or mold growth.',
      'Seal kitchen cabinet gaps with odorless cockroach gel treatment before humidity drives insects indoors.'
    ]
  },
  {
    id: 5,
    title: 'How Hourly Bookings Save Time for Busy Households',
    excerpt: 'Why stacking dusting, utensils, laundry folding, and kitchen prep into a single 60-minute booking beats juggling multiple schedules.',
    date: 'Aug 12, 2026',
    readTime: '3 min read',
    author: 'Product Team',
    category: 'Guides',
    imageUrl: '/media/services/catalog/hourly-bookings.png',
    imagePosition: 'center center',
    content: [
      'Some days you do not need a 5-hour deep clean — you just need an extra pair of reliable hands for 60 minutes before guests arrive or after a hectic workday.',
      'With VisvasaHome Hourly Bookings, you choose 30, 60, or 120 minutes and prioritize whichever chores matter most that day: sweeping & mopping, dishwashing, ironing, or vegetable prep.',
      'One verified Pro handles your custom checklist in a single visit at a flat, upfront hourly rate.'
    ]
  },
  {
    id: 6,
    title: 'How to Choose a Reliable Electrician in Jaipur',
    excerpt: 'Safety checks, transparent scope, and what to look for before hiring an electrician for switchboards, MCB repairs, or appliance wiring in Jaipur.',
    date: 'Nov 12, 2026',
    readTime: '4 min read',
    author: 'VisvasaHome Editorial',
    category: 'Electrical Safety',
    imageUrl: '/media/services/catalog/hourly-bookings.png',
    imagePosition: 'center center',
    relatedLinks: [
      { label: 'Switch & Socket Repair in Jaipur', to: '/services/switch-socket-repair' },
      { label: 'MCB & Fuse Box Repair', to: '/services/mcb-fuse-repair' }
    ],
    content: [
      'Electrical faults such as loose power sockets, sparking switches, or repeated MCB tripping require timely inspection by a trained technician rather than temporary fixes.',
      '1. Check clear scope before work starts: confirm whether the issue needs a switch replacement, earthing check, or dedicated AC/geyser wiring line.',
      '2. Verify safety habits: proper insulation testing, correct wire gauge sizing for heavy loads, and turning off mains supply before servicing distribution boards.',
      '3. Prefer upfront labour estimates so there are no surprises after installation or repair work.'
    ]
  },
  {
    id: 7,
    title: '7 Signs Your Home Needs Professional Plumbing Repairs',
    excerpt: 'From slow bathroom drains to damp wall patches and dripping mixers, spot plumbing faults early before water damage escalates.',
    date: 'Nov 18, 2026',
    readTime: '4 min read',
    author: 'VisvasaHome Editorial',
    category: 'Plumbing Guide',
    imageUrl: '/media/services/catalog/bathroom-cleaning.png',
    imagePosition: 'center center',
    relatedLinks: [
      { label: 'Pipe Leak Repair in Jaipur', to: '/services/pipe-leak-repair' },
      { label: 'Drainage & Blockage Clearing', to: '/services/drainage-blockage' }
    ],
    content: [
      'Minor plumbing leaks often go unnoticed for weeks behind vanity cabinets or under kitchen sinks, slowly swelling woodwork and staining walls.',
      'Watch out for continuous dripping taps, low shower water pressure, gurgling floor drains, damp ceiling spots below bathrooms, foul sink odours, noisy motor pumps, or loose flush valves.',
      'Scheduling prompt pipe leak inspection or tap washer replacement keeps water wastage low and protects bathroom tiles and cabinetry.'
    ]
  },
  {
    id: 8,
    title: 'AC Servicing vs AC Repair: What Does Your Home Need?',
    excerpt: 'Understand the difference between routine AC filter/coil servicing and targeted AC repair for cooling loss or indoor water leaks.',
    date: 'Nov 25, 2026',
    readTime: '3 min read',
    author: 'Home Care Desk',
    category: 'AC Care',
    imageUrl: '/media/services/catalog/fan-cleaning.png',
    imagePosition: 'center center',
    relatedLinks: [
      { label: 'AC Basic & Deep Service in Jaipur', to: '/services/ac-deep-service' },
      { label: 'AC Not Cooling Repair', to: '/services/ac-not-cooling' }
    ],
    content: [
      'Homeowners often confuse seasonal AC servicing with fault repair. Routine AC Basic or Deep Service is ideal before summer or after dust storms to remove dust from evaporator coils, filters, and drain lines.',
      'However, if your split or window AC runs continuously without cooling, drips water indoors, trips power, or shows PCB error codes, you need a dedicated AC repair inspection.',
      'Booking the right scope upfront helps technicians arrive prepared for cleaning or diagnostic fault-finding in Jaipur homes.'
    ]
  }
];

export default function BlogPage() {
  const { id } = useParams();
  const [visibleCount, setVisibleCount] = useState(6);

  const selectedPost = id ? blogPosts.find(p => String(p.id) === String(id)) : null;

  if (id && selectedPost) {
    const articleSchema = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: selectedPost.title,
        description: selectedPost.excerpt,
        author: { '@type': 'Person', name: selectedPost.author },
        publisher: { '@id': 'https://www.visvasahome.com/#organization' },
        mainEntityOfPage: `https://www.visvasahome.com/blog/${selectedPost.id}`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.visvasahome.com/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.visvasahome.com/blog' },
          { '@type': 'ListItem', position: 3, name: selectedPost.title, item: `https://www.visvasahome.com/blog/${selectedPost.id}` }
        ]
      }
    ];

    return (
      <div className="page-container" style={{ padding: 'clamp(36px, 6vw, 64px) 16px 80px', maxWidth: '820px', margin: '0 auto', minHeight: '80vh' }}>
        <SEO
          title={`${selectedPost.title} | VisvasaHome Blog`}
          description={selectedPost.excerpt}
          canonical={`/blog/${selectedPost.id}`}
          schema={articleSchema}
        />

        <Link
          to="/blog"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            color: 'var(--primary)',
            fontWeight: 700,
            fontSize: '0.92rem',
            marginBottom: 24,
          }}
        >
          <ArrowLeft size={16} /> Back to all articles
        </Link>

        <article style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 24, overflow: 'hidden' }}>
          <div style={{ height: 'clamp(220px, 35vw, 360px)', width: '100%', overflow: 'hidden', background: 'var(--bg-page)' }}>
            <img
              src={selectedPost.imageUrl}
              alt={selectedPost.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/media/services/catalog/hourly-bookings.png';
              }}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: selectedPost.imagePosition || 'center' }}
            />
          </div>

          <div style={{ padding: 'clamp(24px, 4vw, 44px)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 16, fontSize: '0.85rem', color: 'var(--ink-4)', fontWeight: 600 }}>
              <span style={{ color: 'var(--primary)', background: 'var(--primary-light)', padding: '4px 12px', borderRadius: 999 }}>
                {selectedPost.category}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Calendar size={14} /> {selectedPost.date}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Clock size={14} /> {selectedPost.readTime}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <User size={14} /> {selectedPost.author}
              </span>
            </div>

            <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 900, color: 'var(--ink-0)', lineHeight: 1.2, marginBottom: 20 }}>
              {selectedPost.title}
            </h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, color: 'var(--ink-2)', fontSize: '1.04rem', lineHeight: 1.75 }}>
              {selectedPost.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {selectedPost.relatedLinks && (
              <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {selectedPost.relatedLinks.map((rl) => (
                  <Link
                    key={rl.to}
                    to={rl.to}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 999,
                      border: '1px solid #C7D2FE',
                      background: '#EEF0FF',
                      color: 'var(--primary-dark)',
                      fontWeight: 700,
                      fontSize: '0.86rem',
                      textDecoration: 'none'
                    }}
                  >
                    {rl.label} &rarr;
                  </Link>
                ))}
              </div>
            )}

            <div style={{ marginTop: 36, paddingTop: 24, borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/services" className="btn-primary">
                Explore Home Services <ArrowRight size={16} />
              </Link>
              <Link to="/blog" style={{ color: 'var(--ink-2)', fontWeight: 600, fontSize: '0.92rem' }}>
                More from the blog &rarr;
              </Link>
            </div>
          </div>
        </article>
      </div>
    );
  }

  const visiblePosts = blogPosts.slice(0, visibleCount);
  const hasMore = visibleCount < blogPosts.length;

  const blogIndexSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.visvasahome.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.visvasahome.com/blog' }
    ]
  };

  return (
    <div className="page-container" style={{ padding: 'clamp(40px, 6vw, 80px) 16px 80px', maxWidth: '1000px', margin: '0 auto', minHeight: '80vh' }}>
      <SEO
        title="Home Care Blog & Jaipur Maintenance Guides | VisvasaHome"
        description="Expert electrician, plumbing, AC care, cleaning, and home maintenance guides for Jaipur households from VisvasaHome."
        canonical="/blog"
        schema={blogIndexSchema}
      />
      <div style={{ textAlign: 'center', marginBottom: 'clamp(32px, 5vw, 56px)' }}>
        <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '16px', letterSpacing: '-0.02em' }}>Blog</h1>
        <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: 'var(--ink-4)', maxWidth: '600px', margin: '0 auto' }}>
          Notes from the VisvasaHome team.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 'clamp(20px, 4vw, 32px)' }}>
        {visiblePosts.map((post) => (
          <article key={post.id} style={{ display: 'flex', flexDirection: 'column', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden', transition: 'box-shadow 0.2s' }}>
            <Link to={`/blog/${post.id}`} style={{ height: '200px', width: '100%', overflow: 'hidden', display: 'block', background: 'var(--bg-page)' }}>
              <img
                src={post.imageUrl}
                alt={post.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/media/services/catalog/hourly-bookings.png';
                }}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: post.imagePosition || 'center' }}
              />
            </Link>

            <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', fontSize: '0.85rem', color: 'var(--ink-4)', fontWeight: 600 }}>
                <span style={{ color: 'var(--primary)', background: 'var(--primary-light)', padding: '4px 10px', borderRadius: '12px' }}>
                  {post.category}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={14} /> {post.date}
                </span>
              </div>

              <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '12px', lineHeight: 1.3 }}>
                <Link to={`/blog/${post.id}`} style={{ color: 'var(--ink-0)' }}>
                  {post.title}
                </Link>
              </h2>

              <p style={{ color: 'var(--ink-4)', marginBottom: '24px', lineHeight: 1.6, flex: 1 }}>
                {post.excerpt}
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', color: 'var(--ink-2)', fontWeight: 600 }}>
                  <User size={16} /> {post.author}
                </span>
                <Link to={`/blog/${post.id}`} style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>
                  Read More <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {hasMore && (
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <button
            type="button"
            onClick={() => setVisibleCount(blogPosts.length)}
            className="btn-primary"
            style={{ background: 'transparent', color: 'var(--ink-2)', border: '1px solid var(--border)', display: 'inline-flex' }}
          >
            Load More Posts
          </button>
        </div>
      )}
    </div>
  );
}
