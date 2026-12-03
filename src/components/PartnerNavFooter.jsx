import React from 'react';
import { Link } from 'react-router-dom';
import logoUrl from '../assets/logo.svg';
import { PARTNER_BUDDY_LANGUAGES, POLICY_SUPPORTED_LANGS } from '../data/partnerLanguages.js';

const footerCopyByLang = {
  en: {
    reachUs: 'Have questions? Reach out to our partner support team:',
    legal: 'Legal',
    partnerTerms: 'Partner Terms & Conditions',
    privacy: 'Privacy Policy',
    cancellation: 'Cancellation Policy',
    copyright: '© 2026 VisvasaHome Pvt. Ltd. • Made with care in India.',
  },
  hi: {
    reachUs: 'कोई सवाल है? हमारी पार्टनर सपोर्ट टीम से संपर्क करें:',
    legal: 'कानूनी जानकारी',
    partnerTerms: 'पार्टनर नियम और शर्तें',
    privacy: 'गोपनीयता नीति',
    cancellation: 'रद्दीकरण नीति',
    copyright: '© 2026 VisvasaHome Pvt. Ltd. • भारत में स्नेह के साथ निर्मित।',
  },
  bn: {
    reachUs: 'কোনো প্রশ্ন আছে? আমাদের পার্টনার সাপোর্ট টিমের সাথে যোগাযোগ করুন:',
    legal: 'আইনি তথ্য',
    partnerTerms: 'পার্টনারের শর্তাবলী',
    privacy: 'গোপনীয়তা নীতি',
    cancellation: 'বাতিলকরণ নীতি',
    copyright: '© 2026 VisvasaHome Pvt. Ltd. • ভারতে যত্নের সাথে তৈরি।',
  },
  te: {
    reachUs: 'సందేహాలు ఉన్నాయా? మా పార్టనర్ సపోర్ట్ టీమ్‌ను సంప్రదించండి:',
    legal: 'చట్టపరమైన సమాచారం',
    partnerTerms: 'భాగస్వామి నిబంధనలు & షరతులు',
    privacy: 'గోప్యతా విధానం',
    cancellation: 'రద్దు విధానం',
    copyright: '© 2026 VisvasaHome Pvt. Ltd. • భారతదేశంలో జాగ్రత్తగా తయారు చేయబడింది.',
  },
  kn: {
    reachUs: 'ಪ್ರಶ್ನೆಗಳಿವೆಯೇ? ನಮ್ಮ ಪಾಲುದಾರ ಬೆಂಬಲ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ:',
    legal: 'ಕಾನೂನು ಮಾಹಿತಿ',
    partnerTerms: 'ಪಾಲುದಾರ ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು',
    privacy: 'ಗೌಪ್ಯತಾ ನೀತಿ',
    cancellation: 'ರದ್ದತಿ ನೀತಿ',
    copyright: '© 2026 VisvasaHome Pvt. Ltd. • ಭಾರತದಲ್ಲಿ ಕಾಳಜಿಯಿಂದ ತಯಾರಿಸಲಾಗಿದೆ.',
  },
  ta: {
    reachUs: 'கேள்விகள் உள்ளனவா? எங்கள் பார்ட்னர் ஆதரவு குழுவைத் தொடர்பு கொள்ளவும்:',
    legal: 'சட்ட விவரங்கள்',
    partnerTerms: 'கூட்டாளர் விதிமுறைகள் & நிபந்தனைகள்',
    privacy: 'தனியுரிமைக் கொள்கை',
    cancellation: 'ரத்துசெய்தல் கொள்கை',
    copyright: '© 2026 VisvasaHome Pvt. Ltd. • இந்தியாவில் அன்புடன் உருவாக்கப்பட்டது.',
  },
  mr: {
    reachUs: 'काही प्रश्न आहेत? आमच्या पार्टनर सपोर्ट टीमशी संपर्क साधा:',
    legal: 'कायदेशीर माहिती',
    partnerTerms: 'पार्टनर अटी व शर्ती',
    privacy: 'गोपनीयता धोरण',
    cancellation: 'रद्द करण्याचे धोरण',
    copyright: '© 2026 VisvasaHome Pvt. Ltd. • भारतात काळजीपूर्वक निर्मित.',
  },
  gu: {
    reachUs: 'કોઈ પ્રશ્ન છે? અમારી પાર્ટનર સપોર્ટ ટીમનો સંપર્ક કરો:',
    legal: 'કાનૂની માહિતી',
    partnerTerms: 'પાર્ટનર નિયમો અને શરતો',
    privacy: 'ગોપનીયતા નીતિ',
    cancellation: 'રદ કરવાની નીતિ',
    copyright: '© 2026 VisvasaHome Pvt. Ltd. • ભારતમાં કાળજીપૂર્વક નિર્મિત.',
  },
};

export function PartnerHeaderBar({
  activeRole,
  activeLang,
  onLanguageChange,
  proLabel = 'Professional',
  buddyLabel = 'Buddy',
}) {
  const pillStyle = (isActive) => ({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    whiteSpace: 'nowrap',
    height: 36,
    padding: '0 18px',
    borderRadius: 9999,
    fontSize: '0.84rem',
    fontWeight: isActive ? 700 : 600,
    letterSpacing: '0.01em',
    textDecoration: 'none',
    transition: 'all 0.16s ease',
    background: isActive ? 'var(--primary)' : '#FFFFFF',
    color: isActive ? '#FFFFFF' : 'var(--ink-1)',
    border: isActive ? '1px solid var(--primary)' : '1px solid var(--border)',
    boxShadow: isActive ? '0 2px 8px rgba(14, 29, 199, 0.22)' : '0 1px 2px rgba(15, 23, 42, 0.04)',
  });

  return (
    <>
      <style>{`
        .pb-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 clamp(16px, 4vw, 32px);
        }
        .pb-lang-scroll { justify-content: flex-start; }
        .pb-lang-scroll::-webkit-scrollbar { display: none; }
        .pb-split-hero-partner {
          display: grid;
          grid-template-columns: 1.12fr 0.88fr;
          gap: clamp(32px, 5vw, 60px);
          align-items: start;
        }
        .pb-split-hero-buddy {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: clamp(32px, 5vw, 64px);
          align-items: center;
        }
        .pb-steps-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }
        .pb-benefits-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }
        .pb-stories-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }
        .pb-founder-grid {
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          gap: clamp(24px, 4vw, 48px);
          align-items: center;
        }
        .pb-trust-stats-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }
        .pb-hero-mosaic {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0;
        }
        @media (min-width: 920px) {
          .pb-lang-scroll { justify-content: center; }
        }
        @media (max-width: 1024px) {
          .pb-hero-mosaic {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .pb-benefits-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 768px) {
          .pb-header-inner {
            height: 60px !important;
          }
          .pb-header-logo {
            height: 34px !important;
          }
          .pb-role-pill {
            height: 32px !important;
            padding: 0 13px !important;
            font-size: 0.78rem !important;
          }
          .pb-hero-mosaic {
            grid-template-columns: 1fr;
          }
          .pb-split-hero-partner,
          .pb-split-hero-buddy {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .pb-hero-copy-mobile-center {
            text-align: center !important;
          }
          .pb-hero-copy-mobile-center p {
            margin-left: auto !important;
            margin-right: auto !important;
          }
          .pb-hero-stats-mobile-center {
            justify-content: center !important;
          }
          .pb-steps-grid {
            grid-template-columns: 1fr;
            gap: 28px;
            max-width: 360px;
            margin: 0 auto;
          }
          .pb-stories-grid {
            grid-template-columns: 1fr;
          }
          .pb-founder-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .pb-trust-stats-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }
        }
        @media (max-width: 480px) {
          .pb-benefits-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Sticky Top Header (matches site-wide 72px header & 1200px container) */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        background: 'rgba(247, 247, 248, 0.97)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border)',
      }}>
        <div
          className="pb-container pb-header-inner"
          style={{
            height: 72,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <Link to="/" aria-label="VisvasaHome" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}>
            <img src={logoUrl} alt="VisvasaHome" className="pb-header-logo" style={{ height: 42, width: 'auto', display: 'block' }} />
          </Link>

          <nav
            aria-label="Program Switcher"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              flexShrink: 0,
            }}
          >
            {activeRole === 'pro' ? (
              <span className="pb-role-pill" style={pillStyle(true)} aria-current="page">{proLabel}</span>
            ) : (
              <Link className="pb-role-pill" to={`/partner?language=${activeLang}`} style={pillStyle(false)}>
                {proLabel}
              </Link>
            )}

            {activeRole === 'buddy' ? (
              <span className="pb-role-pill" style={pillStyle(true)} aria-current="page">{buddyLabel}</span>
            ) : (
              <Link className="pb-role-pill" to={`/buddy?language=${activeLang}`} style={pillStyle(false)}>
                {buddyLabel}
              </Link>
            )}
          </nav>
        </div>
      </header>

      {/* Shared 8-Language Selector Bar */}
      <nav
        aria-label="Language selector"
        style={{
          background: '#FFFFFF',
          borderBottom: '1px solid #EAECEF',
        }}
      >
        <div
          className="pb-container pb-lang-scroll"
          style={{
            paddingTop: 10,
            paddingBottom: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            overflowX: 'auto',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
          }}
        >
          {PARTNER_BUDDY_LANGUAGES.map((lang) => {
            const isActive = activeLang === lang.id;
            return (
              <button
                key={lang.id}
                id={`lang-${lang.id}`}
                type="button"
                onClick={() => onLanguageChange(lang.id)}
                aria-pressed={isActive}
                style={{
                  display: 'inline-flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: 70,
                  padding: '6px 14px',
                  borderRadius: 9999,
                  border: isActive ? '1px solid var(--primary)' : '1px solid #E5E7EB',
                  background: isActive ? 'var(--primary)' : '#FFFFFF',
                  color: isActive ? '#FFFFFF' : 'var(--ink-0)',
                  cursor: 'pointer',
                  flexShrink: 0,
                  boxShadow: isActive ? '0 2px 8px rgba(14, 29, 199, 0.22)' : 'none',
                  transition: 'all 0.16s ease',
                }}
              >
                <span style={{ fontSize: '0.86rem', fontWeight: 700, lineHeight: 1.15 }}>{lang.native}</span>
                <span style={{
                  fontSize: '0.58rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  opacity: isActive ? 0.9 : 0.55,
                  marginTop: 1,
                }}>
                  {lang.name}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

export function PartnerFooter({ activeLang, email = 'info@visvasahome.com' }) {
  const f = footerCopyByLang[activeLang] || footerCopyByLang.en;
  const policyLang = POLICY_SUPPORTED_LANGS.includes(activeLang) ? activeLang : 'en';

  return (
    <footer style={{
      background: '#F5F5F5',
      color: '#262626',
      padding: '56px 0 32px',
      borderTop: '1px solid #E5E7EB',
    }}>
      <div className="pb-container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
          gap: 36,
          marginBottom: 36,
        }}>
          {/* Brand */}
          <div>
            <Link to="/" aria-label="VisvasaHome" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', marginBottom: 14 }}>
              <img src={logoUrl} alt="VisvasaHome" style={{ height: 34, width: 'auto', display: 'block' }} />
            </Link>
            <p style={{ color: '#64748B', fontSize: '0.9rem', lineHeight: 1.6, maxWidth: 320, marginBottom: 8 }}>
              {f.reachUs}
            </p>
            <a href={`mailto:${email}`} style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.94rem', textDecoration: 'none', display: 'block' }}>
              {email}
            </a>
            <a href="tel:+919057567160" style={{ color: '#4B5563', fontWeight: 600, fontSize: '0.86rem', textDecoration: 'none', display: 'block', marginTop: 4 }}>
              +91 9057567160 · @visvasahome.in
            </a>
            <p style={{ color: '#64748B', fontSize: '0.78rem', lineHeight: 1.5, marginTop: 8, maxWidth: 300 }}>
              117 Shiv Vihar E, Gandhi Path Road, Lalarpura, Jaipur · CIN: U49219RJ2026PTC118954
            </p>
          </div>

          {/* Legal Links */}
          <div>
            <h4 style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#0F172A',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: 12,
            }}>
              {f.legal}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
              <li>
                <Link to={`/policies?countryId=IND&language=${policyLang}&policyType=partner_terms&userType=partner`} style={{ color: '#475569', textDecoration: 'none', fontSize: '0.9rem' }}>
                  {f.partnerTerms}
                </Link>
              </li>
              <li>
                <Link to={`/policies?countryId=IND&language=${policyLang}&policyType=privacy_policy&userType=partner`} style={{ color: '#475569', textDecoration: 'none', fontSize: '0.9rem' }}>
                  {f.privacy}
                </Link>
              </li>
              <li>
                <Link to={`/policies?countryId=IND&language=${policyLang}&policyType=cancellation_policy&userType=partner`} style={{ color: '#475569', textDecoration: 'none', fontSize: '0.9rem' }}>
                  {f.cancellation}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid #E2E8F0',
          paddingTop: 22,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
        }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <a href="https://www.instagram.com/visvasahome.in/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{ width: 34, height: 34, borderRadius: '50%', background: '#FFFFFF', border: '1px solid #DEDEDE', color: '#374151', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
            </a>
            <a href="https://in.linkedin.com/company/visvasahome" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" style={{ width: 34, height: 34, borderRadius: '50%', background: '#FFFFFF', border: '1px solid #DEDEDE', color: '#374151', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
            </a>
            <a href="https://www.youtube.com/@visvasahome" target="_blank" rel="noopener noreferrer" aria-label="YouTube" style={{ width: 34, height: 34, borderRadius: '50%', background: '#FFFFFF', border: '1px solid #DEDEDE', color: '#374151', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" /></svg>
            </a>
          </div>

          <div style={{ color: '#737373', fontSize: '0.84rem' }}>
            {f.copyright}
          </div>
        </div>
      </div>
    </footer>
  );
}
