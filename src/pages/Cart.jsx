import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Clock, MapPin, Trash2, Plus, Minus, CheckCircle2, Loader2, Calendar } from 'lucide-react';
import { getCart, saveCart, clearCart, getAuthToken, Api } from '../api/apiClient.js';
import SEO from '../components/SEO.jsx';

const JAIPUR_LOCALITIES = [
  'Vaishali Nagar, Jaipur',
  'Malviya Nagar, Jaipur',
  'Mansarovar, Jaipur',
  'C-Scheme, Jaipur',
  'Raja Park, Jaipur',
  'Jagatpura, Jaipur',
  'Nirman Nagar, Jaipur',
  'Shyam Nagar, Jaipur',
  'Vidhyadhar Nagar, Jaipur',
  'Bani Park, Jaipur',
  'Tonk Road, Jaipur',
  'Civil Lines, Jaipur',
];

export default function Cart() {
  const navigate = useNavigate();
  const [items, setItems] = useState(() => getCart());
  const [slotType, setSlotType] = useState('instant'); // 'instant' | 'schedule'
  const [scheduledSlot, setScheduledSlot] = useState('Today, 5:00 PM - 6:00 PM');
  const [locality, setLocality] = useState(JAIPUR_LOCALITIES[0]);
  const [addressLine, setAddressLine] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(null);
  const [error, setError] = useState('');
  const isLoggedIn = !!getAuthToken();

  const updateQty = (id, delta) => {
    const updated = items.map(item => {
      if (item.id === id) {
        const newQty = (item.qty || 1) + delta;
        return newQty > 0 ? { ...item, qty: newQty } : null;
      }
      return item;
    }).filter(Boolean);
    setItems(updated);
    saveCart(updated);
  };

  const removeItem = (id) => {
    const updated = items.filter(i => i.id !== id);
    setItems(updated);
    saveCart(updated);
  };

  const itemTotal = items.reduce((sum, item) => sum + (Number(item.price || 0) * (item.qty || 1)), 0);
  const taxesFee = Math.round(itemTotal * 0.05);
  const discount = itemTotal > 500 ? 50 : 0;
  const grandTotal = itemTotal + taxesFee - discount;

  const handleCheckout = async () => {
    setError('');
    if (!isLoggedIn) {
      navigate('/login', { state: { from: '/cart' } });
      return;
    }
    if (items.length === 0) {
      setError('Your cart is empty');
      return;
    }
    const fullAddress = addressLine.trim()
      ? `${addressLine.trim()}, ${locality}, Rajasthan`
      : `${locality}, Rajasthan`;

    setIsSubmitting(true);
    try {
      const primaryItem = items[0];
      const payload = {
        servicePackageId: primaryItem.id,
        items: items.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty || 1 })),
        is_instant: slotType === 'instant',
        scheduled_slot: slotType === 'schedule' ? scheduledSlot : null,
        address: {
          address_line: fullAddress,
          city: 'Jaipur',
          latitude: 26.9069,
          longitude: 75.7423
        }
      };

      const res = await Api.createBooking(payload);
      if (res.success || res.status === 201 || res.data?.id) {
        const bookingId = res.data?.id || `VH-${Date.now().toString(36).slice(-6).toUpperCase()}`;
        setBookingSuccess({
          bookingId,
          total: grandTotal,
          itemsCount: items.length,
          locality,
          eta: slotType === 'instant' ? '15 minutes' : scheduledSlot
        });
        clearCart();
        setItems([]);
      } else {
        setError(res.error || 'Booking could not be placed. Please retry.');
      }
    } catch {
      setError('Network request error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (bookingSuccess) {
    return (
      <div className="page-container" style={{ padding: '96px 24px 80px', maxWidth: '640px', margin: '0 auto', textAlign: 'center', minHeight: '80vh' }}>
        <SEO title="Booking Confirmed | Visvasa Home" canonical="/cart" noindex />
        <div style={{ background: 'var(--surface)', borderRadius: 24, border: '1px solid var(--border)', padding: 'clamp(28px, 5vw, 48px)', boxShadow: 'var(--shadow-md)' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#C7CDFC', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
            <CheckCircle2 size={40} color="#0E1DC7" />
          </div>
          <span style={{ display: 'inline-block', background: 'var(--primary-light)', color: 'var(--primary)', padding: '4px 14px', borderRadius: 999, fontSize: '0.82rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: 12 }}>
            Booking Confirmed
          </span>
          <h1 style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--ink-0)', marginBottom: 8 }}>
            Order #{bookingSuccess.bookingId.slice(0, 8).toUpperCase()}
          </h1>
          <p style={{ color: 'var(--ink-4)', fontSize: '1rem', lineHeight: 1.6, marginBottom: 28 }}>
            A verified Visvasa Professional near <strong>{bookingSuccess.locality}</strong> is being dispatched. Expected arrival: <strong>{bookingSuccess.eta}</strong>.
          </p>
          <div style={{ background: 'var(--bg-page)', borderRadius: 16, border: '1px solid var(--border)', padding: 20, marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ textAlign: 'left' }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--ink-4)', textTransform: 'uppercase', fontWeight: 700, display: 'block' }}>Amount Payable</span>
              <span style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--ink-0)' }}>₹{bookingSuccess.total}</span>
            </div>
            <span style={{ background: '#FEF3C7', color: '#B45309', padding: '6px 12px', borderRadius: 8, fontSize: '0.82rem', fontWeight: 700 }}>
              Pay After Service
            </span>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <Link to="/services" className="btn-primary" style={{ flex: 1, justifyContent: 'center', padding: 14, borderRadius: 12, fontWeight: 700 }}>
              Browse More Services
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container" style={{ padding: '64px 20px 80px', maxWidth: '1000px', margin: '0 auto', minHeight: '80vh' }}>
      <SEO title="Your Cart | Visvasa Home" description="Review your selected home services and confirm instant 15-minute doorstep booking in Jaipur." canonical="/cart" noindex />
      <h1 style={{ fontSize: 'clamp(1.85rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: '24px', color: 'var(--ink-0)' }}>Your Cart</h1>

      {error && (
        <div style={{ background: '#FEF2F2', border: '1px solid #FEE2E2', color: '#DC2626', padding: '12px 16px', borderRadius: 12, marginBottom: 24, fontSize: '0.92rem' }}>
          {error}
        </div>
      )}

      {items.length === 0 ? (
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '20px', padding: 'clamp(36px, 5vw, 56px) 20px', textAlign: 'center' }}>
          <p style={{ fontSize: '1.2rem', color: 'var(--ink-4)', marginBottom: '20px' }}>Your cart is empty.</p>
          <Link to="/services" className="btn-primary" style={{ display: 'inline-flex', padding: '12px 24px', borderRadius: '12px' }}>
            Browse All 108+ Services
          </Link>
        </div>
      ) : (
        <div className="cart-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 'clamp(20px, 4vw, 32px)' }}>
          <div>
            {/* Selected Services */}
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '24px', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '20px', color: 'var(--ink-0)' }}>Selected Services ({items.length})</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {items.map(item => (
                  <div className="cart-item-row" key={item.id}>
                    <div className="cart-item-info">
                      <strong className="cart-item-title">{item.name || item.title}</strong>
                      <span className="cart-item-subtitle">{item.time || 'Doorstep Service'}</span>
                    </div>
                    <div className="cart-item-controls">
                      <div className="cart-qty-picker">
                        <button type="button" onClick={() => updateQty(item.id, -1)} aria-label="Decrease quantity">
                          <Minus size={14} />
                        </button>
                        <span>{item.qty || 1}</span>
                        <button type="button" onClick={() => updateQty(item.id, 1)} aria-label="Increase quantity">
                          <Plus size={14} />
                        </button>
                      </div>
                      <strong className="cart-item-price">₹{(Number(item.price || 0) * (item.qty || 1))}</strong>
                      <button type="button" onClick={() => removeItem(item.id)} className="cart-item-remove" aria-label="Remove item">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/services" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', marginTop: '20px', fontWeight: 600 }}>
                + Add another service
              </Link>
            </div>

            {/* Service Address */}
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '24px', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px', color: 'var(--ink-0)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={18} color="var(--primary)" />
                <span>Service Address (Jaipur)</span>
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div>
                  <label htmlFor="cart-locality" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--ink-2)', marginBottom: 6 }}>
                    Locality / Zone
                  </label>
                  <select
                    id="cart-locality"
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    style={{ width: '100%', padding: '11px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg-page)', color: 'var(--ink-0)', fontSize: '0.94rem', fontWeight: 600 }}
                  >
                    {JAIPUR_LOCALITIES.map((loc) => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="cart-address" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--ink-2)', marginBottom: 6 }}>
                    House / Flat No. &amp; Street / Landmark (Optional)
                  </label>
                  <input
                    id="cart-address"
                    type="text"
                    placeholder="e.g., Flat 302, Green Park Residency, Near Nursery Circle"
                    value={addressLine}
                    onChange={(e) => setAddressLine(e.target.value)}
                    style={{ width: '100%', padding: '11px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg-page)', color: 'var(--ink-0)', fontSize: '0.94rem' }}
                  />
                </div>
              </div>
            </div>

            {/* Slot Details */}
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '24px' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '20px', color: 'var(--ink-0)' }}>Arrival &amp; Timing</h3>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setSlotType('instant')}
                  style={{
                    flex: '1 1 200px',
                    padding: '16px',
                    border: slotType === 'instant' ? '2px solid var(--primary)' : '1px solid var(--border)',
                    borderRadius: '12px',
                    background: slotType === 'instant' ? 'var(--primary-light)' : 'var(--bg-page)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    textAlign: 'left',
                  }}
                >
                  <Clock size={20} color={slotType === 'instant' ? 'var(--primary)' : 'var(--ink-4)'} />
                  <strong style={{ color: slotType === 'instant' ? 'var(--primary)' : 'var(--ink-1)' }}>Instant Request (Express)</strong>
                  <span style={{ fontSize: '0.85rem', color: slotType === 'instant' ? 'var(--primary)' : 'var(--ink-4)' }}>Pro arrives in ~15 mins in Jaipur</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSlotType('schedule')}
                  style={{
                    flex: '1 1 200px',
                    padding: '16px',
                    border: slotType === 'schedule' ? '2px solid var(--primary)' : '1px solid var(--border)',
                    borderRadius: '12px',
                    background: slotType === 'schedule' ? 'var(--primary-light)' : 'var(--bg-page)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    textAlign: 'left',
                  }}
                >
                  <Calendar size={20} color={slotType === 'schedule' ? 'var(--primary)' : 'var(--ink-4)'} />
                  <strong style={{ color: slotType === 'schedule' ? 'var(--primary)' : 'var(--ink-1)' }}>Schedule for later</strong>
                  <span style={{ fontSize: '0.85rem', color: slotType === 'schedule' ? 'var(--primary)' : 'var(--ink-4)' }}>Pick convenient time slot</span>
                </button>
              </div>

              {slotType === 'schedule' && (
                <div style={{ marginTop: 16 }}>
                  <label htmlFor="cart-slot" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--ink-2)', marginBottom: 6 }}>
                    Preferred Time Slot
                  </label>
                  <select
                    id="cart-slot"
                    value={scheduledSlot}
                    onChange={(e) => setScheduledSlot(e.target.value)}
                    style={{ width: '100%', padding: '11px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg-page)', color: 'var(--ink-0)', fontSize: '0.94rem', fontWeight: 600 }}
                  >
                    <option value="Today, 5:00 PM - 6:00 PM">Today, 5:00 PM - 6:00 PM</option>
                    <option value="Today, 7:00 PM - 8:00 PM">Today, 7:00 PM - 8:00 PM</option>
                    <option value="Tomorrow, 8:00 AM - 9:00 AM">Tomorrow, 8:00 AM - 9:00 AM</option>
                    <option value="Tomorrow, 10:00 AM - 11:00 AM">Tomorrow, 10:00 AM - 11:00 AM</option>
                    <option value="Tomorrow, 2:00 PM - 3:00 PM">Tomorrow, 2:00 PM - 3:00 PM</option>
                  </select>
                </div>
              )}
            </div>
          </div>

          <div>
            {/* Payment Summary */}
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '24px', position: 'sticky', top: '96px' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '24px', color: 'var(--ink-0)' }}>Payment Summary</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid var(--border)', fontSize: '0.95rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ink-2)' }}><span>Item Total</span><span>₹{itemTotal}</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ink-2)' }}><span>Taxes &amp; GST (5%)</span><span>₹{taxesFee}</span></div>
                {discount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#0E1DC7', fontWeight: 600 }}><span>First Order Discount</span><span>-₹{discount}</span></div>
                )}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '28px', fontSize: '1.35rem', fontWeight: 900, color: 'var(--ink-0)' }}>
                <span>Total Amount</span><span>₹{grandTotal}</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#5E6879', fontSize: '0.85rem', marginBottom: '24px' }}>
                <Shield size={16} color="#0E1DC7" /> <span>Pay after service • 100% Happiness Guarantee</span>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                disabled={isSubmitting}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: '1.05rem', fontWeight: 700, borderRadius: '14px', cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
              >
                {isSubmitting ? <Loader2 size={20} className="animate-spin" /> : (isLoggedIn ? 'Confirm Booking (Pay on Delivery)' : 'Login to Complete Booking')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
