import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Clock, MapPin, ChevronRight, Check, Trash2, Plus, Minus, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { getCart, saveCart, clearCart, getAuthToken, Api, getCurrentUser } from '../api/apiClient.js';

export default function Cart() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [slotType, setSlotType] = useState('instant'); // 'instant' | 'schedule'
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(null);
  const [error, setError] = useState('');
  const user = getCurrentUser();
  const isLoggedIn = !!getAuthToken();

  useEffect(() => {
    const cart = getCart();
    if (cart.length === 0) {
      // Default to 1 demo item if first time visiting cart
      const initial = [{
        id: 'full-home-deep-cleaning',
        name: 'Full Home Deep Cleaning',
        price: 799,
        qty: 1,
        time: '60 mins'
      }];
      setItems(initial);
      saveCart(initial);
    } else {
      setItems(cart);
    }
  }, []);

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
      navigate('/login');
      return;
    }
    if (items.length === 0) {
      setError('Your cart is empty');
      return;
    }

    setIsSubmitting(true);
    try {
      const primaryItem = items[0];
      const payload = {
        servicePackageId: primaryItem.id || '42a4fbd3-115b-4364-bb85-2f03e793e455',
        is_instant: slotType === 'instant',
        address: {
          address_line: 'Vaishali Nagar, Jaipur, Rajasthan',
          city: 'Jaipur',
          latitude: 26.9069,
          longitude: 75.7423
        }
      };

      const res = await Api.createBooking(payload);
      if (res.success || res.status === 201 || res.data?.id) {
        const bookingId = res.data?.id || `VH-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
        setBookingSuccess({
          bookingId,
          total: grandTotal,
          itemsCount: items.length,
          eta: slotType === 'instant' ? '15 minutes' : 'Scheduled'
        });
        clearCart();
        setItems([]);
      } else {
        setError(res.error || 'Booking could not be placed. Please retry.');
      }
    } catch (err) {
      setError('Network request error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (bookingSuccess) {
    return (
      <div className="page-container" style={{padding: '120px 24px 80px', maxWidth: '640px', margin: '0 auto', textAlign: 'center', minHeight: '80vh'}}>
        <div style={{background: 'var(--surface)', borderRadius: 24, border: '1px solid var(--border)', padding: 48, boxShadow: 'var(--shadow-md)'}}>
          <div style={{width: 72, height: 72, borderRadius: '50%', background: '#C7CDFC', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20}}>
            <CheckCircle2 size={40} color="#0E1DC7" />
          </div>
          <span style={{display: 'inline-block', background: 'var(--primary-light)', color: 'var(--primary)', padding: '4px 14px', borderRadius: 999, fontSize: '0.82rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: 12}}>
            Booking Confirmed
          </span>
          <h1 style={{fontSize: '2rem', fontWeight: 900, color: 'var(--ink-0)', marginBottom: 8}}>
            Order #{bookingSuccess.bookingId.slice(0, 8).toUpperCase()}
          </h1>
          <p style={{color: 'var(--ink-4)', fontSize: '1rem', lineHeight: 1.6, marginBottom: 28}}>
            A verified Visvasa Professional near Vaishali Nagar is being dispatched. Expected arrival: <strong>{bookingSuccess.eta}</strong>.
          </p>
          <div style={{background: 'var(--bg-page)', borderRadius: 16, border: '1px solid var(--border)', padding: 20, marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div style={{textAlign: 'left'}}>
              <span style={{fontSize: '0.82rem', color: 'var(--ink-4)', textTransform: 'uppercase', fontWeight: 700, display: 'block'}}>Amount Payable</span>
              <span style={{fontSize: '1.4rem', fontWeight: 900, color: 'var(--ink-0)'}}>₹{bookingSuccess.total}</span>
            </div>
            <span style={{background: '#FEF3C7', color: '#B45309', padding: '6px 12px', borderRadius: 8, fontSize: '0.82rem', fontWeight: 700}}>
              Pay After Service
            </span>
          </div>
          <div style={{display: 'flex', gap: 12}}>
            <Link to="/services" className="btn-primary" style={{flex: 1, justifyContent: 'center', padding: 14, borderRadius: 12, fontWeight: 700}}>
              Browse More Services
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container" style={{padding: '80px 20px 80px', maxWidth: '1000px', margin: '0 auto', minHeight: '80vh'}}>
      <h1 style={{fontSize: 'clamp(1.85rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: '24px', color: 'var(--ink-0)'}}>Your Cart</h1>
      
      {error && (
        <div style={{background: '#FEF2F2', border: '1px solid #FEE2E2', color: '#DC2626', padding: '12px 16px', borderRadius: 12, marginBottom: 24, fontSize: '0.92rem'}}>
          {error}
        </div>
      )}

      {items.length === 0 ? (
        <div style={{background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '20px', padding: 'clamp(32px, 5vw, 48px) 20px', textAlign: 'center'}}>
          <p style={{fontSize: '1.2rem', color: 'var(--ink-4)', marginBottom: '20px'}}>Your cart is empty.</p>
          <Link to="/services" className="btn-primary" style={{display: 'inline-flex', padding: '12px 24px', borderRadius: '12px'}}>
            Browse All 80+ Services
          </Link>
        </div>
      ) : (
        <div className="cart-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 'clamp(20px, 4vw, 32px)'}}>
          <div>
            {/* Selected Services */}
            <div style={{background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '24px', marginBottom: '24px'}}>
              <h3 style={{fontSize: '1.25rem', fontWeight: 700, marginBottom: '20px', color: 'var(--ink-0)'}}>Selected Services ({items.length})</h3>
              
              <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
                {items.map(item => (
                  <div className="cart-item-row" key={item.id}>
                    <div className="cart-item-info">
                      <strong className="cart-item-title">{item.name || item.title}</strong>
                      <span className="cart-item-subtitle">{item.time || 'Doorstep Service'}</span>
                    </div>
                    <div className="cart-item-controls">
                      <div className="cart-qty-picker">
                        <button onClick={() => updateQty(item.id, -1)} aria-label="Decrease quantity">
                          <Minus size={14} />
                        </button>
                        <span>{item.qty || 1}</span>
                        <button onClick={() => updateQty(item.id, 1)} aria-label="Increase quantity">
                          <Plus size={14} />
                        </button>
                      </div>
                      <strong className="cart-item-price">₹{(Number(item.price || 0) * (item.qty || 1))}</strong>
                      <button onClick={() => removeItem(item.id)} className="cart-item-remove" aria-label="Remove item">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/services" style={{display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', marginTop: '20px', fontWeight: 600}}>
                + Add another service
              </Link>
            </div>

            {/* Slot Details */}
            <div style={{background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '24px'}}>
              <h3 style={{fontSize: '1.25rem', fontWeight: 700, marginBottom: '20px', color: 'var(--ink-0)'}}>Arrival & Timing</h3>
              <div style={{display: 'flex', gap: '16px', flexWrap: 'wrap'}}>
                <div 
                  onClick={() => setSlotType('instant')}
                  style={{
                    flex: '1 1 200px', 
                    padding: '16px', 
                    border: slotType === 'instant' ? '2px solid var(--primary)' : '1px solid var(--border)', 
                    borderRadius: '12px', 
                    background: slotType === 'instant' ? 'var(--primary-light)' : 'var(--surface)', 
                    cursor: 'pointer', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '6px'
                  }}
                >
                  <Clock size={20} color="var(--primary)" />
                  <strong style={{color: 'var(--primary)'}}>Instant Request (Express)</strong>
                  <span style={{fontSize: '0.85rem', color: 'var(--primary)'}}>Pro arrives in ~15 mins in Jaipur</span>
                </div>
                <div 
                  onClick={() => setSlotType('schedule')}
                  style={{
                    flex: '1 1 200px', 
                    padding: '16px', 
                    border: slotType === 'schedule' ? '2px solid var(--primary)' : '1px solid var(--border)', 
                    borderRadius: '12px', 
                    background: slotType === 'schedule' ? 'var(--primary-light)' : 'var(--surface)', 
                    cursor: 'pointer', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '6px'
                  }}
                >
                  <MapPin size={20} color="var(--ink-4)" />
                  <strong style={{color: 'var(--ink-2)'}}>Schedule for later</strong>
                  <span style={{fontSize: '0.85rem', color: 'var(--ink-4)'}}>Pick convenient time slot</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            {/* Payment Summary */}
            <div style={{background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '24px', position: 'sticky', top: '120px'}}>
              <h3 style={{fontSize: '1.25rem', fontWeight: 700, marginBottom: '24px', color: 'var(--ink-0)'}}>Payment Summary</h3>
              <div style={{display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid var(--border)', fontSize: '0.95rem'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', color: 'var(--ink-2)'}}><span>Item Total</span><span>₹{itemTotal}</span></div>
                <div style={{display: 'flex', justifyContent: 'space-between', color: 'var(--ink-2)'}}><span>Taxes & GST (5%)</span><span>₹{taxesFee}</span></div>
                {discount > 0 && (
                  <div style={{display: 'flex', justifyContent: 'space-between', color: '#0E1DC7', fontWeight: 600}}><span>First Order Discount</span><span>-₹{discount}</span></div>
                )}
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '28px', fontSize: '1.35rem', fontWeight: 900, color: 'var(--ink-0)'}}>
                <span>Total Amount</span><span>₹{grandTotal}</span>
              </div>
              
              <div style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#5E6879', fontSize: '0.85rem', marginBottom: '24px'}}>
                <Shield size={16} color="#0E1DC7" /> <span>Pay after service • 100% Happiness Guarantee</span>
              </div>

              <button 
                onClick={handleCheckout} 
                disabled={isSubmitting}
                className="btn-primary" 
                style={{width: '100%', justifyContent: 'center', padding: '16px', fontSize: '1.05rem', fontWeight: 700, borderRadius: '14px', cursor: isSubmitting ? 'not-allowed' : 'pointer'}}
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
