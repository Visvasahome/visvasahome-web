import React, { useState, useMemo, useEffect } from 'react';
import SEO from '../components/SEO.jsx';
import {
  Search, Star, ChevronRight, ArrowLeft, Clock,
  Zap, ArrowRight, X, LayoutGrid, Sparkles, UtensilsCrossed, Home as HomeIcon,
  Bug, Wrench, Wind, Hammer, Paintbrush, Tv, Car, Scissors
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { CATALOG, ALL_SERVICES_FLAT } from '../data/servicesData.js';
import Api from '../api/apiClient.js';

// ─── Category Icon Mapping ────────────────────────────────────────────────
const CATEGORY_ICONS = {
  'cleaning': Sparkles,
  'kitchen': UtensilsCrossed,
  'housework': HomeIcon,
  'pest-control': Bug,
  'plumbing': Wrench,
  'electrician': Zap,
  'ac-services': Wind,
  'carpentry': Hammer,
  'painting': Paintbrush,
  'appliance-repair': Tv,
  'vehicle-care': Car,
  'salon-care': Scissors,
};

// ─── Service Card Component ───────────────────────────────────────────────
function ServiceCard({ service }) {
  return (
    <Link
      to={`/services/${service.id}`}
      state={{ service }}
      style={{ textDecoration: 'none', display: 'flex' }}
    >
      <div
        style={{
          background: 'var(--surface)',
          border: '1.5px solid var(--border)',
          borderRadius: '20px',
          padding: '24px 20px',
          cursor: 'pointer',
          transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          boxSizing: 'border-box',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'var(--primary)';
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 12px 28px rgba(14, 29, 199, 0.12)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'var(--border)';
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        {service.badge && (
          <span style={{
            position: 'absolute', top: 14, right: 14,
            background: 'var(--primary)', color: '#ffffff',
            fontSize: '0.72rem', fontWeight: 700,
            padding: '3px 10px', borderRadius: '999px',
            letterSpacing: '0.02em',
          }}>
            {service.badge}
          </span>
        )}

        <div>
          <div style={{
            fontWeight: 800, fontSize: '1.05rem', color: 'var(--ink-0)',
            marginBottom: 6, lineHeight: 1.3,
            paddingRight: service.badge ? 85 : 0
          }}>
            {service.name}
          </div>

          <div style={{
            fontSize: '0.86rem', color: 'var(--ink-4)',
            lineHeight: 1.5, marginBottom: 14,
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
            overflow: 'hidden', minHeight: 38
          }}>
            {service.desc}
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
            <Star size={13} fill="#FBBF24" color="#FBBF24" />
            <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--ink-0)' }}>{service.rating}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--ink-6)' }}>({service.reviews})</span>
            <span style={{ margin: '0 4px', color: 'var(--border)' }}>·</span>
            <Clock size={13} color="var(--ink-6)" />
            <span style={{ fontSize: '0.82rem', color: 'var(--ink-4)', fontWeight: 500 }}>{service.time}</span>
          </div>

          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            paddingTop: 12, borderTop: '1px solid var(--border)'
          }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--ink-6)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Starts at </span>
              <span style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--ink-0)' }}>₹{service.price}</span>
            </div>
            <div style={{
              background: 'var(--primary)', color: '#ffffff',
              borderRadius: '999px', padding: '6px 14px',
              display: 'flex', alignItems: 'center', gap: 6,
              fontSize: '0.82rem', fontWeight: 700,
              boxShadow: '0 2px 8px rgba(14, 29, 199, 0.25)',
            }}>
              <span>Book</span>
              <ArrowRight size={14} />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ─── Sub-Category Pill ────────────────────────────────────────────────────
function SubCatPill({ sub, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '8px 18px',
        borderRadius: '999px',
        fontSize: '0.88rem',
        fontWeight: active ? 700 : 600,
        border: '1.5px solid',
        borderColor: active ? 'var(--primary)' : 'var(--border)',
        background: active ? 'var(--primary)' : 'var(--surface)',
        color: active ? '#ffffff' : 'var(--ink-2)',
        cursor: 'pointer',
        transition: 'all 0.15s ease',
        whiteSpace: 'nowrap',
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        boxShadow: active ? '0 4px 12px rgba(14, 29, 199, 0.25)' : 'none',
      }}
    >
      {sub.name}
      {sub.badge && (
        <span style={{
          background: active ? '#ffffff' : 'var(--primary)',
          color: active ? 'var(--primary)' : '#ffffff',
          fontSize: '0.65rem', fontWeight: 800,
          padding: '1px 7px', borderRadius: '999px',
        }}>
          {sub.badge}
        </span>
      )}
    </button>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────
export default function AllServices() {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(() => searchParams.get('q') || '');
  const [selectedCatId, setSelectedCatId] = useState(() => {
    const cat = searchParams.get('category');
    return cat && CATALOG.some(c => c.id === cat) ? cat : null;
  });
  const [selectedSubId, setSelectedSubId] = useState(null);
  const [flatServices, setFlatServices] = useState(ALL_SERVICES_FLAT);
  const currentQueryString = searchParams.toString();
  const [prevQueryString, setPrevQueryString] = useState(currentQueryString);

  if (currentQueryString !== prevQueryString) {
    setPrevQueryString(currentQueryString);
    const cat = searchParams.get('category');
    const q = searchParams.get('q');
    setSelectedCatId(cat && CATALOG.some(c => c.id === cat) ? cat : null);
    setSelectedSubId(null);
    if (typeof q === 'string') {
      setSearchTerm(q);
    }
  }

  useEffect(() => {
    if (!import.meta.env.VITE_API_URL) return;
    async function loadCatalog() {
      try {
        const res = await Api.getServices();
        if (res && res.success && Array.isArray(res.data) && res.data.length > 0) {
          const mapped = res.data.map(s => ({
            id: s.id,
            name: s.name,
            desc: s.description || 'Verified doorstep service by VisvasaHome in Jaipur',
            price: s.base_price || s.price || 299,
            rating: s.rating || 4.8,
            reviews: s.review_count || s.total_bookings || 140,
            time: `${s.duration_minutes || 45} mins`,
            categoryName: s.category_name || 'Home Maintenance',
            subCategoryName: s.sub_category_name || 'Service',
            categoryAccent: '#0E1DC7',
            badge: s.badge || (s.is_instant ? '15-Min Arrival' : null)
          }));
          const existingNames = new Set(mapped.map(m => m.name.toLowerCase()));
          const combined = [...mapped, ...ALL_SERVICES_FLAT.filter(f => !existingNames.has(f.name.toLowerCase()))];
          setFlatServices(combined);
        }
      } catch (err) {
        console.warn('Backend catalog sync notice: Using offline catalog cache', err);
      }
    }
    loadCatalog();
  }, []);

  const isSearching = searchTerm.trim().length > 0;

  const searchResults = useMemo(() => {
    if (!isSearching) return [];
    const q = searchTerm.toLowerCase();
    return flatServices.filter(s =>
      s.name.toLowerCase().includes(q) ||
      (s.desc && s.desc.toLowerCase().includes(q)) ||
      (s.categoryName && s.categoryName.toLowerCase().includes(q)) ||
      (s.subCategoryName && s.subCategoryName.toLowerCase().includes(q))
    );
  }, [searchTerm, isSearching, flatServices]);

  const activeCat = selectedCatId ? CATALOG.find(c => c.id === selectedCatId) : null;
  const activeSub = activeCat && selectedSubId
    ? activeCat.subCategories.find(s => s.id === selectedSubId)
    : null;

  const displayedServices = activeSub
    ? activeSub.services.map(s => ({ ...s, categoryAccent: '#0E1DC7' }))
    : activeCat
      ? activeCat.subCategories.flatMap(sub => sub.services.map(s => ({ ...s, categoryAccent: '#0E1DC7' })))
      : [];

  // Trending services for main page
  const trendingServices = useMemo(() => {
    return ALL_SERVICES_FLAT.slice(0, 6);
  }, []);

  function selectCat(catId) {
    setSelectedCatId(catId);
    setSelectedSubId(null);
    setSearchTerm('');
    window.scrollTo({ top: 380, behavior: 'smooth' });
  }

  function goBack() {
    if (selectedSubId) { setSelectedSubId(null); return; }
    if (selectedCatId) { setSelectedCatId(null); return; }
  }

  const QUICK_SEARCH_TAGS = [
    'Sweeping & Mopping', 'AC Deep Service', 'Bathroom Cleaning',
    'Utensils', 'Cockroach Gel', 'Tap Repair', 'Hourly Help'
  ];

  const servicesHubSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Home Services in Jaipur | VisvasaHome',
      url: 'https://www.visvasahome.com/services',
      description: 'Browse verified home services in Jaipur including electricians, plumbers, carpenters, AC repair, home cleaning, painting, and recurring home maintenance.'
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.visvasahome.com/' },
        { '@type': 'ListItem', position: 2, name: 'Home Services in Jaipur', item: 'https://www.visvasahome.com/services' }
      ]
    }
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-page)', color: 'var(--ink-0)' }}>
      <SEO
        title="Home Services in Jaipur | Electrician, Plumber, AC Repair & Cleaning - VisvasaHome"
        description="Explore verified home services in Jaipur on VisvasaHome: electricians, plumbers, carpenters, AC repair, bathroom and home cleaning, painting, and hourly maintenance."
        canonical="/services"
        keywords="home services in Jaipur, electrician in Jaipur, plumber in Jaipur, AC repair in Jaipur, carpenter in Jaipur, home cleaning services Jaipur"
        schema={servicesHubSchema}
      />

      {/* ─── 1. Clean Luminous Hero Banner ─────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(180deg, rgba(14, 29, 199, 0.04) 0%, transparent 100%)',
        borderBottom: '1px solid var(--border)',
        padding: 'clamp(32px, 5vw, 52px) 16px clamp(28px, 4vw, 44px)',
        textAlign: 'center',
        position: 'relative',
      }}>
        <div style={{ maxWidth: 840, margin: '0 auto' }}>

          {/* Trust Tag */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'var(--primary-light)', color: 'var(--primary)',
            borderRadius: 9999, padding: '5px 14px',
            fontSize: '0.75rem', fontWeight: 800,
            letterSpacing: '0.06em', textTransform: 'uppercase',
            marginBottom: 16, border: '1px solid rgba(14, 29, 199, 0.15)'
          }}>
            <Sparkles size={13} fill="currentColor" />
            Jaipur&apos;s Trusted Service Network · {CATALOG.length} Categories · {ALL_SERVICES_FLAT.length}+ Services
          </div>

          <h1 style={{
            fontSize: 'clamp(2.1rem, 4.5vw, 3.2rem)',
            fontWeight: 900,
            color: 'var(--ink-0)',
            letterSpacing: '-0.03em',
            lineHeight: 1.15,
            marginBottom: 14,
          }}>
            All Home Services
          </h1>

          <p style={{
            fontSize: 'clamp(0.95rem, 1.8vw, 1.12rem)',
            color: 'var(--ink-4)',
            maxWidth: 620,
            margin: '0 auto 28px',
            lineHeight: 1.6,
          }}>
            Verified Pros, transparent flat pricing, arrive at your doorstep in under 15 minutes. Zero advance deposit.
          </p>

          {/* Interactive Search Bar */}
          <div style={{
            position: 'relative',
            maxWidth: 620,
            margin: '0 auto',
            boxShadow: '0 8px 30px rgba(27, 33, 44, 0.08)',
            borderRadius: 999,
          }}>
            <Search
              size={20}
              style={{
                position: 'absolute',
                left: 20,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--primary)',
              }}
            />
            <input
              type="text"
              placeholder="Search services — cleaning, plumber, AC service, painting..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '16px 52px 16px 54px',
                borderRadius: 999,
                border: '1.5px solid var(--border)',
                fontSize: '1rem',
                outline: 'none',
                background: 'var(--surface)',
                color: 'var(--ink-0)',
                fontFamily: 'inherit',
                boxSizing: 'border-box',
                transition: 'border-color 0.2s, box-shadow 0.2s',
              }}
              onFocus={e => {
                e.target.style.borderColor = 'var(--primary)';
                e.target.style.boxShadow = '0 0 0 4px rgba(14, 29, 199, 0.12)';
              }}
              onBlur={e => {
                e.target.style.borderColor = 'var(--border)';
                e.target.style.boxShadow = 'none';
              }}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
                style={{
                  position: 'absolute',
                  right: 16,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--ink-4)',
                  padding: 4,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* Quick Search Chips */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: 8, flexWrap: 'wrap', marginTop: 18,
          }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--ink-6)', fontWeight: 600 }}>Popular:</span>
            {QUICK_SEARCH_TAGS.map(tag => (
              <button
                key={tag}
                type="button"
                onClick={() => setSearchTerm(tag)}
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  color: 'var(--ink-2)',
                  borderRadius: 999,
                  padding: '4px 12px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--primary)';
                  e.currentTarget.style.color = 'var(--primary)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.color = 'var(--ink-2)';
                }}
              >
                {tag}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* ─── 2. Persistent Horizontal Category Filter Bar ─────────────────── */}
      <nav
        aria-label="Categories selector"
        style={{
          background: 'var(--surface)',
          borderBottom: '1px solid var(--border)',
          position: 'sticky',
          top: 'var(--header-height, 72px)',
          zIndex: 30,
        }}
      >
        <div style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '10px 16px',
          display: 'flex',
          gap: 8,
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
        }}>
          {/* All Categories Pill */}
          <button
            type="button"
            onClick={() => { setSelectedCatId(null); setSelectedSubId(null); setSearchTerm(''); }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 16px',
              borderRadius: 999,
              fontSize: '0.84rem',
              fontWeight: 700,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'all 0.18s ease',
              border: '1.5px solid',
              borderColor: !selectedCatId && !isSearching ? 'var(--primary)' : 'var(--border)',
              background: !selectedCatId && !isSearching ? 'var(--primary)' : 'var(--bg-page)',
              color: !selectedCatId && !isSearching ? '#ffffff' : 'var(--ink-2)',
              boxShadow: !selectedCatId && !isSearching ? '0 4px 12px rgba(14, 29, 199, 0.22)' : 'none',
            }}
          >
            <LayoutGrid size={15} />
            <span>All Categories</span>
          </button>

          {/* Individual Category Buttons */}
          {CATALOG.map(cat => {
            const Icon = CATEGORY_ICONS[cat.id] || Sparkles;
            const isCatActive = selectedCatId === cat.id && !isSearching;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => selectCat(cat.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 16px',
                  borderRadius: 999,
                  fontSize: '0.84rem',
                  fontWeight: isCatActive ? 700 : 600,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.18s ease',
                  border: '1.5px solid',
                  borderColor: isCatActive ? 'var(--primary)' : 'var(--border)',
                  background: isCatActive ? 'var(--primary)' : 'var(--bg-page)',
                  color: isCatActive ? '#ffffff' : 'var(--ink-2)',
                  boxShadow: isCatActive ? '0 4px 12px rgba(14, 29, 199, 0.22)' : 'none',
                }}
              >
                <Icon size={14} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ─── 3. Main Content Container ────────────────────────────────────── */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '36px 20px 80px' }}>

        {/* ─── A. SEARCH RESULTS VIEW ─────────────────────────────────────── */}
        {isSearching && (
          <div>
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              marginBottom: 24, flexWrap: 'wrap', gap: 12
            }}>
              <div>
                <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--ink-0)', margin: '0 0 4px' }}>
                  Search Results
                </h2>
                <span style={{ fontSize: '0.9rem', color: 'var(--ink-4)' }}>
                  Found <strong>{searchResults.length}</strong> service{searchResults.length !== 1 ? 's' : ''} matching "<strong>{searchTerm}</strong>"
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                style={{
                  padding: '8px 18px', borderRadius: 999,
                  border: '1.5px solid var(--border)', background: 'var(--surface)',
                  fontSize: '0.85rem', color: 'var(--ink-2)', cursor: 'pointer',
                  fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6,
                }}
              >
                <X size={15} /> Clear Search
              </button>
            </div>

            {searchResults.length === 0 ? (
              <div style={{
                textAlign: 'center', padding: '60px 20px',
                background: 'var(--surface)', borderRadius: 24,
                border: '1.5px solid var(--border)',
              }}>
                <div style={{
                  width: 56, height: 56, borderRadius: '50%',
                  background: 'var(--primary-light)', color: 'var(--primary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 16px'
                }}>
                  <Search size={28} />
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--ink-0)', marginBottom: 8 }}>
                  No services found for "{searchTerm}"
                </div>
                <p style={{ fontSize: '0.92rem', color: 'var(--ink-4)', maxWidth: 440, margin: '0 auto 20px' }}>
                  Try keywords like "cleaning", "plumber", "AC", "painting" or choose from our categories above.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  style={{
                    background: 'var(--primary)', color: '#ffffff',
                    border: 'none', padding: '10px 22px', borderRadius: 999,
                    fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer',
                  }}
                >
                  View All Services
                </button>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
                gap: 20
              }}>
                {searchResults.map(s => <ServiceCard key={s.id} service={s} />)}
              </div>
            )}
          </div>
        )}

        {/* ─── B. ALL CATEGORIES VIEW ─────────────────────────────────────── */}
        {!isSearching && !activeCat && (
          <>
            <div style={{ marginBottom: 28 }}>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--ink-0)', marginBottom: 6, letterSpacing: '-0.02em' }}>
                Browse by Category
              </h2>
              <p style={{ fontSize: '0.95rem', color: 'var(--ink-4)', margin: 0 }}>
                Select a category to view specialized services, package details, and instant booking options.
              </p>
            </div>

            {/* 11 Categories Grid with Icons */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))',
              gap: 18,
              marginBottom: 56,
            }}>
              {CATALOG.map(cat => {
                const Icon = CATEGORY_ICONS[cat.id] || Sparkles;
                const serviceCount = cat.subCategories.reduce((n, sub) => n + sub.services.length, 0);

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => selectCat(cat.id)}
                    style={{
                      background: 'var(--surface)',
                      border: '1.5px solid var(--border)',
                      borderRadius: 20,
                      padding: '24px 20px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                      position: 'relative',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      boxSizing: 'border-box',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = 'var(--primary)';
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.boxShadow = '0 12px 28px rgba(14, 29, 199, 0.12)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'var(--border)';
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div>
                      {/* Icon Container */}
                      <div style={{
                        width: 44, height: 44, borderRadius: 12,
                        background: 'var(--primary-light)', color: 'var(--primary)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        marginBottom: 16,
                      }}>
                        <Icon size={22} strokeWidth={2.2} />
                      </div>

                      <div style={{
                        fontWeight: 800, fontSize: '1.15rem', color: 'var(--ink-0)',
                        marginBottom: 6, letterSpacing: '-0.01em'
                      }}>
                        {cat.name}
                      </div>

                      <div style={{ fontSize: '0.86rem', color: 'var(--ink-4)', lineHeight: 1.5, marginBottom: 18 }}>
                        {cat.tagline}
                      </div>
                    </div>

                    <div style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      paddingTop: 14, borderTop: '1px solid var(--border)',
                    }}>
                      <span style={{ fontSize: '0.82rem', color: 'var(--primary)', fontWeight: 700 }}>
                        {serviceCount} services
                      </span>
                      <div style={{
                        width: 28, height: 28, borderRadius: '50%',
                        background: 'var(--primary-light)', color: 'var(--primary)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <ChevronRight size={16} />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Trending & Most Booked Direct Row */}
            <div style={{
              background: 'var(--surface)',
              borderRadius: 24,
              border: '1.5px solid var(--border)',
              padding: '36px 28px',
              marginBottom: 48,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--primary)', fontSize: '0.74rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>
                    <Zap size={13} fill="currentColor" /> Quick Booking
                  </div>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--ink-0)', margin: 0 }}>
                    Most Booked Services in Jaipur
                  </h3>
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
                gap: 18,
              }}>
                {trendingServices.map(s => (
                  <ServiceCard key={s.id} service={s} />
                ))}
              </div>
            </div>
          </>
        )}

        {/* ─── C. SELECTED CATEGORY VIEW ──────────────────────────────────── */}
        {!isSearching && activeCat && (
          <div>
            {/* Breadcrumb Navigation */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={goBack}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  background: 'var(--surface)', border: '1.5px solid var(--border)',
                  borderRadius: 999, padding: '7px 15px', cursor: 'pointer',
                  color: 'var(--ink-2)', fontWeight: 600, fontSize: '0.85rem',
                }}
              >
                <ArrowLeft size={14} /> Back to All Categories
              </button>
              <ChevronRight size={14} color="var(--border)" />
              <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '0.92rem' }}>
                {activeCat.name}
              </span>
              {activeSub && (
                <>
                  <ChevronRight size={14} color="var(--border)" />
                  <span style={{ fontWeight: 700, color: 'var(--ink-0)', fontSize: '0.92rem' }}>
                    {activeSub.name}
                  </span>
                </>
              )}
            </div>

            {/* Compact Category Hero Card */}
            <div style={{
              background: 'var(--surface)',
              borderRadius: 20,
              padding: '24px 28px',
              marginBottom: 24,
              border: '1.5px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 16,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                {(() => {
                  const Icon = CATEGORY_ICONS[activeCat.id] || Sparkles;
                  return (
                    <div style={{
                      width: 52, height: 52, borderRadius: 14,
                      background: 'var(--primary-light)', color: 'var(--primary)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <Icon size={26} strokeWidth={2.2} />
                    </div>
                  );
                })()}
                <div>
                  <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--ink-0)', margin: '0 0 4px', letterSpacing: '-0.02em' }}>
                    {activeCat.name}
                  </h2>
                  <p style={{ fontSize: '0.92rem', color: 'var(--ink-4)', margin: 0 }}>
                    {activeCat.tagline} · {displayedServices.length} services available
                  </p>
                </div>
              </div>

              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: 'var(--primary-light)', color: 'var(--primary)',
                borderRadius: 999, padding: '6px 14px', fontSize: '0.78rem', fontWeight: 700
              }}>
                <Zap size={14} fill="currentColor" /> Arrives in 15 mins across Jaipur
              </div>
            </div>

            {/* Sub-Category Filter Pills */}
            <div style={{
              display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 28,
              paddingBottom: 4,
            }}>
              <SubCatPill
                sub={{ name: 'All Services', badge: null }}
                active={!selectedSubId}
                onClick={() => setSelectedSubId(null)}
              />
              {activeCat.subCategories.map(sub => (
                <SubCatPill
                  key={sub.id}
                  sub={sub}
                  active={selectedSubId === sub.id}
                  onClick={() => setSelectedSubId(sub.id)}
                />
              ))}
            </div>

            {/* Active Sub-category info badge */}
            {activeSub && (
              <div style={{
                background: 'var(--surface)',
                border: '1.5px solid var(--border)',
                borderRadius: 14,
                padding: '12px 20px',
                marginBottom: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
                <span style={{ fontWeight: 700, color: 'var(--ink-0)', fontSize: '0.92rem' }}>
                  Showing {activeSub.name}
                </span>
                <span style={{ fontSize: '0.82rem', color: 'var(--ink-4)', fontWeight: 600 }}>
                  {activeSub.services.length} services
                </span>
              </div>
            )}

            {/* Services Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
              gap: 20,
              marginBottom: 40,
            }}>
              {displayedServices.map(s => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>

            {!selectedSubId && (
              <div style={{ textAlign: 'center', padding: '16px 0 24px' }}>
                <p style={{ color: 'var(--ink-6)', fontSize: '0.88rem' }}>
                  Showing all {displayedServices.length} services in {activeCat.name}. Use the filter pills above to narrow down.
                </p>
              </div>
            )}
          </div>
        )}



      </div>
    </div>
  );
}
