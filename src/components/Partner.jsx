import React from 'react';
import { ArrowRight, CheckCircle2, Heart, ShieldCheck, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const perks = [
  '₹2 Lakh Health & Accidental Insurance',
  'Weekly on-time guaranteed payouts',
  'Kids educational scholarships',
  '24/7 dedicated in-app SOS & Safety Hubs',
  'Free uniform, toolkit & certification',
  'Zero commission exploitation — keep your earnings',
];

export default function Partner() {
  return (
    <section className="partner-section" id="partner" style={{ padding: 'clamp(48px, 8vw, 96px) 20px', background: 'var(--bg-page)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 'clamp(32px, 5vw, 56px)', alignItems: 'center' }}>

        {/* Left Column: Text & Perks */}
        <div>
          <span style={{
            display: 'inline-block',
            color: 'var(--primary)',
            fontWeight: 800,
            letterSpacing: '0.15em',
            fontSize: '0.85rem',
            marginBottom: '12px',
            textTransform: 'uppercase'
          }}>
            Partner With Us
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: 900,
            color: 'var(--ink-0)',
            lineHeight: 1.15,
            marginBottom: '16px',
            letterSpacing: '-0.02em'
          }}>
            Grow your income with dignity and respect.
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--ink-4)', lineHeight: 1.6, marginBottom: '28px' }}>
            Join 100+ verified domestic professionals in Jaipur earning in the top 10% bracket of the sector with VisvasaHome.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '14px', marginBottom: '36px' }}>
            {perks.map((p, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <CheckCircle2 size={18} color="var(--primary)" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--ink-2)' }}>{p}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Link
              to="/partner"
              className="btn-primary"
              style={{
                padding: '14px 28px',
                fontSize: '1rem',
                borderRadius: '999px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              Become a Professional <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* Right Column: Earnings Highlight Card */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{
            background: 'var(--surface)',
            borderRadius: '28px',
            padding: '36px',
            boxShadow: '0 20px 48px rgba(0,0,0,0.06)',
            border: '1px solid var(--border)',
            maxWidth: '420px',
            width: '100%'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'var(--primary-light)', color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <TrendingUp size={24} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--ink-0)', margin: 0 }}>High-Earning Partners</h4>
                <span style={{ fontSize: '0.82rem', color: 'var(--ink-4)' }}>Average monthly payouts</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'var(--bg-page)', borderRadius: '16px', border: '1px solid var(--border)' }}>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.95rem', color: 'var(--ink-0)' }}>Full-Time House Help</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--ink-4)' }}>Hourly & Multi-service</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)' }}>₹38,000+</span>
                  <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--ink-4)' }}>/ month</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'var(--bg-page)', borderRadius: '16px', border: '1px solid var(--border)' }}>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.95rem', color: 'var(--ink-0)' }}>Kitchen & Cleaning Pro</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--ink-4)' }}>Daily recurrent slots</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)' }}>₹45,000+</span>
                  <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--ink-4)' }}>/ month</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'var(--bg-page)', borderRadius: '16px', border: '1px solid var(--border)' }}>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.95rem', color: 'var(--ink-0)' }}>Express Clean Specialist</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--ink-4)' }}>Instant dispatch 15m</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)' }}>₹52,000+</span>
                  <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--ink-4)' }}>/ month</span>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--border)', textAlign: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 700 }}>
                100% On-Time Weekly Bank Transfers
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
