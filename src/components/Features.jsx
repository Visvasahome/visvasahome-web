import React from 'react';
import { Home, Clock, User } from 'lucide-react';

const stats = [
  { icon: Home,  number: '1,000+', label: 'Households that trust us' },
  { icon: Clock, number: '10,00,000+', label: 'Hours saved' },
  { icon: User,  number: '10,000+', label: 'VisvasaHome Professionals' },
];

export default function Features() {
  return (
    <section className="features-section" id="why-us" style={{ padding: '96px 20px', background: 'var(--bg-page)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ marginBottom: '48px', maxWidth: '800px' }}>
          <span style={{ 
            display: 'inline-block', 
            color: 'var(--primary)', 
            fontWeight: 800, 
            letterSpacing: '0.15em', 
            fontSize: '0.85rem', 
            marginBottom: '16px',
            textTransform: 'uppercase'
          }}>
            Why Us?
          </span>
          <h2 style={{ 
            fontSize: 'clamp(1.9rem, 4.5vw, 3.6rem)', 
            fontWeight: 800, 
            color: 'var(--ink-0)', 
            lineHeight: 1.15, 
            marginBottom: '16px',
            letterSpacing: '-0.02em'
          }}>
            No more planning around your house help.
          </h2>
          <p style={{ fontSize: '1.125rem', color: 'var(--ink-4)', fontWeight: 500 }}>
            Our team of verified VisvasaHome Professionals are always on time.
          </p>
        </div>

        <div className="features-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', 
          gap: '24px' 
        }}>
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} style={{
                background: 'var(--surface)',
                borderRadius: '24px',
                padding: 'clamp(20px, 4vw, 32px) clamp(16px, 4vw, 24px)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '16px',
                border: '1px solid var(--border)'
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'color-mix(in srgb, var(--primary) 15%, transparent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)',
                  flexShrink: 0,
                  marginTop: '4px'
                }}>
                  <Icon size={16} strokeWidth={2.5} />
                </div>
                <div>
                  <div style={{ 
                    fontSize: '2rem', 
                    fontWeight: 800, 
                    color: 'var(--ink-0)', 
                    marginBottom: '4px',
                    letterSpacing: '-0.01em'
                  }}>
                    {stat.number}
                  </div>
                  <div style={{ color: 'var(--ink-4)', fontSize: '0.95rem', fontWeight: 500 }}>
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
