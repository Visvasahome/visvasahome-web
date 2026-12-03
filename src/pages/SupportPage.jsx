import React from 'react';
import SEO from '../components/SEO.jsx';
import { PhoneCall, Mail, Clock, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const topFaqs = [
  {
    q: 'How fast will my Visvasa Pro arrive in Jaipur?',
    a: 'In live Jaipur localities (Vaishali Nagar, Mansarovar, C-Scheme, Malviya Nagar, etc.), a background-verified Visvasa Pro arrives at your doorstep in under 15 minutes.'
  },
  {
    q: 'Can I pay after the service is completed?',
    a: 'Yes, 100%! You never have to pay an advance. You can pay via UPI or Cash directly after inspecting the work.'
  },
  {
    q: 'How are Visvasa Professionals verified?',
    a: 'All pros undergo Aadhaar verification, police background verification, and mandatory in-person skills training before visiting customer homes.'
  }
];

export default function SupportPage() {
  return (
    <div className="page-container" style={{ padding: '0 0 80px 0', background: 'var(--bg-page)', minHeight: '80vh' }}>
      <SEO
        title="Customer Support & Help Center | Visvasa Home"
        description="24x7 customer support, booking inquiries, grievance redressal, and safety assistance for Visvasa Home users in Jaipur."
        canonical="/support"
      />

      {/* Top Banner section */}
      <section style={{ padding: 'clamp(40px, 6vw, 72px) 16px 36px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-100px', left: '-100px', width: '360px', height: '360px', background: 'var(--primary)', filter: 'blur(100px)', opacity: 0.1, zIndex: 0, borderRadius: '50%', pointerEvents: 'none' }}></div>
        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 800, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '14px', background: 'var(--primary-light)', padding: '5px 14px', borderRadius: 999 }}>
            <Clock size={14} /> Support Available 7 AM to 10 PM
          </span>
          <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3.2rem)', fontWeight: 900, marginBottom: '16px', letterSpacing: '-0.02em', color: 'var(--ink-0)', lineHeight: 1.15 }}>
            We're here to help you.
          </h1>
          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.18rem)', color: 'var(--ink-4)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
            Have a question about a booking, service quality, or partner onboarding? Our Jaipur happiness team is ready.
          </p>
        </div>
      </section>

      {/* Contact Cards Section */}
      <section style={{ padding: '0 16px 56px' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '20px' }}>

          {/* Customer Support via Email */}
          <div style={{ background: 'var(--surface)', border: '1.5px solid var(--border)', borderRadius: '20px', padding: 'clamp(24px, 4vw, 32px) clamp(18px, 4vw, 24px)', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Mail size={26} color="var(--primary)" />
                </div>
              </div>
              <p style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>
                Email Support
              </p>
              <a href="mailto:info@visvasahome.com" style={{ display: 'block', color: 'var(--primary)', fontWeight: 800, fontSize: '1.15rem', marginBottom: '6px', wordBreak: 'break-word' }}>
                info@visvasahome.com
              </a>
              <a href="mailto:help@visvasahome.com" style={{ display: 'block', color: 'var(--ink-2)', fontWeight: 700, fontSize: '0.92rem', marginBottom: '10px', wordBreak: 'break-word' }}>
                help@visvasahome.com
              </a>
              <p style={{ color: 'var(--ink-4)', fontSize: '0.92rem', margin: 0, lineHeight: 1.5 }}>
                Average response time: under 30 minutes during support hours.
              </p>
            </div>
          </div>

          {/* Direct Phone Call Support */}
          <a href="tel:+919057567160" style={{ background: 'var(--surface)', border: '1.5px solid var(--border)', borderRadius: '20px', padding: 'clamp(24px, 4vw, 32px) clamp(18px, 4vw, 24px)', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textDecoration: 'none', transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <PhoneCall size={26} color="var(--primary)" />
                </div>
              </div>
              <p style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>
                Direct Helpline (Jaipur HQ)
              </p>
              <p style={{ color: 'var(--primary)', fontWeight: 900, fontSize: '1.3rem', margin: '0 0 10px 0' }}>
                +91 9057567160
              </p>
              <p style={{ color: 'var(--ink-4)', fontSize: '0.88rem', margin: 0, lineHeight: 1.5 }}>
                117 Shiv Vihar E, Gandhi Path Road, Lalarpura, Jaipur · @visvasahome.in
              </p>
            </div>
          </a>

          {/* Partner & Buddy Inquiries */}
          <div style={{ background: 'var(--surface)', border: '1.5px solid var(--border)', borderRadius: '20px', padding: 'clamp(24px, 4vw, 32px) clamp(18px, 4vw, 24px)', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ShieldCheck size={26} color="var(--primary)" />
                </div>
              </div>
              <p style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>
                Partner Onboarding
              </p>
              <Link to="/partner" style={{ display: 'block', color: 'var(--primary)', fontWeight: 800, fontSize: '1.15rem', marginBottom: '10px' }}>
                Join as a Pro &rarr;
              </Link>
              <p style={{ color: 'var(--ink-4)', fontSize: '0.92rem', margin: 0, lineHeight: 1.5 }}>
                Earn up to ₹55,000/month with health benefits & insurance.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Quick FAQs */}
      <section style={{ padding: '0 16px 56px' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Common Questions
            </span>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 800, color: 'var(--ink-0)', margin: '8px 0 0' }}>
              Quick Answers
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {topFaqs.map((faq, i) => (
              <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '20px 24px' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink-0)', marginBottom: '8px' }}>
                  {faq.q}
                </h3>
                <p style={{ fontSize: '0.93rem', color: 'var(--ink-3)', margin: 0, lineHeight: 1.6 }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '24px' }}>
            <Link to="/frequently-asked-questions" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', fontWeight: 700, fontSize: '0.95rem' }}>
              <span>View all FAQs & Answers</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section style={{ padding: '0 16px 40px' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', background: 'linear-gradient(135deg, var(--primary-light) 0%, var(--surface) 100%)', borderRadius: '24px', padding: 'clamp(36px, 5vw, 60px) clamp(20px, 4vw, 36px)', textAlign: 'center', position: 'relative', overflow: 'hidden', border: '1px solid var(--border)' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', fontWeight: 800, color: 'var(--ink-0)', marginBottom: '14px', letterSpacing: '-0.02em' }}>
            Get trusted house help in minutes.
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--ink-3)', maxWidth: '580px', margin: '0 auto 28px', lineHeight: 1.6 }}>
            Download the VisvasaHome app and book your first verified service in Jaipur today.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/services" className="btn-primary" style={{ padding: '14px 28px', fontSize: '1rem', borderRadius: 999 }}>
              <Sparkles size={18} />
              <span>Explore All Services</span>
            </Link>
            <a href="tel:+919057567160" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 24px', borderRadius: 999, border: '1.5px solid var(--border)', background: 'var(--surface)', color: 'var(--ink-0)', fontWeight: 700, textDecoration: 'none' }}>
              <PhoneCall size={18} />
              <span>Call Helpline</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
