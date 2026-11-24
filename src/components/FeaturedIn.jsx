import React from 'react';

// Top Authorised Brands & Professional Service Partners
const serviceBrands = [
  {
    name: 'Asian Paints',
    render: () => (
      <span style={{
        fontFamily: '"Times New Roman", Times, "Playfair Display", Georgia, serif',
        fontWeight: 900,
        fontSize: '1.45rem',
        color: '#E11D48',
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap'
      }}>
        asian<span style={{ color: '#F59E0B' }}>paints</span>
      </span>
    )
  },
  {
    name: 'Daikin',
    render: () => (
      <span style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontWeight: 900,
        fontSize: '1.45rem',
        color: '#0284C7',
        letterSpacing: '0.04em',
        whiteSpace: 'nowrap'
      }}>
        DAIKIN
      </span>
    )
  },
  {
    name: 'Bosch',
    render: () => (
      <span style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontWeight: 900,
        fontSize: '1.45rem',
        color: '#EA580C',
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap'
      }}>
        BOSCH
      </span>
    )
  },
  {
    name: 'LG',
    render: () => (
      <span style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontWeight: 900,
        fontSize: '1.5rem',
        color: '#A21CAF',
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap'
      }}>
        LG
      </span>
    )
  },
  {
    name: 'Voltas',
    render: () => (
      <span style={{
        fontFamily: '"Times New Roman", Times, Georgia, serif',
        fontWeight: 800,
        fontSize: '1.4rem',
        color: '#1E3A8A',
        letterSpacing: '0.04em',
        whiteSpace: 'nowrap'
      }}>
        VOLTAS
      </span>
    )
  },
  {
    name: 'Samsung',
    render: () => (
      <span style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontWeight: 900,
        fontSize: '1.4rem',
        color: '#0A159E',
        letterSpacing: '0.02em',
        whiteSpace: 'nowrap'
      }}>
        SAMSUNG
      </span>
    )
  },
  {
    name: 'Dr. Fixit',
    render: () => (
      <span style={{
        fontFamily: '"Arial Black", "Impact", sans-serif',
        fontWeight: 900,
        fontSize: '1.35rem',
        color: '#CA8A04',
        letterSpacing: '-0.01em',
        whiteSpace: 'nowrap'
      }}>
        Dr. Fixit
      </span>
    )
  },
  {
    name: 'Jaquar',
    render: () => (
      <span style={{
        fontFamily: '"Times New Roman", Times, Georgia, serif',
        fontWeight: 800,
        fontSize: '1.4rem',
        color: '#1B212C',
        letterSpacing: '0.06em',
        whiteSpace: 'nowrap'
      }}>
        jaquar
      </span>
    )
  },
  {
    name: "L'Oréal Professionnel",
    render: () => (
      <span style={{
        fontFamily: '"Times New Roman", Times, Georgia, serif',
        fontWeight: 800,
        fontSize: '1.25rem',
        color: '#1B212C',
        letterSpacing: '0.04em',
        whiteSpace: 'nowrap'
      }}>
        L'ORÉAL <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>PROFESSIONNEL</span>
      </span>
    )
  },
  {
    name: 'Havells',
    render: () => (
      <span style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontWeight: 900,
        fontSize: '1.35rem',
        color: '#DC2626',
        letterSpacing: '0.02em',
        whiteSpace: 'nowrap'
      }}>
        HAVELLS
      </span>
    )
  },
  {
    name: 'Kent RO',
    render: () => (
      <span style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontWeight: 900,
        fontSize: '1.35rem',
        color: '#0284C7',
        letterSpacing: '0.02em',
        whiteSpace: 'nowrap'
      }}>
        KENT <span style={{ color: '#0E1DC7', fontSize: '1rem', fontWeight: 700 }}>RO</span>
      </span>
    )
  },
  {
    name: 'Eureka Forbes',
    render: () => (
      <span style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontWeight: 800,
        fontSize: '1.25rem',
        color: '#0369A1',
        letterSpacing: '-0.01em',
        whiteSpace: 'nowrap'
      }}>
        EUREKA FORBES
      </span>
    )
  },
  {
    name: 'Godrej',
    render: () => (
      <span style={{
        fontFamily: '"Georgia", serif',
        fontStyle: 'italic',
        fontWeight: 800,
        fontSize: '1.45rem',
        color: '#BE123C',
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap'
      }}>
        Godrej
      </span>
    )
  },
  {
    name: 'Berger Paints',
    render: () => (
      <span style={{
        fontFamily: '"Times New Roman", Times, Georgia, serif',
        fontWeight: 800,
        fontSize: '1.35rem',
        color: '#B91C1C',
        letterSpacing: '0.01em',
        whiteSpace: 'nowrap'
      }}>
        Berger
      </span>
    )
  },
  {
    name: 'Kohler',
    render: () => (
      <span style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontWeight: 800,
        fontSize: '1.35rem',
        color: '#1B212C',
        letterSpacing: '0.08em',
        whiteSpace: 'nowrap'
      }}>
        KOHLER
      </span>
    )
  },
  {
    name: 'Rentokil PCI',
    render: () => (
      <span style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontWeight: 900,
        fontSize: '1.35rem',
        color: '#DC2626',
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap'
      }}>
        Rentokil <span style={{ color: '#1B212C' }}>PCI</span>
      </span>
    )
  },
  {
    name: 'Polycab',
    render: () => (
      <span style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontWeight: 900,
        fontSize: '1.35rem',
        color: '#DC2626',
        letterSpacing: '0.02em',
        whiteSpace: 'nowrap'
      }}>
        POLYCAB
      </span>
    )
  },
  {
    name: 'IFB',
    render: () => (
      <span style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontWeight: 900,
        fontSize: '1.45rem',
        color: '#DC2626',
        letterSpacing: '0.06em',
        whiteSpace: 'nowrap'
      }}>
        IFB
      </span>
    )
  },
  {
    name: 'Faber',
    render: () => (
      <span style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontWeight: 900,
        fontSize: '1.35rem',
        color: '#991B1B',
        letterSpacing: '0.06em',
        whiteSpace: 'nowrap'
      }}>
        FABER
      </span>
    )
  },
  {
    name: 'Rica Wax',
    render: () => (
      <span style={{
        fontFamily: '"Times New Roman", Times, Georgia, serif',
        fontWeight: 800,
        fontSize: '1.3rem',
        color: '#B45309',
        letterSpacing: '0.04em',
        whiteSpace: 'nowrap'
      }}>
        RICA <span style={{ fontSize: '0.85rem', fontStyle: 'italic', fontWeight: 600 }}>ITALY</span>
      </span>
    )
  },
  {
    name: 'Philips',
    render: () => (
      <span style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontWeight: 900,
        fontSize: '1.35rem',
        color: '#0284C7',
        letterSpacing: '0.02em',
        whiteSpace: 'nowrap'
      }}>
        PHILIPS
      </span>
    )
  }
];

export default function FeaturedIn() {
  // Double list for smooth, seamless infinite looping marquee
  const marqueeItems = [...serviceBrands, ...serviceBrands];

  return (
    <section style={{
      background: 'var(--surface)',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      padding: '24px 0 28px',
      overflow: 'hidden'
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', textAlign: 'center', marginBottom: '16px', padding: '0 20px' }}>
        <span style={{
          fontSize: '0.75rem',
          fontWeight: 800,
          color: 'var(--primary)',
          textTransform: 'uppercase',
          letterSpacing: '0.18em',
          display: 'inline-block'
        }}>
          Top Authorised Brands We Service & Use
        </span>
      </div>

      <div className="marquee-container" aria-label="Authorised Brands We Service and Use">
        <div className="marquee-track">
          {marqueeItems.map((brand, index) => (
            <div
              key={`${brand.name}-${index}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                opacity: 0.85,
                transition: 'opacity 0.2s, transform 0.2s',
                cursor: 'pointer',
                userSelect: 'none'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '1';
                e.currentTarget.style.transform = 'scale(1.06)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '0.85';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {brand.render()}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
