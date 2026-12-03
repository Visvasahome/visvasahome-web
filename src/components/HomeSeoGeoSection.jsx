import React from 'react';
import { Link } from 'react-router-dom';
import {
  Zap,
  Wrench,
  Hammer,
  Wind,
  Sparkles,
  Building2,
  CalendarCheck,
  ArrowRight,
  CheckCircle2,
  MapPin
} from 'lucide-react';

const SERVICE_OVERVIEW_CARDS = [
  {
    title: 'Electrician Services',
    desc: 'Get help with electrical repairs, switchboard issues, wiring, lighting installation, fan installation and other household electrical requirements.',
    categoryHref: '/services?category=electrician',
    directHref: '/services/switch-socket-repair',
    directLabel: 'Switch & Socket Repair',
    icon: Zap
  },
  {
    title: 'Plumbing Services',
    desc: 'Find plumbing assistance for leaking taps, pipe repairs, bathroom fittings, drainage issues, water connections and other plumbing work.',
    categoryHref: '/services?category=plumbing',
    directHref: '/services/pipe-leak-repair',
    directLabel: 'Pipe Leak Repair',
    icon: Wrench
  },
  {
    title: 'Carpentry Services',
    desc: 'Get assistance with furniture repairs, door adjustments, installations, fittings, shelves and customised carpentry requirements.',
    categoryHref: '/services?category=carpentry',
    directHref: '/services/door-repair',
    directLabel: 'Door & Lock Repair',
    icon: Hammer
  },
  {
    title: 'AC Repair & Maintenance',
    desc: 'Find assistance for AC inspection, servicing, cooling issues, installation and routine air-conditioner maintenance.',
    categoryHref: '/services?category=ac-services',
    directHref: '/services/ac-basic-service',
    directLabel: 'AC Servicing at Home',
    icon: Wind
  },
  {
    title: 'Home Cleaning Services',
    desc: 'Explore home cleaning solutions for everyday household cleaning, kitchen cleaning, bathroom cleaning, sofa cleaning and other cleaning requirements.',
    categoryHref: '/services?category=cleaning',
    directHref: '/services/bathroom-basic',
    directLabel: 'Bathroom & Home Cleaning',
    icon: Sparkles
  },
  {
    title: 'Construction & Renovation',
    desc: 'Connect with local contractors and professionals for home construction, renovation, repair, improvement and related project requirements.',
    categoryHref: '/services?category=painting',
    directHref: '/services/1bhk-painting',
    directLabel: 'Painting & Renovation',
    icon: Building2
  },
  {
    title: 'Annual Maintenance Services (AMC)',
    desc: 'Explore maintenance subscription options for planned home maintenance and recurring service requirements.',
    categoryHref: '/services',
    directHref: '/services/hourly-1hr',
    directLabel: 'Recurring & Hourly Maintenance',
    icon: CalendarCheck
  }
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Local Professional Network',
    desc: 'Connect with service professionals working in Jaipur.'
  },
  {
    title: 'Multiple Home Services',
    desc: 'Explore different household services through one platform.'
  },
  {
    title: 'Convenient Booking',
    desc: 'Find and request services without searching through multiple contacts.'
  },
  {
    title: 'Better Coordination',
    desc: 'Keep service requirements and communication organised.'
  },
  {
    title: 'Trust-Focused Approach',
    desc: 'We aim to improve accountability and confidence when customers hire local professionals.'
  }
];

/**
 * Structured SEO + GEO section on the homepage giving search engines, AI answer engines,
 * and Jaipur homeowners clear factual service coverage and internal links.
 */
export default function HomeSeoGeoSection() {
  return (
    <section
      id="jaipur-home-services"
      aria-labelledby="jaipur-services-heading"
      style={{
        padding: 'clamp(48px, 6vw, 76px) 0',
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)'
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(16px, 4vw, 36px)' }}>
        {/* Intro Block */}
        <div style={{ maxWidth: 820, marginBottom: 'clamp(32px, 5vw, 48px)' }}>
          <span style={{
            display: 'inline-block',
            fontSize: '0.8rem',
            fontWeight: 800,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--primary)',
            marginBottom: 10
          }}>
            Jaipur Home Services Platform
          </span>
          <h2
            id="jaipur-services-heading"
            style={{
              fontSize: 'clamp(1.85rem, 3.8vw, 2.75rem)',
              fontWeight: 900,
              color: 'var(--ink-0)',
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
              marginBottom: 16
            }}
          >
            Home Services Available in Jaipur
          </h2>
          <p style={{ fontSize: '1.03rem', color: 'var(--ink-2)', lineHeight: 1.68, marginBottom: 12 }}>
            Finding a reliable professional for your home should not be complicated. VisvasaHome is a Jaipur-based home services and construction platform that connects homeowners with skilled local professionals for everyday repairs, maintenance, renovation and construction requirements.
          </p>
          <p style={{ fontSize: '1.03rem', color: 'var(--ink-2)', lineHeight: 1.68, marginBottom: 12 }}>
            From electricians and plumbers to carpenters, AC repair professionals and construction contractors, VisvasaHome helps customers discover home-service solutions through one platform.
          </p>
          <p style={{ fontSize: '1.03rem', color: 'var(--ink-3)', lineHeight: 1.68, margin: 0 }}>
            Our focus is simple: make home services more organised, accessible and dependable through better coordination, transparent communication and accountability.
          </p>
        </div>

        {/* 7 Core Service Categories Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: 18,
          marginBottom: 'clamp(40px, 5vw, 56px)'
        }}>
          {SERVICE_OVERVIEW_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                style={{
                  background: 'var(--bg-page)',
                  border: '1px solid var(--border)',
                  borderRadius: 20,
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 14
                }}
              >
                <div>
                  <div style={{
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    background: 'var(--primary-light)',
                    color: 'var(--primary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 14
                  }}>
                    <Icon size={20} />
                  </div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--ink-0)', marginBottom: 8 }}>
                    <Link to={card.categoryHref} style={{ color: 'inherit', textDecoration: 'none' }}>
                      {card.title}
                    </Link>
                  </h3>
                  <p style={{ fontSize: '0.94rem', color: 'var(--ink-3)', lineHeight: 1.6, margin: 0 }}>
                    {card.desc}
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                  <Link
                    to={card.directHref}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      fontSize: '0.86rem',
                      fontWeight: 700,
                      color: 'var(--primary)',
                      textDecoration: 'none'
                    }}
                  >
                    {card.directLabel} <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Why Choose VisvasaHome + Local Focus */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: 24,
          alignItems: 'stretch'
        }}>
          <div style={{
            background: 'var(--bg-page)',
            border: '1px solid var(--border)',
            borderRadius: 24,
            padding: 'clamp(22px, 4vw, 32px)'
          }}>
            <h2 style={{ fontSize: 'clamp(1.4rem, 2.8vw, 1.85rem)', fontWeight: 900, color: 'var(--ink-0)', marginBottom: 18 }}>
              Why Choose VisvasaHome?
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {WHY_CHOOSE_ITEMS.map((item) => (
                <li key={item.title} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <CheckCircle2 size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: 3 }} />
                  <div style={{ fontSize: '0.95rem', lineHeight: 1.55, color: 'var(--ink-2)' }}>
                    <strong style={{ color: 'var(--ink-0)' }}>{item.title}:</strong> {item.desc}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #EEF0FF 0%, var(--bg-page) 100%)',
            border: '1px solid #C7D2FE',
            borderRadius: 24,
            padding: 'clamp(22px, 4vw, 32px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 18
          }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--primary)', fontWeight: 800, fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
                <MapPin size={15} /> Serving Jaipur, Rajasthan
              </div>
              <h2 style={{ fontSize: 'clamp(1.4rem, 2.8vw, 1.85rem)', fontWeight: 900, color: 'var(--ink-0)', marginBottom: 12 }}>
                Your Local Home Services Platform in Jaipur
              </h2>
              <p style={{ fontSize: '0.96rem', color: 'var(--ink-2)', lineHeight: 1.65, marginBottom: 12 }}>
                Whether you need an electrician for a wiring issue, a plumber for a leaking pipe, a carpenter for furniture repairs, an AC technician for servicing or a contractor for renovation work, VisvasaHome aims to make finding the right home-service professional easier.
              </p>
              <p style={{ fontSize: '0.96rem', color: 'var(--ink-2)', lineHeight: 1.65, marginBottom: 12 }}>
                We currently focus on serving customers across Jaipur, Rajasthan — including Vaishali Nagar, Mansarovar, Jagatpura, Malviya Nagar, and C-Scheme.
              </p>
              <p style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--primary-dark)', margin: 0 }}>
                VisvasaHome — Your Home. Your Trust. Our Responsibility.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/services" className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.92rem' }}>
                Explore All Services <ArrowRight size={15} />
              </Link>
              <Link
                to="/cities"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '10px 18px',
                  borderRadius: 999,
                  border: '1.5px solid var(--border)',
                  background: 'var(--surface)',
                  color: 'var(--ink-0)',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  textDecoration: 'none'
                }}
              >
                Jaipur Service Areas
              </Link>
              <Link
                to="/about"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '10px 18px',
                  borderRadius: 999,
                  border: '1.5px solid var(--border)',
                  background: 'var(--surface)',
                  color: 'var(--ink-0)',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  textDecoration: 'none'
                }}
              >
                About VisvasaHome
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
