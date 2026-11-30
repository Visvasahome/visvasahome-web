import React from 'react';
import logoUrl from '../assets/logo.svg';

export default function DownloadCTA() {
  return (
    <section style={{ padding: 'clamp(24px, 4vw, 36px) clamp(12px, 3vw, 20px) clamp(44px, 7vw, 72px)', background: 'var(--bg-page)' }}>
      <div 
        id="download-cta-card"
        style={{ 
          maxWidth: '1060px', 
          margin: '0 auto', 
          background: 'linear-gradient(180deg, #EDF4FF 0%, #E2EDFF 50%, #D5E6FF 100%)', 
          borderRadius: 'clamp(24px, 3.5vw, 36px)', 
          padding: 'clamp(36px, 4.5vw, 52px) clamp(16px, 3vw, 32px) clamp(36px, 4vw, 48px)', 
          textAlign: 'center', 
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid #BFDBFE',
          boxShadow: '0 24px 50px -12px rgba(14, 29, 199, 0.10)'
        }}
      >

        {/* ── 3 Phones Mockup Showcase (VisvasaHome Pure Blue Theme) ───────── */}
        <div className="vh-mockup-wrapper">
          <style>{`
            .vh-mockup-wrapper {
              display: flex;
              justify-content: center;
              align-items: center;
              position: relative;
              width: 100%;
              max-width: 760px;
              height: 450px;
              margin: 0 auto clamp(20px, 3vw, 32px);
              user-select: none;
              perspective: 1200px;
            }
            .vh-mockup-stage {
              position: relative;
              width: 720px;
              height: 440px;
              display: flex;
              justify-content: center;
              align-items: flex-end;
              transform-origin: center top;
              transition: transform 0.25s ease;
            }
            .vh-phone-frame {
              background: #0B0F17;
              border-radius: 36px;
              box-shadow: 0 24px 48px -10px rgba(11, 15, 23, 0.32), 0 0 0 2.5px #1E293B, inset 0 0 0 1.5px rgba(255,255,255,0.15);
              overflow: hidden;
              position: absolute;
              display: flex;
              flex-direction: column;
              transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease;
            }
            .vh-phone-left {
              width: 216px;
              height: 406px;
              position: absolute;
              left: calc(50% - 240px);
              bottom: 12px;
              z-index: 1;
              transform: rotate(-6.5deg);
              transform-origin: bottom center;
            }
            .vh-phone-center {
              width: 242px;
              height: 438px;
              position: relative;
              z-index: 3;
              bottom: 0;
              box-shadow: 0 32px 64px -12px rgba(14, 29, 199, 0.32), 0 20px 35px -8px rgba(11, 15, 23, 0.38), 0 0 0 3px #1E293B, inset 0 0 0 1.8px rgba(255,255,255,0.18);
            }
            .vh-phone-right {
              width: 216px;
              height: 406px;
              position: absolute;
              right: calc(50% - 240px);
              bottom: 12px;
              z-index: 2;
              transform: rotate(6.5deg);
              transform-origin: bottom center;
            }
            .vh-mockup-wrapper:hover .vh-phone-left {
              transform: rotate(-8.5deg) translateY(-5px) translateX(-4px);
            }
            .vh-mockup-wrapper:hover .vh-phone-center {
              transform: translateY(-8px) scale(1.02);
              box-shadow: 0 40px 80px -14px rgba(14, 29, 199, 0.42), 0 24px 45px -10px rgba(11, 15, 23, 0.45), 0 0 0 3px #0E1DC7, inset 0 0 0 1.8px rgba(255,255,255,0.25);
            }
            .vh-mockup-wrapper:hover .vh-phone-right {
              transform: rotate(8.5deg) translateY(-5px) translateX(4px);
            }
            .vh-notch {
              width: 66px;
              height: 16px;
              background: #000000;
              border-radius: 99px;
              margin: 5px auto 3px;
              display: flex;
              align-items: center;
              justify-content: flex-end;
              padding-right: 6px;
              z-index: 10;
              flex-shrink: 0;
              position: relative;
            }
            .vh-camera {
              width: 5px;
              height: 5px;
              border-radius: 50%;
              background: #1E293B;
            }
            .vh-screen {
              flex: 1;
              background: #F8FAFC;
              margin: 0 4px;
              border-radius: 0 0 28px 28px;
              overflow: hidden;
              display: flex;
              flex-direction: column;
              text-align: left;
              position: relative;
              font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            }
            .vh-home-bar-wrap {
              height: 14px;
              display: flex;
              align-items: center;
              justify-content: center;
              flex-shrink: 0;
            }
            .vh-home-bar {
              width: 56px;
              height: 3.5px;
              background: #64748B;
              opacity: 0.35;
              border-radius: 99px;
            }

            @media (max-width: 900px) {
              .vh-mockup-wrapper {
                height: 390px;
              }
              .vh-mockup-stage {
                transform: scale(0.86);
              }
            }
            @media (max-width: 640px) {
              .vh-mockup-wrapper {
                height: 300px;
              }
              .vh-mockup-stage {
                transform: scale(0.66);
              }
            }
            @media (max-width: 480px) {
              .vh-mockup-wrapper {
                height: 235px;
              }
              .vh-mockup-stage {
                transform: scale(0.51);
              }
            }
            @media (max-width: 380px) {
              .vh-mockup-wrapper {
                height: 195px;
              }
              .vh-mockup-stage {
                transform: scale(0.42);
              }
            }
          `}</style>

          <div className="vh-mockup-stage">

            {/* 1. LEFT PHONE: All Services Catalog */}
            <div className="vh-phone-frame vh-phone-left">
              <div className="vh-notch">
                <div className="vh-camera" />
              </div>
              <div className="vh-screen">
                {/* Header */}
                <div style={{ padding: '6px 8px 5px', background: '#FFFFFF', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#0F172A', display: 'block', lineHeight: 1.15 }}>All Services</span>
                    <span style={{ fontSize: '8px', color: '#64748B', display: 'block', marginTop: 1 }}>Jaipur verified home care</span>
                  </div>
                  <span style={{ fontSize: '8px', background: '#EEF0FF', color: '#0E1DC7', padding: '2px 5px', borderRadius: 99, fontWeight: 700 }}>⚡ 15 min</span>
                </div>

                {/* 6 Service Cards 2-Col Grid */}
                <div style={{ padding: '6px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px', flex: 1, alignContent: 'start' }}>
                  {[
                    { name: 'Bathroom Clean', price: '₹249', icon: '🚿' },
                    { name: 'Utensils Wash', price: '₹149', icon: '🍽️' },
                    { name: 'Sweeping & Mop', price: '₹199', icon: '🧹' },
                    { name: 'Kitchen Prep', price: '₹149', icon: '🍳' },
                    { name: 'Dusting & Wipe', price: '₹179', icon: '✨' },
                    { name: 'Hourly Bookings', price: '₹199', icon: '⏱️' },
                  ].map((s, idx) => (
                    <div key={idx} style={{ background: '#FFFFFF', borderRadius: 7, padding: '5px 6px', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 1px 2px rgba(0,0,0,0.02)' }}>
                      <div style={{ width: 20, height: 20, borderRadius: 5, background: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', marginBottom: 3 }}>
                        {s.icon}
                      </div>
                      <div>
                        <div style={{ fontSize: '9px', fontWeight: 700, color: '#1E293B', lineHeight: 1.2 }}>{s.name}</div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 }}>
                          <span style={{ fontSize: '9.5px', fontWeight: 800, color: '#0E1DC7' }}>{s.price}</span>
                          <div style={{ width: 14, height: 14, borderRadius: 4, background: '#EEF0FF', color: '#0E1DC7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9.5px', fontWeight: 800 }}>+</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mini Bottom Nav */}
                <div style={{ marginTop: 'auto', background: '#FFFFFF', borderTop: '1px solid #E2E8F0', padding: '5px 10px', display: 'flex', justifyContent: 'space-around', fontSize: '8.5px', color: '#64748B', fontWeight: 700, flexShrink: 0 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, color: '#0E1DC7' }}>
                    <span style={{ fontSize: '10px' }}>🏠</span>
                    <span>Home</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                    <span style={{ fontSize: '10px' }}>📋</span>
                    <span>Services</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                    <span style={{ fontSize: '10px' }}>🛒</span>
                    <span>Cart</span>
                  </div>
                </div>
              </div>
              <div className="vh-home-bar-wrap">
                <div className="vh-home-bar" />
              </div>
            </div>

            {/* 2. CENTER PHONE: VisvasaHome Hero & Instant Booking */}
            <div className="vh-phone-frame vh-phone-center">
              <div className="vh-notch">
                <div className="vh-camera" />
              </div>
              <div className="vh-screen">
                {/* Header with VisvasaHome Logo & Location */}
                <div style={{ padding: '6px 9px 5px', background: '#FFFFFF', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <img src={logoUrl} alt="VisvasaHome" style={{ height: 14, display: 'block' }} />
                    <div style={{ fontSize: '7.5px', color: '#64748B', display: 'flex', alignItems: 'center', gap: 2 }}>
                      <span>📍</span> <b>Vaishali Nagar</b>, Jaipur
                    </div>
                  </div>
                  <div style={{ width: 19, height: 19, borderRadius: '50%', background: '#EEF0FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', color: '#0E1DC7', fontWeight: 800 }}>
                    👤
                  </div>
                </div>

                {/* Hero Banner with Official VisvasaHome Partner */}
                <div style={{ margin: '5px 7px', background: 'linear-gradient(135deg, #0A159E 0%, #0E1DC7 100%)', borderRadius: 10, padding: '7px 9px', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
                  <div style={{ maxWidth: '62%', zIndex: 1 }}>
                    <span style={{ fontSize: '7.5px', background: 'rgba(255,255,255,0.22)', padding: '1.5px 5px', borderRadius: 3, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Verified Pro</span>
                    <div style={{ fontSize: '11px', fontWeight: 900, lineHeight: 1.15, marginTop: 3 }}>One visit.<br/>Everything handled.</div>
                    <div style={{ fontSize: '8px', color: '#C7CDFC', marginTop: 2 }}>In 15 mins at home</div>
                  </div>
                  <div style={{ width: 62, height: 68, position: 'relative', flexShrink: 0 }}>
                    <img src="/visvasa_partner_hero.png" alt="VisvasaHome Partner" style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'bottom right' }} />
                  </div>
                </div>

                {/* Hourly Services Section */}
                <div style={{ padding: '0 7px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '3px 0 4px' }}>
                    <span style={{ fontSize: '10.5px', fontWeight: 800, color: '#0F172A' }}>Hourly Services</span>
                    <span style={{ fontSize: '8px', color: '#F59E0B', fontWeight: 700 }}>★ 4.9 (12k+)</span>
                  </div>

                  {/* 3 Time Slots */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '4px' }}>
                    <div style={{ background: '#FFFFFF', border: '1.5px solid #0E1DC7', borderRadius: 7, padding: '5px 2px', textAlign: 'center', boxShadow: '0 2px 4px rgba(14,29,199,0.08)' }}>
                      <div style={{ fontSize: '9px', fontWeight: 800, color: '#0F172A' }}>1 hr</div>
                      <div style={{ fontSize: '10.5px', fontWeight: 900, color: '#0E1DC7', margin: '1px 0' }}>₹199</div>
                      <div style={{ fontSize: '7.5px', background: '#0E1DC7', color: '#FFFFFF', padding: '2px 0', borderRadius: 3, fontWeight: 700 }}>ADDED ✓</div>
                    </div>

                    <div style={{ background: '#F1F5F9', border: '1px solid #E2E8F0', borderRadius: 7, padding: '5px 2px', textAlign: 'center' }}>
                      <div style={{ fontSize: '9px', fontWeight: 800, color: '#0F172A' }}>1.5 hrs</div>
                      <div style={{ fontSize: '10px', fontWeight: 800, color: '#1E293B', margin: '1px 0' }}>₹289</div>
                      <div style={{ fontSize: '7.5px', background: '#EEF0FF', color: '#0E1DC7', padding: '2px 0', borderRadius: 3, fontWeight: 700 }}>BOOK</div>
                    </div>

                    <div style={{ background: '#F1F5F9', border: '1px solid #E2E8F0', borderRadius: 7, padding: '5px 2px', textAlign: 'center' }}>
                      <div style={{ fontSize: '9px', fontWeight: 800, color: '#0F172A' }}>2 hrs</div>
                      <div style={{ fontSize: '10px', fontWeight: 800, color: '#1E293B', margin: '1px 0' }}>₹379</div>
                      <div style={{ fontSize: '7.5px', background: '#EEF0FF', color: '#0E1DC7', padding: '2px 0', borderRadius: 3, fontWeight: 700 }}>BOOK</div>
                    </div>
                  </div>

                  {/* Assurance row */}
                  <div style={{ marginTop: 'auto', marginBottom: 5, background: '#EEF0FF', borderRadius: 6, padding: '4px 7px', display: 'flex', alignItems: 'center', gap: 5 }}>
                    <span style={{ fontSize: '9.5px' }}>🛡️</span>
                    <span style={{ fontSize: '8px', color: '#0E1DC7', fontWeight: 700 }}>100% verified Jaipur staff</span>
                  </div>
                </div>

                {/* Bottom Sticky Action Bar */}
                <div style={{ background: '#FFFFFF', borderTop: '1px solid #E2E8F0', padding: '5px 7px', flexShrink: 0 }}>
                  <div style={{ background: '#0E1DC7', color: '#FFFFFF', borderRadius: 7, padding: '6px 9px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 3px 8px rgba(14,29,199,0.22)' }}>
                    <div style={{ fontSize: '8.5px', fontWeight: 700, lineHeight: 1.15 }}>
                      <div>1 item in cart</div>
                      <div style={{ fontSize: '7.5px', opacity: 0.9 }}>1 hr • ₹199</div>
                    </div>
                    <span style={{ fontSize: '9px', fontWeight: 800 }}>Go to cart →</span>
                  </div>
                </div>
              </div>
              <div className="vh-home-bar-wrap">
                <div className="vh-home-bar" />
              </div>
            </div>

            {/* 3. RIGHT PHONE: VisvasaHome Cart & Instant Checkout */}
            <div className="vh-phone-frame vh-phone-right">
              <div className="vh-notch">
                <div className="vh-camera" />
              </div>
              <div className="vh-screen">
                {/* Header */}
                <div style={{ padding: '6px 8px 5px', background: '#FFFFFF', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#0F172A', display: 'block', lineHeight: 1.15 }}>My Cart</span>
                    <span style={{ fontSize: '8px', color: '#64748B', display: 'block', marginTop: 1 }}>Arriving in 15 mins</span>
                  </div>
                  <span style={{ fontSize: '8px', color: '#0E1DC7', background: '#EEF0FF', padding: '2px 5px', borderRadius: 99, fontWeight: 700 }}>● Instant Slot</span>
                </div>

                {/* Cart List */}
                <div style={{ padding: '6px', flex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <div style={{ background: '#FFFFFF', borderRadius: 7, padding: '5px 7px', border: '1px solid #E2E8F0', boxShadow: '0 1px 2px rgba(0,0,0,0.02)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '9px', fontWeight: 800, color: '#0F172A' }}>Hourly Help (1 hr)</span>
                      <span style={{ fontSize: '9.5px', fontWeight: 800, color: '#0E1DC7' }}>₹199</span>
                    </div>
                    <div style={{ fontSize: '7.5px', color: '#64748B', marginTop: 1 }}>Dusting, mopping & prep</div>
                  </div>

                  <div style={{ background: '#FFFFFF', borderRadius: 7, padding: '5px 7px', border: '1px solid #E2E8F0', boxShadow: '0 1px 2px rgba(0,0,0,0.02)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '9px', fontWeight: 800, color: '#0F172A' }}>Bathroom Clean</span>
                      <span style={{ fontSize: '9.5px', fontWeight: 800, color: '#0E1DC7' }}>₹249</span>
                    </div>
                    <div style={{ fontSize: '7.5px', color: '#64748B', marginTop: 1 }}>Deep acid-free wash</div>
                  </div>

                  {/* Delivery details card */}
                  <div style={{ marginTop: 'auto', background: '#F8FAFC', borderRadius: 7, padding: '6px 7px', border: '1px solid #E2E8F0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '8px', color: '#64748B' }}>
                      <span>Slot:</span>
                      <b style={{ color: '#0F172A' }}>Today, In 15 mins</b>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '8px', color: '#64748B', marginTop: 3 }}>
                      <span>Total Bill:</span>
                      <b style={{ color: '#0E1DC7', fontSize: '10px', fontWeight: 900 }}>₹448</b>
                    </div>
                  </div>
                </div>

                {/* Bottom Pay Button (VisvasaHome Blue) - Complete & Unclipped */}
                <div style={{ background: '#FFFFFF', borderTop: '1px solid #E2E8F0', padding: '6px 7px', flexShrink: 0 }}>
                  <div style={{ background: 'linear-gradient(135deg, #0A159E 0%, #0E1DC7 100%)', color: '#FFFFFF', borderRadius: 7, padding: '7px 0', textAlign: 'center', fontSize: '9.5px', fontWeight: 800, letterSpacing: '-0.01em', boxShadow: '0 3px 8px rgba(14,29,199,0.22)' }}>
                    Pay ₹448 & Book Pro →
                  </div>
                </div>
              </div>
              <div className="vh-home-bar-wrap">
                <div className="vh-home-bar" />
              </div>
            </div>

          </div>
        </div>

        {/* ── Content & Typography ──────────────────────────────────────────── */}
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <h2 
            style={{ 
              fontSize: 'clamp(1.9rem, 4vw, 3rem)', 
              fontWeight: 900, 
              letterSpacing: '-0.03em', 
              color: '#1B212C',
              marginBottom: '12px',
              lineHeight: 1.15
            }}
          >
            Get trusted house help in minutes.
          </h2>

          <p 
            style={{ 
              fontSize: 'clamp(0.95rem, 1.6vw, 1.12rem)', 
              color: '#3A4253', 
              marginBottom: '28px',
              lineHeight: 1.5,
              fontWeight: 500
            }}
          >
            Download the VisvasaHome app and book your first service today.
          </p>

          {/* ── Official App Store & Google Play Badges ──────────────────────── */}
          <div 
            style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center',
              gap: '14px', 
              flexWrap: 'wrap' 
            }}
          >
            {/* Google Play Badge */}
            <a 
              href="https://play.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Get it on Google Play"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                background: '#000000',
                color: '#FFFFFF',
                padding: '8px 16px',
                borderRadius: '9px',
                textDecoration: 'none',
                minWidth: '168px',
                height: '48px',
                boxShadow: '0 4px 14px rgba(0,0,0,0.18)',
                transition: 'transform 0.18s ease, box-shadow 0.18s ease',
                border: '1px solid rgba(255, 255, 255, 0.12)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 22px rgba(0,0,0,0.28)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,0,0,0.18)';
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.609 1.813A2.08 2.08 0 0 0 3 3.322v17.356c0 .59.227 1.127.609 1.509l9.344-9.344L3.609 1.813z" fill="#00D2FF"/>
                <path d="M16.48 9.317 12.953 12.843l3.527 3.526 4.156-2.404c1.185-.686 1.185-1.802 0-2.488l-4.156-2.16z" fill="#FFCE00"/>
                <path d="m3.609 22.187 9.344-9.344 3.527 3.526-10.978 6.367c-.672.39-1.396.115-1.893-.549z" fill="#00F076"/>
                <path d="m3.609 1.813 1.893-.549 10.978 6.367-3.527 3.526-9.344-9.344z" fill="#FF3A44"/>
              </svg>
              <div style={{ textAlign: 'left', lineHeight: 1.15 }}>
                <span style={{ display: 'block', fontSize: '0.60rem', color: '#CBD5E1', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 600 }}>
                  GET IT ON
                </span>
                <span style={{ fontSize: '0.98rem', fontWeight: 700, letterSpacing: '-0.01em' }}>
                  Google Play
                </span>
              </div>
            </a>

            {/* Apple App Store Badge */}
            <a 
              href="https://apple.com/app-store" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Download on the App Store"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                background: '#000000',
                color: '#FFFFFF',
                padding: '8px 16px',
                borderRadius: '9px',
                textDecoration: 'none',
                minWidth: '168px',
                height: '48px',
                boxShadow: '0 4px 14px rgba(0,0,0,0.18)',
                transition: 'transform 0.18s ease, box-shadow 0.18s ease',
                border: '1px solid rgba(255, 255, 255, 0.12)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 22px rgba(0,0,0,0.28)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,0,0,0.18)';
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#FFFFFF" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.66-.82 1.11-1.96.99-3.1-.96.04-2.12.64-2.8 1.44-.61.71-1.14 1.87-1 2.99 1.07.08 2.16-.54 2.81-1.33z"/>
              </svg>
              <div style={{ textAlign: 'left', lineHeight: 1.15 }}>
                <span style={{ display: 'block', fontSize: '0.58rem', color: '#CBD5E1', letterSpacing: '0.02em', fontWeight: 500 }}>
                  Download on the
                </span>
                <span style={{ fontSize: '0.98rem', fontWeight: 700, letterSpacing: '-0.01em' }}>
                  App Store
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
