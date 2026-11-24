import React from 'react';
import { MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const jaipurLocalities = [
  'Vaishali Nagar', 'Malviya Nagar', 'Mansarovar',
  'C-Scheme', 'Raja Park', 'Jagatpura',
  'Nirman Nagar', 'Shyam Nagar', 'Vidhyadhar Nagar',
  'Bani Park', 'Tonk Road', 'Civil Lines'
];

export default function Cities() {
  return (
    <section className="cities-section" id="cities" style={{ background: 'var(--bg-page)', padding: '88px 24px', borderTop: '1px solid var(--border)' }}>
      <div className="section-container" style={{ maxWidth: '1080px', margin: '0 auto', textAlign: 'center' }}>
        
        <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '0.12em', textTransform: 'uppercase', display: 'inline-block', marginBottom: '12px' }}>
          Live City Coverage
        </span>
        
        <h2 className="section-title" style={{ fontSize: 'clamp(2.3rem, 4vw, 3.2rem)', fontWeight: 800, marginBottom: '14px', color: 'var(--ink-0)' }}>
          Serving Jaipur, Rajasthan
        </h2>
        
        <p className="section-subtitle" style={{ marginBottom: '40px', color: 'var(--ink-4)', fontSize: '1.1rem', maxWidth: '680px', margin: '0 auto 40px', lineHeight: 1.6 }}>
          VisvasaHome is currently fully operational exclusively across Jaipur. Our verified Professionals reach your doorstep anywhere in Jaipur in under 15 minutes.
        </p>
        
        {/* Localities Grid */}
        <div className="cities-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))', 
          gap: '16px', 
          marginBottom: '36px' 
        }}>
          {jaipurLocalities.map(area => (
            <div key={area} style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px 20px',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '16px',
              fontWeight: 600,
              color: 'var(--ink-0)',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <MapPin size={18} className="text-primary" />
                <span style={{ fontSize: '0.95rem' }}>{area}</span>
              </div>
              <span style={{ fontSize: '0.72rem', background: '#C7CDFC', color: '#0E1DC7', padding: '2px 8px', borderRadius: '999px', fontWeight: 700 }}>
                Live
              </span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <Link to="/cities" className="btn-primary" style={{ padding: '12px 28px', borderRadius: '999px' }}>
            View all Jaipur areas & expansion plans <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
