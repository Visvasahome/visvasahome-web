import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShoppingCart, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { CATALOG, ALL_SERVICES_FLAT } from '../data/servicesData.js';
import { Api, getAuthToken, addToCart } from '../api/apiClient.js';
import SEO from '../components/SEO.jsx';

// Normalize URL slug or alias to catalog service ID
const SLUG_ALIASES = {
  'bathroom-surface-cleaning': 'bathroom-basic',
  'bathroom-cleaning': 'bathroom-basic',
  'bathroom-deep-clean': 'bathroom-deep',
  'toilet-cleaning': 'toilet-deep',
  'hourly-30-minutes-1-hour-90-minutes': 'hourly-1hr',
  'hourly-bookings': 'hourly-1hr',
  'fridge-surface-cleaning': 'fridge-cleaning',
  'dusting': 'dusting-wiping',
  'window': 'window-cleaning',
  'balcony': 'balcony-cleaning',
  'car-surface-cleaning': 'car-exterior-wash',
  'complete-wardrobe-cleaning': 'wardrobe-cleaning',
  'pre-party-express-clean': 'pre-party-clean',
  'after-party-express-clean': 'after-party-clean',
  'kitchen-cleaning': 'kitchen-surface-clean',
  'kitchen-surface-cleaning': 'kitchen-surface-clean',
  'fan': 'fan-cleaning',
  'packing-unpacking': 'packing-unpacking',
  'plant-care': 'plant-care',
  'utensils': 'utensils',
  'ironing-folding': 'ironing-folding',
  'laundry': 'laundry',
};

// 3D Isometric illustration file mapping
const SERVICE_IMAGES = {
  'bathroom-basic': '/services/catalog/bathroom-cleaning.png',
  'bathroom-deep': '/services/catalog/bathroom-cleaning.png',
  'toilet-deep': '/services/catalog/bathroom-cleaning.png',
  'hourly-1hr': '/services/catalog/hourly-bookings.png',
  'hourly-30min': '/services/catalog/hourly-bookings.png',
  'hourly-2hr': '/services/catalog/hourly-bookings.png',
  'fridge-cleaning': '/services/catalog/fridge-cleaning.png',
  'packing-unpacking': '/services/catalog/packing-unpacking.png',
  'utensils': '/services/catalog/utensils.png',
  'kitchen-prep': '/services/catalog/kitchen-prep.png',
  'dusting-wiping': '/services/catalog/dusting-wiping.png',
  'sweeping-mopping': '/services/catalog/sweeping-mopping.png',
  'pre-party-clean': '/services/catalog/pre-party-clean.png',
  'wardrobe-cleaning': '/services/catalog/wardrobe-cleaning.png',
  'after-party-clean': '/services/catalog/after-party-clean.png',
  'ironing-folding': '/services/catalog/ironing-folding.png',
  'window-cleaning': '/services/catalog/window-cleaning.png',
  'laundry': '/services/catalog/laundry.png',
  'kitchen-surface-clean': '/services/catalog/kitchen-cleaning.png',
  'balcony-cleaning': '/services/catalog/balcony-cleaning.png',
  'fan-cleaning': '/services/catalog/fan-cleaning.png',
  'kitchen-cabinet-cleaning': '/services/catalog/kitchen-cabinet-cleaning.png',
  'plant-care': '/services/catalog/plant-care.png',
  'car-exterior-wash': '/services/catalog/car-cleaning.png',
  'ac-basic-service': '/services/catalog/ac-service.jpg',
  'switch-socket-repair': '/services/catalog/electrician.jpg',
  'tap-washer-repair': '/services/catalog/plumbing.jpg',
  'cockroach-gel': '/services/catalog/pest-control.jpg',
  'interior-painting': '/services/catalog/painting.jpg',
  'facial-o3': '/services/catalog/salon.jpg',
};

// Tailored What's Included & Not Included for key services
const SERVICE_SPECS = {
  'bathroom-basic': {
    tagline: 'Surface clean of toilet, basin, fixtures, tiles, and floor. Book a trained VisvasaHome Pro in the app on your schedule.',
    included: [
      'Cleaning of toilet bowl (inside and rim)',
      'Cleaning of washbasin and faucet',
      'Wiping of bathroom tiles and visible surfaces',
      'Cleaning of taps and fixtures',
      'Sweeping and mopping of bathroom floor',
      'Final wipe-down and deodorizing of the bathroom'
    ],
    notIncluded: [
      'Specialist tile grout scrubbing',
      'Removal of heavy mold or hard water stains',
      'Use of acid-based or strong descaling chemicals',
      'Cleaning of mirrors or storage interiors',
      'Cleaning of shower curtains or drains',
      'Shifting or relocating heavy items in bathroom'
    ]
  },
  'hourly-1hr': {
    tagline: 'Flexible on-demand house help by the hour. Pick tasks like dusting, folding, kitchen prep, or tidying up.',
    included: [
      'Dedicated verified Pro working on your prioritized tasks',
      'Flexible chore stacking (dusting, mopping, tidying, folding)',
      'Dishes, kitchen assistance and meal prep help',
      'On-demand arrival at your doorstep in under 15 minutes',
      'Professional behavior and quality check standards'
    ],
    notIncluded: [
      'Specialized electrical, plumbing, or AC technical repairs',
      'Heavy manual labor or lifting furniture over 20 kg',
      'Deep chemical descaling or outdoor facade washing',
      'Childcare, cooking entire 5-course feasts or pet sitting'
    ]
  },
  'fridge-cleaning': {
    tagline: 'Complete hygienic clean of refrigerator shelves, door seals, vegetable crispers, and exterior.',
    included: [
      'Emptying and systematic sorting of shelves and racks',
      'Warm water food-grade sanitizer wipe of all interior trays',
      'Cleaning of door gasket seals, rubber folds, and hinges',
      'Vegetable crisper box sanitization and crumb removal',
      'Exterior surface, top, and handle disinfection'
    ],
    notIncluded: [
      'Compressor technical repair or gas refilling',
      'Freezer defroster mechanical fixes',
      'Cleaning rear motor coils or electrical panels'
    ]
  },
  'sweeping-mopping': {
    tagline: 'Double broom sweep plus hospital-grade disinfectant floor mop across all your rooms.',
    included: [
      'Dry broom sweep under sofas, tables, and open floor areas',
      'Double-action wet mopping with germicidal floor cleaner',
      'Spot stain treatment on floor tiles and marble',
      'Skirting board dust-off and neat room reset',
      'Fresh citrus or pine fragrance finish'
    ],
    notIncluded: [
      'Machine polishing or marble crystallization',
      'Shifting bulky almirahs or heavy fixed furniture',
      'Acid washing or exterior terrace pressure washing'
    ]
  },
  'dusting-wiping': {
    tagline: 'Microfiber static dust wipe of all open surfaces, electronics, TV consoles, desks, and shelves.',
    included: [
      'Microfiber dust removal from tables, chairs, and consoles',
      'TV screen, monitor frame, and electronic unit surface wipe',
      'Bookshelf, showcase glass, and photo frame dusting',
      'Door handles, switchboards, and window sill wipe down'
    ],
    notIncluded: [
      'Wiping delicate artwork or crystal chandeliers without ladder',
      'Internal cleaning of locked drawers or safe boxes',
      'Wall wallpaper washing'
    ]
  },
  'utensils': {
    tagline: 'Sparkling dishwashing of pots, pans, plates, and cutlery with sink sanitization and dry rack stacking.',
    included: [
      'Scrubbing and dishwashing of everyday utensils and cutlery',
      'Degreasing of non-stick pans, kadhais, and pressure cookers',
      'Sink area scrub, splash-back wipe, and drain clearing',
      'Neat dry stacking of washed items into kitchen rack'
    ],
    notIncluded: [
      'Cleaning kitchen chimney baffles or internal exhaust fans',
      'Deep oven or air fryer baking tray decarb scrubbing',
      'Washing large commercial banquet utensils'
    ]
  },
  'kitchen-prep': {
    tagline: 'Smart culinary prep assistance: vegetable peeling, chopping, grating, atta kneading, and ingredient setup.',
    included: [
      'Washing, peeling, and chopping of daily vegetables and greens',
      'Ginger, garlic, and onion peeling and paste preparation',
      'Fresh atta (dough) kneading to desired consistency',
      'Cutting board, knife, and prep counter thorough cleanup'
    ],
    notIncluded: [
      'Full main course chef cooking without recipe guidance',
      'Shopping for groceries outside the home',
      'Baking or pastry chef preparations'
    ]
  },
  'packing-unpacking': {
    tagline: 'Organized assistance for house shifting, travel baggage packing, wardrobe decluttering, and unpacking.',
    included: [
      'Systematic folding and categorization of garments',
      'Safe packing of household items into cartons or suitcases',
      'Unpacking and placing items onto shelves or wardrobes',
      'Disposal of empty cardboard boxes and packing wrap'
    ],
    notIncluded: [
      'Heavy carton transportation or tempo loading/unloading',
      'Dismantling wooden double beds or modular kitchen fixtures'
    ]
  }
};

// Top 10 Jaipur Localities with real famous locality landmark images
const JAIPUR_LOCALITIES = [
  { name: 'Vaishali Nagar', landmark: 'Akshardham Temple', img: '/localities/vaishali-akshardham.jpg' },
  { name: 'Malviya Nagar', landmark: 'Patrika Gate & WTP', img: '/localities/malviya-patrika.jpg' },
  { name: 'Mansarovar', landmark: 'City Park', img: '/localities/mansarovar-citypark.jpg' },
  { name: 'C-Scheme', landmark: 'Central Park', img: '/localities/cscheme-centralpark.jpg' },
  { name: 'Raja Park', landmark: 'Birla Mandir', img: '/localities/rajapark-birlamandir.jpg' },
  { name: 'Jagatpura', landmark: 'Akshaya Patra', img: '/localities/jagatpura-akshayapatra.jpg' },
  { name: 'Tonk Road', landmark: 'Rambagh Palace', img: '/localities/tonkroad-rambagh.jpg' },
  { name: 'Nirman Nagar', landmark: 'Janpath & DCM', img: '/localities/nirmannagar-avenue.jpg' },
  { name: 'Vidhyadhar Nagar', landmark: 'Vidyadhar Garden', img: '/localities/vidhyadhar-garden.jpg' },
  { name: 'Bani Park', landmark: 'Heritage Havelis', img: '/localities/banipark-haveli.jpg' },
];

// 10 Curated related services for the bottom grid
const RELATED_SERVICES = [
  { id: 'hourly-1hr', name: 'Hourly bookings', img: '/services/catalog/hourly-bookings.png' },
  { id: 'fridge-cleaning', name: 'Fridge Cleaning', img: '/services/catalog/fridge-cleaning.png' },
  { id: 'packing-unpacking', name: 'Packing or Unpacking', img: '/services/catalog/packing-unpacking.png' },
  { id: 'utensils', name: 'Utensils', img: '/services/catalog/utensils.png' },
  { id: 'kitchen-prep', name: 'Kitchen Prep', img: '/services/catalog/kitchen-prep.png' },
  { id: 'dusting-wiping', name: 'Dusting & Wiping', img: '/services/catalog/dusting-wiping.png' },
  { id: 'sweeping-mopping', name: 'Sweeping & Mopping', img: '/services/catalog/sweeping-mopping.png' },
  { id: 'pre-party-clean', name: 'Pre-Party Express Clean', img: '/services/catalog/pre-party-clean.png' },
  { id: 'wardrobe-cleaning', name: 'Complete Wardrobe Cleaning', img: '/services/catalog/wardrobe-cleaning.png' },
  { id: 'after-party-clean', name: 'After-Party Express Clean', img: '/services/catalog/after-party-clean.png' },
];

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Normalize ID (handle aliases like bathroom-surface-cleaning)
  const normalizedId = SLUG_ALIASES[id] || id;

  // Search catalog for matching service
  const catalogService = ALL_SERVICES_FLAT.find(
    (s) => s.id === normalizedId || s.id === id || s.slug === id
  );

  // Fallback defaults
  const serviceName = catalogService?.name || (normalizedId === 'bathroom-basic' ? 'Bathroom Cleaning' : 'House Help Service');
  const servicePrice = catalogService?.price || 299;
  const serviceImg = SERVICE_IMAGES[normalizedId] || catalogService?.img || '/services/catalog/bathroom-cleaning.png';

  const specs = SERVICE_SPECS[normalizedId] || {
    tagline: catalogService?.desc || 'Professional house help service by verified VisvasaHome partner in Jaipur.',
    included: catalogService?.inclusions || [
      '100% Background-verified, police-checked professional',
      'Arrival at your doorstep in under 15 minutes',
      'Professional equipment and standardized operating procedures',
      'Post-service inspection and customer satisfaction signoff'
    ],
    notIncluded: [
      'Specialized technical repairs requiring specialized permits',
      'Heavy shifting of furniture over 25 kg',
      'Usage of hazardous or harmful non-approved chemicals',
      'Personal errands outside of the booked residential premises'
    ]
  };

  // State for booking and cart
  const [booked, setBooked] = useState(false);
  const [bookingId, setBookingId] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [cartAdded, setCartAdded] = useState(false);

  // Update page title
  useEffect(() => {
    document.title = `${serviceName} - VisvasaHome house help in Jaipur`;
    window.scrollTo(0, 0);
  }, [serviceName, normalizedId]);

  const handleInstantBook = async () => {
    setBookingError('');
    const token = getAuthToken();
    if (!token) {
      navigate('/login');
      return;
    }

    setBookingLoading(true);
    try {
      const payload = {
        servicePackageId: catalogService?.id || normalizedId,
        is_instant: true,
        address: {
          address_line: 'Vaishali Nagar, Jaipur, Rajasthan',
          city: 'Jaipur',
          latitude: 26.9069,
          longitude: 75.7423
        }
      };
      const res = await Api.createBooking(payload);
      if (res.success || res.status === 201 || res.data?.id) {
        const confirmedId = res.data?.id || `VH-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
        setBookingId(confirmedId);
        setBooked(true);
      } else {
        setBookingError(res.error || 'Unable to place instant booking. Please try again.');
      }
    } catch (err) {
      setBookingError('Network error connecting to booking service.');
    } finally {
      setBookingLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart({
      id: catalogService?.id || normalizedId,
      name: serviceName,
      price: servicePrice,
      time: catalogService?.time || '45 min'
    });
    setCartAdded(true);
    setTimeout(() => setCartAdded(false), 3500);
  };

  
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'name': serviceName + ' in Jaipur',
    'serviceType': serviceName,
    'description': specs.tagline,
    'provider': {
      '@type': 'LocalBusiness',
      'name': 'Visvasa Home',
      'telephone': '+91-80005-59424',
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': 'Jaipur',
        'addressRegion': 'Rajasthan',
        'addressCountry': 'IN'
      }
    },
    'areaServed': {
      '@type': 'City',
      'name': 'Jaipur'
    },
    'offers': {
      '@type': 'Offer',
      'price': servicePrice,
      'priceCurrency': 'INR',
      'availability': 'https://schema.org/InStock'
    }
  };

  return (
    <div style={{ background: '#F7F7F8', minHeight: '100vh' }}>
      <SEO
        title={`${serviceName} in Jaipur | Under 15 Min Arrival | Visvasa Home`}
        description={`Book verified ${serviceName} in Jaipur starting at ₹${servicePrice}. 15-minute doorstep arrival, background-checked pros, transparent pricing.`}
        canonical={`/services/${normalizedId}`}
        ogImage={serviceImg}
        schema={serviceSchema}
      />

      {/* ── 1. Top Breadcrumb ──────────────────────────────────────────────── */}
      <section className="sd-breadcrumb">
        <div style={{ maxWidth: 1040, margin: '0 auto', padding: '0 clamp(16px, 4vw, 32px)' }}>
          <nav aria-label="Breadcrumb">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li className="sd-breadcrumb-separator" aria-hidden="true">/</li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li className="sd-breadcrumb-separator" aria-hidden="true">/</li>
              <li className="sd-breadcrumb-current" aria-current="page">
                {serviceName}
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* ── Alerts: Booking Errors or Cart Confirmation ───────────────────── */}
      <div style={{ maxWidth: 1040, margin: '0 auto', padding: '0 clamp(16px, 4vw, 32px)' }}>
        {bookingError && (
          <div style={{
            background: '#FEF2F2',
            border: '1px solid #FEE2E2',
            color: '#DC2626',
            padding: '14px 18px',
            borderRadius: 14,
            marginBottom: 20,
            fontSize: '0.92rem',
            display: 'flex',
            alignItems: 'center',
            gap: 10
          }}>
            <AlertCircle size={18} />
            <span>{bookingError}</span>
          </div>
        )}

        {cartAdded && (
          <div style={{
            background: '#EEF0FF',
            border: '1px solid #BFDBFE',
            color: '#0A159E',
            padding: '14px 18px',
            borderRadius: 14,
            marginBottom: 20,
            fontSize: '0.92rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <CheckCircle2 size={18} />
              <span><strong>{serviceName}</strong> added to cart!</span>
            </div>
            <Link to="/cart" style={{ color: '#0E1DC7', fontWeight: 700, textDecoration: 'underline' }}>
              View Cart &rarr;
            </Link>
          </div>
        )}

        {booked && (
          <div style={{
            background: '#EEF0FF',
            border: '1.5px solid #BFDBFE',
            borderRadius: '16px',
            padding: '24px',
            marginBottom: 24,
            textAlign: 'center'
          }}>
            <div style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              background: '#C7CDFC',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 10
            }}>
              <CheckCircle2 size={28} color="#0E1DC7" />
            </div>
            <h4 style={{ color: '#0E1DC7', fontWeight: 900, fontSize: '1.3rem', margin: '0 0 6px' }}>
              Booking Confirmed #{bookingId ? bookingId.slice(0, 8).toUpperCase() : 'VH-CONFIRMED'}
            </h4>
            <p style={{ color: '#3A4253', fontSize: '0.95rem', margin: '0 0 16px', maxWidth: 440, marginInline: 'auto' }}>
              Verified Pro arriving in ~15 minutes at your location in Jaipur. Pay cash or UPI after completion.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <Link to="/services" style={{ padding: '8px 20px', background: '#1B212C', color: '#FFF', borderRadius: 10, textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem' }}>
                Browse More Services
              </Link>
              <Link to="/cart" style={{ padding: '8px 20px', background: '#E8E9EE', color: '#1B212C', borderRadius: 10, textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem' }}>
                View Cart
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* ── 2. Hero Section ────────────────────────────────────────────────── */}
      <section className="sd-hero-section">
        <div className="sd-hero-dots-bg" aria-hidden="true" />
        <div className="sd-hero-glow" aria-hidden="true" />

        <div style={{ maxWidth: 1040, margin: '0 auto', padding: '0 clamp(16px, 4vw, 32px)', position: 'relative', zIndex: 1 }}>
          <div className="sd-hero-grid">

            {/* Left Content Column */}
            <div>
              <h1 className="sd-hero-title">{serviceName}</h1>
              <p className="sd-hero-desc">{specs.tagline}</p>

              {/* Store Download Badges + Actions */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginBottom: 20 }}>
                {/* Google Play */}
                <a
                  href="#download"
                  style={{
                    background: '#000000',
                    color: '#FFFFFF',
                    borderRadius: '10px',
                    padding: '7px 16px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    textDecoration: 'none',
                    transition: 'opacity 0.15s ease',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
                >
                  <svg width="20" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M3.6 1.8L14.2 12.4L3.6 23C3.2 22.7 3 22.1 3 21.4V3.4C3 2.7 3.2 2.1 3.6 1.8Z" fill="#2196F3" />
                    <path d="M17.8 8.8L14.2 12.4L3.6 1.8C4.1 1.4 4.8 1.4 5.4 1.8L17.8 8.8Z" fill="#4CAF50" />
                    <path d="M17.8 16L5.4 23C4.8 23.4 4.1 23.4 3.6 23L14.2 12.4L17.8 16Z" fill="#F44336" />
                    <path d="M21.2 10.7L17.8 8.8L14.2 12.4L17.8 16L21.2 14.1C22.3 13.5 22.3 11.3 21.2 10.7Z" fill="#FFEB3B" />
                  </svg>
                  <div style={{ textAlign: 'left', lineHeight: 1.15 }}>
                    <div style={{ fontSize: '0.58rem', letterSpacing: '0.04em', textTransform: 'uppercase', color: '#D1D5DB' }}>GET IT ON</div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 700, fontFamily: 'system-ui, -apple-system, sans-serif' }}>Google Play</div>
                  </div>
                </a>

                {/* App Store */}
                <a
                  href="#download"
                  style={{
                    background: '#000000',
                    color: '#FFFFFF',
                    borderRadius: '10px',
                    padding: '7px 16px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    textDecoration: 'none',
                    transition: 'opacity 0.15s ease',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
                >
                  <svg width="18" height="22" viewBox="0 0 170 170" fill="#FFFFFF">
                    <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.74 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.08-7.71-7.93-12.04-14.54-6.49-9.87-11.75-21.66-15.78-35.38-4.03-13.71-6.05-26.47-6.05-38.27 0-15.67 3.8-28.71 11.41-39.11 7.6-10.4 17.5-15.75 29.68-16.06 4.7 0 10.15 1.25 16.34 3.75 6.19 2.5 10.3 3.8 12.33 3.9 1.63 0 5.61-1.32 11.94-3.95 6.33-2.63 11.83-3.8 16.5-3.5 12.74.83 23.1 5.63 31.08 14.41-11.05 6.72-16.48 16.14-16.29 28.26.2 9.69 3.8 17.76 10.8 24.21 7 6.45 15.34 10.11 25.02 10.98-2.22 6.6-4.78 13.04-7.68 19.32zM119.22 33.32c0-7.39 2.65-14.28 7.95-20.67 5.3-6.39 11.82-10.47 19.56-12.24.4 2.21.6 4.29.6 6.24 0 7.39-2.73 14.38-8.19 20.97-5.46 6.59-12.06 10.64-19.8 12.15-.06-2.14-.12-4.29-.12-6.45z" />
                  </svg>
                  <div style={{ textAlign: 'left', lineHeight: 1.15 }}>
                    <div style={{ fontSize: '0.58rem', letterSpacing: '0.04em', textTransform: 'uppercase', color: '#D1D5DB' }}>Download on the</div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 700, fontFamily: 'system-ui, -apple-system, sans-serif' }}>App Store</div>
                  </div>
                </a>

                {/* All 20 VisvasaHome services */}
                <Link
                  to="/services"
                  style={{
                    padding: '9px 18px',
                    borderRadius: 10,
                    border: '1.5px solid #D6D8E0',
                    background: '#E8E9EE',
                    color: '#1B212C',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#0E1DC7'; e.currentTarget.style.color = '#0E1DC7'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#D6D8E0'; e.currentTarget.style.color = '#1B212C'; }}
                >
                  All 20 VisvasaHome services &rarr;
                </Link>
              </div>

              {/* Instant Online Booking Bar */}
              <div style={{
                display: 'inline-flex',
                gap: 10,
                alignItems: 'center',
                flexWrap: 'wrap',
                background: '#F7F7F8',
                border: '1px solid #D6D8E0',
                padding: '8px 12px',
                borderRadius: 14
              }}>
                <button
                  onClick={handleInstantBook}
                  disabled={bookingLoading}
                  style={{
                    background: '#0E1DC7',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: 10,
                    padding: '10px 20px',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    cursor: bookingLoading ? 'not-allowed' : 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    transition: 'opacity 0.15s ease'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
                >
                  {bookingLoading ? <Loader2 size={16} className="animate-spin" /> : `⚡ Instant Book (₹${servicePrice})`}
                </button>

                <button
                  onClick={handleAddToCart}
                  style={{
                    background: '#E8E9EE',
                    color: '#1B212C',
                    border: '1.5px solid #D6D8E0',
                    borderRadius: 10,
                    padding: '10px 16px',
                    fontSize: '0.92rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = '#EEF0FF'; e.currentTarget.style.borderColor = '#0E1DC7'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = '#E8E9EE'; e.currentTarget.style.borderColor = '#D6D8E0'; }}
                >
                  <ShoppingCart size={15} /> Add to Cart
                </button>
              </div>
            </div>

            {/* Right 3D Illustration Column */}
            <div>
              <div className="sd-hero-thumb-box">
                <img
                  src={serviceImg}
                  alt={serviceName}
                  onError={(e) => {
                    e.currentTarget.src = '/services/catalog/hourly-bookings.png';
                  }}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 3. What’s Included & Not Included ──────────────────────────────── */}
      <section className="sd-inclusions-section">
        <div style={{ maxWidth: 1040, margin: '0 auto', padding: '0 clamp(16px, 4vw, 32px)' }}>
          <div className="sd-inclusions-grid">

            {/* What's included */}
            <div>
              <h2 className="sd-inclusions-header">
                <span className="sd-check-badge">✓</span>
                What’s included
              </h2>
              <ul className="sd-list">
                {specs.included.map((item, idx) => (
                  <li key={idx} className="sd-list-item">
                    <span className="sd-dot-included" aria-hidden="true" />
                    <span className="sd-list-text">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Not included */}
            <div>
              <h2 className="sd-inclusions-header">
                <span className="sd-cross-badge">✕</span>
                Not included
              </h2>
              <ul className="sd-list">
                {specs.notIncluded.map((item, idx) => (
                  <li key={idx} className="sd-list-item">
                    <span className="sd-dot-excluded" aria-hidden="true" />
                    <span className="sd-list-text">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ── 4. Available across Jaipur Localities ───────────────────────────── */}
      <section style={{ padding: 'clamp(56px, 8vw, 80px) 0' }}>
        <div style={{ maxWidth: 1040, margin: '0 auto', padding: '0 clamp(16px, 4vw, 32px)' }}>
          <h2 style={{
            fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)',
            fontWeight: 900,
            color: '#1B212C',
            letterSpacing: '-0.03em',
            marginBottom: 28
          }}>
            Available across Jaipur
          </h2>

          <div className="sd-localities-grid">
            {JAIPUR_LOCALITIES.map((loc) => (
              <Link
                key={loc.name}
                to="/cities"
                className="sd-locality-tile"
                aria-label={`VisvasaHome in ${loc.name} - ${loc.landmark}`}
              >
                <div
                  className="sd-locality-bg"
                  style={{
                    backgroundImage: `url(${loc.img})`,
                    backgroundColor: '#1B212C',
                  }}
                />
                <div className="sd-locality-overlay" />
                <div className="sd-locality-info">
                  <p className="sd-locality-name">{loc.name}</p>
                  <span className="sd-locality-landmark">{loc.landmark}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. More ways to keep your home clean ───────────────────────────── */}
      <section style={{ padding: 'clamp(56px, 8vw, 80px) 0', background: '#F7F7F8', borderTop: '1px solid #D6D8E0' }}>
        <div style={{ maxWidth: 1040, margin: '0 auto', padding: '0 clamp(16px, 4vw, 32px)' }}>
          <h2 style={{
            fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)',
            fontWeight: 900,
            color: '#1B212C',
            letterSpacing: '-0.03em',
            marginBottom: 28
          }}>
            More ways to keep your home clean
          </h2>

          <div className="sd-related-grid">
            {RELATED_SERVICES.map((s) => (
              <Link
                key={s.id}
                to={`/services/${s.id}`}
                className="sd-related-card"
                title={s.name}
              >
                <div className="sd-related-thumb">
                  <img
                    src={s.img}
                    alt={s.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = '/services/catalog/hourly-bookings.png';
                    }}
                  />
                </div>
                <p className="sd-related-title">{s.name}</p>
                <span className="sd-related-arrow" aria-hidden="true">
                  <ArrowRight size={13} strokeWidth={2.4} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Closing Call to Action Banner ───────────────────────────────── */}
      <section style={{ padding: 'clamp(64px, 9vw, 96px) 0 80px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1040, margin: '0 auto', padding: '0 clamp(16px, 4vw, 32px)' }}>
          <div className="sd-cta-card">
            
            {/* Companion Visual Graphic */}
            <div style={{ maxWidth: 440, margin: '0 auto 20px', display: 'flex', justifyContent: 'center' }}>
              <img
                src={serviceImg}
                alt="VisvasaHome House Help"
                style={{
                  maxHeight: 160,
                  width: 'auto',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 14px 28px rgba(0, 0, 0, 0.12))'
                }}
              />
            </div>

            <h2 className="sd-cta-title">Get trusted house help in minutes.</h2>
            <p className="sd-cta-desc">
              Download the VisvasaHome app and book verified house help on your schedule.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              {/* Google Play */}
              <a
                href="#download"
                style={{
                  background: '#000000',
                  color: '#FFFFFF',
                  borderRadius: '10px',
                  padding: '8px 18px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  textDecoration: 'none',
                  transition: 'opacity 0.15s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9'; }}
                onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
              >
                <svg width="20" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M3.6 1.8L14.2 12.4L3.6 23C3.2 22.7 3 22.1 3 21.4V3.4C3 2.7 3.2 2.1 3.6 1.8Z" fill="#2196F3" />
                  <path d="M17.8 8.8L14.2 12.4L3.6 1.8C4.1 1.4 4.8 1.4 5.4 1.8L17.8 8.8Z" fill="#4CAF50" />
                  <path d="M17.8 16L5.4 23C4.8 23.4 4.1 23.4 3.6 23L14.2 12.4L17.8 16Z" fill="#F44336" />
                  <path d="M21.2 10.7L17.8 8.8L14.2 12.4L17.8 16L21.2 14.1C22.3 13.5 22.3 11.3 21.2 10.7Z" fill="#FFEB3B" />
                </svg>
                <div style={{ textAlign: 'left', lineHeight: 1.15 }}>
                  <div style={{ fontSize: '0.58rem', letterSpacing: '0.04em', textTransform: 'uppercase', color: '#D1D5DB' }}>GET IT ON</div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 700, fontFamily: 'system-ui, -apple-system, sans-serif' }}>Google Play</div>
                </div>
              </a>

              {/* App Store */}
              <a
                href="#download"
                style={{
                  background: '#000000',
                  color: '#FFFFFF',
                  borderRadius: '10px',
                  padding: '8px 18px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  textDecoration: 'none',
                  transition: 'opacity 0.15s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9'; }}
                onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
              >
                <svg width="18" height="22" viewBox="0 0 170 170" fill="#FFFFFF">
                  <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.74 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.08-7.71-7.93-12.04-14.54-6.49-9.87-11.75-21.66-15.78-35.38-4.03-13.71-6.05-26.47-6.05-38.27 0-15.67 3.8-28.71 11.41-39.11 7.6-10.4 17.5-15.75 29.68-16.06 4.7 0 10.15 1.25 16.34 3.75 6.19 2.5 10.3 3.8 12.33 3.9 1.63 0 5.61-1.32 11.94-3.95 6.33-2.63 11.83-3.8 16.5-3.5 12.74.83 23.1 5.63 31.08 14.41-11.05 6.72-16.48 16.14-16.29 28.26.2 9.69 3.8 17.76 10.8 24.21 7 6.45 15.34 10.11 25.02 10.98-2.22 6.6-4.78 13.04-7.68 19.32zM119.22 33.32c0-7.39 2.65-14.28 7.95-20.67 5.3-6.39 11.82-10.47 19.56-12.24.4 2.21.6 4.29.6 6.24 0 7.39-2.73 14.38-8.19 20.97-5.46 6.59-12.06 10.64-19.8 12.15-.06-2.14-.12-4.29-.12-6.45z" />
                </svg>
                <div style={{ textAlign: 'left', lineHeight: 1.15 }}>
                  <div style={{ fontSize: '0.58rem', letterSpacing: '0.04em', textTransform: 'uppercase', color: '#D1D5DB' }}>Download on the</div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 700, fontFamily: 'system-ui, -apple-system, sans-serif' }}>App Store</div>
                </div>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ── 6. Mobile Sticky Action Bar ────────────────────────────────────── */}
      <div className="sd-mobile-sticky-bar">
        <div>
          <span style={{ fontSize: '0.72rem', color: '#5E6879', fontWeight: 600, display: 'block', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Starts at
          </span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#1B212C' }}>₹{servicePrice}</span>
            <span style={{ fontSize: '0.75rem', color: '#0E1DC7', fontWeight: 700 }}>~15m arrival</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button
            onClick={handleAddToCart}
            style={{
              background: '#E8E9EE',
              color: '#1B212C',
              border: '1px solid #D6D8E0',
              borderRadius: 10,
              padding: '10px 14px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            aria-label="Add to cart"
          >
            <ShoppingCart size={18} />
          </button>

          <button
            onClick={handleInstantBook}
            disabled={bookingLoading}
            style={{
              background: '#0E1DC7',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: 10,
              padding: '10px 18px',
              fontSize: '0.92rem',
              fontWeight: 800,
              cursor: bookingLoading ? 'not-allowed' : 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              boxShadow: '0 4px 12px rgba(14, 29, 199, 0.25)',
              whiteSpace: 'nowrap'
            }}
          >
            {bookingLoading ? <Loader2 size={16} className="animate-spin" /> : '⚡ Instant Book'}
          </button>
        </div>
      </div>

    </div>
  );
}

