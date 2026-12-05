import React from 'react';
import { Star } from 'lucide-react';

const reviews = [
  { name: 'Kirti',       initial: 'K', locality: 'Vaishali Nagar, Jaipur', rating: 5, text: 'Great value for money. Urgency was handled well, without compromising quality. Really satisfied with the experience.' },
  { name: 'Neha',        initial: 'N', locality: 'Malviya Nagar, Jaipur',  rating: 5, text: 'The service was simple and effective. It met my expectations without any hassle. Good overall experience.' },
  { name: 'Pradnyesh',   initial: 'P', locality: 'Mansarovar, Jaipur',     rating: 5, text: 'Great work, my home was left spotless and fresh. The cleaning was thorough, and I appreciated the attention to detail. I\'ll recommend it.' },
  { name: 'Ridhi Saluja',initial: 'R', locality: 'C-Scheme, Jaipur',       rating: 5, text: 'Services have definitely improved from the first time. Preferences are kept as top priority. Thank you for making our lives easier with VisvasaHome!' },
  { name: 'Ritika',      initial: 'R', locality: 'Raja Park, Jaipur',      rating: 5, text: 'Seamless experience from booking to completion. The staff was courteous, punctual, and did a fantastic job.' },
  { name: 'Sameer',      initial: 'S', locality: 'Jagatpura, Jaipur',      rating: 5, text: 'Really liked your service, it was smooth, efficient, and just what I needed. Would definitely recommend to others.' },
  { name: 'Rabia',       initial: 'R', locality: 'Suncity, Jaipur',        rating: 5, text: 'Really impressive compared to other platforms. The service was reliable and professional. Communication was clear and fast — very pleased!' },
  { name: 'Karishma',    initial: 'K', locality: 'Suncity, Jaipur',        rating: 5, text: 'Absolutely excellent service! The team was prompt and professional throughout. Would love to use it again.' },
];

function ReviewCard({ r }) {
  return (
    <div
      className="tm-card"
      style={{
        width: 'var(--tm-card-w, 320px)',
        minHeight: 200,
        marginRight: 'var(--tm-gap, 16px)',
        flexShrink: 0,
        background: 'var(--surface)',
        borderRadius: '20px',
        border: '1px solid var(--border)',
        padding: 'clamp(18px, 3vw, 24px)',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        userSelect: 'none',
      }}
    >
      {/* Stars & Text */}
      <div>
        <div style={{ display: 'flex', gap: 3, marginBottom: 12 }}>
          {[...Array(r.rating)].map((_, i) => (
            <Star key={i} size={15} fill="#F59E0B" color="#F59E0B" />
          ))}
        </div>
        <p style={{
          fontSize: '0.92rem',
          color: 'var(--ink-0)',
          lineHeight: 1.6,
          fontStyle: 'italic',
          marginBottom: 16,
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          &ldquo;{r.text}&rdquo;
        </p>
      </div>

      {/* Author Info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
        <div style={{
          width: 38,
          height: 38,
          borderRadius: '50%',
          background: 'var(--primary-light)',
          color: 'var(--primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 800,
          fontSize: '0.95rem',
          flexShrink: 0,
          border: '1px solid var(--border-blue)',
        }}>
          {r.initial}
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: '0.92rem', color: 'var(--ink-0)' }}>{r.name}</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--ink-4)', marginTop: 1 }}>{r.locality}</div>
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({ items, reverse }) {
  const tripled = [...items, ...items, ...items];
  const animName = reverse ? 'tmScrollRight' : 'tmScrollLeft';
  return (
    <div className="tm-outer" style={{ overflow: 'hidden', position: 'relative', marginBottom: 20 }}>
      {/* Fade left */}
      <div className="tm-fade tm-fade-left" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 100, background: 'linear-gradient(to right, var(--bg-page), transparent)', zIndex: 2, pointerEvents: 'none' }} />
      {/* Fade right */}
      <div className="tm-fade tm-fade-right" style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 100, background: 'linear-gradient(to left, var(--bg-page), transparent)', zIndex: 2, pointerEvents: 'none' }} />
      <div
        className="tm-track"
        style={{
          display: 'flex',
          width: 'max-content',
          animation: `${animName} ${items.length * 6}s linear infinite`,
          willChange: 'transform',
        }}
      >
        {tripled.map((r, i) => <ReviewCard key={i} r={r} />)}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const row1 = reviews.slice(0, 4);
  const row2 = reviews.slice(4);

  return (
    <section className="testimonials-section" id="testimonials" style={{ padding: 'clamp(52px, 7vw, 96px) 0', background: 'var(--bg-page)', overflow: 'hidden' }}>
      <style>{`
        .testimonials-section {
          --tm-card-w: 320px;
          --tm-gap: 16px;
        }
        @keyframes tmScrollLeft {
          0%   { transform: translateX(0px); }
          100% { transform: translateX(calc(-4 * (var(--tm-card-w) + var(--tm-gap)))); }
        }
        @keyframes tmScrollRight {
          0%   { transform: translateX(calc(-4 * (var(--tm-card-w) + var(--tm-gap)))); }
          100% { transform: translateX(0px); }
        }
        .tm-outer:hover .tm-track {
          animation-play-state: paused;
        }
        .tm-card {
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .tm-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 28px -4px rgba(14, 29, 199, 0.12), 0 4px 10px -2px rgba(27, 33, 44, 0.05);
          border-color: var(--border-blue);
        }
        @media (max-width: 768px) {
          .testimonials-section {
            --tm-card-w: 280px;
            --tm-gap: 14px;
          }
        }
        @media (max-width: 640px) {
          .testimonials-section {
            --tm-card-w: 264px;
            --tm-gap: 12px;
          }
          .tm-fade {
            width: 32px !important;
          }
        }
      `}</style>

      {/* Header */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 20px', marginBottom: 48, textAlign: 'center' }}>
        <span style={{
          display: 'inline-block',
          color: 'var(--primary)',
          fontWeight: 800,
          letterSpacing: '0.12em',
          fontSize: '0.85rem',
          marginBottom: '12px',
          textTransform: 'uppercase'
        }}>
          Our Testimonials
        </span>
        <h2 style={{
          fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)',
          fontWeight: 800,
          color: 'var(--ink-0)',
          lineHeight: 1.15,
          marginBottom: '14px',
          letterSpacing: '-0.02em'
        }}>
          Loved by VisvasaHome homes.
        </h2>
        <p style={{ fontSize: '1.08rem', color: 'var(--ink-4)', lineHeight: 1.6, maxWidth: '580px', margin: '0 auto' }}>
          Real verified reviews from families and homeowners across Jaipur.
        </p>
      </div>

      {/* Row 1 — scrolls left */}
      <MarqueeRow items={row1} reverse={false} />

      {/* Row 2 — scrolls right */}
      <MarqueeRow items={row2} reverse={true} />

    </section>
  );
}
