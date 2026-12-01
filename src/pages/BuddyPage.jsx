import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO.jsx';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronDown, X } from 'lucide-react';
import logoUrl from '../assets/logo.svg';

const languages = [
  { id: 'en', native: 'English', name: 'English' },
  { id: 'hi', native: 'हिन्दी', name: 'Hindi' },
  { id: 'bn', native: 'বাংলা', name: 'Bengali' },
  { id: 'te', native: 'తెలుగు', name: 'Telugu' },
  { id: 'kn', native: 'ಕನ್ನಡ', name: 'Kannada' },
  { id: 'ta', native: 'தமிழ்', name: 'Tamil' },
  { id: 'mr', native: 'मराठी', name: 'Marathi' },
  { id: 'gu', native: 'ગુજરાતી', name: 'Gujarati' },
];

import { buddyContentByLang } from '../data/buddyTranslations.js';

const sectionTagsByLang = {
  en: { tagHero: 'Visvasa Referral Partner Program', tagSteps: 'Simple 3-Step Process', tagFaq: 'Got Questions?' },
  hi: { tagHero: 'Visvasa रेफरल पार्टनर प्रोग्राम', tagSteps: 'सरल 3-स्टेप प्रोसेस', tagFaq: 'अक्सर पूछे जाने वाले सवाल' },
  bn: { tagHero: 'Visvasa রেফারেল পার্টনার প্রোগ্রাম', tagSteps: 'সহজ ৩টি ধাপ', tagFaq: 'প্রশ্ন আছে?' },
  te: { tagHero: 'Visvasa రిఫరల్ పార్టనర్ ప్రోగ్రామ్', tagSteps: 'సులభమైన 3 దశలు', tagFaq: 'ప్రశ్నలు ఉన్నాయా?' },
  kn: { tagHero: 'Visvasa ರೆಫರಲ್ ಪಾರ್ಟ್ನರ್ ಪ್ರೋಗ್ರಾಂ', tagSteps: 'ಸುಲಭ 3 ಹಂತಗಳು', tagFaq: 'ಪ್ರಶ್ನೆಗಳಿವೆಯೇ?' },
  ta: { tagHero: 'Visvasa ரெஃபரல் பார்ட்னர் திட்டம்', tagSteps: 'எளிய 3 படிகள்', tagFaq: 'கேள்விகள் உள்ளனவா?' },
  mr: { tagHero: 'Visvasa रेफरल पार्टनर प्रोग्राम', tagSteps: 'सोपी 3-स्टेप प्रक्रिया', tagFaq: 'काही प्रश्न आहेत?' },
  gu: { tagHero: 'Visvasa રેફરલ પાર્ટનર પ્રોગ્રામ', tagSteps: 'સરળ 3-સ્ટેપ પ્રક્રિયા', tagFaq: 'પ્રશ્નો છે?' },
};

const VALID_BUDDY_LANGS = ['en', 'hi', 'bn', 'te', 'kn', 'ta', 'mr', 'gu'];
const POLICY_SUPPORTED_LANGS = ['en', 'hi', 'kn', 'ta', 'te', 'bn', 'ml'];

const footerLabelsByLang = {
  en: {
    reachUs: 'Feel free to reach us at:',
    legal: 'Legal',
    privacy: 'Privacy Policy',
    terms: 'Partner Terms & Conditions',
    cancellation: 'Cancellation Policy',
    copyright: 'VisvasaHome © 2026 • Made with care in India.',
  },
  hi: {
    reachUs: 'हमसे संपर्क करने में संकोच न करें:',
    legal: 'कानूनी जानकारी',
    privacy: 'गोपनीयता नीति',
    terms: 'पार्टनर नियम और शर्तें',
    cancellation: 'रद्दीकरण नीति',
    copyright: 'VisvasaHome © 2026 • भारत में स्नेह के साथ निर्मित।',
  },
  bn: {
    reachUs: 'আমাদের সাথে যোগাযোগ করতে পারেন:',
    legal: 'আইনি তথ্য',
    privacy: 'গোপনীয়তা নীতি',
    terms: 'পার্টনারের শর্তাবলী',
    cancellation: 'বাতিলকরণ নীতি',
    copyright: 'VisvasaHome © 2026 • ভারতে যত্নের সাথে তৈরি।',
  },
  te: {
    reachUs: 'మమ్మల్ని సంప్రదించడానికి సంకోచించకండి:',
    legal: 'చట్టపరమైన సమాచారం',
    privacy: 'గోప్యతా విధానం',
    terms: 'భాగస్వామి నిబంధనలు & షరతులు',
    cancellation: 'రద్దు విధానం',
    copyright: 'VisvasaHome © 2026 • భారతదేశంలో జాగ్రత్తగా తయారు చేయబడింది.',
  },
  kn: {
    reachUs: 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಲು ಹಿಂಜರಿಯಬೇಡಿ:',
    legal: 'ಕಾನೂನು ಮಾಹಿತಿ',
    privacy: 'ಗೌಪ್ಯತಾ ನೀತಿ',
    terms: 'ಪಾಲುದಾರ ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು',
    cancellation: 'ರದ್ದತಿ ನೀತಿ',
    copyright: 'VisvasaHome © 2026 • ಭಾರತದಲ್ಲಿ ಕಾಳಜಿಯಿಂದ ತಯಾರಿಸಲಾಗಿದೆ.',
  },
  ta: {
    reachUs: 'எங்களைத் தொடர்பு கொள்ள தயங்காதீர்கள்:',
    legal: 'சட்ட விவரங்கள்',
    privacy: 'தனியுரிமைக் கொள்கை',
    terms: 'கூட்டாளர் விதிமுறைகள் & நிபந்தனைகள்',
    cancellation: 'ரத்துசெய்தல் கொள்கை',
    copyright: 'VisvasaHome © 2026 • இந்தியாவில் அன்புடன் உருவாக்கப்பட்டது.',
  },
  mr: {
    reachUs: 'आमच्याशी संपर्क साधण्यास अजिबात संकोच करू नका:',
    legal: 'कायदेशीर माहिती',
    privacy: 'गोपनीयता धोरण',
    terms: 'पार्टनर अटी व शर्ती',
    cancellation: 'रद्द करण्याचे धोरण',
    copyright: 'VisvasaHome © 2026 • भारतात काळजीपूर्वक निर्मित.',
  },
  gu: {
    reachUs: 'અમારો સંપર્ક કરવા માટે અચકાશો નહીં:',
    legal: 'કાનૂની માહિતી',
    privacy: 'ગોપનીયતા નીતિ',
    terms: 'પાર્ટનર નિયમો અને શરતો',
    cancellation: 'રદ કરવાની નીતિ',
    copyright: 'VisvasaHome © 2026 • ભારતમાં કાળજીપૂર્વક નિર્મિત.',
  },
};

export default function BuddyPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [storedLang, setStoredLang] = useState(() => {
    try {
      const saved = localStorage.getItem('visvasa_lang');
      if (saved && VALID_BUDDY_LANGS.includes(saved)) return saved;
    } catch {
      // Ignore storage access failures in private browsing
    }
    return 'en';
  });
  const paramLang = searchParams.get('language');
  const activeLang = (paramLang && VALID_BUDDY_LANGS.includes(paramLang)) ? paramLang : storedLang;
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    document.documentElement.lang = activeLang;
    return () => {
      document.documentElement.lang = 'en';
    };
  }, [activeLang]);

  const handleLanguageChange = (langId) => {
    setStoredLang(langId);
    try {
      localStorage.setItem('visvasa_lang', langId);
    } catch {
      // Ignore storage failures
    }
    const next = new URLSearchParams(searchParams);
    next.set('language', langId);
    setSearchParams(next, { replace: true });
  };

  const langData = buddyContentByLang[activeLang] || buddyContentByLang.en;
  const fLabels = footerLabelsByLang[activeLang] || footerLabelsByLang.en;
  const policyLang = POLICY_SUPPORTED_LANGS.includes(activeLang) ? activeLang : 'en';
  const tags = sectionTagsByLang[activeLang] || sectionTagsByLang.en;

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div style={{ background: '#F7F7F8', minHeight: '100vh', color: '#1B212C', fontFamily: 'system-ui, -apple-system, "Inter", sans-serif' }}>
      <SEO
        title="Visvasa Buddy Program | Refer Partners & Earn"
        description="Join the Visvasa Buddy Program. Onboard and refer verified service professionals in Jaipur and earn recurring commissions and incentives."
        canonical="/buddy"
        keywords="visvasa buddy, partner referral Jaipur, earn commissions Jaipur"
      />

      {/* ── 1. Sticky Header ─────────────────────────────────────────────── */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(247, 247, 248, 0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #D6D8E0',
      }}>
        <div style={{
          maxWidth: 1152,
          margin: '0 auto',
          padding: '0 24px',
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <Link to="/" aria-label="VisvasaHome" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <img src={logoUrl} alt="VisvasaHome" style={{ height: 44, display: 'block' }} />
          </Link>

          {/* Toggle: Professional / Buddy */}
          <nav aria-label="Role Switcher" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Link
              to={`/partner?language=${activeLang}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 36,
                padding: '0 16px',
                fontSize: '0.88rem',
                fontWeight: 600,
                borderRadius: 9999,
                border: '1.5px solid #BFDBFE',
                color: '#0E1DC7',
                background: '#E8E9EE',
                textDecoration: 'none',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#EEF0FF'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = '#E8E9EE'; }}
            >
              {langData.proLabel || 'Professional'}
            </Link>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 36,
                padding: '0 16px',
                fontSize: '0.88rem',
                fontWeight: 700,
                borderRadius: 9999,
                background: '#0E1DC7',
                color: '#FFFFFF',
                boxShadow: '0 2px 8px rgba(14, 29, 199, 0.25)',
              }}
            >
              {langData.buddyLabel || 'Buddy'}
            </span>
          </nav>
        </div>
      </header>

      {/* ── 2. Language Selector Bar ────────────────────────────────────── */}
      <nav aria-label="Language" style={{ background: '#F7F7F8', borderBottom: '1px solid #D6D8E0' }}>
        <div style={{ maxWidth: 1152, margin: '0 auto', padding: '12px 20px', overflowX: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
            {languages.map((lang) => {
              const isActive = activeLang === lang.id;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => handleLanguageChange(lang.id)}
                  aria-pressed={activeLang === lang.id}
                  style={{
                    display: 'inline-flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '6px 16px',
                    borderRadius: 9999,
                    border: isActive ? '1.5px solid #0E1DC7' : '1px solid #D6D8E0',
                    background: isActive ? '#0E1DC7' : '#E8E9EE',
                    color: isActive ? '#FFFFFF' : '#1B212C',
                    cursor: 'pointer',
                    minHeight: 42,
                    boxShadow: isActive ? '0 2px 8px rgba(14, 29, 199, 0.2)' : 'none',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <span style={{ fontSize: '0.88rem', fontWeight: 700, lineHeight: 1.1 }}>{lang.native}</span>
                  <span style={{ fontSize: '0.62rem', textTransform: 'uppercase', letterSpacing: '0.05em', opacity: isActive ? 0.9 : 0.6 }}>
                    {lang.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main>
        {/* ── 3. Hero Section ───────────────────────────────────────────── */}
        <section style={{ padding: 'clamp(48px, 6vw, 80px) 0', background: '#F7F7F8' }}>
          <div style={{ maxWidth: 1152, margin: '0 auto', padding: '0 24px' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: 'clamp(32px, 5vw, 64px)',
              alignItems: 'center',
            }}>
              {/* Left Column: Heading, Subhead, CTA */}
              <div style={{ textAlign: 'left' }}>
                <span style={{
                  display: 'inline-block',
                  color: '#0E1DC7',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginBottom: 12,
                }}>
                  {tags.tagHero}
                </span>

                <h1 style={{
                  fontSize: 'clamp(2.1rem, 4.5vw, 3.2rem)',
                  fontWeight: 900,
                  color: '#1B212C',
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  marginBottom: 18,
                }}>
                  {langData.heroTitle}
                </h1>

                <p style={{
                  fontSize: 'clamp(1rem, 2vw, 1.18rem)',
                  color: '#5E6879',
                  lineHeight: 1.6,
                  marginBottom: 32,
                  maxWidth: 540,
                }}>
                  {langData.heroSub}
                </p>

                {/* Download CTA Button */}
                <div>
                  <a
                    href="https://play.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: '14px 28px',
                      borderRadius: 9999,
                      background: '#1B212C',
                      color: '#FFFFFF',
                      fontWeight: 700,
                      fontSize: '0.98rem',
                      textDecoration: 'none',
                      boxShadow: '0 4px 16px rgba(27, 33, 44, 0.2)',
                      transition: 'transform 0.15s ease, background 0.15s ease',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = '#1B212C'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.background = '#1B212C'; }}
                  >
                    <svg width="22" height="24" viewBox="0 0 512 512" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                      <path d="M37.8 6.6C25.9 13.3 18.5 26.6 18.5 41.3V470.7c0 14.7 7.4 28 19.3 34.7L290 256 37.8 6.6z" fill="#2196F3" />
                      <path d="M379.1 166.4 290 256l89.1 89.6 109.3-60.8c17.7-9.8 17.7-35.1 0-45L379.1 166.4z" fill="#0E1DC7" />
                      <path d="M379.1 166.4 290 256 37.8 6.6c3.6-2.1 7.7-3.3 12-3.5 7.7-0.4 15.6 1.7 22.3 5.7l307.0 157.6z" fill="#E53935" />
                      <path d="M290 256 37.8 505.4c3.6 2.1 7.7 3.3 12 3.5 7.7 0.4 15.6-1.7 22.3-5.7l307.0-157.6L290 256z" fill="#FFC107" />
                    </svg>
                    <span>{langData.downloadBtn}</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Hero Showcase Card */}
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <div
                  style={{
                    width: '100%',
                    maxWidth: 320,
                    aspectRatio: '9 / 16',
                    borderRadius: 24,
                    overflow: 'hidden',
                    position: 'relative',
                    boxShadow: '0 20px 40px -10px rgba(27, 33, 44, 0.25)',
                    border: '1px solid #D6D8E0',
                    background: '#000000',
                  }}
                >
                  <img
                    src="/media/buddy/hero-video-thumb.jpg"
                    alt={langData.heroVideoLabel}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(27,33,44,0.8) 0%, rgba(27,33,44,0.2) 60%, rgba(27,33,44,0.1) 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    padding: 24,
                    textAlign: 'center',
                  }}>
                    <span style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '1rem', textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
                      {langData.heroVideoLabel}
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── 4. How to become a Buddy (3 Steps) ────────────────────────── */}
        <section style={{ padding: 'clamp(56px, 8vw, 96px) 0', background: '#F7F7F8' }}>
          <div style={{ maxWidth: 1152, margin: '0 auto', padding: '0 24px' }}>

            {/* Header */}
            <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 48px' }}>
              <span style={{
                display: 'inline-block',
                color: '#0E1DC7',
                fontWeight: 800,
                fontSize: '0.85rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 10,
              }}>
                {tags.tagSteps}
              </span>
              <h2 style={{
                fontSize: 'clamp(2rem, 4vw, 2.7rem)',
                fontWeight: 900,
                color: '#1B212C',
                letterSpacing: '-0.02em',
                marginBottom: 14,
              }}>
                {langData.howTitle}
              </h2>
              <p style={{ fontSize: '1.05rem', color: '#5E6879', lineHeight: 1.6 }}>
                {langData.howSub}
              </p>
            </div>

            {/* Centered Walkthrough Showcase Card */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 56 }}>
              <div
                style={{
                  width: '100%',
                  maxWidth: 320,
                  aspectRatio: '9 / 16',
                  borderRadius: 24,
                  overflow: 'hidden',
                  position: 'relative',
                  boxShadow: '0 16px 36px -8px rgba(27, 33, 44, 0.2)',
                  border: '1px solid #D6D8E0',
                  background: '#000000',
                }}
              >
                <img
                  src="/media/buddy/walkthrough-thumb.jpg"
                  alt={langData.walkthroughLabel}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(27,33,44,0.85) 0%, rgba(27,33,44,0.2) 60%, rgba(27,33,44,0.1) 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  padding: 24,
                  textAlign: 'center',
                }}>
                  <span style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '0.98rem', textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
                    {langData.walkthroughLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* 3 Steps Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: 32,
              maxWidth: 1040,
              margin: '0 auto',
            }}>
              {langData.steps.map((st) => (
                <div key={st.num} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  {/* Phone frame */}
                  <div style={{
                    width: '100%',
                    maxWidth: 240,
                    aspectRatio: '820 / 1680',
                    background: '#F7F7F8',
                    borderRadius: 28,
                    overflow: 'hidden',
                    border: '1px solid #D6D8E0',
                    boxShadow: '0 12px 28px rgba(27, 33, 44, 0.08)',
                    marginBottom: 20,
                    position: 'relative',
                  }}>
                    <img
                      src={st.img}
                      alt={st.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>

                  {/* Step Title & Number Badge */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <span style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: '#0E1DC7',
                      color: '#FFFFFF',
                      fontSize: '0.88rem',
                      fontWeight: 800,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      {st.num}
                    </span>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1B212C', lineHeight: 1.3 }}>
                      {st.title}
                    </h3>
                  </div>

                  {/* Step Description */}
                  <p style={{ fontSize: '0.92rem', color: '#5E6879', lineHeight: 1.55, maxWidth: 280 }}>
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ── 5. FAQs Section ───────────────────────────────────────────── */}
        <section style={{ padding: 'clamp(56px, 8vw, 88px) 0', background: '#F7F7F8', borderTop: '1px solid #D6D8E0' }}>
          <div style={{ maxWidth: 768, margin: '0 auto', padding: '0 24px' }}>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <span style={{
                display: 'inline-block',
                color: '#0E1DC7',
                fontWeight: 800,
                fontSize: '0.85rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 8,
              }}>
                {tags.tagFaq}
              </span>
              <h2 style={{
                fontSize: 'clamp(2rem, 4vw, 2.6rem)',
                fontWeight: 900,
                color: '#1B212C',
                letterSpacing: '-0.02em',
              }}>
                {langData.faqTitle}
              </h2>
            </div>

            {/* Accordion List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {langData.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    style={{
                      background: '#E8E9EE',
                      borderRadius: 16,
                      border: isOpen ? '1px solid #BFDBFE' : '1px solid #D6D8E0',
                      boxShadow: isOpen ? '0 4px 16px rgba(14, 29, 199, 0.08)' : '0 1px 3px rgba(0,0,0,0.03)',
                      overflow: 'hidden',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      style={{
                        width: '100%',
                        padding: '18px 22px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 16,
                        textAlign: 'left',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      <span style={{ fontWeight: 700, fontSize: '0.98rem', color: '#1B212C' }}>
                        {faq.q}
                      </span>
                      <ChevronDown
                        size={20}
                        color="#5E6879"
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'none',
                          transition: 'transform 0.2s ease',
                          flexShrink: 0,
                        }}
                      />
                    </button>

                    {isOpen && (
                      <div style={{
                        padding: '0 22px 20px',
                        color: '#5E6879',
                        fontSize: '0.93rem',
                        lineHeight: 1.6,
                        borderTop: '1px solid #D6D8E0',
                        paddingTop: 14,
                      }}>
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* ── 6. Bottom CTA Section ─────────────────────────────────────── */}
        <section id="download" style={{ padding: 'clamp(56px, 8vw, 88px) 0', background: '#F7F7F8', textAlign: 'center' }}>
          <div style={{ maxWidth: 640, margin: '0 auto', padding: '0 24px' }}>
            <h2 style={{
              fontSize: 'clamp(2rem, 4vw, 2.7rem)',
              fontWeight: 900,
              color: '#1B212C',
              letterSpacing: '-0.02em',
              marginBottom: 14,
            }}>
              {langData.bottomTitle}
            </h2>
            <p style={{ fontSize: '1.08rem', color: '#5E6879', lineHeight: 1.6, marginBottom: 32 }}>
              {langData.bottomSub}
            </p>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '14px 28px',
                  borderRadius: 9999,
                  background: '#1B212C',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.98rem',
                  textDecoration: 'none',
                  boxShadow: '0 4px 16px rgba(27, 33, 44, 0.2)',
                  transition: 'transform 0.15s ease, background 0.15s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = '#1B212C'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.background = '#1B212C'; }}
              >
                <svg width="22" height="24" viewBox="0 0 512 512" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                  <path d="M37.8 6.6C25.9 13.3 18.5 26.6 18.5 41.3V470.7c0 14.7 7.4 28 19.3 34.7L290 256 37.8 6.6z" fill="#2196F3" />
                  <path d="M379.1 166.4 290 256l89.1 89.6 109.3-60.8c17.7-9.8 17.7-35.1 0-45L379.1 166.4z" fill="#0E1DC7" />
                  <path d="M379.1 166.4 290 256 37.8 6.6c3.6-2.1 7.7-3.3 12-3.5 7.7-0.4 15.6 1.7 22.3 5.7l307.0 157.6z" fill="#E53935" />
                  <path d="M290 256 37.8 505.4c3.6 2.1 7.7 3.3 12 3.5 7.7 0.4 15.6-1.7 22.3-5.7l307.0-157.6L290 256z" fill="#FFC107" />
                </svg>
                <span>{langData.downloadBtn}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ── 7. Footer ─────────────────────────────────────────────────── */}
      <footer style={{ background: '#F5F5F5', color: '#262626', padding: '64px 0 36px', borderTop: '1px solid #E5E7EB' }}>
        <div style={{ maxWidth: 1152, margin: '0 auto', padding: '0 24px' }}>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: 48,
            marginBottom: 48,
          }}>
            {/* Brand Col */}
            <div>
              <Link to="/" aria-label="VisvasaHome" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', marginBottom: 16 }}>
                <img src={logoUrl} alt="VisvasaHome" style={{ height: 32, width: 'auto', display: 'block' }} />
              </Link>
              <p style={{ color: '#666666', fontSize: '0.90rem', lineHeight: 1.6, maxWidth: 300, marginBottom: 8 }}>
                {fLabels.reachUs}
              </p>
              <a href="mailto:help@visvasahome.com" style={{ color: '#0E1DC7', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
                help@visvasahome.com
              </a>
            </div>

            {/* Legal Col */}
            <div>
              <h4 style={{ fontSize: '0.86rem', fontWeight: 700, color: '#262626', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>
                {fLabels.legal}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <li>
                  <Link to={`/policies?countryId=IND&language=${policyLang}&policyType=privacy_policy&userType=partner`} style={{ color: '#545454', textDecoration: 'none', fontSize: '0.90rem', transition: 'color 0.15s ease' }}>
                    {fLabels.privacy}
                  </Link>
                </li>
                <li>
                  <Link to={`/policies?countryId=IND&language=${policyLang}&policyType=partner_terms&userType=partner`} style={{ color: '#545454', textDecoration: 'none', fontSize: '0.90rem', transition: 'color 0.15s ease' }}>
                    {fLabels.terms}
                  </Link>
                </li>
                <li>
                  <Link to={`/policies?countryId=IND&language=${policyLang}&policyType=cancellation_policy&userType=partner`} style={{ color: '#545454', textDecoration: 'none', fontSize: '0.90rem', transition: 'color 0.15s ease' }}>
                    {fLabels.cancellation}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar: Social + Copyright */}
          <div style={{
            borderTop: '1px solid #E5E7EB',
            paddingTop: 28,
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
          }}>
            <div style={{ display: 'flex', gap: 12 }}>
              <a href="https://www.instagram.com/visvasahome.in/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{ width: 36, height: 36, borderRadius: '50%', background: '#FFFFFF', border: '1px solid #DEDEDE', color: '#374151', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.15s', textDecoration: 'none' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="https://in.linkedin.com/company/visvasahome" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" style={{ width: 36, height: 36, borderRadius: '50%', background: '#FFFFFF', border: '1px solid #DEDEDE', color: '#374151', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.15s', textDecoration: 'none' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="https://www.youtube.com/@visvasahome" target="_blank" rel="noopener noreferrer" aria-label="YouTube" style={{ width: 36, height: 36, borderRadius: '50%', background: '#FFFFFF', border: '1px solid #DEDEDE', color: '#374151', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.15s', textDecoration: 'none' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor"></polygon></svg>
              </a>
            </div>

            <div style={{ color: '#737373', fontSize: '0.84rem' }}>
              {fLabels.copyright}
            </div>
          </div>

        </div>
      </footer>
      {/* ── Video Modal ─────────────────────────────────────────────────── */}
      {activeVideo && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            background: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
          onClick={() => setActiveVideo(null)}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: 420,
              aspectRatio: '9 / 16',
              background: '#000000',
              borderRadius: 20,
              overflow: 'hidden',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.7)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                zIndex: 10,
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'rgba(0,0,0,0.6)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              <X size={20} />
            </button>

            <iframe
              src={`https://www.youtube-nocookie.com/embed/${activeVideo}?autoplay=1`}
              title="Video player"
              style={{ width: '100%', height: '100%', border: 'none' }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}


    </div>
  );
}
