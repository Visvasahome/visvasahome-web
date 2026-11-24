import React from 'react';
import { AlertTriangle, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DeleteAccountPage() {
  return (
    <div className="page-container" style={{ padding: 'clamp(40px, 6vw, 80px) 16px 80px', maxWidth: '800px', margin: '0 auto', minHeight: '80vh' }}>
      <div style={{ textAlign: 'center', marginBottom: 'clamp(28px, 5vw, 48px)' }}>
        <h1 style={{ fontSize: 'clamp(1.85rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: '14px' }}>Delete Your Account</h1>
        <p style={{ fontSize: 'clamp(0.95rem, 2vw, 1.1rem)', color: 'var(--ink-4)', maxWidth: '600px', margin: '0 auto' }}>
          Submit a request to permanently delete your VisvasaHome account and associated data.
        </p>
      </div>

      <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: '12px', padding: 'clamp(16px, 3vw, 24px)', display: 'flex', gap: '14px', marginBottom: '36px' }}>
        <AlertTriangle size={24} color="#dc2626" style={{ flexShrink: 0 }} />
        <div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#991b1b', marginBottom: '6px', marginTop: 0 }}>Warning: This action cannot be undone</h3>
          <p style={{ color: '#b91c1c', margin: 0, fontSize: '0.92rem', lineHeight: 1.5 }}>
            Deleting your account will permanently erase your profile, booking history, saved addresses, and payment methods. You will lose access to any ongoing warranties or support for past services.
          </p>
        </div>
      </div>

      <div className="delete-account-card" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: 'clamp(20px, 4vw, 40px)' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '24px', color: 'var(--ink-0)' }}>Account Deletion Request</h2>
        <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div>
            <label htmlFor="phone" style={{ display: 'block', fontSize: '0.95rem', fontWeight: 600, marginBottom: '8px', color: 'var(--ink-2)' }}>Registered Phone Number</label>
            <input 
              type="tel" 
              id="phone" 
              placeholder="e.g., +91 98765 43210" 
              style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-page)', color: 'var(--ink-0)', fontSize: '1rem', outline: 'none' }} 
              required
            />
          </div>

          <div>
            <label htmlFor="reason" style={{ display: 'block', fontSize: '0.95rem', fontWeight: 600, marginBottom: '8px', color: 'var(--ink-2)' }}>Reason for leaving (Optional)</label>
            <textarea 
              id="reason" 
              rows={4}
              placeholder="Please let us know how we can improve..." 
              style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-page)', color: 'var(--ink-0)', fontSize: '1rem', outline: 'none', resize: 'vertical' }} 
            />
          </div>

          <div style={{ marginTop: '16px' }}>
            <button type="submit" className="btn-primary" style={{ background: '#dc2626', width: '100%', display: 'flex', justifyContent: 'center', gap: '8px' }}>
              <Trash2 size={18} /> Submit Deletion Request
            </button>
            <p style={{ textAlign: 'center', color: 'var(--ink-4)', fontSize: '0.85rem', marginTop: '16px' }}>
              Our support team will process your request and delete your data within 7-14 business days in accordance with our Privacy Policy.
            </p>
          </div>
        </form>
      </div>

      <div style={{ marginTop: '48px', textAlign: 'center' }}>
        <Link to="/" style={{ color: 'var(--primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          Cancel and return to home <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
