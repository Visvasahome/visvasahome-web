import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, CheckCircle2, AlertCircle, Loader2, LogOut, Star } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Api, setAuthSession, clearAuthSession, getCurrentUser } from '../api/apiClient.js';
import SEO from '../components/SEO.jsx';
import logoUrl from '../assets/logo.svg';

const REVIEWS = [
  { name: 'Kirti', initial: 'K', locality: 'Vaishali Nagar', rating: 5, text: 'Great value for money! Urgency handled well without compromising quality. Really satisfied.' },
  { name: 'Neha', initial: 'N', locality: 'Malviya Nagar', rating: 5, text: 'Simple and effective. Met expectations without any hassle. Good overall experience.' },
  { name: 'Pradnyesh', initial: 'P', locality: 'Mansarovar', rating: 5, text: 'Home was left spotless and fresh. Cleaning was thorough. I\'ll definitely recommend it! 👍' },
  { name: 'Ridhi Saluja', initial: 'R', locality: 'C-Scheme', rating: 5, text: 'Services have improved a lot. Preferences kept as top priority. Making our lives easier!' },
  { name: 'Ritika', initial: 'R', locality: 'Raja Park', rating: 5, text: 'Seamless experience from booking to completion. Staff was courteous and punctual.' },
  { name: 'Sameer', initial: 'S', locality: 'Jagatpura', rating: 5, text: 'Smooth, efficient, just what I needed. Would definitely recommend to others. 👏' },
  { name: 'Rabia', initial: 'R', locality: 'Suncity', rating: 5, text: 'Really impressive! Service was reliable and professional. Communication was clear and fast.' },
  { name: 'Karishma', initial: 'K', locality: 'Suncity', rating: 5, text: 'Absolutely excellent service! Team was prompt and professional throughout. Love it!' },
];


function ReviewCard({ r }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.10)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255,255,255,0.18)',
      borderRadius: '16px',
      padding: '18px 20px',
      width: 256,
      marginRight: 14,
      flexShrink: 0,
      boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
    }}>
      <div style={{ display: 'flex', gap: 2, marginBottom: 10 }}>
        {[...Array(r.rating)].map((_, i) => (
          <Star key={i} size={13} fill="#FBBF24" color="#FBBF24" />
        ))}
      </div>
      <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.83rem', lineHeight: 1.55, marginBottom: 14, fontStyle: 'italic' }}>
        &ldquo;{r.text}&rdquo;
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'rgba(255,255,255,0.22)',
          color: '#fff', fontWeight: 800, fontSize: '0.82rem',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
        }}>
          {r.initial}
        </div>
        <div>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: '0.83rem' }}>{r.name}</div>
          <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.72rem' }}>{r.locality}, Jaipur</div>
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({ items, reverse }) {
  const tripled = [...items, ...items, ...items];
  const animName = reverse ? 'authScrollRight' : 'authScrollLeft';
  return (
    <div className="marquee-outer" style={{ overflow: 'hidden', width: '100%', marginBottom: 14, position: 'relative' }}>
      {/* fade edges */}
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 60, background: 'linear-gradient(to right, rgba(30,58,138,0.9), transparent)', zIndex: 2, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 60, background: 'linear-gradient(to left, rgba(14, 29, 199,0.9), transparent)', zIndex: 2, pointerEvents: 'none' }} />
      <div
        className="marquee-track"
        style={{
          display: 'flex',
          width: 'max-content',
          animation: `${animName} ${items.length * 4}s linear infinite`,
          willChange: 'transform',
        }}
      >
        {tripled.map((r, i) => <ReviewCard key={i} r={r} />)}
      </div>
    </div>
  );
}

export default function Auth() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/';
  const [currentUser, setCurrentUser] = useState(getCurrentUser());
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [devOtp, setDevOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');
    const cleanPhone = phone.trim().replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    setLoading(true);
    try {
      const res = await Api.sendOtp(cleanPhone);
      if (res.success || res.status === 200) {
        setStep(2);
        if (res.data?.dev_otp) {
          setDevOtp(res.data.dev_otp);
        }
        setSuccessMsg(`OTP sent to +91 ${cleanPhone}`);
      } else {
        setError(res.error || 'Failed to send OTP. Please try again.');
      }
    } catch {
      setError('Network connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    const cleanPhone = phone.trim().replace(/\D/g, '');
    const cleanOtp = otp.trim();
    if (cleanOtp.length < 4) {
      setError('Please enter the OTP sent to your phone');
      return;
    }
    setLoading(true);
    try {
      const res = await Api.verifyOtp(cleanPhone, cleanOtp);
      if (res.success && res.data?.access_token) {
        setAuthSession(res.data.access_token, res.data.user);
        window.dispatchEvent(new Event('visvasa-cart-updated'));
        setCurrentUser(res.data.user);
        setSuccessMsg('Successfully logged in! Redirecting...');
        setTimeout(() => {
          navigate(redirectTo);
        }, 700);
      } else {
        setError(res.error || 'Invalid OTP code. Please check and try again.');
      }
    } catch {
      setError('Verification failed. Please retry.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    clearAuthSession();
    window.dispatchEvent(new Event('visvasa-cart-updated'));
    setCurrentUser(null);
    setStep(1);
    setPhone('');
    setOtp('');
  };

  const row1 = REVIEWS.slice(0, 4);
  const row2 = REVIEWS.slice(4);


  return (
    <>
      <SEO
        title="Sign In | Visvasa Home"
        description="Sign in with your mobile number via instant OTP to book verified house help in Jaipur."
        canonical="/login"
        noindex
      />
      <style>{`
        @keyframes authScrollLeft {
          0%   { transform: translateX(0px); }
          100% { transform: translateX(calc(-4 * 270px)); }
        }
        @keyframes authScrollRight {
          0%   { transform: translateX(calc(-4 * 270px)); }
          100% { transform: translateX(0px); }
        }
        .marquee-outer:hover .marquee-track {
          animation-play-state: paused;
        }
        .auth-input-field:focus {
          border-color: var(--primary) !important;
          box-shadow: 0 0 0 3px rgba(14, 29, 199,0.12);
          outline: none;
        }
        .auth-split-wrap {
          display: flex;
          min-height: 100vh;
        }
        .auth-left-panel {
          flex: 1;
          background: linear-gradient(150deg, #1e3a8a 0%, #0A159E 50%, #0E1DC7 100%);
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 56px 48px;
          position: relative;
          overflow: hidden;
        }
        .auth-right-panel {
          width: 480px;
          flex-shrink: 0;
          background: var(--bg-page);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px 40px;
        }
        @media (max-width: 900px) {
          .auth-split-wrap { flex-direction: column; }
          .auth-left-panel { display: none; }
          .auth-right-panel { width: 100%; min-height: 100vh; padding: 40px 24px; }
        }
      `}</style>

      <div className="auth-split-wrap">

        {/* ── LEFT: Testimonials marquee panel ── */}
        <div className="auth-left-panel">
          {/* Decorative blobs */}
          <div style={{ position: 'absolute', top: -100, right: -100, width: 340, height: 340, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: -80, left: -80, width: 260, height: 260, borderRadius: '50%', background: 'rgba(255,255,255,0.04)', pointerEvents: 'none' }} />

          {/* Logo */}
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', marginBottom: 44, textDecoration: 'none' }}>
            <img src={logoUrl} alt="VisvasaHome" style={{ height: 40, filter: 'brightness(0) invert(1)' }} />
          </Link>

          {/* Heading */}
          <div style={{ marginBottom: 44 }}>
            <h2 style={{ color: '#fff', fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)', fontWeight: 900, lineHeight: 1.2, marginBottom: 12, letterSpacing: '-0.02em' }}>
              Loved by thousands<br />of Jaipur homes.
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1rem', lineHeight: 1.6 }}>
              Real reviews from verified customers across Jaipur.
            </p>
          </div>

          {/* Marquee Rows — stretch beyond container padding */}
          <div style={{ marginLeft: -48, marginRight: -48 }}>
            <MarqueeRow items={row1} reverse={false} />
            <MarqueeRow items={row2} reverse={true} />
          </div>

          {/* Rating badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 28 }}>
            <div style={{ display: 'flex', gap: 3 }}>
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#FBBF24" color="#FBBF24" />)}
            </div>
            <span style={{ color: 'rgba(255,255,255,0.88)', fontSize: '0.9rem', fontWeight: 700 }}>
              4.9 / 5 &nbsp;—&nbsp; 50,000+ happy bookings
            </span>
          </div>
        </div>

        {/* ── RIGHT: Auth form panel ── */}
        <div className="auth-right-panel">
          <div style={{ width: '100%', maxWidth: 380 }}>

            {/* Logo (mobile only) */}
            <div className="auth-mobile-logo">
              <Link to="/">
                <img src={logoUrl} alt="VisvasaHome" style={{ height: 32 }} />
              </Link>
            </div>

            {currentUser ? (
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#C7CDFC', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                  <CheckCircle2 size={32} color="#0E1DC7" />
                </div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--ink-0)', marginBottom: 6 }}>Signed In ✓</h2>
                <p style={{ color: 'var(--ink-4)', fontSize: '0.95rem', marginBottom: 28 }}>
                  Welcome back, <strong>{currentUser.phone || currentUser.name || 'Verified Customer'}</strong>
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <Link to="/services" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', borderRadius: 14, fontWeight: 700 }}>
                    Browse Services
                  </Link>
                  <button onClick={handleLogout} style={{ width: '100%', padding: '12px', background: 'var(--bg-page)', border: '1px solid var(--border)', borderRadius: 14, color: 'var(--ink-2)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer' }}>
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div style={{ marginBottom: 32 }}>
                  <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--ink-0)', letterSpacing: '-0.02em', marginBottom: 6 }}>
                    {step === 1 ? 'Sign in to Visvasa' : 'Verify your number'}
                  </h1>
                  <p style={{ color: 'var(--ink-4)', fontSize: '0.93rem' }}>
                    {step === 1
                      ? 'Enter your mobile number for instant OTP login'
                      : <span>Code sent to <strong>+91 {phone}</strong></span>
                    }
                  </p>
                </div>

                {error && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#FEF2F2', border: '1px solid #FEE2E2', color: '#DC2626', padding: '12px 14px', borderRadius: 12, marginBottom: 20, fontSize: '0.88rem' }}>
                    <AlertCircle size={18} style={{ flexShrink: 0 }} />
                    <span>{error}</span>
                  </div>
                )}

                {successMsg && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#EEF0FF', border: '1px solid #BFDBFE', color: '#0A159E', padding: '12px 14px', borderRadius: 12, marginBottom: 20, fontSize: '0.88rem' }}>
                    <CheckCircle2 size={18} style={{ flexShrink: 0 }} />
                    <span>{successMsg}</span>
                  </div>
                )}

                {step === 1 ? (
                  <form onSubmit={handleSendOtp}>
                    <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
                      <div style={{ background: 'var(--surface)', border: '1.5px solid var(--border)', padding: '14px 16px', borderRadius: 14, fontWeight: 700, color: 'var(--ink-2)', display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                        +91
                      </div>
                      <input
                        className="auth-input-field"
                        type="tel"
                        placeholder="Mobile Number"
                        value={phone}
                        maxLength={10}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                        required
                        style={{ flex: 1, padding: '14px 16px', borderRadius: 14, border: '1.5px solid var(--border)', fontSize: '1.05rem', background: 'var(--surface)', fontWeight: 600, color: 'var(--ink-0)', transition: 'border-color .2s, box-shadow .2s' }}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary"
                      style={{ width: '100%', justifyContent: 'center', padding: '15px', fontSize: '1.05rem', fontWeight: 700, borderRadius: 14, gap: 8, cursor: loading ? 'not-allowed' : 'pointer' }}
                    >
                      {loading ? <Loader2 size={20} className="animate-spin" /> : <><span>Continue with OTP</span> <ArrowRight size={18} /></>}
                    </button>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: '#8F9AAB', fontSize: '0.78rem', marginTop: 20 }}>
                      <ShieldCheck size={14} color="#0E1DC7" /> 256-bit SSL encrypted • Jaipur Doorstep Services
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOtp}>
                    {devOtp && (
                      <div style={{ background: 'var(--primary-light)', border: '1px solid #BFDBFE', padding: '10px 14px', borderRadius: 10, color: 'var(--primary-dark)', fontSize: '0.85rem', marginBottom: 18, textAlign: 'center' }}>
                        Dev Mode OTP: <strong>{devOtp}</strong>
                      </div>
                    )}

                    <div style={{ marginBottom: 24 }}>
                      <input
                        className="auth-input-field"
                        type="text"
                        placeholder="Enter OTP"
                        value={otp}
                        maxLength={6}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                        required
                        style={{ width: '100%', padding: '16px', borderRadius: 14, border: '1.5px solid var(--border)', fontSize: '1.5rem', letterSpacing: '0.3em', textAlign: 'center', fontWeight: 800, background: 'var(--surface)', color: 'var(--ink-0)', transition: 'border-color .2s, box-shadow .2s' }}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary"
                      style={{ width: '100%', justifyContent: 'center', padding: '15px', fontSize: '1.05rem', fontWeight: 700, borderRadius: 14, gap: 8, display: 'flex', cursor: loading ? 'not-allowed' : 'pointer' }}
                    >
                      {loading ? <Loader2 size={20} className="animate-spin" /> : 'Verify & Enter'}
                    </button>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 }}>
                      <button type="button" onClick={() => setStep(1)} style={{ background: 'none', border: 'none', color: 'var(--ink-4)', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}>
                        ← Change number
                      </button>
                      <button type="button" onClick={handleSendOtp} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}>
                        Resend OTP
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
