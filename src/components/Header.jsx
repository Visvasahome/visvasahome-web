import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, ArrowRight, Phone, Sparkles, MapPin } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logoUrl from '../assets/logo.svg';

const serviceImgMap = {
  'Hourly bookings': '/services/catalog/hourly-bookings.png',
  'Bathroom Cleaning': '/services/catalog/bathroom-cleaning.png',
  'Fridge Cleaning': '/services/catalog/fridge-cleaning.png',
  'Packing or Unpacking': '/services/catalog/packing-unpacking.png',
  'Utensils': '/services/catalog/utensils.png',
  'Kitchen Prep': '/services/catalog/kitchen-prep.png',
  'Dusting & Wiping': '/services/catalog/dusting-wiping.png',
  'Sweeping & Mopping': '/services/catalog/sweeping-mopping.png',
  'Pre-Party Express Clean': '/services/catalog/pre-party-clean.png',
  'Complete Wardrobe Cleaning': '/services/catalog/wardrobe-cleaning.png',
  'After-Party Express Clean': '/services/catalog/after-party-clean.png',
  'Ironing & Folding': '/services/catalog/ironing-folding.png',
  'Window Cleaning': '/services/catalog/window-cleaning.png',
  'Laundry': '/services/catalog/laundry.png',
  'Kitchen Cleaning': '/services/catalog/kitchen-cleaning.png',
  'Balcony Cleaning': '/services/catalog/balcony-cleaning.png',
  'Fan Cleaning': '/services/catalog/fan-cleaning.png',
  'Kitchen Cabinet Cleaning': '/services/catalog/kitchen-cabinet-cleaning.png',
  'Plant Care': '/services/catalog/plant-care.png',
  'Car Surface Cleaning': '/services/catalog/car-cleaning.png',
};

const servicesList = [
  'Hourly bookings', 'Bathroom Cleaning', 'Fridge Cleaning', 'Packing or Unpacking',
  'Utensils', 'Kitchen Prep', 'Dusting & Wiping', 'Sweeping & Mopping',
  'Pre-Party Express Clean', 'Complete Wardrobe Cleaning', 'After-Party Express Clean',
  'Ironing & Folding', 'Window Cleaning', 'Laundry', 'Kitchen Cleaning',
  'Balcony Cleaning', 'Fan Cleaning', 'Kitchen Cabinet Cleaning', 'Plant Care',
  'Car Surface Cleaning'
];

const citiesList = [
  'Vaishali Nagar', 'Malviya Nagar', 'Mansarovar',
  'C-Scheme', 'Raja Park', 'Jagatpura',
  'Nirman Nagar', 'Shyam Nagar', 'Vidhyadhar Nagar',
  'Bani Park', 'Tonk Road', 'Civil Lines'
];

export default function Header() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [citiesOpen, setCitiesOpen] = useState(false);


  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') setOpen(false);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [open]);

  // Close drawer on route change
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setCitiesOpen(false);
  }, [location.pathname]);

  const closeDrawer = () => {
    setOpen(false);
    setServicesOpen(false);
    setCitiesOpen(false);
  };

  return (
    <header className={scrolled ? 'header header--scrolled' : 'header'}>
      <div className="header-container">

        {/* Brand Logo */}
        <Link to="/" className="logo" aria-label="VisvasaHome">
          <img src={logoUrl} alt="VisvasaHome Logo" style={{ height: '44px', width: 'auto', display: 'block' }} />
        </Link>

        {/* Desktop Navigation */}
        <nav className="nav-links desktop-nav" aria-label="Main Navigation">

          {/* 1. Why us */}
          <Link to="/#why-us" className="nav-link">Why us</Link>

          {/* 2. Services Mega Dropdown */}
          <div className="nav-dropdown-wrapper">
            <button type="button" className="nav-dropdown-trigger" aria-haspopup="true">
              Services
              <ChevronDown size={14} strokeWidth={2.5} />
            </button>
            <div className="nav-dropdown-panel">
              <div className="mega-menu-card">
                <div className="mega-menu-grid">
                  {servicesList.map((service) => (
                    <Link
                      key={service}
                      to="/services"
                      className="mega-menu-item"
                    >
                      <div className="mega-menu-icon" style={{ width: 24, height: 24, borderRadius: 6, overflow: 'hidden', background: '#F7F7F8', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <img src={serviceImgMap[service] || '/services/catalog/hourly-bookings.png'} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{service}</span>
                    </Link>
                  ))}
                </div>
                <Link to="/services" className="dropdown-footer-link">
                  <span>View all 80+ services &rarr;</span>
                </Link>
              </div>
            </div>
          </div>

          {/* 3. Cities Dropdown */}
          <div className="nav-dropdown-wrapper">
            <button type="button" className="nav-dropdown-trigger" aria-haspopup="true">
              Cities
              <ChevronDown size={14} strokeWidth={2.5} />
            </button>
            <div className="nav-dropdown-panel">
              <div className="cities-menu-card">
                <div style={{ paddingBottom: '10px', marginBottom: '8px', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Live City: Jaipur, Rajasthan
                  </span>
                  <p style={{ fontSize: '0.82rem', color: 'var(--ink-4)', margin: '2px 0 0' }}>
                    Serving all residential localities in under 15 mins
                  </p>
                </div>
                <div className="cities-menu-grid">
                  {citiesList.map((city) => (
                    <Link
                      key={city}
                      to="/cities"
                      className="cities-menu-item"
                    >
                      {city}
                    </Link>
                  ))}
                </div>
                <Link to="/cities" className="dropdown-footer-link">
                  <span>View all Jaipur areas & expansions &rarr;</span>
                </Link>
              </div>
            </div>
          </div>

          {/* 4. How it works */}
          <Link to="/#how-it-works" className="nav-link">How it works</Link>

          {/* 5. FAQs */}
          <Link to="/#faqs" className="nav-link">FAQs</Link>

        </nav>

        {/* Mobile Hamburger Button */}
        <button
          className="mobile-nav-btn"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {open && (
        <nav className="mobile-drawer" aria-label="Mobile Navigation">
          {/* Live city pill */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'var(--primary-light)',
            color: 'var(--primary)',
            padding: '8px 14px',
            borderRadius: '12px',
            marginBottom: '14px',
            fontSize: '0.82rem',
            fontWeight: 700
          }}>
            <MapPin size={15} />
            <span>Jaipur · 15-Minute Doorstep Arrival</span>
          </div>

          {/* Instant Book CTA */}
          <Link
            to="/services"
            onClick={closeDrawer}
            style={{
              background: 'var(--primary)',
              color: '#ffffff',
              padding: '12px 18px',
              borderRadius: '14px',
              fontWeight: 800,
              fontSize: '0.96rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '12px',
              boxShadow: '0 4px 14px rgba(14, 29, 199, 0.28)'
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={18} />
              Book a Service (80+ Available)
            </span>
            <ArrowRight size={18} />
          </Link>

          <Link to="/#why-us" className="nav-link" onClick={closeDrawer}>Why us</Link>

          {/* Services accordion */}
          <div className="mobile-drawer-section">
            <button
              className={`mobile-drawer-section-trigger${servicesOpen ? ' open' : ''}`}
              onClick={() => setServicesOpen(!servicesOpen)}
              aria-expanded={servicesOpen}
            >
              <span>Services (20 Catalogued)</span>
              <ChevronDown size={16} />
            </button>
            {servicesOpen && (
              <div className="mobile-drawer-sub-links">
                {servicesList.slice(0, 10).map(service => (
                  <Link key={service} to="/services" onClick={closeDrawer} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: 22, height: 22, borderRadius: 5, overflow: 'hidden', background: '#F7F7F8', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img src={serviceImgMap[service] || '/services/catalog/hourly-bookings.png'} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <span>{service}</span>
                  </Link>
                ))}
                <Link to="/services" onClick={closeDrawer} style={{ color: 'var(--primary)', fontWeight: 700 }}>
                  View all 80+ services &rarr;
                </Link>
              </div>
            )}
          </div>

          {/* Cities accordion */}
          <div className="mobile-drawer-section">
            <button
              className={`mobile-drawer-section-trigger${citiesOpen ? ' open' : ''}`}
              onClick={() => setCitiesOpen(!citiesOpen)}
              aria-expanded={citiesOpen}
            >
              <span>Jaipur Localities</span>
              <ChevronDown size={16} />
            </button>
            {citiesOpen && (
              <div className="mobile-drawer-sub-links">
                {citiesList.map(city => (
                  <Link key={city} to="/cities" onClick={closeDrawer}>{city}</Link>
                ))}
                <Link to="/cities" onClick={closeDrawer} style={{ color: 'var(--primary)', fontWeight: 700 }}>
                  View all Jaipur zones &rarr;
                </Link>
              </div>
            )}
          </div>

          <Link to="/#how-it-works" className="nav-link" onClick={closeDrawer}>How it Works</Link>
          <Link to="/#faqs" className="nav-link" onClick={closeDrawer}>FAQs</Link>
          <Link to="/about" className="nav-link" onClick={closeDrawer}>About Us (Official)</Link>
          <Link to="/founder" className="nav-link" onClick={closeDrawer}>Founder's Story</Link>
          <Link to="/partner" className="nav-link" onClick={closeDrawer}>Become a Professional (Earn ₹55,000/mo)</Link>
          <Link to="/buddy" className="nav-link" onClick={closeDrawer}>Become a Buddy Partner</Link>

          {/* Quick Support Call Box */}
          <div style={{
            marginTop: '20px',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
          }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Customer Support (7 AM - 10 PM)
            </span>
            <a
              href="tel:+919057567160"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                color: 'var(--primary)',
                fontWeight: 800,
                fontSize: '1rem',
                textDecoration: 'none'
              }}
            >
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Phone size={16} />
              </div>
              <span>+91 90575 67160</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
