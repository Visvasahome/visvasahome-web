import React from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon, Search, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO.jsx';

export default function NotFound() {
  return (
    <main style={{
      minHeight: '72vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '64px 20px',
      background: 'var(--bg-page)',
    }}>
      <SEO
        title="Page Not Found | Visvasa Home"
        description="The page you are looking for could not be found. Explore Visvasa Home verified home services in Jaipur."
        noindex
      />
      <div style={{
        maxWidth: 520,
        width: '100%',
        textAlign: 'center',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 24,
        padding: 'clamp(32px, 5vw, 48px) 24px',
        boxShadow: 'var(--shadow-sm)',
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '6px 14px',
          borderRadius: 9999,
          background: 'var(--primary-light)',
          color: 'var(--primary)',
          fontSize: '0.8rem',
          fontWeight: 800,
          letterSpacing: '0.08em',
          marginBottom: 16,
        }}>
          404 · PAGE NOT FOUND
        </div>
        <h1 style={{
          fontSize: 'clamp(1.75rem, 4vw, 2.4rem)',
          fontWeight: 900,
          color: 'var(--ink-0)',
          marginBottom: 12,
          letterSpacing: '-0.02em',
        }}>
          We couldn&apos;t find that page
        </h1>
        <p style={{
          fontSize: '0.98rem',
          color: 'var(--ink-4)',
          lineHeight: 1.6,
          marginBottom: 28,
        }}>
          The link may have moved or expired. Jump back home or browse our 100+ verified home services across Jaipur.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn-primary" style={{ padding: '12px 22px' }}>
            <HomeIcon size={16} />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/services"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '12px 22px',
              borderRadius: 9999,
              border: '1.5px solid var(--border)',
              background: 'var(--bg-page)',
              color: 'var(--ink-0)',
              fontWeight: 700,
              fontSize: '0.92rem',
            }}
          >
            <Search size={16} />
            <span>Explore Services</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </main>
  );
}
