import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { CATALOG, ALL_SERVICES_FLAT } from '../data/servicesData.js';
import { getServiceImage } from '../data/serviceImages.js';

/* ─── 1. Exact 20 Reference Services for Page 1 ────────────────────────────── */
const PAGE_1_SERVICES = [
  // Row 1
  { id: 'hourly-1hr', name: 'Hourly bookings', img: '/media/services/catalog/hourly-bookings.png', categoryId: 'housework', categoryName: 'Housework' },
  { id: 'bathroom-basic', name: 'Bathroom Cleaning', img: '/media/services/catalog/bathroom-cleaning.png', categoryId: 'cleaning', categoryName: 'Cleaning' },
  { id: 'fridge-cleaning', name: 'Fridge Cleaning', img: '/media/services/catalog/fridge-cleaning.png', categoryId: 'kitchen', categoryName: 'Kitchen' },
  { id: 'packing-unpacking', name: 'Packing or Unpacking', img: '/media/services/catalog/packing-unpacking.png', categoryId: 'housework', categoryName: 'Housework' },
  { id: 'utensils', name: 'Utensils', img: '/media/services/catalog/utensils.png', categoryId: 'kitchen', categoryName: 'Kitchen' },
  { id: 'kitchen-prep', name: 'Kitchen Prep', img: '/media/services/catalog/kitchen-prep.png', categoryId: 'kitchen', categoryName: 'Kitchen' },

  // Row 2
  { id: 'dusting-wiping', name: 'Dusting & Wiping', img: '/media/services/catalog/dusting-wiping.png', categoryId: 'cleaning', categoryName: 'Cleaning' },
  { id: 'sweeping-mopping', name: 'Sweeping & Mopping', img: '/media/services/catalog/sweeping-mopping.png', categoryId: 'cleaning', categoryName: 'Cleaning' },
  { id: 'pre-party-clean', name: 'Pre-Party Express Clean', img: '/media/services/catalog/pre-party-clean.png', categoryId: 'cleaning', categoryName: 'Cleaning' },
  { id: 'wardrobe-cleaning', name: 'Complete Wardrobe Cleaning', img: '/media/services/catalog/wardrobe-cleaning.png', categoryId: 'housework', categoryName: 'Housework' },
  { id: 'after-party-clean', name: 'After-Party Express Clean', img: '/media/services/catalog/after-party-clean.png', categoryId: 'cleaning', categoryName: 'Cleaning' },
  { id: 'ironing-folding', name: 'Ironing & Folding', img: '/media/services/catalog/ironing-folding.png', categoryId: 'housework', categoryName: 'Housework' },

  // Row 3
  { id: 'window-cleaning', name: 'Window Cleaning', img: '/media/services/catalog/window-cleaning.png', categoryId: 'cleaning', categoryName: 'Cleaning' },
  { id: 'laundry', name: 'Laundry', img: '/media/services/catalog/laundry.png', categoryId: 'housework', categoryName: 'Housework' },
  { id: 'kitchen-surface-clean', name: 'Kitchen Cleaning', img: '/media/services/catalog/kitchen-cleaning.png', categoryId: 'kitchen', categoryName: 'Kitchen' },
  { id: 'balcony-cleaning', name: 'Balcony Cleaning', img: '/media/services/catalog/balcony-cleaning.png', categoryId: 'cleaning', categoryName: 'Cleaning' },
  { id: 'fan-cleaning', name: 'Fan Cleaning', img: '/media/services/catalog/fan-cleaning.png', categoryId: 'cleaning', categoryName: 'Cleaning' },
  { id: 'kitchen-cabinet-cleaning', name: 'Kitchen Cabinet Cleaning', img: '/media/services/catalog/kitchen-cabinet-cleaning.png', categoryId: 'kitchen', categoryName: 'Kitchen' },

  // Row 4
  { id: 'plant-care', name: 'Plant Care', img: '/media/services/catalog/plant-care.png', categoryId: 'housework', categoryName: 'Housework' },
  { id: 'car-exterior-wash', name: 'Car Surface Cleaning', img: '/media/services/catalog/car-cleaning.png', categoryId: 'vehicle-care', categoryName: 'Vehicle Care' },
];

/* ─── 2. Single Uniform Card Component ─────────────────────────────────────── */
function ServiceCard({ service }) {
  const imgSrc = getServiceImage(service);

  return (
    <Link
      to={`/services/${service.id}`}
      className="service-card"
      id={`svc-card-${service.id}`}
      title={service.name}
    >
      {/* 3D Isometric Illustration */}
      <div className="service-thumb">
        <img
          src={imgSrc}
          alt={service.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = '/media/services/catalog/hourly-bookings.png';
          }}
        />
      </div>

      {/* Name and Right Arrow */}
      <div className="service-info">
        <span className="service-title">
          {service.name}
        </span>
        <span className="service-arrow" aria-hidden="true">
          <ArrowRight size={14} strokeWidth={2.2} />
        </span>
      </div>
    </Link>
  );
}

/* ─── 3. Main Services Component ───────────────────────────────────────────── */
export default function Services() {
  const [activeTab, setActiveTab] = useState('All');
  const [page, setPage] = useState(0);

  // All categories from CATALOG
  const tabs = ['All', ...CATALOG.map((c) => c.name)];

  // Prepare full list for active tab
  let allTabServices = [];
  if (activeTab === 'All') {
    const page1Ids = new Set(PAGE_1_SERVICES.map((s) => s.id));
    const remainingCatalogServices = ALL_SERVICES_FLAT.filter((s) => !page1Ids.has(s.id));
    allTabServices = [...PAGE_1_SERVICES, ...remainingCatalogServices];
  } else {
    allTabServices = ALL_SERVICES_FLAT.filter((s) => s.categoryName === activeTab);
  }

  const pageSize = 24;
  const page0Size = PAGE_1_SERVICES.length;
  const totalPages = activeTab === 'All'
    ? (allTabServices.length <= page0Size ? 1 : 1 + Math.ceil((allTabServices.length - page0Size) / pageSize))
    : Math.max(1, Math.ceil(allTabServices.length / pageSize));

  // Keep page 0 on the curated 20-card shelf, then continue seamlessly from index 20 on page 1+.
  const currentServices = activeTab === 'All'
    ? (page === 0
      ? PAGE_1_SERVICES
      : allTabServices.slice(page0Size + (page - 1) * pageSize, page0Size + page * pageSize))
    : allTabServices.slice(page * pageSize, (page + 1) * pageSize);

  const handlePrev = () => {
    if (page > 0) {
      setPage((p) => p - 1);
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNext = () => {
    if (page < totalPages - 1) {
      setPage((p) => p + 1);
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setPage(0);
  };

  return (
    <section id="services" style={{ padding: 'clamp(48px, 6vw, 76px) 0', background: 'var(--bg-page)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(16px, 4vw, 36px)' }}>

        {/* ── Section Header ──────────────────────────────────────────────── */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 28 }}>
          <div>
            <span style={{
              display: 'block',
              fontSize: '0.8rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--primary)',
              marginBottom: 10,
            }}>
              OUR SERVICES
            </span>
            <h2 style={{
              fontSize: 'clamp(2.1rem, 4.4vw, 3.2rem)',
              fontWeight: 900,
              color: '#1B212C',
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              marginBottom: 10,
            }}>
              Book trusted house<br />help.
            </h2>
            <p style={{
              fontSize: 'clamp(0.88rem, 1.4vw, 0.98rem)',
              color: '#6B7280',
              lineHeight: 1.55,
              maxWidth: 480,
            }}>
              From hourly bookings to express cleans to daily upkeep, VisvasaHome&apos;s got you covered. {ALL_SERVICES_FLAT.length}+ services, transparent flat pricing.
            </p>
          </div>

          {/* ── Next / Previous Navigation Arrows ─────────────────────────── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            {totalPages > 1 && (
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#6B7280', paddingRight: 4 }}>
                Page {page + 1} of {totalPages}
              </span>
            )}
            <button
              id="svc-prev-btn"
              type="button"
              className="svc-page-btn"
              onClick={handlePrev}
              disabled={page === 0}
              aria-label="Previous services page"
            >
              <ChevronLeft size={18} strokeWidth={2.4} />
            </button>

            <button
              id="svc-next-btn"
              type="button"
              className="svc-page-btn"
              onClick={handleNext}
              disabled={page >= totalPages - 1}
              aria-label="Next services page"
            >
              <ChevronRight size={18} strokeWidth={2.4} />
            </button>
          </div>
        </div>

        {/* ── Category Filter Tabs ────────────────────────────────────────── */}
        <div style={{
          display: 'flex',
          gap: 8,
          overflowX: 'auto',
          scrollbarWidth: 'none',
          WebkitOverflowScrolling: 'touch',
          marginBottom: 24,
          paddingBottom: 4,
        }}>
          {tabs.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                id={`tab-${tab.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => handleTabChange(tab)}
                style={{
                  padding: '7px 15px',
                  borderRadius: 9999,
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  border: `1px solid ${active ? '#1B212C' : '#D6D8E0'}`,
                  background: active ? '#1B212C' : 'var(--surface)',
                  color: active ? '#FFFFFF' : '#1B212C',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                {tab === 'All' ? 'All Services' : tab}
              </button>
            );
          })}
        </div>

        {/* ── Uniform 6-Column Services Grid ──────────────────────────────── */}
        <div className="services-grid" key={`${activeTab}-${page}`}>
          {currentServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* ── Bottom Pagination & View All ─────────────────────────────────── */}
        <div className="svc-bottom-bar" style={{
          marginTop: 36,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
          paddingTop: 20,
          borderTop: '1px solid #E8E9EE',
        }}>
          {totalPages > 1 ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setPage(idx);
                    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 8,
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    border: `1px solid ${page === idx ? '#1B212C' : '#D6D8E0'}`,
                    background: page === idx ? '#1B212C' : 'var(--surface)',
                    color: page === idx ? '#FFFFFF' : '#1B212C',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          ) : <div />}

          <Link
            to="/services"
            id="view-all-services-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 22px',
              borderRadius: 9999,
              background: '#1B212C',
              color: '#FFFFFF',
              fontSize: '0.86rem',
              fontWeight: 700,
              textDecoration: 'none',
              transition: 'opacity 0.2s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.85'; }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
          >
            Explore Full Directory <ArrowRight size={15} />
          </Link>
        </div>

      </div>
    </section>
  );
}
