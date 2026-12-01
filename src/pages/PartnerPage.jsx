import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO.jsx';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Heart, GraduationCap, BookOpen, Sun, Landmark,
  Droplets, ShieldCheck, TrendingUp, Play, CheckCircle2,
  ArrowRight, Star
} from 'lucide-react';
import Api from '../api/apiClient.js';
import logoUrl from '../assets/logo.svg';

import { partnerContentByLang } from '../data/partnerTranslations.js';

/* ─── Data ──────────────────────────────────────────────────────────────── */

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

const benefitIcons = [
  Heart, GraduationCap, BookOpen, Sun, Landmark,
  Droplets, ShieldCheck, TrendingUp
];

const defaultBenefits = [
  { title: 'Health Insurance', desc: 'Up to ₹2 lakh in health coverage for you and your family.' },
  { title: 'Partner Scholarship', desc: 'Support to advance your career and learn new skills.' },
  { title: 'Kids Scholarship', desc: 'Educational support for your children so they never fall behind.' },
  { title: 'Wellness Workshops', desc: 'Monthly sessions on health, finances, and life skills at your hub.' },
  { title: 'Government Benefits', desc: 'We help you enroll in government schemes you are entitled to.' },
  { title: 'Intimate Hygiene', desc: 'Feminine hygiene products available at every hub, no questions asked.' },
  { title: '24/7 Safety', desc: 'SOS button in the app and an emergency response team always on standby.' },
  { title: 'Financial Assistance', desc: 'Access to micro-loans and advances during emergencies.' },
];

const defaultSteps = [
  {
    title: 'Fill the form — or download the Pro app',
    body: 'Submit your name, number, and city — we will call you within 24 hours. Or download the Visvasa Partner app to start straight away.',
  },
  {
    title: 'Take the free 3-day training',
    body: 'A short, practical training at your nearest centre. Free of cost. Take home a Visvasa uniform when you finish.',
  },
  {
    title: 'Start earning — up to ₹55,000 a month',
    body: 'Pick your hub, pick your shift. Salary lands in your bank every month. Start work the day after training.',
  },
];

/* ─── Inline style helpers ───────────────────────────────────────────────── */

const S = {
  page: {
    backgroundColor: 'var(--bg-page)',
    minHeight: '100vh',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
    color: 'var(--ink-0)',
  },

  /* Header */
  header: {
    position: 'sticky', top: 0, zIndex: 50,
    background: 'rgba(247,247,248,0.95)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    borderBottom: '1px solid var(--border)',
    boxShadow: '0 1px 0 0 var(--border)',
  },
  headerInner: {
    maxWidth: 1200, margin: '0 auto', padding: '0 20px',
    height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  },
  badge: (active) => ({
    padding: '4px 14px', borderRadius: 9999, fontSize: '0.74rem', fontWeight: 700,
    letterSpacing: '0.02em',
    background: active ? 'var(--primary)' : 'var(--surface)',
    color: active ? '#fff' : 'var(--ink-2)',
    border: `1px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
    transition: 'all .2s',
  }),

  /* Language nav */
  nav: { background: 'var(--surface)', borderBottom: '1px solid var(--border)' },
  navInner: {
    maxWidth: 1200, margin: '0 auto', padding: '8px 20px',
    display: 'flex', gap: 6, overflowX: 'auto',
    WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none',
  },
  langBtn: (active) => ({
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    minWidth: 68, padding: '6px 12px', borderRadius: 16,
    border: `1px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
    background: active ? 'var(--primary)' : 'var(--bg-page)',
    color: active ? '#fff' : 'var(--ink-2)',
    transition: 'all .2s', cursor: 'pointer', flexShrink: 0,
    boxShadow: active ? '0 2px 8px rgba(14, 29, 199,.2)' : 'none',
  }),

  /* Stat pill */
  statPill: {
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: 20, padding: '6px 14px',
    display: 'flex', alignItems: 'center', gap: 6,
    boxShadow: 'var(--shadow-sm)',
  },

  /* Form card */
  formCard: {
    background: 'var(--surface)', borderRadius: 16,
    padding: 'clamp(18px,3vw,28px)',
    border: '1px solid var(--border)',
    boxShadow: '0 8px 24px -4px rgba(27,33,44,.08), 0 4px 8px -2px rgba(14, 29, 199,.05)',
  },

  /* Input */
  input: {
    width: '100%', padding: '10px 14px',
    borderRadius: 8, border: '1.5px solid var(--border)',
    background: 'var(--bg-page)', color: 'var(--ink-0)',
    fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none',
    transition: 'border-color .2s, box-shadow .2s',
  },
  label: {
    display: 'block', fontSize: '0.8rem', fontWeight: 700,
    marginBottom: 6, color: 'var(--ink-2)', letterSpacing: '0.01em',
  },

  /* Buttons */
  btnPrimary: (disabled) => ({
    width: '100%', padding: '12px',
    background: disabled ? 'var(--ink-4)' : 'var(--primary)',
    color: '#fff', border: 'none', borderRadius: 8,
    fontSize: '0.92rem', fontWeight: 700, cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: 'inherit', letterSpacing: '0.01em',
    transition: 'background .2s, transform .1s, box-shadow .2s',
    boxShadow: disabled ? 'none' : '0 4px 12px rgba(14, 29, 199,.3)',
  }),
  btnDark: {
    width: '100%', padding: '11px',
    background: 'var(--ink-0)', color: '#fff',
    border: 'none', borderRadius: 8,
    fontSize: '0.88rem', fontWeight: 700, cursor: 'pointer',
    fontFamily: 'inherit', display: 'flex', alignItems: 'center',
    justifyContent: 'center', gap: 8, transition: 'background .2s',
  },

  /* Section */
  section: (bg) => ({
    padding: 'clamp(32px,4vw,56px) 20px',
    background: bg || 'var(--bg-page)',
  }),
  sectionInner: { maxWidth: 1200, margin: '0 auto' },
  sectionTitle: {
    fontSize: 'clamp(1.25rem,2.5vw,1.75rem)', fontWeight: 800,
    textAlign: 'center', marginBottom: 'clamp(20px,3vw,36px)',
    color: 'var(--ink-0)', letterSpacing: '-0.02em', lineHeight: 1.2,
  },

  /* Cards */
  card: {
    background: 'var(--surface)', border: '1px solid var(--border)',
    padding: 'clamp(16px,2vw,22px)', borderRadius: 14,
    boxShadow: 'var(--shadow-sm)', transition: 'box-shadow .25s, transform .25s',
  },
  stepNum: {
    width: 36, height: 36, borderRadius: '50%',
    background: 'var(--primary)', color: '#fff',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '0.95rem', fontWeight: 800, marginBottom: 14, flexShrink: 0,
    boxShadow: '0 2px 8px rgba(14, 29, 199,.25)',
  },
  benefitIcon: {
    width: 44, height: 44, borderRadius: '50%',
    background: 'var(--primary-light)', color: 'var(--primary)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    marginBottom: 14,
  },

  /* Footer */
  footer: {
    background: '#F5F5F5', color: '#262626',
    padding: 'clamp(36px,4vw,56px) 20px 36px',
    borderTop: '1px solid #E5E7EB',
  },
};

const partnerFooterLabels = {
  en: { help: 'Have questions? Reach out to our partner support team.', terms: 'Partner Terms', privacy: 'Privacy Policy', badge: "Jaipur's Most Trusted Service Network", freeTag: 'Free • No experience needed', applyHeading: 'Apply in 2 minutes', benefitsTag: 'Partner Benefits', anotherBtn: 'Submit Another Application', selectLocality: 'Select your Jaipur locality', localityLabel: 'Your Jaipur Locality', orText: 'or' },
  hi: { help: 'कोई सवाल है? हमारी पार्टनर सपोर्ट टीम से संपर्क करें।', terms: 'पार्टनर शर्तें', privacy: 'गोपनीयता नीति', badge: 'जयपुर का सबसे भरोसेमंद सर्विस नेटवर्क', freeTag: 'निःशुल्क • अनुभव आवश्यक नहीं', applyHeading: '2 मिनट में आवेदन करें', benefitsTag: 'पार्टनर लाभ', anotherBtn: 'एक और आवेदन भेजें', selectLocality: 'अपना जयपुर क्षेत्र चुनें', localityLabel: 'आपका जयपुर क्षेत्र', orText: 'या' },
  kn: { help: 'ಪ್ರಶ್ನೆಗಳಿವೆಯೇ? ನಮ್ಮ ಪಾಲುದಾರ ಬೆಂಬಲ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ.', terms: 'ಪಾಲುದಾರ ನಿಯಮಗಳು', privacy: 'ಗೌಪ್ಯತಾ ನೀತಿ', badge: 'ಜೈಪುರದ ಅತ್ಯಂತ ವಿಶ್ವಾಸಾರ್ಹ ಸೇವಾ ಜಾಲ', freeTag: 'ಉಚಿತ • ಅನುಭವ ಬೇಕಿಲ್ಲ', applyHeading: '2 ನಿಮಿಷಗಳಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ', benefitsTag: 'ಪಾಲುದಾರ ಪ್ರಯೋಜನಗಳು', anotherBtn: 'ಮತ್ತೊಂದು ಅರ್ಜಿ ಸಲ್ಲಿಸಿ', selectLocality: 'ನಿಮ್ಮ ಜೈಪುರ ಪ್ರದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ', localityLabel: 'ನಿಮ್ಮ ಜೈಪುರ ಪ್ರದೇಶ', orText: 'ಅಥವಾ' },
  mr: { help: 'काही प्रश्न आहेत? आमच्या पार्टनर सपोर्ट टीमशी संपर्क साधा.', terms: 'पार्टनर अटी', privacy: 'गोपनीयता धोरण', badge: 'जयपूरचे सर्वात विश्वासार्ह सर्व्हिस नेटवर्क', freeTag: 'मोफत • अनुभवाची गरज नाही', applyHeading: '2 मिनिटांत अर्ज करा', benefitsTag: 'पार्टनर फायदे', anotherBtn: 'दुसरा अर्ज सबमिट करा', selectLocality: 'तुमचा जयपूर परिसर निवडा', localityLabel: 'तुमचा जयपूर परिसर', orText: 'किंवा' },
  bn: { help: 'কোনো প্রশ্ন আছে? আমাদের পার্টনার সাপোর্ট টিমের সাথে যোগাযোগ করুন।', terms: 'পার্টনার শর্তাবলী', privacy: 'গোপনীয়তা নীতি', badge: 'জয়পুরের সবচেয়ে বিশ্বস্ত সার্ভিস নেটওয়ার্ক', freeTag: 'ফ্রি • অভিজ্ঞতার প্রয়োজন নেই', applyHeading: '২ মিনিটে আবেদন করুন', benefitsTag: 'পার্টনার সুবিধা', anotherBtn: 'আরেকটি আবেদন জমা দিন', selectLocality: 'আপনার জয়পুর এলাকা বেছে নিন', localityLabel: 'আপনার জয়পুর এলাকা', orText: 'অথবা' },
  te: { help: 'సందేహాలు ఉన్నాయా? మా పార్టనర్ సపోర్ట్ టీమ్‌ను సంప్రదించండి.', terms: 'భాగస్వామి నిబంధనలు', privacy: 'గోప్యతా విధానం', badge: 'జైపూర్‌లో అత్యంత నమ్మకమైన సేవా నెట్‌వర్క్', freeTag: 'ఉచితం • అనుభవం అవసరం లేదు', applyHeading: '2 నిమిಷాల్లో దరఖాస్తు చేయండి', benefitsTag: 'పార్టనర్ ప్రయోజనాలు', anotherBtn: 'మరో దరఖాస్తు పంపండి', selectLocality: 'మీ జైపూర్ ప్రాంతాన్ని ఎంచుకోండి', localityLabel: 'మీ జೈపూర్ ప్రాంతం', orText: 'లేదా' },
  ta: { help: 'கேள்விகள் உள்ளனவா? எங்கள் பார்ட்னர் ஆதரவு குழுவைத் தொடர்பு கொள்ளவும்.', terms: 'பார்ட்னர் விதிமுறைகள்', privacy: 'தனியுரிமைக் கொள்கை', badge: 'ஜெய்ப்பூரின் நம்பகமான சேவை நெட்வொர்க்', freeTag: 'இலவசம் • அனுபவம் தேவையில்லை', applyHeading: '2 நிமிடங்களில் விண்ணப்பிக்கவும்', benefitsTag: 'பார்ட்னர் நன்மைகள்', anotherBtn: 'மற்றொரு விண்ணப்பம் அனுப்புக', selectLocality: 'உங்கள் ஜெய்ப்பூர் பகுதியைத் தேர்ந்தெடுக்கவும்', localityLabel: 'உங்கள் ஜெய்ப்பூர் பகுதி', orText: 'அல்லது' },
  gu: { help: 'કોઈ પ્રશ્ન છે? અમારી પાર્ટનર સપોર્ટ ટીમનો સંપર્ક કરો.', terms: 'પાર્ટનર શરતો', privacy: 'ગોપનીયતા નીતિ', badge: 'જયપુરનું સૌથી વિશ્વસનીય સર્વિસ નેટવર્ક', freeTag: 'મફત • અનુભવની જરૂર નથી', applyHeading: '2 મિનિટમાં અરજી કરો', benefitsTag: 'પાર્ટનર લાભો', anotherBtn: 'બીજી અરજી સબમિટ કરો', selectLocality: 'તમારો જયપુર વિસ્તાર પસંદ કરો', localityLabel: 'તમારો જયપુર વિસ્તાર', orText: 'અથવા' },
};

/* ─── Component ──────────────────────────────────────────────────────────── */

export default function PartnerPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeLang, setActiveLang] = useState(() => {
    const paramLang = searchParams.get('language');
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('visvasa_lang') : null;
    const candidate = paramLang || saved || 'en';
    return partnerContentByLang[candidate] ? candidate : 'en';
  });
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('Female');
  const [locality, setLocality] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [focusedField, setFocusedField] = useState(null);

  const pData = partnerContentByLang[activeLang] || partnerContentByLang.en;
  const formText = pData.hero?.form || partnerContentByLang.en.hero.form;
  const uiText = partnerFooterLabels[activeLang] || partnerFooterLabels.en;
  const policyLang = ['en', 'hi', 'kn', 'ta', 'te', 'bn'].includes(activeLang) ? activeLang : 'en';

  useEffect(() => {
    document.documentElement.lang = activeLang;
  }, [activeLang]);

  const handleLanguageChange = (langId) => {
    setActiveLang(langId);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('visvasa_lang', langId);
    }
    const next = new URLSearchParams(searchParams);
    next.set('language', langId);
    setSearchParams(next, { replace: true });
  };

  const focusStyle = (field) =>
    focusedField === field
      ? { borderColor: 'var(--primary)', boxShadow: '0 0 0 3px rgba(14, 29, 199,.15)' }
      : {};

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setError(formText.error_name_required || 'Please enter your full name.');
      return;
    }
    if (cleanPhone.length !== 10) {
      setError(formText.error_mobile_invalid || 'Enter a valid 10-digit mobile number.');
      return;
    }
    if (!locality) {
      setError(formText.error_city_required || 'Please select a Jaipur locality.');
      return;
    }
    setIsSubmitting(true);
    setError('');
    try {
      const res = await Api.applyPartner({ name: name.trim(), phone: cleanPhone, gender, locality });
      if (res && (res.success || res.status === 200)) {
        setIsSubmitted(true);
      } else {
        setError(res?.error || formText.error_submit_failed || 'Could not submit application. Please try again.');
      }
    } catch (err) {
      setError(err.message || formText.error_submit_failed || 'Network error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={S.page}>
      <SEO
        title="Join as Service Partner | Visvasa Home"
        description="Earn up to ₹45,000/month as a verified Visvasa Home partner in Jaipur. Weekly payouts, flexible hours, accident cover, and guaranteed bookings."
        canonical="/partner"
        keywords="visvasa partner, home service jobs Jaipur, maid jobs Jaipur, electrician jobs Jaipur, AC technician Jaipur"
      />

      {/* ── 1. Header ─────────────────────────────────────────────────── */}
      <header style={S.header}>
        <div style={S.headerInner}>
          <Link to="/" aria-label="VisvasaHome">
            <img src={logoUrl} alt="VisvasaHome" style={{ height: 44, display: 'block' }} />
          </Link>
          <div style={{ display: 'flex', gap: 6 }}>
            <span style={S.badge(true)}>{pData.nav_pill_pro || 'Professional'}</span>
            <Link to={`/buddy?language=${activeLang}`} style={{ textDecoration: 'none' }}>
              <span style={S.badge(false)}>{pData.nav_pill_buddy || 'Buddy'}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* ── 2. Language Nav ───────────────────────────────────────────── */}
      <nav style={S.nav} aria-label="Language selector">
        <div style={S.navInner}>
          {languages.map(lang => (
            <button
              key={lang.id}
              id={`lang-${lang.id}`}
              onClick={() => handleLanguageChange(lang.id)}
              style={S.langBtn(activeLang === lang.id)}
              aria-pressed={activeLang === lang.id}
            >
              <span style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 2 }}>{lang.native}</span>
              <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.07em', opacity: activeLang === lang.id ? 0.85 : 0.55 }}>
                {lang.name}
              </span>
            </button>
          ))}
        </div>
      </nav>

      {/* ── 3. Hero Images ────────────────────────────────────────────── */}
      <div style={{ maxWidth: 1200, margin: '20px auto 0', padding: '0 20px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: 6, borderRadius: 14, overflow: 'hidden',
        }}>
          <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=900&q=80" alt="Professional cleaner at work" style={{ width: '100%', height: 200, objectFit: 'cover' }} />
          <img className="partner-hero-img-tablet" src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=900&q=80" alt="Home cooking professional" style={{ width: '100%', height: 200, objectFit: 'cover' }} />
          <img className="partner-hero-img-desktop" src="https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=900&q=80" alt="Organising professional" style={{ width: '100%', height: 200, objectFit: 'cover' }} />
        </div>
      </div>

      {/* ── 4. Main Hero + Form ───────────────────────────────────────── */}
      <section style={S.section()}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'clamp(32px,5vw,56px)', alignItems: 'flex-start' }}>

            {/* Left — copy */}
            <div style={{ flex: '1 1 min(100%, 480px)' }}>
              {/* Trust tag */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: 9999, padding: '4px 12px', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.04em', marginBottom: 14, textTransform: 'uppercase' }}>
                <Star size={11} fill="currentColor" /> {uiText.badge}
              </div>

              <h1 style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)', fontWeight: 900, lineHeight: 1.15, marginBottom: 14, letterSpacing: '-0.025em', color: 'var(--ink-0)' }}>
                {pData.hero?.h1 || 'Join VisvasaHome. Earn up to ₹55,000 a month.'}
              </h1>

              <p style={{ fontSize: 'clamp(0.88rem,1.5vw,1rem)', color: 'var(--ink-4)', marginBottom: 22, lineHeight: 1.6, maxWidth: 460 }}>
                {pData.hero?.subhead || 'Professional training. Timely payouts. Insurance coverage. Join 10,000+ VisvasaHome Pros across India.'}
              </p>

              {/* Stats */}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {(pData.hero?.trust_markers?.items || [
                  { value: '10,000+', label: 'Partners across India' },
                  { value: '15', label: 'Cities live today' },
                  { value: '4.9 ★', label: 'Play Store rating' },
                ]).map(stat => (
                  <div key={stat.label} style={S.statPill}>
                    <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--ink-0)' }}>{stat.value}</span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--ink-4)', fontWeight: 500 }}>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — form */}
            <div style={{ flex: '1 1 min(100%, 380px)' }}>
              <div style={S.formCard}>

                {isSubmitted ? (
                  <div style={{ textAlign: 'center', padding: '20px 0' }}>
                    <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#C7CDFC', color: '#0E1DC7', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--ink-0)', marginBottom: 8, letterSpacing: '-0.02em' }}>
                      {(formText.success_title || 'Got it, {name}.').replace('{name}', name)}
                    </h3>
                    <p style={{ color: 'var(--ink-4)', fontSize: '0.88rem', lineHeight: 1.55, marginBottom: 20 }}>
                      {(formText.success_body || 'A VisvasaHome representative from {city} will call you at +91 {phone} within 24 hours.')
                        .replace('{city}', `${locality}, Jaipur`)
                        .replace('{phone}', phone)}
                    </p>
                    <button
                      onClick={() => { setIsSubmitted(false); setName(''); setPhone(''); setLocality(''); }}
                      style={{ ...S.btnPrimary(false), width: 'auto', padding: '10px 24px' }}
                    >
                      {uiText.anotherBtn}
                    </button>
                  </div>
                ) : (
                  <>
                    <div style={{ marginBottom: 16 }}>
                      <p style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--primary)', marginBottom: 3 }}>
                        {uiText.freeTag}
                      </p>
                      <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--ink-0)', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
                        {formText.submit || uiText.applyHeading}
                      </h2>
                    </div>

                    <form onSubmit={handleSubmit} noValidate>
                      {error && (
                        <div style={{ padding: '10px 14px', background: '#FEF2F2', border: '1px solid #FECACA', color: '#DC2626', borderRadius: 8, fontSize: '0.83rem', marginBottom: 14, fontWeight: 500 }}>
                          {error}
                        </div>
                      )}

                      {/* Name */}
                      <div style={{ marginBottom: 12 }}>
                        <label htmlFor="partner-name" style={S.label}>
                          {formText.name_label || 'Full Name'} <span style={{ color: '#EF4444' }}>*</span>
                        </label>
                        <input
                          id="partner-name"
                          type="text"
                          placeholder={formText.name_placeholder || 'Enter your full name'}
                          value={name}
                          onChange={e => setName(e.target.value)}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          required
                          style={{ ...S.input, ...focusStyle('name') }}
                        />
                      </div>

                      {/* Phone */}
                      <div style={{ marginBottom: 12 }}>
                        <label htmlFor="partner-phone" style={S.label}>
                          {formText.mobile_label || 'Mobile Number'} <span style={{ color: '#EF4444' }}>*</span>
                        </label>
                        <div style={{ display: 'flex', borderRadius: 8, overflow: 'hidden', border: `1.5px solid ${focusedField === 'phone' ? 'var(--primary)' : 'var(--border)'}`, boxShadow: focusedField === 'phone' ? '0 0 0 3px rgba(14, 29, 199,.15)' : 'none', transition: 'border-color .2s, box-shadow .2s', background: 'var(--bg-page)' }}>
                          <span style={{ padding: '10px 12px', fontWeight: 700, color: 'var(--ink-2)', fontSize: '0.88rem', background: 'transparent', borderRight: '1.5px solid var(--border)', display: 'flex', alignItems: 'center', userSelect: 'none' }}>+91</span>
                          <input
                            id="partner-phone"
                            type="tel"
                            placeholder={formText.mobile_placeholder || '10-digit number'}
                            value={phone}
                            maxLength={10}
                            onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                            onFocus={() => setFocusedField('phone')}
                            onBlur={() => setFocusedField(null)}
                            required
                            style={{ flex: 1, padding: '10px 12px', border: 'none', background: 'transparent', color: 'var(--ink-0)', fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none' }}
                          />
                        </div>
                      </div>

                      {/* Gender */}
                      <div style={{ marginBottom: 12 }}>
                        <label style={S.label}>{formText.gender_label || 'Your Gender'} <span style={{ color: '#EF4444' }}>*</span></label>
                        <div style={{ display: 'flex', gap: 8 }}>
                          {[
                            { value: 'Female', label: formText.gender_female || 'Female' },
                            { value: 'Male', label: formText.gender_male || 'Male' },
                            { value: 'Other', label: formText.gender_other || 'Other' },
                          ].map(g => (
                            <label
                              key={g.value}
                              onClick={() => setGender(g.value)}
                              style={{
                                flex: '1 1 70px', padding: '8px 6px', borderRadius: 8,
                                border: `1.5px solid ${gender === g.value ? 'var(--primary)' : 'var(--border)'}`,
                                background: gender === g.value ? 'var(--primary-light)' : 'var(--bg-page)',
                                color: gender === g.value ? 'var(--primary)' : 'var(--ink-2)',
                                textAlign: 'center', fontSize: '0.83rem', fontWeight: 700,
                                cursor: 'pointer', transition: 'all .2s', userSelect: 'none',
                              }}
                            >
                              <input type="radio" name="gender" value={g.value} checked={gender === g.value} onChange={() => setGender(g.value)} style={{ display: 'none' }} />
                              {g.label}
                            </label>
                          ))}
                        </div>
                      </div>

                      {/* Locality */}
                      <div style={{ marginBottom: 20 }}>
                        <label htmlFor="partner-locality" style={S.label}>
                          {uiText.localityLabel} <span style={{ color: '#EF4444' }}>*</span>
                        </label>
                        <select
                          id="partner-locality"
                          value={locality}
                          onChange={e => setLocality(e.target.value)}
                          onFocus={() => setFocusedField('locality')}
                          onBlur={() => setFocusedField(null)}
                          required
                          style={{ ...S.input, ...focusStyle('locality'), appearance: 'auto' }}
                        >
                          <option value="">{uiText.selectLocality}</option>
                          <option value="vaishali">Vaishali Nagar / Chitrakoot</option>
                          <option value="mansarovar">Mansarovar / Gopalpura</option>
                          <option value="malviya">Malviya Nagar / Jagatpura</option>
                          <option value="cscheme">C-Scheme / Civil Lines / Bani Park</option>
                          <option value="vidhyadhar">Vidhyadhar Nagar / Ambabari</option>
                          <option value="rajapark">Raja Park / Tilak Nagar</option>
                          <option value="other-jaipur">Other Jaipur Area</option>
                        </select>
                      </div>

                      <button
                        id="partner-submit-btn"
                        type="submit"
                        disabled={isSubmitting}
                        style={S.btnPrimary(isSubmitting)}
                      >
                        {isSubmitting ? (formText.submitting || 'Submitting…') : (
                          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                            {formText.submit || 'Apply Now'} <ArrowRight size={18} />
                          </span>
                        )}
                      </button>

                      <div style={{ display: 'flex', alignItems: 'center', margin: '14px 0' }}>
                        <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
                        <span style={{ padding: '0 12px', fontSize: '0.75rem', color: 'var(--ink-6)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{uiText.orText}</span>
                        <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
                      </div>

                      <button
                        id="partner-app-download-btn"
                        type="button"
                        onClick={() => window.open('https://play.google.com', '_blank', 'noopener,noreferrer')}
                        style={S.btnDark}
                      >
                        <Play size={18} /> {formText.playstore_cta || 'Download Professional App'}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 5. 3 Steps ────────────────────────────────────────────────── */}
      <section style={{ ...S.section('var(--surface)'), borderTop: '1px solid var(--border)' }}>
        <div style={S.sectionInner}>
          <h2 style={S.sectionTitle}>{pData.how_it_works?.h2 || 'Become a VisvasaHome Pro in 3 easy steps'}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16 }}>
            {(pData.how_it_works?.steps || defaultSteps).map((step, idx) => (
              <div
                key={idx}
                style={S.card}
                onMouseEnter={e => {
                  e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                  e.currentTarget.style.transform = 'none';
                }}
              >
                <div style={S.stepNum}>{idx + 1}</div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 800, marginBottom: 8, color: 'var(--ink-0)', lineHeight: 1.3, letterSpacing: '-0.01em' }}>
                  {step.title}
                </h4>
                <p style={{ color: 'var(--ink-4)', lineHeight: 1.6, fontSize: '0.85rem' }}>
                  {typeof (step.body || step.desc) === 'string' && (step.body || step.desc).includes('<') ? (
                    <span dangerouslySetInnerHTML={{ __html: (step.body || step.desc).replace(/https:\/\visvasahome-partner\.onelink\.me[^\s"']*/g, 'https://play.google.com') }} />
                  ) : (
                    step.body || step.desc
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Benefits Grid ──────────────────────────────────────────── */}
      <section style={{ ...S.section(), borderTop: '1px solid var(--border)' }}>
        <div style={S.sectionInner}>
          <div style={{ textAlign: 'center', marginBottom: 'clamp(20px,3vw,36px)' }}>
            <p style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--primary)', marginBottom: 8 }}>
              {uiText.benefitsTag}
            </p>
            <h2 style={{ ...S.sectionTitle, marginBottom: 0 }}>
              {pData.non_wage_benefits?.h2 || '8 ways VisvasaHome supports you beyond just money'}
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 14 }}>
            {(pData.non_wage_benefits?.items || defaultBenefits).map((b, i) => {
              const Icon = benefitIcons[i % benefitIcons.length];
              return (
                <div
                  key={i}
                  style={S.card}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                    e.currentTarget.style.transform = 'none';
                  }}
                >
                  <div style={S.benefitIcon}>
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 800, marginBottom: 6, color: 'var(--ink-0)', letterSpacing: '-0.01em' }}>
                    {b.title}
                  </h4>
                  <p style={{ color: 'var(--ink-4)', lineHeight: 1.55, fontSize: '0.82rem' }}>{b.body || b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 7. Footer ─────────────────────────────────────────────────── */}
      <footer style={S.footer}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <Link to="/" aria-label="Visvasahome" style={{ display: 'inline-block', marginBottom: 16 }}>
            <img src={logoUrl} alt="VisvasaHome" style={{ height: 32, width: 'auto', display: 'block' }} />
          </Link>

          <p style={{ color: '#666666', marginBottom: 6, fontSize: '0.90rem' }}>
            {uiText.help}
          </p>
          <a
            href="mailto:partners@visvasahome.com"
            style={{ color: '#0E1DC7', fontWeight: 700, fontSize: '0.95rem', marginBottom: 24, display: 'inline-block', textDecoration: 'none' }}
          >
            partners@visvasahome.com
          </a>

          <div style={{ width: '100%', borderTop: '1px solid #E5E7EB', paddingTop: 20, color: '#737373', fontSize: '0.84rem', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '8px 24px' }}>
            <span>© 2026 VisvasaHome Pvt. Ltd.</span>
            <Link to={`/policies?countryId=IND&language=${policyLang}&policyType=partner_terms&userType=partner`} style={{ color: '#545454', fontWeight: 500, textDecoration: 'none' }}>{uiText.terms}</Link>
            <Link to={`/policies?countryId=IND&language=${policyLang}&policyType=privacy_policy&userType=partner`} style={{ color: '#545454', fontWeight: 500, textDecoration: 'none' }}>{uiText.privacy}</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}
