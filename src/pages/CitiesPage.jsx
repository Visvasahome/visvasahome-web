import React from 'react';
import { MapPin, CheckCircle2, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO.jsx';

const jaipurZones = [
  {
    zone: 'West Jaipur',
    areas: 'Vaishali Nagar, Chitrakoot, Nirman Nagar, Shyam Nagar, Vidyut Nagar, Gandhi Path, Sirsi Road',
    coverage: '100% Active • Under 15m arrival'
  },
  {
    zone: 'South Jaipur',
    areas: 'Mansarovar (All Sectors), Gopalpura Bypass, Durgapura, Mahaveer Nagar, New Sanganer Road',
    coverage: '100% Active • Under 15m arrival'
  },
  {
    zone: 'Central Jaipur',
    areas: 'C-Scheme, Civil Lines, Bani Park, Ashok Nagar, MI Road, Tilak Nagar',
    coverage: '100% Active • Under 15m arrival'
  },
  {
    zone: 'East Jaipur',
    areas: 'Malviya Nagar, Jagatpura, Raja Park, Jawahar Nagar, Tonk Road, Siddharth Nagar',
    coverage: '100% Active • Under 15m arrival'
  },
  {
    zone: 'North Jaipur',
    areas: 'Vidhyadhar Nagar, Shastri Nagar, Ambabari, Murlipura, Sikar Road',
    coverage: '100% Active • Under 15m arrival'
  }
];

const upcomingCities = [
  'Delhi NCR', 'Mumbai', 'Bangalore', 'Pune', 'Hyderabad', 'Ahmedabad', 'Chandigarh'
];

export default function CitiesPage() {
  const citiesSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.visvasahome.com/' },
      { '@type': 'ListItem', position: 2, name: 'Jaipur Service Areas', item: 'https://www.visvasahome.com/cities' }
    ]
  };

  return (
    <div className="page-container" style={{ padding: 'clamp(36px, 6vw, 64px) clamp(16px, 4vw, 24px) 80px', maxWidth: '1000px', margin: '0 auto', minHeight: '80vh' }}>
      <SEO
        title="Home Services in Jaipur Areas | Vaishali Nagar, Mansarovar, Jagatpura, Malviya Nagar - VisvasaHome"
        description="Explore VisvasaHome service coverage across Jaipur, including Vaishali Nagar, Mansarovar, Jagatpura, Malviya Nagar, C-Scheme, Raja Park, and surrounding areas."
        canonical="/cities"
        keywords="home services Vaishali Nagar, home services Mansarovar, home services Jagatpura, home services Malviya Nagar, home services C-Scheme Jaipur"
        schema={citiesSchema}
      />

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 'clamp(32px, 5vw, 56px)' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '0.12em', textTransform: 'uppercase', display: 'inline-block', marginBottom: '12px' }}>
          Active Location
        </span>
        <h1 style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3rem)', fontWeight: 900, marginBottom: '16px', color: 'var(--ink-0)', letterSpacing: '-0.02em' }}>
          Serving Jaipur, Rajasthan
        </h1>
        <p style={{ fontSize: 'clamp(1rem, 2vw, 1.15rem)', color: 'var(--ink-4)', maxWidth: '640px', margin: '0 auto', lineHeight: 1.6 }}>
          VisvasaHome is currently live exclusively in the Pink City. We provide verified, on-demand house help in under 15 minutes across all residential societies and localities of Jaipur.
        </p>
      </div>

      {/* Main Active City Showcase */}
      <div style={{
        background: 'var(--surface)',
        borderRadius: '24px',
        border: '1.5px solid #BFDBFE',
        padding: 'clamp(20px, 4vw, 36px)',
        boxShadow: 'var(--shadow-md)',
        marginBottom: '48px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '28px', borderBottom: '1px solid var(--border)', paddingBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'var(--primary-light)', color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MapPin size={30} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--ink-0)', margin: 0 }}>
                Jaipur (Pink City)
              </h2>
              <span style={{ fontSize: '0.92rem', color: 'var(--ink-4)', fontWeight: 600 }}>Rajasthan • Launch & Operational Hub</span>
            </div>
          </div>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'var(--border-blue)', color: 'var(--primary)', padding: '6px 16px', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 800 }}>
            <CheckCircle2 size={16} /> Fully Operational (100% Coverage)
          </div>
        </div>

        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--ink-0)', marginBottom: '16px' }}>
          Jaipur Zonal Coverage & Delivery Times:
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {jaipurZones.map((z, idx) => (
            <div key={idx} style={{ background: 'var(--bg-page)', borderRadius: '16px', padding: '20px 24px', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
                <strong style={{ fontSize: '1.05rem', color: 'var(--ink-0)' }}>{z.zone}</strong>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-dark)', background: 'var(--primary-light)', padding: '2px 10px', borderRadius: '999px' }}>
                  {z.coverage}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-2)', lineHeight: 1.5 }}>
                {z.areas}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Expansion Section (Coming Soon) */}
      <div style={{ marginBottom: '56px' }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Future Expansion
          </span>
          <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--ink-0)', marginTop: '4px' }}>
            Coming Soon to Other Metros
          </h3>
          <p style={{ fontSize: '0.95rem', color: 'var(--ink-4)', marginTop: '6px' }}>
            After setting the gold standard of trust in Jaipur, we are preparing to launch in other key cities.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))', gap: '12px' }}>
          {upcomingCities.map((c) => (
            <div key={c} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '14px', padding: '14px 10px', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Clock size={15} color="var(--ink-4)" />
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--ink-2)' }}>{c}</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--ink-4)', background: 'var(--bg-page)', padding: '2px 6px', borderRadius: '4px' }}>Soon</span>
            </div>
          ))}
        </div>
      </div>

      {/* Locality Service Links & Area FAQs */}
      <div style={{
        background: 'var(--surface)',
        borderRadius: '24px',
        border: '1px solid var(--border)',
        padding: 'clamp(22px, 4vw, 32px)',
        marginBottom: '48px'
      }}>
        <h2 style={{ fontSize: 'clamp(1.35rem, 2.8vw, 1.75rem)', fontWeight: 900, color: 'var(--ink-0)', marginBottom: '10px' }}>
          Services Available Across Jaipur Neighborhoods
        </h2>
        <p style={{ fontSize: '0.94rem', color: 'var(--ink-3)', lineHeight: 1.6, marginBottom: '18px' }}>
          Homeowners and tenants in Vaishali Nagar, Mansarovar, Jagatpura, Malviya Nagar, and C-Scheme can book the following home services directly:
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '26px' }}>
          {[
            { label: 'Electrician in Jaipur', to: '/services/switch-socket-repair' },
            { label: 'Plumber in Jaipur', to: '/services/pipe-leak-repair' },
            { label: 'AC Repair in Jaipur', to: '/services/ac-basic-service' },
            { label: 'Carpenter in Jaipur', to: '/services/door-repair' },
            { label: 'Home Cleaning Jaipur', to: '/services/1bhk-deep-clean' },
            { label: 'Bathroom Cleaning', to: '/services/bathroom-basic' },
            { label: 'Browse All Services', to: '/services' }
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              style={{
                padding: '8px 14px',
                borderRadius: '999px',
                border: '1px solid #C7D2FE',
                background: '#EEF0FF',
                color: 'var(--primary-dark)',
                fontWeight: 700,
                fontSize: '0.86rem',
                textDecoration: 'none'
              }}
            >
              {item.label} →
            </Link>
          ))}
        </div>

        <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--ink-0)', marginBottom: '12px' }}>
          Jaipur Coverage FAQs
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '14px' }}>
          <div style={{ background: 'var(--bg-page)', borderRadius: '14px', padding: '16px', border: '1px solid var(--border)' }}>
            <strong style={{ display: 'block', color: 'var(--ink-0)', fontSize: '0.94rem', marginBottom: '6px' }}>
              Are electricians, plumbers, and AC technicians available in Vaishali Nagar, Mansarovar &amp; Jagatpura?
            </strong>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-3)', lineHeight: 1.55 }}>
              Yes, VisvasaHome covers West, South, East, Central, and North Jaipur zones including Vaishali Nagar, Mansarovar, Jagatpura, Malviya Nagar, and C-Scheme.
            </p>
          </div>
          <div style={{ background: 'var(--bg-page)', borderRadius: '14px', padding: '16px', border: '1px solid var(--border)' }}>
            <strong style={{ display: 'block', color: 'var(--ink-0)', fontSize: '0.94rem', marginBottom: '6px' }}>
              How do I book a local service in my Jaipur society?
            </strong>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-3)', lineHeight: 1.55 }}>
              Browse any service page for scope and pricing details, call our Jaipur helpline at +91 90575 67160, or book through the VisvasaHome mobile app.
            </p>
          </div>
        </div>
      </div>

      {/* Locality Request Banner */}
      <div style={{
        background: 'linear-gradient(135deg, var(--ink-0) 0%, var(--primary-dark) 100%)',
        borderRadius: '24px',
        padding: 'clamp(32px, 5vw, 48px) clamp(16px, 4vw, 32px)',
        color: 'white',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, marginBottom: '12px' }}>
          Want VisvasaHome in your society or city?
        </h2>
        <p style={{ color: '#D1D5DB', fontSize: '1rem', maxWidth: '520px', margin: '0 auto 28px', lineHeight: 1.6 }}>
          Whether you live in a newly developed society in Jaipur or another city, drop us a request and we'll prioritize your area.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <a href="mailto:help@visvasahome.com?subject=Society%20Locality%20Request" className="btn-primary" style={{ background: '#0E1DC7', color: '#FFFFFF', fontWeight: 700, padding: '12px 24px' }}>
            Request Your Locality
          </a>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.12)', color: 'white', padding: '12px 22px', borderRadius: '999px', fontWeight: 600, border: '1px solid rgba(255,255,255,0.2)' }}>
            Back to Home →
          </Link>
        </div>
      </div>

    </div>
  );
}
