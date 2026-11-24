import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { CATALOG, ALL_SERVICES_FLAT } from '../data/servicesData.js';

/* ─── 1. Exact 20 Reference Services for Page 1 ────────────────────────────── */
const PAGE_1_SERVICES = [
  // Row 1
  { id: 'hourly-1hr', name: 'Hourly bookings', img: '/services/catalog/hourly-bookings.png', categoryId: 'housework', categoryName: 'Housework' },
  { id: 'bathroom-basic', name: 'Bathroom Cleaning', img: '/services/catalog/bathroom-cleaning.png', categoryId: 'cleaning', categoryName: 'Cleaning' },
  { id: 'fridge-cleaning', name: 'Fridge Cleaning', img: '/services/catalog/fridge-cleaning.png', categoryId: 'kitchen', categoryName: 'Kitchen' },
  { id: 'packing-unpacking', name: 'Packing or Unpacking', img: '/services/catalog/packing-unpacking.png', categoryId: 'housework', categoryName: 'Housework' },
  { id: 'utensils', name: 'Utensils', img: '/services/catalog/utensils.png', categoryId: 'kitchen', categoryName: 'Kitchen' },
  { id: 'kitchen-prep', name: 'Kitchen Prep', img: '/services/catalog/kitchen-prep.png', categoryId: 'kitchen', categoryName: 'Kitchen' },

  // Row 2
  { id: 'dusting-wiping', name: 'Dusting & Wiping', img: '/services/catalog/dusting-wiping.png', categoryId: 'cleaning', categoryName: 'Cleaning' },
  { id: 'sweeping-mopping', name: 'Sweeping & Mopping', img: '/services/catalog/sweeping-mopping.png', categoryId: 'cleaning', categoryName: 'Cleaning' },
  { id: 'pre-party-clean', name: 'Pre-Party Express Clean', img: '/services/catalog/pre-party-clean.png', categoryId: 'cleaning', categoryName: 'Cleaning' },
  { id: 'wardrobe-cleaning', name: 'Complete Wardrobe Cleaning', img: '/services/catalog/wardrobe-cleaning.png', categoryId: 'housework', categoryName: 'Housework' },
  { id: 'after-party-clean', name: 'After-Party Express Clean', img: '/services/catalog/after-party-clean.png', categoryId: 'cleaning', categoryName: 'Cleaning' },
  { id: 'ironing-folding', name: 'Ironing & Folding', img: '/services/catalog/ironing-folding.png', categoryId: 'housework', categoryName: 'Housework' },

  // Row 3
  { id: 'window-cleaning', name: 'Window Cleaning', img: '/services/catalog/window-cleaning.png', categoryId: 'cleaning', categoryName: 'Cleaning' },
  { id: 'laundry', name: 'Laundry', img: '/services/catalog/laundry.png', categoryId: 'housework', categoryName: 'Housework' },
  { id: 'kitchen-surface-clean', name: 'Kitchen Cleaning', img: '/services/catalog/kitchen-cleaning.png', categoryId: 'kitchen', categoryName: 'Kitchen' },
  { id: 'balcony-cleaning', name: 'Balcony Cleaning', img: '/services/catalog/balcony-cleaning.png', categoryId: 'cleaning', categoryName: 'Cleaning' },
  { id: 'fan-cleaning', name: 'Fan Cleaning', img: '/services/catalog/fan-cleaning.png', categoryId: 'cleaning', categoryName: 'Cleaning' },
  { id: 'kitchen-cabinet-cleaning', name: 'Kitchen Cabinet Cleaning', img: '/services/catalog/kitchen-cabinet-cleaning.png', categoryId: 'kitchen', categoryName: 'Kitchen' },

  // Row 4
  { id: 'plant-care', name: 'Plant Care', img: '/services/catalog/plant-care.png', categoryId: 'housework', categoryName: 'Housework' },
  { id: 'car-exterior-wash', name: 'Car Surface Cleaning', img: '/services/catalog/car-cleaning.png', categoryId: 'vehicle-care', categoryName: 'Vehicle Care' },
];

/* ─── 2. 3D Isometric Image Mapping for ALL Catalog Services ───────────────── */
const SERVICE_IMAGE_MAP = {
  // Housework & Hourly
  'hourly-30min': '/services/catalog/hourly-bookings.png',
  'hourly-1hr': '/services/catalog/hourly-bookings.png',
  'hourly-2hr': '/services/catalog/hourly-bookings.png',
  'hourly-bookings': '/services/catalog/hourly-bookings.png',
  'packing-unpacking': '/services/catalog/packing-unpacking.png',
  'house-organization': '/services/catalog/packing-unpacking.png',
  'wardrobe-cleaning': '/services/catalog/wardrobe-cleaning.png',
  'ironing-folding': '/services/catalog/ironing-folding.png',
  'laundry': '/services/catalog/laundry.png',
  'laundry-ironing-combo': '/services/catalog/ironing-folding.png',
  'plant-care': '/services/catalog/plant-care.png',
  'garden-cleaning': '/services/catalog/plant-care.png',

  // Cleaning
  'sweeping-mopping': '/services/catalog/sweeping-mopping.png',
  'dusting-wiping': '/services/catalog/dusting-wiping.png',
  'bathroom-basic': '/services/catalog/bathroom-cleaning.png',
  'bathroom-deep': '/services/catalog/bathroom-cleaning.png',
  'toilet-deep': '/services/catalog/bathroom-cleaning.png',
  'pre-party-clean': '/services/catalog/pre-party-clean.png',
  'after-party-clean': '/services/catalog/after-party-clean.png',
  'window-cleaning': '/services/catalog/window-cleaning.png',
  'balcony-cleaning': '/services/catalog/balcony-cleaning.png',
  'fan-cleaning': '/services/catalog/fan-cleaning.png',
  '1bhk-deep-clean': '/services/catalog/sweeping-mopping.png',
  '2bhk-deep-clean': '/services/catalog/sweeping-mopping.png',
  '3bhk-deep-clean': '/services/catalog/sweeping-mopping.png',
  'sofa-cleaning': '/services/catalog/dusting-wiping.png',
  'carpet-cleaning': '/services/catalog/sweeping-mopping.png',
  'mattress-cleaning': '/services/catalog/dusting-wiping.png',

  // Kitchen
  'utensils': '/services/catalog/utensils.png',
  'kitchen-prep': '/services/catalog/kitchen-prep.png',
  'kitchen-surface-clean': '/services/catalog/kitchen-cleaning.png',
  'kitchen-cleaning': '/services/catalog/kitchen-cleaning.png',
  'fridge-cleaning': '/services/catalog/fridge-cleaning.png',
  'kitchen-cabinet-cleaning': '/services/catalog/kitchen-cabinet-cleaning.png',
  'chimney-cleaning': '/services/catalog/kitchen-cabinet-cleaning.png',
  'microwave-cleaning': '/services/catalog/kitchen-cleaning.png',

  // AC Services
  'ac-basic-service': '/services/catalog/ac-service.jpg',
  'ac-deep-service': '/services/catalog/ac-service.jpg',
  'ac-gas-refill': '/services/catalog/ac-service.jpg',
  'ac-installation': '/services/catalog/ac-service.jpg',
  'ac-uninstallation': '/services/catalog/ac-service.jpg',
  'ac-not-cooling': '/services/catalog/ac-service.jpg',
  'ac-water-leaking': '/services/catalog/ac-service.jpg',
  'ac-pcb-repair': '/services/catalog/ac-service.jpg',

  // Plumbing
  'tap-washer-repair': '/services/catalog/plumbing.jpg',
  'pipe-leak-repair': '/services/catalog/plumbing.jpg',
  'toilet-flush-repair': '/services/catalog/plumbing.jpg',
  'drainage-blockage': '/services/catalog/plumbing.jpg',
  'tap-installation': '/services/catalog/plumbing.jpg',
  'geyser-installation': '/services/catalog/plumbing.jpg',
  'wash-basin-install': '/services/catalog/plumbing.jpg',
  'shower-install': '/services/catalog/plumbing.jpg',
  'water-tank-cleaning': '/services/catalog/plumbing.jpg',
  'motor-pump-repair': '/services/catalog/plumbing.jpg',

  // Electrician
  'switch-socket-repair': '/services/catalog/electrician.jpg',
  'mcb-fuse-repair': '/services/catalog/electrician.jpg',
  'short-circuit-fix': '/services/catalog/electrician.jpg',
  'light-fitting-install': '/services/catalog/electrician.jpg',
  'ceiling-fan-install': '/services/catalog/fan-cleaning.png',
  'chandelier-install': '/services/catalog/electrician.jpg',
  'exhaust-fan-install': '/services/catalog/fan-cleaning.png',
  'geyser-wiring': '/services/catalog/electrician.jpg',
  'ac-wiring': '/services/catalog/electrician.jpg',
  'inverter-battery-install': '/services/catalog/electrician.jpg',

  // Pest Control
  'cockroach-gel': '/services/catalog/pest-control.jpg',
  'cockroach-spray': '/services/catalog/pest-control.jpg',
  'ant-control': '/services/catalog/pest-control.jpg',
  'mosquito-fogging': '/services/catalog/pest-control.jpg',
  'bed-bug-treatment': '/services/catalog/pest-control.jpg',
  'rodent-control': '/services/catalog/pest-control.jpg',
  'termite-treatment': '/services/catalog/pest-control.jpg',
  'pre-construction-termite': '/services/catalog/pest-control.jpg',

  // Painting
  'interior-painting': '/services/catalog/painting.jpg',
  'exterior-painting': '/services/catalog/painting.jpg',
  'waterproofing': '/services/catalog/painting.jpg',

  // Salon & Grooming
  'facial-o3': '/services/catalog/salon.jpg',
  'rica-waxing': '/services/catalog/salon.jpg',
  'raaga-waxing': '/services/catalog/salon.jpg',
  'loreal-hair-spa': '/services/catalog/salon.jpg',
  'schwarzkopf-smooth': '/services/catalog/salon.jpg',
  'philips-grooming': '/services/catalog/salon.jpg',
  'beardo-detan': '/services/catalog/salon.jpg',

  // Vehicle Care
  'car-exterior-wash': '/services/catalog/car-cleaning.png',
  'car-surface-cleaning': '/services/catalog/car-cleaning.png',
  'car-interior-clean': '/services/catalog/car-cleaning.png',
  'car-deep-spa': '/services/catalog/car-cleaning.png',
  'bike-wash': '/services/catalog/car-cleaning.png',
};

const CATEGORY_FALLBACK = {
  'cleaning': '/services/catalog/sweeping-mopping.png',
  'kitchen': '/services/catalog/kitchen-cleaning.png',
  'housework': '/services/catalog/hourly-bookings.png',
  'ac-services': '/services/catalog/ac-service.jpg',
  'electrician': '/services/catalog/electrician.jpg',
  'plumbing': '/services/catalog/plumbing.jpg',
  'pest-control': '/services/catalog/pest-control.jpg',
  'painting': '/services/catalog/painting.jpg',
  'salon': '/services/catalog/salon.jpg',
  'vehicle-care': '/services/catalog/car-cleaning.png',
  'carpentry': '/services/catalog/wardrobe-cleaning.png',
  'appliance-repair': '/services/catalog/fridge-cleaning.png',
};

function getServiceImage(service) {
  if (service.img) return service.img;
  if (SERVICE_IMAGE_MAP[service.id]) return SERVICE_IMAGE_MAP[service.id];
  if (CATEGORY_FALLBACK[service.categoryId]) return CATEGORY_FALLBACK[service.categoryId];
  return '/services/catalog/hourly-bookings.png';
}

/* ─── 3. Single Uniform Card Component ─────────────────────────────────────── */
function ServiceCard({ service }) {
  const imgSrc = getServiceImage(service);

  return (
    <Link
      to={`/service/${service.id}`}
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
            e.currentTarget.src = '/services/catalog/hourly-bookings.png';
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

/* ─── 4. Main Services Component ───────────────────────────────────────────── */
export default function Services() {
  const [activeTab, setActiveTab] = useState('All');
  const [page, setPage] = useState(0);

  // All categories from CATALOG
  const tabs = ['All', ...CATALOG.map((c) => c.name)];

  // Prepare full list for active tab
  let allTabServices = [];
  if (activeTab === 'All') {
    // Page 1 gets the exact 20 reference items; the rest follow
    const page1Ids = new Set(PAGE_1_SERVICES.map((s) => s.id));
    const remainingCatalogServices = ALL_SERVICES_FLAT.filter((s) => !page1Ids.has(s.id));
    allTabServices = [...PAGE_1_SERVICES, ...remainingCatalogServices];
  } else {
    allTabServices = ALL_SERVICES_FLAT.filter((s) => s.categoryName === activeTab);
  }

  // Determine items per page: 20 on Page 1 (matches reference 6+6+6+2), 24 on next pages (4 rows of 6)
  const pageSize = 24;
  const totalPages = Math.max(1, Math.ceil(allTabServices.length / pageSize));

  // Current page items
  const currentServices = activeTab === 'All' && page === 0
    ? PAGE_1_SERVICES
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

        {/* ── Section Header matching Reference ───────────────────────────── */}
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
              From hourly bookings to express cleans to daily upkeep, VisvasaHome’s got you covered. 80+ services, transparent flat pricing.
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
              onClick={handlePrev}
              disabled={page === 0}
              aria-label="Previous services page"
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                border: '1.5px solid #D6D8E0',
                background: 'var(--surface)',
                cursor: page === 0 ? 'not-allowed' : 'pointer',
                opacity: page === 0 ? 0.35 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                if (page > 0) {
                  e.currentTarget.style.background = '#1B212C';
                  e.currentTarget.style.borderColor = '#1B212C';
                  const svg = e.currentTarget.querySelector('svg');
                  if (svg) svg.style.color = '#FFFFFF';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--surface)';
                e.currentTarget.style.borderColor = '#D6D8E0';
                const svg = e.currentTarget.querySelector('svg');
                if (svg) svg.style.color = '#1B212C';
              }}
            >
              <ChevronLeft size={18} color="#1B212C" strokeWidth={2.4} />
            </button>

            <button
              id="svc-next-btn"
              onClick={handleNext}
              disabled={page >= totalPages - 1}
              aria-label="Next services page"
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                border: '1.5px solid #D6D8E0',
                background: 'var(--surface)',
                cursor: page >= totalPages - 1 ? 'not-allowed' : 'pointer',
                opacity: page >= totalPages - 1 ? 0.35 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                if (page < totalPages - 1) {
                  e.currentTarget.style.background = '#1B212C';
                  e.currentTarget.style.borderColor = '#1B212C';
                  const svg = e.currentTarget.querySelector('svg');
                  if (svg) svg.style.color = '#FFFFFF';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--surface)';
                e.currentTarget.style.borderColor = '#D6D8E0';
                const svg = e.currentTarget.querySelector('svg');
                if (svg) svg.style.color = '#1B212C';
              }}
            >
              <ChevronRight size={18} color="#1B212C" strokeWidth={2.4} />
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
            const cat = CATALOG.find((c) => c.name === tab);
            const active = activeTab === tab;
            return (
              <button
                key={tab}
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
        <div style={{
          marginTop: 36,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
          paddingTop: 20,
          borderTop: '1px solid #E8E9EE',
        }}>
          {/* Quick Page Number Pills */}
          {totalPages > 1 ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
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

          {/* View All Services Link */}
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
