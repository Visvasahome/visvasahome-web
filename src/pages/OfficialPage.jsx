import React from 'react';
import SEO from '../components/SEO.jsx';
import { Link } from 'react-router-dom';
import {
  Building2,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Mail,
  Users,
  Award,
  ArrowRight,
  HeartHandshake,
  Download,
  Lock
} from 'lucide-react';
import hqImg from '../assets/visvasa_hq.jpg';
import founderImg from '../assets/founder_kunal.jpg';

export default function OfficialPage() {
  const citiesList = [
    { name: 'Jaipur (Central)', status: 'C-Scheme, Civil Lines, Bani Park', active: true },
    { name: 'Jaipur (West)', status: 'Vaishali Nagar, Nirman Nagar, Chitrakoot', active: true },
    { name: 'Jaipur (South)', status: 'Mansarovar, Gopalpura, Durgapura', active: true },
    { name: 'Jaipur (East)', status: 'Malviya Nagar, Jagatpura, Raja Park', active: true },
    { name: 'Jaipur (North)', status: 'Vidhyadhar Nagar, Shastri Nagar, Ambabari', active: true },
  ];

  const brandValues = [
    {
      title: 'Trust & Verification',
      desc: 'Trust is built through rigorous police checks, background authentication, and strict onboarding protocols.',
      icon: ShieldCheck,
      color: '#0E1DC7',
      bg: '#EEF0FF'
    },
    {
      title: 'Radical Transparency',
      desc: 'Transparent fixed pricing upfront with no hidden charges, clear scopes of work, and itemized billing.',
      icon: Lock,
      color: '#0284C7',
      bg: '#E0F2FE'
    },
    {
      title: 'Standardized Quality',
      desc: 'Trained professionals following standard operating procedures, backed by our 7-day free re-service promise.',
      icon: Award,
      color: '#D97706',
      bg: '#FEF3C7'
    },
    {
      title: 'Local Empowerment',
      desc: 'Providing dignified earnings, ₹2L health insurance, micro-loans, and scholarship support to service partners.',
      icon: HeartHandshake,
      color: '#EA580C',
      bg: '#FFEDD5'
    },
    {
      title: 'Human Accountability',
      desc: 'A dedicated 7 AM to 10 PM customer happiness team ready to resolve issues and stand behind every service experience.',
      icon: Users,
      color: '#7C3AED',
      bg: '#EDE9FE'
    },
    {
      title: 'Tech-Driven Safety',
      desc: 'In-app real-time tracking, digital verification pins, and SOS emergency protocols for complete peace of mind.',
      icon: Lock,
      color: 'var(--primary)',
      bg: 'var(--primary-light)'
    }
  ];

  const aboutSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About VisvasaHome | Home Services & Construction Platform in Jaipur',
      url: 'https://www.visvasahome.com/about',
      mainEntity: {
        '@id': 'https://www.visvasahome.com/#organization'
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.visvasahome.com/' },
        { '@type': 'ListItem', position: 2, name: 'About VisvasaHome', item: 'https://www.visvasahome.com/about' }
      ]
    }
  ];

  const geoFacts = [
    {
      q: 'What is VisvasaHome?',
      a: 'VisvasaHome is a Jaipur-based home services and construction platform that helps customers connect with local professionals for home repairs, maintenance, cleaning, renovation and construction work.'
    },
    {
      q: 'Where does VisvasaHome operate?',
      a: 'VisvasaHome currently focuses on Jaipur, Rajasthan, India.'
    },
    {
      q: 'What services does VisvasaHome provide?',
      a: 'Its service categories include electricians, plumbing, carpentry, AC repair, home cleaning, construction, renovation and annual maintenance services.'
    },
    {
      q: 'How does VisvasaHome help customers?',
      a: 'VisvasaHome aims to simplify the process of finding home-service professionals by bringing multiple service categories together, improving coordination and promoting trust and accountability.'
    },
    {
      q: 'Who can use VisvasaHome?',
      a: 'Homeowners, tenants and other customers in Jaipur who need home repair, maintenance, cleaning, renovation or construction assistance can explore the platform.'
    },
    {
      q: 'What makes VisvasaHome different?',
      a: 'VisvasaHome focuses on building a trusted local professional network and making home-service discovery and coordination more organised for customers and service providers.'
    }
  ];

  return (
    <div className="page-container" style={{ background: 'var(--bg-page)', minHeight: '100vh', paddingBottom: '96px' }}>
      <SEO
        title="About VisvasaHome | Trusted Home Services & Construction Platform in Jaipur"
        description="Learn about VisvasaHome Technologies Private Limited (CIN: U49219RJ2026PTC118954) — a Jaipur-based home services and construction platform for electricians, plumbers, carpenters, AC repair, cleaning, and renovation."
        canonical="/about"
        keywords="About VisvasaHome, VisvasaHome Technologies Private Limited, home services platform Jaipur, construction and renovation Jaipur, Kunal Mittal"
        schema={aboutSchema}
      />

      {/* ── TOP HERO HEADER ──────────────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '72px 24px 64px',
        background: 'linear-gradient(180deg, #EEF0FF 0%, var(--bg-page) 100%)',
        borderBottom: '1px solid rgba(14, 29, 199, 0.1)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--surface)', border: '1px solid #BFDBFE', padding: '6px 16px', borderRadius: '999px', fontSize: '0.82rem', fontWeight: 700, color: 'var(--primary-dark)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <Building2 size={15} color="var(--primary)" /> Official Corporate Profile
          </div>

          <h1 style={{
            fontSize: 'clamp(1.85rem, 4vw, 3.25rem)',
            fontWeight: 900,
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            textWrap: 'balance',
            color: 'var(--ink-0)',
            maxWidth: '980px',
            margin: '0 auto 18px'
          }}>
            Organizing India’s Home Services with <span style={{ color: 'var(--primary)' }}>Technology & Trust.</span>
          </h1>

          <p style={{
            fontSize: '1.2rem',
            color: 'var(--ink-4)',
            maxWidth: '720px',
            margin: '0 auto 32px',
            lineHeight: 1.6
          }}>
            VisvasaHome Technologies is building the most dependable, transparent, and dignified local home services ecosystem across Jaipur.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/founder" className="btn-primary" style={{ padding: '12px 26px', fontSize: '1rem', borderRadius: '999px', boxShadow: '0 8px 20px rgba(14, 29, 199, 0.25)' }}>
              Meet Our Founder & Story <ArrowRight size={18} />
            </Link>
            <a
              href="#governance"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px',
                fontSize: '0.95rem',
                fontWeight: 600,
                borderRadius: '999px',
                border: '1.5px solid var(--border)',
                background: 'var(--surface)',
                color: 'var(--ink-0)'
              }}
            >
              Corporate Governance
            </a>
            <a
              href="#press-kit"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px',
                fontSize: '0.95rem',
                fontWeight: 600,
                borderRadius: '999px',
                border: '1.5px solid var(--border)',
                background: 'var(--surface)',
                color: 'var(--ink-0)'
              }}
            >
              <Download size={16} color="var(--primary)" /> Media Kit
            </a>
          </div>

        </div>
      </section>


      {/* ── IMPACT IN NUMBERS ────────────────────────────────────────────── */}
      <section style={{ maxWidth: '1200px', margin: '-32px auto 0', padding: '0 24px', position: 'relative', zIndex: 10 }}>
        <div style={{
          background: 'var(--surface)',
          borderRadius: '24px',
          padding: 'clamp(24px, 4vw, 36px) clamp(16px, 4vw, 32px)',
          boxShadow: '0 16px 40px rgba(27,33,44,0.06)',
          border: '1px solid var(--border)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))',
          gap: '20px',
          textAlign: 'center'
        }}>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--primary)', letterSpacing: '-0.02em' }}>1,000+</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--ink-0)', marginTop: '4px' }}>Households Protected</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-4)', marginTop: '2px' }}>Exclusively serving Jaipur</div>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--ink-0)', letterSpacing: '-0.02em' }}>2,500+</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--ink-0)', marginTop: '4px' }}>Verified Professionals</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-4)', marginTop: '2px' }}>Trained & insured workforce</div>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--accent)', letterSpacing: '-0.02em' }}>4.8 / 5.0</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--ink-0)', marginTop: '4px' }}>Average User Rating</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-4)', marginTop: '2px' }}>Verified Jaipur homeowner ratings</div>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--primary-dark)', letterSpacing: '-0.02em' }}>100%</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--ink-0)', marginTop: '4px' }}>Police & ID Verified</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-4)', marginTop: '2px' }}>Government safety standards</div>
          </div>
        </div>
      </section>


      {/* ── HEADQUARTERS & WORKSPACE FEATURE ──────────────────────────────── */}
      <section style={{ maxWidth: '1200px', margin: 'clamp(48px, 6vw, 80px) auto 0', padding: '0 16px' }}>
        <div style={{
          background: 'var(--surface)',
          borderRadius: '28px',
          overflow: 'hidden',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-sm)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          alignItems: 'center'
        }}>
          <div style={{ padding: 'clamp(28px, 5vw, 48px) clamp(16px, 4vw, 40px)' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Technology & Operations
            </span>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--ink-0)', marginTop: '8px', letterSpacing: '-0.02em', lineHeight: 1.25 }}>
              Engineered for Safety, Scale, and Reliability
            </h2>
            <p style={{ color: 'var(--ink-2)', lineHeight: 1.65, fontSize: '1rem', marginTop: '16px' }}>
              From our Jaipur operations headquarters, VisvasaHome manages rapid dispatch algorithms, continuous police and KYC background verification workflows, and specialized vocational training centers across all major residential zones of the Pink City.
            </p>

            <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <CheckCircle2 size={18} color="var(--primary)" />
                <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ink-2)' }}>Centralized background verification & court checks</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <CheckCircle2 size={18} color="var(--primary)" />
                <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ink-2)' }}>Standard Operating Procedure (SOP) training hubs</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <CheckCircle2 size={18} color="var(--primary)" />
                <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ink-2)' }}>Real-time 24/7 safety response & in-app SOS monitoring</span>
              </div>
            </div>
          </div>

          <div style={{ height: '100%', minHeight: '360px' }}>
            <img
              src={hqImg}
              alt="VisvasaHome Headquarters Operations Team"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>


      {/* ── CORE BRAND VALUES & CODE OF CONDUCT ───────────────────────────── */}
      <section style={{ maxWidth: '1200px', margin: 'clamp(48px, 6vw, 80px) auto 0', padding: '0 16px' }}>
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 40px' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Our Guiding Philosophy
          </span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', fontWeight: 900, color: 'var(--ink-0)', marginTop: '8px', letterSpacing: '-0.02em' }}>
            The Visvasa Brand Principles
          </h2>
          <p style={{ fontSize: '1rem', color: 'var(--ink-4)', marginTop: '8px' }}>
            Built on the principles of reliability, absolute transparency, and community trust.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '20px' }}>
          {brandValues.map((v, i) => {
            const IconComponent = v.icon;
            return (
              <div key={i} style={{ background: 'var(--surface)', borderRadius: '20px', padding: '32px', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: v.bg, color: v.color, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '18px' }}>
                  <IconComponent size={24} />
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--ink-0)', marginBottom: '8px' }}>{v.title}</h3>
                <p style={{ fontSize: '0.93rem', color: 'var(--ink-2)', lineHeight: 1.6 }}>{v.desc}</p>
              </div>
            );
          })}
        </div>
      </section>


      {/* ── LEADERSHIP SPOTLIGHT (FOUNDER LINK) ───────────────────────────── */}
      <section style={{ maxWidth: '1200px', margin: 'clamp(48px, 6vw, 80px) auto 0', padding: '0 16px' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--primary-light) 0%, var(--surface) 100%)',
          borderRadius: '28px',
          padding: 'clamp(28px, 5vw, 48px) clamp(16px, 4vw, 40px)',
          border: '1.5px solid #BFDBFE',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '32px',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
            <img
              src={founderImg}
              alt="Kunal Mittal, Founder & CEO"
              style={{ width: '110px', height: '110px', borderRadius: '50%', objectFit: 'cover', objectPosition: 'center 15%', border: '4px solid white', boxShadow: '0 8px 20px rgba(0,0,0,0.1)' }}
            />
            <div>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Leadership Spotlight
              </span>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--ink-0)', marginTop: '4px' }}>Kunal Mittal</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-4)', fontWeight: 600 }}>Founder & Chief Executive Officer</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600, marginTop: '2px' }}>BCA (Full Stack), Apex University</p>
            </div>
          </div>

          <div>
            <p style={{ fontSize: '1.02rem', color: 'var(--ink-2)', lineHeight: 1.65, marginBottom: '20px' }}>
              "We started Visvasa with one mission: to make sure no Indian family ever has to worry about who is entering their home, while giving every hardworking professional the respect, safety, and healthcare they deserve."
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/founder" className="btn-primary" style={{ padding: '10px 22px', fontSize: '0.9rem' }}>
                Read Founder's Full Story <ArrowRight size={16} />
              </Link>
              <a
                href="https://www.linkedin.com/in/kunal-mittal-6a988634a/"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '10px 18px',
                  borderRadius: '999px',
                  background: '#0A66C2',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  textDecoration: 'none',
                  boxShadow: '0 2px 8px rgba(10, 102, 194, 0.2)'
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64c-.95 0-1.72.77-1.72 1.72s.77 1.72 1.72 1.72 1.72-.77 1.72-1.72-.77-1.72-1.72z" />
                </svg>
                LinkedIn Profile
              </a>
              <Link to="/founder#founder-connect" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '10px 18px', borderRadius: '999px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink-2)', fontWeight: 600, fontSize: '0.88rem' }}>
                <Mail size={15} color="var(--primary)" /> Write to Desk
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* ── OPERATIONAL PRESENCE & CITIES ──────────────────────────────────── */}
      <section style={{ maxWidth: '1200px', margin: 'clamp(48px, 6vw, 80px) auto 0', padding: '0 16px' }}>
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 40px' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Footprint
          </span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.3rem)', fontWeight: 900, color: 'var(--ink-0)', marginTop: '8px', letterSpacing: '-0.02em' }}>
            Exclusively Serving Jaipur, Rajasthan
          </h2>
          <p style={{ color: 'var(--ink-4)', marginTop: '8px', fontSize: '1rem' }}>
            Operating with complete zonal coverage across all residential sectors of Jaipur. Other metros expanding soon.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '16px' }}>
          {citiesList.map((c, i) => (
            <div key={i} style={{ background: 'var(--surface)', padding: '24px', borderRadius: '18px', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <MapPin size={18} color="var(--primary)" />
                <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--ink-0)' }}>{c.name}</h4>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--ink-4)', lineHeight: 1.4 }}>{c.status}</p>
              <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#0E1DC7' }}></span>
                <span style={{ fontSize: '0.78rem', color: '#0A159E', fontWeight: 700 }}>Live Operations</span>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* ── ABOUT VISVASAHOME: PLATFORM FACTS & GEO SUMMARY ────────────────── */}
      <section id="about-visvasahome" style={{ maxWidth: '1200px', margin: 'clamp(48px, 6vw, 80px) auto 0', padding: '0 24px' }}>
        <div style={{
          background: 'var(--surface)',
          borderRadius: '28px',
          padding: 'clamp(24px, 4vw, 44px) clamp(18px, 4vw, 36px)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ marginBottom: '28px' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Platform Overview &amp; Verified Facts
            </span>
            <h2 style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.3rem)', fontWeight: 900, color: 'var(--ink-0)', marginTop: '6px', letterSpacing: '-0.02em' }}>
              About VisvasaHome
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '18px', marginBottom: '28px' }}>
            {geoFacts.map((item) => (
              <div key={item.q} style={{ background: 'var(--bg-page)', borderRadius: '18px', padding: '20px', border: '1px solid var(--border)' }}>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: 'var(--ink-0)', marginBottom: '8px' }}>{item.q}</h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--ink-2)', lineHeight: 1.6, margin: 0 }}>{item.a}</p>
              </div>
            ))}
          </div>

          <div style={{ background: '#F4F6FF', borderRadius: '18px', padding: '20px 24px', border: '1px solid #C7D2FE' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--ink-0)', marginBottom: '12px' }}>
              Business Identity
            </h3>
            <dl style={{
              margin: 0,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
              gap: '10px 24px',
              fontSize: '0.92rem'
            }}>
              <div><dt style={{ fontWeight: 700, color: 'var(--ink-0)', display: 'inline' }}>Brand: </dt><dd style={{ display: 'inline', margin: 0, color: 'var(--ink-2)' }}>VisvasaHome</dd></div>
              <div><dt style={{ fontWeight: 700, color: 'var(--ink-0)', display: 'inline' }}>Website: </dt><dd style={{ display: 'inline', margin: 0, color: 'var(--ink-2)' }}>https://www.visvasahome.com/</dd></div>
              <div><dt style={{ fontWeight: 700, color: 'var(--ink-0)', display: 'inline' }}>Business category: </dt><dd style={{ display: 'inline', margin: 0, color: 'var(--ink-2)' }}>Home Services &amp; Construction Platform</dd></div>
              <div><dt style={{ fontWeight: 700, color: 'var(--ink-0)', display: 'inline' }}>Primary location: </dt><dd style={{ display: 'inline', margin: 0, color: 'var(--ink-2)' }}>Jaipur, Rajasthan, India</dd></div>
              <div><dt style={{ fontWeight: 700, color: 'var(--ink-0)', display: 'inline' }}>Service coverage: </dt><dd style={{ display: 'inline', margin: 0, color: 'var(--ink-2)' }}>Jaipur</dd></div>
              <div><dt style={{ fontWeight: 700, color: 'var(--ink-0)', display: 'inline' }}>Main focus: </dt><dd style={{ display: 'inline', margin: 0, color: 'var(--ink-2)' }}>Local home services, maintenance, renovation and construction</dd></div>
            </dl>
          </div>
        </div>
      </section>


      {/* ── CORPORATE GOVERNANCE & OFFICIAL CONTACTS ─────────────────────── */}
      <section id="governance" style={{ maxWidth: '1200px', margin: '80px auto 0', padding: '0 24px' }}>
        <div style={{
          background: 'var(--surface)',
          borderRadius: '28px',
          padding: 'clamp(24px, 4vw, 48px) clamp(18px, 4vw, 36px)',
          border: '1px solid var(--border)',
          boxShadow: '0 12px 36px rgba(27,33,44,0.04)'
        }}>

          <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '24px', marginBottom: '32px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Corporate Governance
            </span>
            <h3 style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--ink-0)', marginTop: '4px' }}>
              Official Corporate Information
            </h3>
            <p style={{ color: 'var(--ink-4)', fontSize: '0.95rem', marginTop: '6px' }}>
              VisvasaHome Technologies operates in full compliance with Indian consumer protection, data safety, and fair labor regulations.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '32px' }}>

            {/* Registered Entity */}
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--ink-0)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Building2 size={18} color="var(--primary)" /> Corporate Entity
              </h4>
              <p style={{ fontSize: '0.92rem', color: 'var(--ink-2)', lineHeight: 1.65 }}>
                <strong>VisvasaHome Technologies Private Limited</strong><br />
                <strong>CIN:</strong> U49219RJ2026PTC118954<br />
                <strong>Incorporated:</strong> 15 October 2026<br />
                <strong>Website:</strong> <a href="https://www.visvasahome.com" style={{ color: 'var(--primary)', fontWeight: 600 }}>visvasahome.com</a>
              </p>
            </div>

            {/* Official Headquarters */}
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--ink-0)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={18} color="var(--primary)" /> Headquarters
              </h4>
              <p style={{ fontSize: '0.92rem', color: 'var(--ink-2)', lineHeight: 1.6 }}>
                VisvasaHome Corporate & Operations Hub<br />
                117 Shiv Vihar E, Gandhi Path Road, Lalarpura,<br />
                Jaipur, Rajasthan 302021, India<br />
                <strong>Contact:</strong> <a href="tel:+919057567160" style={{ color: 'var(--primary)', fontWeight: 600 }}>+91 9057567160</a> · <a href="https://www.instagram.com/visvasahome.in/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: 600 }}>@visvasahome.in</a>
              </p>
            </div>

            {/* Official Communications Directory */}
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--ink-0)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={18} color="var(--primary)" /> Official Directory
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.9rem' }}>
                <div>
                  <span style={{ color: 'var(--ink-4)' }}>Official Email: </span>
                  <a href="mailto:info@visvasahome.com" style={{ color: 'var(--primary)', fontWeight: 600 }}>info@visvasahome.com</a>
                </div>
                <div>
                  <span style={{ color: 'var(--ink-4)' }}>Support &amp; Help: </span>
                  <a href="mailto:help@visvasahome.com" style={{ color: 'var(--primary)', fontWeight: 600 }}>help@visvasahome.com</a>
                </div>
                <div>
                  <span style={{ color: 'var(--ink-4)' }}>Founder's Desk: </span>
                  <a href="mailto:founder@visvasahome.com" style={{ color: 'var(--primary)', fontWeight: 600 }}>founder@visvasahome.com</a>
                </div>
                <div>
                  <span style={{ color: 'var(--ink-4)' }}>Careers &amp; Talent: </span>
                  <a href="mailto:careers@visvasahome.com" style={{ color: 'var(--primary)', fontWeight: 600 }}>careers@visvasahome.com</a>
                </div>
                <div>
                  <span style={{ color: 'var(--ink-4)' }}>Press &amp; Media: </span>
                  <a href="mailto:press@visvasahome.com" style={{ color: 'var(--primary)', fontWeight: 600 }}>press@visvasahome.com</a>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* ── PRESS & MEDIA KIT SECTION ────────────────────────────────────── */}
      <section id="press-kit" style={{ maxWidth: '1200px', margin: 'clamp(48px, 6vw, 80px) auto 0', padding: '0 16px' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--ink-0) 0%, var(--primary-dark) 100%)',
          borderRadius: '28px',
          padding: 'clamp(28px, 5vw, 48px) clamp(16px, 4vw, 36px)',
          color: 'white',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '28px',
          alignItems: 'center'
        }}>
          <div>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#60A5FA', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Media & Brand Kit
            </span>
            <h3 style={{ fontSize: '2rem', fontWeight: 900, color: 'white', marginTop: '6px' }}>
              Official Press Assets
            </h3>
            <p style={{ color: '#D1D5DB', fontSize: '0.98rem', lineHeight: 1.6, marginTop: '8px' }}>
              Download official high-resolution logos, brand guidelines, founder imagery, and verified company boilerplate for press articles and features.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'flex-start' }}>
            <a
              href="mailto:press@visvasahome.com?subject=Press%20Kit%20Request"
              className="btn-primary"
              style={{ background: '#0E1DC7', color: '#FFFFFF', fontWeight: 700, padding: '12px 24px' }}
            >
              <Download size={16} /> Request Press Kit (.ZIP)
            </a>
            <Link
              to="/partner"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.12)', color: 'white', padding: '12px 22px', borderRadius: '999px', fontWeight: 600, border: '1px solid rgba(255,255,255,0.2)' }}
            >
              Partner Network Details →
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
