import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, ArrowRight, Phone, Sparkles, MapPin, ShoppingCart, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logoUrl from '../assets/logo.svg';
import { getCart, getAuthToken } from '../api/apiClient.js';

const headerServices = [
  { id: 'hourly-1hr', name: 'Hourly bookings', img: '/services/catalog/hourly-bookings.png' },
  { id: 'bathroom-basic', name: 'Bathroom Cleaning', img: '/services/catalog/bathroom-cleaning.png' },
  { id: 'fridge-cleaning', name: 'Fridge Cleaning', img: '/services/catalog/fridge-cleaning.png' },
  { id: 'packing-unpacking', name: 'Packing or Unpacking', img: '/services/catalog/packing-unpacking.png' },
  { id: 'utensils', name: 'Utensils', img: '/services/catalog/utensils.png' },
  { id: 'kitchen-prep', name: 'Kitchen Prep', img: '/services/catalog/kitchen-prep.png' },
  { id: 'dusting-wiping', name: 'Dusting & Wiping', img: '/services/catalog/dusting-wiping.png' },
  { id: 'sweeping-mopping', name: 'Sweeping & Mopping', img: '/services/catalog/sweeping-mopping.png' },
  { id: 'pre-party-clean', name: 'Pre-Party Express Clean', img: '/services/catalog/pre-party-clean.png' },
  { id: 'wardrobe-cleaning', name: 'Complete Wardrobe Cleaning', img: '/services/catalog/wardrobe-cleaning.png' },
  { id: 'after-party-clean', name: 'After-Party Express Clean', img: '/services/catalog/after-party-clean.png' },
  { id: 'ironing-folding', name: 'Ironing & Folding', img: '/services/catalog/ironing-folding.png' },
  { id: 'window-cleaning', name: 'Window Cleaning', img: '/services/catalog/window-cleaning.png' },
  { id: 'laundry', name: 'Laundry', img: '/services/catalog/laundry.png' },
  { id: 'kitchen-surface-clean', name: 'Kitchen Cleaning', img: '/services/catalog/kitchen-cleaning.png' },
  { id: 'balcony-cleaning', name: 'Balcony Cleaning', img: '/services/catalog/balcony-cleaning.png' },
  { id: 'fan-cleaning', name: 'Fan Cleaning', img: '/services/catalog/fan-cleaning.png' },
  { id: 'kitchen-cabinet-cleaning', name: 'Kitchen Cabinet Cleaning', img: '/services/catalog/kitchen-cabinet-cleaning.png' },
  { id: 'plant-care', name: 'Plant Care', img: '/services/catalog/plant-care.png' },
  { id: 'car-exterior-wash', name: 'Car Surface Cleaning', img: '/services/catalog/car-cleaning.png' },
];

const citiesList = [
  'Vaishali Nagar', 'Malviya Nagar', 'Mansarovar',
  'C-Scheme', 'Raja Park', 'Jagatpura',
  'Nirman Nagar', 'Shyam Nagar', 'Vidhyadhar Nagar',
  'Bani Park', 'Tonk Road', 'Civil Lines'
];

function getCartCount() {
  return getCart().reduce((sum, item) => sum + (item.qty || 1), 0);
}

export default function Header() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [citiesOpen, setCitiesOpen] = useState(false);
  const [cartCount, setCartCount] = useState(() => getCartCount());
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!getAuthToken());

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const syncHeaderState = () => {
      setCartCount(getCartCount());
      setIsLoggedIn(!!getAuthToken());
    };
    window.addEventListener('visvasa-cart-updated', syncHeaderState);
    window.addEventListener('storage', syncHeaderState);
    return () => {
      window.removeEventListener('visvasa-cart-updated', syncHeaderState);
      window.removeEventListener('storage', syncHeaderState);
    };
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

  const closeDrawer = () => {
    setOpen(false);
    setServicesOpen(false);
    setCitiesOpen(false);
  };

  const handleAnchorNav = (sectionId) => {
    closeDrawer();
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header className={scrolled ? 'header header--scrolled' : 'header'}>
      <div className="header-container">

        {/* Brand Logo */}
        <Link to="/" className="logo" aria-label="VisvasaHome" onClick={closeDrawer}>
          <img src={logoUrl} alt="VisvasaHome Logo" style={{ height: '44px', width: 'auto', display: 'block' }} />
        </Link>

        {/* Desktop Navigation */}
        <nav className="nav-links desktop-nav" aria-label="Main Navigation">

          {/* 1. Why us */}
          <Link to="/#why-us" className="nav-link" onClick={() => handleAnchorNav('why-us')}>Why us</Link>

          {/* 2. Services Mega Dropdown */}
          <div className="nav-dropdown-wrapper">
            <button type="button" className="nav-dropdown-trigger" aria-haspopup="true">
              Services
              <ChevronDown size={14} strokeWidth={2.5} />
            </button>
            <div className="nav-dropdown-panel">
              <div className="mega-menu-card">
                <div className="mega-menu-grid">
                  {headerServices.map((service) => (
                    <Link
                      key={service.id}
                      to={`/services/${service.id}`}
                      className="mega-menu-item"
                    >
                      <div className="mega-menu-icon" style={{ width: 24, height: 24, borderRadius: 6, overflow: 'hidden', background: '#F7F7F8', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <img src={service.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{service.name}</span>
                    </Link>
                  ))}
                </div>
                <Link to="/services" className="dropdown-footer-link">
                  <span>View all 108+ services &rarr;</span>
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
                  <span>View all Jaipur areas &amp; expansions &rarr;</span>
                </Link>
              </div>
            </div>
          </div>

          {/* 4. How it works */}
          <Link to="/#how-it-works" className="nav-link" onClick={() => handleAnchorNav('how-it-works')}>How it works</Link>

          {/* 5. FAQs */}
          <Link to="/#faqs" className="nav-link" onClick={() => handleAnchorNav('faqs')}>FAQs</Link>

          {/* Desktop Action Pills (Cart + Account) */}
          <div className="header-actions" style={{ marginLeft: '4px' }}>
            <Link
              to="/cart"
              aria-label={`Cart (${cartCount} items)`}
              style={{
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 38,
                height: 38,
                borderRadius: '50%',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--ink-0)',
              }}
            >
              <ShoppingCart size={17} />
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: -4,
                  right: -4,
                  minWidth: 18,
                  height: 18,
                  borderRadius: 999,
                  background: 'var(--primary)',
                  color: '#fff',
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 4px',
                }}>
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              to="/login"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 16px',
                borderRadius: 999,
                background: isLoggedIn ? 'var(--primary-light)' : 'var(--primary)',
                color: isLoggedIn ? 'var(--primary)' : '#fff',
                border: isLoggedIn ? '1px solid var(--border-blue)' : '1px solid transparent',
                fontSize: '0.86rem',
                fontWeight: 700,
                whiteSpace: 'nowrap',
              }}
            >
              <User size={15} />
              <span>{isLoggedIn ? 'Account' : 'Sign In'}</span>
            </Link>
          </div>

        </nav>

        {/* Mobile Actions + Hamburger Button */}
        <div className="mobile-header-right" style={{ display: 'none', alignItems: 'center', gap: 8 }}>
          <Link
            to="/cart"
            onClick={closeDrawer}
            aria-label={`Cart (${cartCount} items)`}
            className="mobile-nav-btn"
            style={{ position: 'relative' }}
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: -4,
                right: -4,
                minWidth: 17,
                height: 17,
                borderRadius: 999,
                background: 'var(--primary)',
                color: '#fff',
                fontSize: '0.65rem',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 4px',
              }}>
                {cartCount}
              </span>
            )}
          </Link>

          <button
            className="mobile-nav-btn"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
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
              Book a Service (108+ Available)
            </span>
            <ArrowRight size={18} />
          </Link>

          <Link to="/#why-us" className="nav-link" onClick={() => handleAnchorNav('why-us')}>Why us</Link>

          {/* Services accordion */}
          <div className="mobile-drawer-section">
            <button
              className={`mobile-drawer-section-trigger${servicesOpen ? ' open' : ''}`}
              onClick={() => setServicesOpen(!servicesOpen)}
              aria-expanded={servicesOpen}
            >
              <span>Popular Services</span>
              <ChevronDown size={16} />
            </button>
            {servicesOpen && (
              <div className="mobile-drawer-sub-links">
                {headerServices.slice(0, 10).map(service => (
                  <Link key={service.id} to={`/services/${service.id}`} onClick={closeDrawer} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: 22, height: 22, borderRadius: 5, overflow: 'hidden', background: '#F7F7F8', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img src={service.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <span>{service.name}</span>
                  </Link>
                ))}
                <Link to="/services" onClick={closeDrawer} style={{ color: 'var(--primary)', fontWeight: 700 }}>
                  View all 108+ services &rarr;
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

          <Link to="/#how-it-works" className="nav-link" onClick={() => handleAnchorNav('how-it-works')}>How it Works</Link>
          <Link to="/#faqs" className="nav-link" onClick={() => handleAnchorNav('faqs')}>FAQs</Link>
          <Link to="/cart" className="nav-link" onClick={closeDrawer}>Your Cart {cartCount > 0 ? `(${cartCount})` : ''}</Link>
          <Link to="/login" className="nav-link" onClick={closeDrawer}>{isLoggedIn ? 'My Account' : 'Sign In / Login'}</Link>
          <Link to="/about" className="nav-link" onClick={closeDrawer}>About Us (Official)</Link>
          <Link to="/founder" className="nav-link" onClick={closeDrawer}>Founder&apos;s Story</Link>
          <Link to="/careers" className="nav-link" onClick={closeDrawer}>Careers &amp; Internships</Link>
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
