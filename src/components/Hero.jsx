import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';

export default function Hero() {
  const localities = ['Vaishali Nagar', 'Malviya Nagar', 'Mansarovar', 'C-Scheme', 'Raja Park', 'Jagatpura', 'Tonk Road'];

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#F7F7F8',
        padding: 'clamp(32px, 5vw, 60px) 0 0 0',
      }}
    >
      {/* Subtle Dot Matrix Background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(#0E1DC7 0.85px, transparent 0.85px)',
          backgroundSize: '24px 24px',
          opacity: 0.12,
          pointerEvents: 'none',
          maskImage: 'radial-gradient(ellipse at center, transparent 20%, black 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, transparent 20%, black 85%)',
        }}
        aria-hidden="true"
      />

      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '0 clamp(16px, 4vw, 40px)',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '24px',
          position: 'relative',
          zIndex: 1,
        }}
        className="hero-wrapper"
      >
        {/* ── Left Content Column ────────────────────────────────────────── */}
        <div className="hero-left-col" style={{ flex: '1 1 440px', maxWidth: '620px', paddingBottom: 'clamp(32px, 5vw, 60px)' }}>

          {/* Pill Badge */}
          <div
            className="hero-trust-pill"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '7px 14px',
              borderRadius: '9999px',
              background: '#E8E9EE',
              border: '1px solid #D6D8E0',
              boxShadow: '0 2px 6px rgba(27,33,44,0.04)',
              marginBottom: '18px',
              maxWidth: '100%',
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#0E1DC7',
                display: 'inline-block',
                flexShrink: 0,
                boxShadow: '0 0 0 2px rgba(14, 29, 199, 0.25)',
              }}
            />
            <span style={{ fontSize: 'clamp(0.74rem, 2.7vw, 0.82rem)', fontWeight: 700, color: '#1B212C', letterSpacing: '0.01em', lineHeight: 1.3, textAlign: 'left' }}>
              Trusted by 1,000+ households · Verified House Help in 15 Mins
            </span>
          </div>

          {/* Headline */}
          <h1
            style={{
              fontSize: 'clamp(1.85rem, 3.8vw, 3.25rem)',
              fontWeight: 900,
              color: '#1B212C',
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              textWrap: 'balance',
              marginBottom: '14px',
            }}
          >
            Trusted Home Services &amp; Construction Professionals in Jaipur
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: 'clamp(1rem, 1.8vw, 1.15rem)',
              color: '#5E6879',
              lineHeight: 1.55,
              maxWidth: '540px',
              marginBottom: '18px',
            }}
          >
            Connect with verified electricians, plumbers, carpenters, AC repair technicians, cleaners, and construction professionals in Jaipur through one platform.
          </p>

          {/* Request Link */}
          <div style={{ marginBottom: '22px' }}>
            <Link
              to="/cities"
              style={{
                color: '#0E1DC7',
                fontWeight: 700,
                fontSize: '0.92rem',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              Request VisvasaHome in your locality <ArrowRight size={15} />
            </Link>
          </div>

          {/* App Store Download Badges */}
          <div
            id="download"
            style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap',
              marginBottom: '18px',
            }}
          >
            {/* Google Play */}
            <a
              href="https://play.google.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get it on Google Play"
              style={{
                background: '#000000',
                color: '#FFFFFF',
                borderRadius: '10px',
                padding: '7px 16px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                textDecoration: 'none',
                transition: 'transform 0.15s ease, opacity 0.15s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9'; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
            >
              <svg width="22" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M3.6 1.8L14.2 12.4L3.6 23C3.2 22.7 3 22.1 3 21.4V3.4C3 2.7 3.2 2.1 3.6 1.8Z" fill="#2196F3" />
                <path d="M17.8 8.8L14.2 12.4L3.6 1.8C4.1 1.4 4.8 1.4 5.4 1.8L17.8 8.8Z" fill="#4CAF50" />
                <path d="M17.8 16L5.4 23C4.8 23.4 4.1 23.4 3.6 23L14.2 12.4L17.8 16Z" fill="#F44336" />
                <path d="M21.2 10.7L17.8 8.8L14.2 12.4L17.8 16L21.2 14.1C22.3 13.5 22.3 11.3 21.2 10.7Z" fill="#FFEB3B" />
              </svg>
              <div style={{ textAlign: 'left', lineHeight: 1.15 }}>
                <div style={{ fontSize: '0.6rem', letterSpacing: '0.04em', textTransform: 'uppercase', color: '#D1D5DB' }}>GET IT ON</div>
                <div style={{ fontSize: '0.98rem', fontWeight: 700, fontFamily: 'system-ui, -apple-system, sans-serif' }}>Google Play</div>
              </div>
            </a>

            {/* App Store */}
            <a
              href="https://apple.com/app-store"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download on the App Store"
              style={{
                background: '#000000',
                color: '#FFFFFF',
                borderRadius: '10px',
                padding: '7px 16px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                textDecoration: 'none',
                transition: 'transform 0.15s ease, opacity 0.15s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9'; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
            >
              <svg width="20" height="24" viewBox="0 0 170 170" fill="#FFFFFF">
                <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.74 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.08-7.71-7.93-12.04-14.54-6.49-9.87-11.75-21.66-15.78-35.38-4.03-13.71-6.05-26.47-6.05-38.27 0-15.67 3.8-28.71 11.41-39.11 7.6-10.4 17.5-15.75 29.68-16.06 4.7 0 10.15 1.25 16.34 3.75 6.19 2.5 10.3 3.8 12.33 3.9 1.63 0 5.61-1.32 11.94-3.95 6.33-2.63 11.83-3.8 16.5-3.5 12.74.83 23.1 5.63 31.08 14.41-11.05 6.72-16.48 16.14-16.29 28.26.2 9.69 3.8 17.76 10.8 24.21 7 6.45 15.34 10.11 25.02 10.98-2.22 6.6-4.78 13.04-7.68 19.32zM119.22 33.32c0-7.39 2.65-14.28 7.95-20.67 5.3-6.39 11.82-10.47 19.56-12.24.4 2.21.6 4.29.6 6.24 0 7.39-2.73 14.38-8.19 20.97-5.46 6.59-12.06 10.64-19.8 12.15-.06-2.14-.12-4.29-.12-6.45z" />
              </svg>
              <div style={{ textAlign: 'left', lineHeight: 1.15 }}>
                <div style={{ fontSize: '0.6rem', letterSpacing: '0.04em', textTransform: 'uppercase', color: '#D1D5DB' }}>Download on the</div>
                <div style={{ fontSize: '0.98rem', fontWeight: 700, fontFamily: 'system-ui, -apple-system, sans-serif' }}>App Store</div>
              </div>
            </a>
          </div>

          {/* Stars Rating */}
          <div className="hero-rating-row" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', flexWrap: 'wrap', justifyContent: 'inherit' }}>
            <div className="star-rating" style={{ display: 'inline-flex', gap: '2px', color: '#F59E0B', flexShrink: 0 }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={14} fill="#F59E0B" color="#F59E0B" />
              ))}
            </div>
            <span style={{ fontSize: 'clamp(0.8rem, 2.8vw, 0.86rem)', color: '#5E6879' }}>
              <strong style={{ color: '#1B212C', fontWeight: 700 }}>4.8</strong> from 1,000+ happy Jaipur households
            </span>
          </div>

          {/* Live In Jaipur Localities */}
          <div className="hero-localities-wrap">
            <div
              style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#8F9AAB',
                marginBottom: '10px',
              }}
            >
              LIVE IN JAIPUR
            </div>
            <div className="hero-localities-pills" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              {localities.map((loc) => (
                <span
                  key={loc}
                  style={{
                    padding: '6px 14px',
                    fontSize: '0.84rem',
                    fontWeight: 500,
                    color: '#3A4253',
                    background: '#E8E9EE',
                    border: '1px solid #D6D8E0',
                    borderRadius: '9999px',
                    boxShadow: '0 1px 2px rgba(27,33,44,0.04)',
                  }}
                >
                  {loc}
                </span>
              ))}
              <Link
                to="/cities"
                style={{
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  color: '#0E1DC7',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  paddingLeft: '4px',
                }}
              >
                + all Jaipur localities <ArrowRight size={14} />
              </Link>
            </div>
          </div>

        </div>

        {/* ── Right Column: VisvasaHome Verified Professionals Team ──────── */}
        <div
          style={{
            flex: '1 1 380px',
            maxWidth: '580px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            position: 'relative',
          }}
          className="hero-img-col"
        >
          <img
            src="/visvasa_partner_hero.png"
            alt="VisvasaHome verified electrician and home cleaning team in Jaipur"
            style={{
              maxHeight: '520px',
              width: '100%',
              maxWidth: '100%',
              height: 'auto',
              objectFit: 'contain',
              display: 'block',
              filter: 'drop-shadow(0 18px 36px rgba(27, 33, 44, 0.12))',
            }}
          />
        </div>

      </div>
    </section>
  );
}
