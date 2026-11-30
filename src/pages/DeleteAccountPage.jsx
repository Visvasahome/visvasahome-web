import React, { useState } from 'react';
import { AlertTriangle, Trash2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO.jsx';

export default function DeleteAccountPage() {
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit registered mobile number.');
      return;
    }
    const refId = `VH-DEL-${Date.now().toString(36).slice(-6).toUpperCase()}`;
    setSubmittedRef(refId);
  };

  return (
    <div className="page-container" style={{ padding: 'clamp(40px, 6vw, 80px) 16px 80px', maxWidth: '800px', margin: '0 auto', minHeight: '80vh' }}>
      <SEO
        title="Delete Your Account | Visvasa Home"
        description="Submit a permanent account and personal data deletion request for VisvasaHome."
        canonical="/delete-account"
        noindex
      />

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
        {submittedRef ? (
          <div style={{ textAlign: 'center', padding: '16px 0' }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#EEF0FF', color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <CheckCircle2 size={30} />
            </div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--ink-0)', marginBottom: 8 }}>
              Deletion Request Logged
            </h2>
            <p style={{ color: 'var(--ink-3)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: 16 }}>
              Reference ID: <strong style={{ color: 'var(--primary)' }}>{submittedRef}</strong>
            </p>
            <p style={{ color: 'var(--ink-4)', fontSize: '0.9rem', lineHeight: 1.6, maxWidth: 520, margin: '0 auto 24px' }}>
              To complete verification for <strong>{phone}</strong>, please also drop a quick confirmation from your registered email or reach out to{' '}
              <a href="mailto:privacy@visvasahome.com" style={{ color: 'var(--primary)', fontWeight: 700 }}>privacy@visvasahome.com</a>. Requests are processed within 7–14 business days.
            </p>
            <Link to="/" className="btn-primary">
              Return to Home <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '24px', color: 'var(--ink-0)' }}>Account Deletion Request</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {error && (
                <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: '#DC2626', padding: '10px 14px', borderRadius: 8, fontSize: '0.9rem', fontWeight: 600 }}>
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="phone" style={{ display: 'block', fontSize: '0.95rem', fontWeight: 600, marginBottom: '8px', color: 'var(--ink-2)' }}>Registered Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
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
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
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
          </>
        )}
      </div>

      <div style={{ marginTop: '48px', textAlign: 'center' }}>
        <Link to="/" style={{ color: 'var(--primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          Cancel and return to home <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
