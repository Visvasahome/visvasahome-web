import React, { useState } from 'react';
import SEO from '../components/SEO.jsx';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  HeartHandshake,
  Mail,
  Send,
  CheckCircle2,
  Award,
  Quote,
  Clock,
  Heart,
  ArrowRight
} from 'lucide-react';
import founderImg from '../assets/founder_kunal.jpg';

export default function FounderPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'feedback',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitting(true);
    // Simulate direct dispatch to founder's desk
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', category: 'feedback', message: '' });
    }, 800);
  };

  return (
    <div className="page-container" style={{ background: 'var(--bg-page)', minHeight: '100vh', paddingBottom: '96px' }}>
      <SEO
        title="Founder Message | Visvasa Home"
        description="A note from Kunal, Founder of Visvasa Home, on modernizing domestic help and building dignity, trust, and transparency for home services."
        canonical="/founder"
      />

      {/* ── TOP HERO SECTION ────────────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '72px 24px 64px',
        background: 'linear-gradient(180deg, #EEF0FF 0%, var(--bg-page) 100%)',
        borderBottom: '1px solid rgba(14, 29, 199, 0.1)'
      }}>
        <div style={{
          position: 'absolute',
          top: '-120px',
          right: '-100px',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(14, 29, 199, 0.12) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none'
        }} />

        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>

          {/* Breadcrumb / Top Tag */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'var(--surface)',
              border: '1px solid #BFDBFE',
              color: 'var(--primary-dark)',
              padding: '6px 14px',
              borderRadius: '999px',
              fontSize: '0.82rem',
              fontWeight: 700,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              boxShadow: '0 2px 8px rgba(14, 29, 199, 0.08)'
            }}>
              <Award size={14} color="var(--primary)" /> Founder's Desk & Leadership
            </span>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: 'clamp(28px, 4vw, 48px)',
            alignItems: 'center'
          }}>

            {/* Left Column: Heading & Vision Hook */}
            <div>
              <h1 style={{
                fontSize: 'clamp(2.4rem, 4vw, 3.4rem)',
                fontWeight: 900,
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                color: 'var(--ink-0)',
                marginBottom: '20px'
              }}>
                "Trust is not just our name. <br />
                <span style={{ color: 'var(--primary)' }}>It is our foundational promise."</span>
              </h1>

              <p style={{
                fontSize: '1.2rem',
                color: 'var(--ink-2)',
                lineHeight: 1.6,
                marginBottom: '28px',
                maxWidth: '580px'
              }}>
                Visvasahome is built on a simple conviction: home services should never feel like a gamble. Indian families deserve absolute peace of mind, and local service professionals deserve dignity, security, and fair living wages.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginBottom: '32px' }}>
                <a
                  href="#founder-letter"
                  className="btn-primary"
                  style={{
                    padding: '12px 26px',
                    fontSize: '1rem',
                    borderRadius: '999px',
                    boxShadow: '0 8px 20px rgba(14, 29, 199, 0.25)'
                  }}
                >
                  Read Founder's Letter <ArrowRight size={18} />
                </a>
                <a
                  href="#founder-connect"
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
                    color: 'var(--ink-0)',
                    transition: 'all 0.2s'
                  }}
                >
                  <Mail size={16} color="var(--primary)" /> Write to Kunal Mittal
                </a>
              </div>

              {/* Quick Trust Highlights */}
              <div className="founder-stats-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 90px), 1fr))',
                gap: '16px',
                borderTop: '1px solid #D6D8E0',
                paddingTop: '20px'
              }}>
                <div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>1,000+</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-4)', fontWeight: 600 }}>Households Protected</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--ink-0)' }}>2,500+</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-4)', fontWeight: 600 }}>Empowered Pros</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent)' }}>4.8★</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-4)', fontWeight: 600 }}>Trust Rating</div>
                </div>
              </div>
            </div>

            {/* Right Column: Founder Profile Card */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{
                background: 'var(--surface)',
                borderRadius: '28px',
                padding: '24px',
                boxShadow: '0 20px 48px rgba(0,0,0,0.08)',
                border: '1px solid #D6D8E0',
                maxWidth: '420px',
                width: '100%',
                position: 'relative'
              }}>
                <div style={{
                  borderRadius: '20px',
                  overflow: 'hidden',
                  position: 'relative',
                  marginBottom: '20px',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.06)'
                }}>
                  <img
                    src={founderImg}
                    alt="Kunal Mittal - Founder & CEO of VisvasaHome"
                    style={{ width: '100%', height: '400px', objectFit: 'cover', objectPosition: 'center 15%' }}
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '12px',
                    background: 'rgba(27, 33, 44, 0.88)',
                    backdropFilter: 'blur(8px)',
                    color: 'white',
                    padding: '6px 14px',
                    borderRadius: '999px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <CheckCircle2 size={14} color="#60A5FA" /> Verified Founder & CEO
                  </div>
                </div>

                <div style={{ textAlign: 'left' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                    <h3 style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--ink-0)' }}>Kunal Mittal</h3>
                    <span style={{ fontSize: '0.82rem', color: 'var(--primary)', fontWeight: 700, background: 'var(--primary-light)', padding: '3px 12px', borderRadius: '12px' }}>
                      Founder & CEO
                    </span>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--ink-4)', marginBottom: '6px', fontWeight: 600 }}>
                    VisvasaHome Technologies • Jaipur, Rajasthan, India
                  </p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--primary)', marginBottom: '16px', fontWeight: 600 }}>
                    BCA (Full Stack), Apex University
                  </p>

                  <p style={{ fontSize: '0.92rem', color: 'var(--ink-2)', fontStyle: 'italic', lineHeight: 1.55, marginBottom: '20px', background: 'var(--surface)', padding: '14px 16px', borderRadius: '14px', borderLeft: '3px solid var(--primary)' }}>
                    "Every home we enter is a sacred space. That's why verified safety, transparent technology, and human dignity are the foundational pillars everything at Visvasa is built on."
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border)', paddingTop: '16px', gap: '10px', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <a
                        href="https://www.linkedin.com/in/kunal-mittal-6a988634a/"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Kunal Mittal LinkedIn Profile"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '8px 14px',
                          borderRadius: '999px',
                          background: '#0A66C2',
                          color: '#FFFFFF',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          textDecoration: 'none',
                          boxShadow: '0 2px 8px rgba(10, 102, 194, 0.25)',
                          transition: 'all 0.2s'
                        }}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64c-.95 0-1.72.77-1.72 1.72s.77 1.72 1.72 1.72 1.72-.77 1.72-1.72-.77-1.72-1.72-1.72z" />
                        </svg>
                        LinkedIn
                      </a>
                      <a
                        href="mailto:founder@visvasahome.com"
                        aria-label="Email Kunal Mittal"
                        style={{
                          width: '34px', height: '34px', borderRadius: '50%', background: '#E8E9EE', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-2)', transition: 'all 0.2s'
                        }}
                      >
                        <Mail size={16} />
                      </a>
                    </div>

                    <a
                      href="#founder-connect"
                      style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '4px' }}
                    >
                      Write to Desk →
                    </a>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>


      {/* ── THE GENESIS / WHY VISVASAHOME WAS BORN ─────────────────────────── */}
      <section style={{ maxWidth: '1200px', margin: '80px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 56px' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            The Genesis
          </span>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--ink-0)', marginTop: '8px', letterSpacing: '-0.02em' }}>
            Why I Started VisvasaHome
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--ink-4)', marginTop: '12px' }}>
            A broken system on both sides: anxiety for Indian households, and insecurity for domestic workers. Here is the story behind the change.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '24px' }}>

          <div style={{ background: 'var(--surface)', padding: '36px 32px', borderRadius: '24px', border: '1px solid #D6D8E0', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#FEE2E2', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px', color: '#DC2626' }}>
              <Clock size={24} />
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '12px', color: 'var(--ink-0)' }}>
              The Household Dilemma
            </h3>
            <p style={{ color: 'var(--ink-2)', lineHeight: 1.65, fontSize: '0.98rem' }}>
              Like millions of working families in India, I experienced the daily struggle of finding reliable help. You depend on unverified word-of-mouth recommendations, unpredictable absences, fluctuating rates, and zero safety verification. Inviting a stranger into your private home always came with anxiety.
            </p>
          </div>

          <div style={{ background: 'var(--surface)', padding: '36px 32px', borderRadius: '24px', border: '1px solid #D6D8E0', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#FEF3C7', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px', color: '#D97706' }}>
              <HeartHandshake size={24} />
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '12px', color: 'var(--ink-0)' }}>
              The Worker Exploitation
            </h3>
            <p style={{ color: 'var(--ink-2)', lineHeight: 1.65, fontSize: '0.98rem' }}>
              When I spoke directly to domestic workers, cleaners, and handymen, the reality was heartbreaking. Middlemen cut huge commissions, payments were routinely delayed, and none had access to health insurance, emergency loans, or even basic respect. They were trapped in financial insecurity.
            </p>
          </div>

          <div style={{ background: 'var(--surface)', padding: '36px 32px', borderRadius: '24px', border: '1px solid #BFDBFE', boxShadow: '0 8px 24px rgba(14, 29, 199, 0.08)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px', color: 'var(--primary-dark)' }}>
              <ShieldCheck size={24} />
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '12px', color: 'var(--primary-dark)' }}>
              The Visvasa Solution
            </h3>
            <p style={{ color: 'var(--ink-2)', lineHeight: 1.65, fontSize: '0.98rem' }}>
              The word <strong>"Visvasa"</strong> means Trust in Sanskrit. I resolved to build an ecosystem where technology guarantees background safety, transparent fixed rates, and instant booking for homes, while treating our service professionals as respected, insured, well-compensated partners.
            </p>
          </div>

        </div>
      </section>


      {/* ── THE 4 FOUNDER PILLARS (NON-NEGOTIABLES) ────────────────────────── */}
      <section style={{ maxWidth: '1200px', margin: '80px auto 0', padding: '0 24px' }}>
        <div style={{
          background: 'var(--ink-0)',
          borderRadius: '32px',
          padding: 'clamp(36px, 5vw, 64px) clamp(16px, 4vw, 36px)',
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ maxWidth: '700px', marginBottom: '40px' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#60A5FA', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Executive Philosophy
            </span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)', fontWeight: 900, marginTop: '8px', color: 'white', letterSpacing: '-0.02em' }}>
              Our 4 Non-Negotiable Guarantees
            </h2>
            <p style={{ color: '#9CA3AF', marginTop: '12px', fontSize: '1.05rem', lineHeight: 1.6 }}>
              From day one, these four principles have guided every product decision, training manual, and code release at VisvasaHome.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '20px' }}>

            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '20px', padding: '28px', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ color: '#60A5FA', marginBottom: '16px' }}><ShieldCheck size={32} /></div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'white', marginBottom: '8px' }}>1. Zero-Compromise Vetting</h4>
              <p style={{ fontSize: '0.92rem', color: '#CBD5E1', lineHeight: 1.6 }}>
                Every professional undergoes government ID authentication, permanent address verification, and criminal background checks before their first job.
              </p>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '20px', padding: '28px', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ color: '#F97316', marginBottom: '16px' }}><Heart size={32} /></div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'white', marginBottom: '8px' }}>2. Worker Welfare & Dignity</h4>
              <p style={{ fontSize: '0.92rem', color: '#CBD5E1', lineHeight: 1.6 }}>
                Our partners earn in the top 10% bracket of the sector, backed by ₹2 Lakh health insurance, micro-credit facilities, and educational scholarships for their kids.
              </p>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '20px', padding: '28px', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ color: '#38BDF8', marginBottom: '16px' }}><Award size={32} /></div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'white', marginBottom: '8px' }}>3. Honest, Fixed Pricing</h4>
              <p style={{ fontSize: '0.92rem', color: '#CBD5E1', lineHeight: 1.6 }}>
                No haggling, no unexpected surcharges at your doorstep. Scope of work and pricing are transparently locked before service commencement.
              </p>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '20px', padding: '28px', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ color: '#60A5FA', marginBottom: '16px' }}><Heart size={32} /></div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'white', marginBottom: '8px' }}>4. 100% Happiness Guarantee</h4>
              <p style={{ fontSize: '0.92rem', color: '#CBD5E1', lineHeight: 1.6 }}>
                If any service is unsatisfactory, we arrange a prompt re-service without questions or issue a full credit. We own the outcome from start to finish.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* ── FOUNDER'S PERSONAL LETTER ─────────────────────────────────────── */}
      <section id="founder-letter" style={{ maxWidth: '900px', margin: '80px auto 0', padding: '0 24px' }}>
        <div style={{
          background: 'var(--surface)',
          borderRadius: '28px',
          padding: 'clamp(24px, 5vw, 56px) clamp(18px, 4vw, 44px)',
          border: '1px solid #D6D8E0',
          boxShadow: '0 16px 40px rgba(0,0,0,0.04)',
          position: 'relative'
        }}>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', borderBottom: '1px solid #E8E9EE', paddingBottom: '24px', marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                <Quote size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--ink-0)' }}>A Personal Letter from Kunal Mittal</h3>
                <span style={{ fontSize: '0.82rem', color: 'var(--ink-4)' }}>To our homeowners, partners, and team members</span>
              </div>
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--ink-4)', fontWeight: 600 }}>
              Jaipur, Rajasthan, India
            </div>
          </div>

          <div style={{ fontSize: '1.05rem', color: 'var(--ink-2)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <p>
              <strong>Dear Friends,</strong>
            </p>
            <p>
              When I set out to build VisvasaHome, people told me that domestic services in India are too chaotic to organize. They said it's impossible to guarantee consistent quality across thousands of daily household bookings, or that domestic workers would never adopt digital standards.
            </p>
            <p>
              They were wrong. Because they treated service professionals as anonymous commodities rather than skilled human partners.
            </p>
            <p>
              At VisvasaHome, we believe that when a worker is paid fairly, treated with dignity, and given the training they need, they take immense pride in their craftsmanship. When they walk through your doorway wearing our badge, they carry not just cleaning gear or toolkits, but the reputation of our entire community.
            </p>
            <p>
              To our homeowners: Thank you for inviting us into your homes and placing your faith in us. We treat that privilege with the utmost seriousness. To our partner professionals: You are the heartbeat of this company. Every effort we make is to ensure you and your families thrive.
            </p>
            <p>
              My personal inbox is always open to anyone with an idea, critique, or experience to share. We are in this together, building India’s most trusted home services family.
            </p>
          </div>

          <div style={{ marginTop: '40px', borderTop: '1px solid #E8E9EE', paddingTop: '28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.5rem', fontWeight: 700, color: 'var(--ink-0)', fontStyle: 'italic' }}>
                Kunal Mittal
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--ink-4)', fontWeight: 600 }}>
                Founder & CEO, VisvasaHome Technologies Private Limited
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 700 }}>
                #TrustDeliveredLocally
              </span>
              <a
                href="https://www.linkedin.com/in/kunal-mittal-6a988634a/"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.84rem',
                  color: '#0A66C2',
                  fontWeight: 700,
                  textDecoration: 'none'
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64c-.95 0-1.72.77-1.72 1.72s.77 1.72 1.72 1.72 1.72-.77 1.72-1.72-.77-1.72-1.72z" />
                </svg>
                Connect on LinkedIn →
              </a>
            </div>
          </div>

        </div>
      </section>


      {/* ── MILESTONES & JOURNEY ───────────────────────────────────────────── */}
      <section style={{ maxWidth: '1100px', margin: '80px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Our Trajectory
          </span>
          <h2 style={{ fontSize: 'clamp(1.65rem, 4vw, 2.3rem)', fontWeight: 900, color: 'var(--ink-0)', marginTop: '8px', letterSpacing: '-0.02em' }}>
            Milestones of Trust & Growth
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '20px' }}>

          <div style={{ background: 'var(--surface)', padding: '28px', borderRadius: '20px', border: '1px solid #D6D8E0', boxShadow: 'var(--shadow-sm)' }}>
            <span style={{ display: 'inline-block', fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary)', background: 'var(--primary-light)', padding: '4px 12px', borderRadius: '8px', marginBottom: '14px' }}>
              Phase 1 • 2024
            </span>
            <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--ink-0)', marginBottom: '8px' }}>Jaipur Launch & Foundation</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-4)', lineHeight: 1.5 }}>
              Launched in Jaipur with 25 highly vetted professionals across Vaishali Nagar & Mansarovar. Proved the hourly flexible domestic help model with 98% repeat bookings.
            </p>
          </div>

          <div style={{ background: 'var(--surface)', padding: '28px', borderRadius: '20px', border: '1px solid #D6D8E0', boxShadow: 'var(--shadow-sm)' }}>
            <span style={{ display: 'inline-block', fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary)', background: 'var(--primary-light)', padding: '4px 12px', borderRadius: '8px', marginBottom: '14px' }}>
              Phase 2 • 2025
            </span>
            <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--ink-0)', marginBottom: '8px' }}>All-Jaipur Zonal Scale</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-4)', lineHeight: 1.5 }}>
              Expanded complete 15-minute dispatch coverage across West, South, East, Central & North Jaipur. Introduced Partner Health Insurance & Kids Education Fund.
            </p>
          </div>

          <div style={{ background: 'var(--surface)', padding: '28px', borderRadius: '20px', border: '1px solid #D6D8E0', boxShadow: 'var(--shadow-sm)' }}>
            <span style={{ display: 'inline-block', fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary)', background: 'var(--primary-light)', padding: '4px 12px', borderRadius: '8px', marginBottom: '14px' }}>
              Phase 3 • 2026
            </span>
            <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--ink-0)', marginBottom: '8px' }}>1,000+ Happy Households</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-4)', lineHeight: 1.5 }}>
              Crossing 1,000+ households served with an average rating of 4.8★. Pioneered 15-minute quick dispatch and complete home AMC coverage.
            </p>
          </div>

          <div style={{ background: 'linear-gradient(135deg, #EEF0FF 0%, #C7CDFC 100%)', padding: '28px', borderRadius: '20px', border: '1px solid #BFDBFE' }}>
            <span style={{ display: 'inline-block', fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary-dark)', background: 'white', padding: '4px 12px', borderRadius: '8px', marginBottom: '14px' }}>
              The Vision Ahead
            </span>
            <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--primary-dark)', marginBottom: '8px' }}>Pan-India Empowerment</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-2)', lineHeight: 1.5 }}>
              Building the operating system for every Indian household, empowering over 25,000 skilled professionals with micro-entrepreneurship.
            </p>
          </div>

        </div>
      </section>


      {/* ── DIRECT LINE TO FOUNDER'S DESK (FORM) ───────────────────────────── */}
      <section id="founder-connect" style={{ maxWidth: '800px', margin: 'clamp(48px, 6vw, 80px) auto 0', padding: '0 16px' }}>
        <div style={{
          background: 'var(--surface)',
          borderRadius: '28px',
          padding: 'clamp(28px, 5vw, 48px) clamp(16px, 4vw, 36px)',
          border: '1px solid #D6D8E0',
          boxShadow: '0 12px 36px rgba(0,0,0,0.06)'
        }}>

          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'var(--primary-light)', color: 'var(--primary-dark)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <Mail size={28} />
            </div>
            <h3 style={{ fontSize: 'clamp(1.4rem, 3vw, 1.85rem)', fontWeight: 800, color: 'var(--ink-0)' }}>
              Direct Line to Kunal Mittal's Desk
            </h3>
            <p style={{ color: 'var(--ink-4)', fontSize: '0.95rem', maxWidth: '520px', margin: '8px auto 0' }}>
              Whether you are a customer with feedback, a professional with suggestions, or an investor/partner exploring opportunities, your message goes straight to Kunal Mittal.
            </p>
          </div>

          {submitted ? (
            <div style={{
              background: '#EEF0FF',
              border: '1.5px solid #BFDBFE',
              borderRadius: '20px',
              padding: '32px 20px',
              textAlign: 'center'
            }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <CheckCircle2 size={24} />
              </div>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary-dark)', marginBottom: '8px' }}>
                Message Received by Kunal Mittal's Desk!
              </h4>
              <p style={{ color: 'var(--ink-2)', fontSize: '0.95rem', maxWidth: '480px', margin: '0 auto 20px' }}>
                Thank you for reaching out. Kunal Mittal personally reads all communications. You will receive a response at your email address shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="btn-primary"
                style={{ padding: '8px 20px', fontSize: '0.9rem' }}
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--ink-2)', marginBottom: '6px' }}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '12px',
                      border: '1px solid #CBD5E1',
                      fontSize: '0.95rem',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--ink-2)', marginBottom: '6px' }}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="rahul@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '12px',
                      border: '1px solid #CBD5E1',
                      fontSize: '0.95rem',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--ink-2)', marginBottom: '6px' }}>
                  What is this regarding?
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: '1px solid #CBD5E1',
                    fontSize: '0.95rem',
                    outline: 'none',
                    background: 'var(--bg-page)',
                    boxSizing: 'border-box'
                  }}
                >
                  <option value="feedback">Customer Experience & Direct Feedback</option>
                  <option value="partner_welfare">Service Partner Welfare / Idea</option>
                  <option value="partnership">Strategic Partnership / Business Alliance</option>
                  <option value="press">Media & Press Interview</option>
                  <option value="general">General Note / Hello</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--ink-2)', marginBottom: '6px' }}>
                  Your Message to Kunal Mittal *
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Share your thoughts, suggestions, or feedback candidly..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: '1px solid #CBD5E1',
                    fontSize: '0.95rem',
                    outline: 'none',
                    resize: 'vertical',
                    boxSizing: 'border-box',
                    fontFamily: 'inherit'
                  }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginTop: '8px' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--ink-4)' }}>
                  Direct mail: <a href="mailto:founder@visvasahome.com" style={{ color: 'var(--primary)', fontWeight: 600 }}>founder@visvasahome.com</a>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary"
                  style={{
                    padding: '12px 28px',
                    fontSize: '0.95rem',
                    borderRadius: '999px',
                    opacity: submitting ? 0.7 : 1
                  }}
                >
                  {submitting ? 'Delivering...' : (
                    <>
                      <Send size={16} /> Send to Kunal Mittal's Desk
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>
      </section>


      {/* ── FOOTER CALL TO ACTION BANNER ─────────────────────────────────── */}
      <section style={{ maxWidth: '1100px', margin: '80px auto 0', padding: '0 24px' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--ink-0) 0%, var(--primary-dark) 100%)',
          borderRadius: '28px',
          padding: 'clamp(28px, 5vw, 56px) clamp(18px, 4vw, 36px)',
          color: 'white',
          textAlign: 'center',
          boxShadow: 'var(--shadow-lg)'
        }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '16px' }}>
            Experience Trusted Home Care Today
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#D1D5DB', maxWidth: '600px', margin: '0 auto 32px' }}>
            Discover verified cleaners, domestic helpers, and home technicians ready to serve you with excellence.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link to="/services" className="btn-primary" style={{ background: '#0E1DC7', color: '#FFFFFF', fontWeight: 700, padding: '12px 28px' }}>
              Explore All Services
            </Link>
            <Link to="/about" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.12)', color: 'white', padding: '12px 24px', borderRadius: '999px', fontWeight: 600, border: '1px solid rgba(255,255,255,0.2)' }}>
              View Official Corporate Profile →
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
