import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO.jsx';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Heart, GraduationCap, BookOpen, Sun, Landmark,
  Droplets, ShieldCheck, TrendingUp, Play, CheckCircle2,
  ChevronDown, X, ArrowRight
} from 'lucide-react';
import Api from '../api/apiClient.js';
import logoUrl from '../assets/logo.svg';
import founderKunalImg from '../assets/founder_kunal.jpg';
import { PartnerHeaderBar } from '../components/PartnerNavFooter.jsx';
import { POLICY_SUPPORTED_LANGS, VALID_PB_LANGS } from '../data/partnerLanguages.js';
import { partnerContentByLang } from '../data/partnerTranslations.js';

/* ─── Icons & Constants ─────────────────────────────────────────────────── */

const benefitIcons = [
  Heart, GraduationCap, BookOpen, Sun, Landmark,
  Droplets, ShieldCheck, TrendingUp,
];

const defaultBenefits = [
  { title: 'Health Insurance', body: 'Health coverage up to ₹2 lakh.' },
  { title: 'Partner Scholarships', body: 'Structured support to upskill and grow in your career.' },
  { title: "Children's Scholarships", body: 'Education support for your kids, so school never takes a back seat.' },
  { title: 'Wellness & Life Skills Workshops', body: 'Monthly sessions at your hub on health, money, and everyday life.' },
  { title: 'Government Benefits', body: "We help you enroll in the government schemes you're already entitled to." },
  { title: 'Intimate Hygiene', body: 'Feminine hygiene products stocked at every hub, no questions asked.' },
  { title: 'Safety Support', body: 'SOS button in the app. Your hub manager responds in under 5 minutes.' },
  { title: 'Dedicated Hub Facilities', body: 'Charging spots, clean washrooms, coolers in summer, and an EV to travel to customers.' },
];

const defaultSteps = [
  {
    title: 'Fill the form above — or download the Pro app',
    body: 'Submit your name, number, and city — we call within 24 hours. Or download the Visvasa Partner app to start straight away.',
  },
  {
    title: 'Take the free 3-day training',
    body: 'A short, practical training at your nearest centre. Free of cost. Take home a VisvasaHome uniform when you finish.',
  },
  {
    title: 'Start earning — up to ₹55,000 a month',
    body: 'Pick your hub, pick your shift. Salary lands in your bank every month. Start work the day after training.',
  },
];

const HERO_PHOTOS = [
  { src: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1400&q=90', alt: 'Home cleaning professional at work' },
  { src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=90', alt: 'Home cooking professional in kitchen' },
  { src: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=1400&q=90', alt: 'Wardrobe and home organising professional' },
];

const PRO_STORY_MEDIA = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1400&q=90';

const WORKSHOP_MEDIA = [
  {
    src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=90',
    alt: 'Health and wellness hub workshop',
  },
  {
    src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=90',
    alt: 'Skill and financial literacy session at hub',
  },
];

const workshopCopyByLang = {
  en: {
    h2: 'Workshops every month, from our hubs',
    captions: ['Health & wellness hub workshop', 'Skill & financial literacy training session'],
  },
  hi: {
    h2: 'हमारे हब से हर महीने वर्कशॉप',
    captions: ['स्वास्थ्य एवं वेलनेस हब वर्कशॉप', 'कौशल एवं वित्तीय साक्षरता प्रशिक्षण सत्र'],
  },
  kn: {
    h2: 'ನಮ್ಮ ಹಬ್‌ಗಳಿಂದ ಪ್ರತಿ ತಿಂಗಳು ವರ್ಕ್‌ಶಾಪ್‌ಗಳು',
    captions: ['ಆರೋಗ್ಯ ಮತ್ತು ಕ್ಷೇಮ ಹಬ್ ಕಾರ್ಯಾಗಾರ', 'ಕೌಶಲ್ಯ ಮತ್ತು ಹಣಕಾಸು ತರಬೇತಿ ಅವಧಿ'],
  },
  mr: {
    h2: 'आमच्या हबमधून दरमहा कार्यशाळा',
    captions: ['आरोग्य आणि वेलनेस हब कार्यशाळा', 'कौशल्य आणि आर्थिक साक्षरता सत्र'],
  },
  bn: {
    h2: 'আমাদের হাব থেকে প্রতি মাসে ওয়ার্কশপ',
    captions: ['স্বাস্থ্য ও ওয়েলনেস হাব ওয়ার্কশপ', 'দক্ষতা ও আর্থিক সাক্ষরতা প্রশিক্ষণ সেশন'],
  },
  te: {
    h2: 'మా హబ్‌ల నుండి ప్రతి నెలా వర్క్‌షాప్‌లు',
    captions: ['ఆరోగ్యం మరియు సంక్షేమ హబ్ వర్క్‌షాప్', 'నైపుణ్య మరియు ఆర్థిక అక్షరాస్యత సెషన్'],
  },
  ta: {
    h2: 'எங்கள் ஹப்களிலிருந்து மாதந்தோறும் பயிலரங்குகள்',
    captions: ['சுகாதாரம் மற்றும் நல்வாழ்வு பயிலரங்கு', 'திறன் மற்றும் நிதி மேலாண்மை பயிற்சி'],
  },
  gu: {
    h2: 'અમારા હબમાંથી દર મહિને વર્કશોપ',
    captions: ['આરોગ્ય અને વેલનેસ હબ વર્કશોપ', 'કૌશલ્ય અને નાણાકીય સાક્ષરતા સત્ર'],
  },
};

const partnerFooterLabels = {
  en: { help: 'Have questions? Reach out to our partner support team.', terms: 'Partner Terms', privacy: 'Privacy Policy', anotherBtn: 'Submit Another Application', selectLocality: 'Select your Jaipur locality', localityLabel: 'Your city', orText: 'or' },
  hi: { help: 'कोई सवाल है? हमारी पार्टनर सपोर्ट टीम से संपर्क करें।', terms: 'पार्टनर शर्तें', privacy: 'गोपनीयता नीति', anotherBtn: 'एक और आवेदन भेजें', selectLocality: 'अपना जयपुर क्षेत्र चुनें', localityLabel: 'आपका शहर', orText: 'या' },
  kn: { help: 'ಪ್ರಶ್ನೆಗಳಿವೆಯೇ? ನಮ್ಮ ಪಾಲುದಾರ ಬೆಂಬಲ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ.', terms: 'ಪಾಲುದಾರ ನಿಯಮಗಳು', privacy: 'ಗೌಪ್ಯತಾ ನೀತಿ', anotherBtn: 'ಮತ್ತೊಂದು ಅರ್ಜಿ ಸಲ್ಲಿಸಿ', selectLocality: 'ನಿಮ್ಮ ಜೈಪುರ ಪ್ರದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ', localityLabel: 'ನಿಮ್ಮ ನಗರ', orText: 'ಅಥವಾ' },
  mr: { help: 'काही प्रश्न आहेत? आमच्या पार्टनर सपोर्ट टीमशी संपर्क साधा.', terms: 'पार्टनर अटी', privacy: 'गोपनीयता धोरण', anotherBtn: 'दुसरा अर्ज सबमिट करा', selectLocality: 'तुमचा जयपूर परिसर निवडा', localityLabel: 'तुमचे शहर', orText: 'किंवा' },
  bn: { help: 'কোনো প্রশ্ন আছে? আমাদের পার্টনার সাপোর্ট টিমের সাথে যোগাযোগ করুন।', terms: 'পার্টনার শর্তাবলী', privacy: 'গোপনীয়তা নীতি', anotherBtn: 'আরেকটি আবেদন জমা দিন', selectLocality: 'আপনার জয়পুর এলাকা বেছে নিন', localityLabel: 'আপনার শহর', orText: 'অথবা' },
  te: { help: 'సందేహాలు ఉన్నాయా? మా పార్టనర్ సపోర్ట్ టీమ్‌ను సంప్రదించండి.', terms: 'భాగస్వామి నిబంధనలు', privacy: 'గోప్యతా విధానం', anotherBtn: 'మరో దరఖాస్తు పంపండి', selectLocality: 'మీ జైಪూర్ ప్రాంతాన్ని ఎంచుకోండి', localityLabel: 'మీ నగరం', orText: 'లేదా' },
  ta: { help: 'கேள்விகள் உள்ளனவா? எங்கள் பார்ட்னர் ஆதரவு குழுவைத் தொடர்பு கொள்ளவும்.', terms: 'பார்ட்னர் விதிமுறைகள்', privacy: 'தனியுரிமைக் கொள்கை', anotherBtn: 'மற்றொரு விண்ணப்பம் அனுப்புக', selectLocality: 'உங்கள் ஜெய்ப்பூர் பகுதியைத் தேர்ந்தெடுக்கவும்', localityLabel: 'உங்கள் நகரம்', orText: 'அல்லது' },
  gu: { help: 'કોઈ પ્રશ્ન છે? અમારી પાર્ટનર સપોર્ટ ટીમનો સંપર્ક કરો.', terms: 'પાર્ટનર શરતો', privacy: 'ગોપનીયતા નીતિ', anotherBtn: 'બીજી અરજી સબમિટ કરો', selectLocality: 'તમારો જયપુર વિસ્તાર પસંદ કરો', localityLabel: 'તમારું શહેર', orText: 'અથವಾ' },
};

function PlayStoreTriangle() {
  return (
    <svg width="15" height="17" viewBox="0 0 512 512" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path d="M37.8 6.6C25.9 13.3 18.5 26.6 18.5 41.3V470.7c0 14.7 7.4 28 19.3 34.7L290 256 37.8 6.6z" fill="#2196F3" />
      <path d="M379.1 166.4 290 256l89.1 89.6 109.3-60.8c17.7-9.8 17.7-35.1 0-45L379.1 166.4z" fill="#0E1DC7" />
      <path d="M379.1 166.4 290 256 37.8 6.6c3.6-2.1 7.7-3.3 12-3.5 7.7-0.4 15.6 1.7 22.3 5.7l307.0 157.6z" fill="#E53935" />
      <path d="M290 256 37.8 505.4c3.6 2.1 7.7 3.3 12 3.5 7.7 0.4 15.6-1.7 22.3-5.7l307.0-157.6L290 256z" fill="#FFC107" />
    </svg>
  );
}

export default function PartnerPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [storedLang, setStoredLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem('visvasa_lang');
      if (saved && VALID_PB_LANGS.includes(saved) && partnerContentByLang[saved]) return saved;
    } catch {
      // Ignore storage access failures
    }
    return 'en';
  });

  const paramLang = searchParams.get('language');
  const activeLang = (paramLang && VALID_PB_LANGS.includes(paramLang) && partnerContentByLang[paramLang])
    ? paramLang
    : storedLang;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('Female');
  const [locality, setLocality] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [focusedField, setFocusedField] = useState(null);
  const [openFaqKey, setOpenFaqKey] = useState(null);
  const [mediaModal, setMediaModal] = useState(null); // { title, body, items } | null

  const pData = partnerContentByLang[activeLang] || partnerContentByLang.en;
  const formText = pData.hero?.form || partnerContentByLang.en.hero.form;
  const uiText = partnerFooterLabels[activeLang] || partnerFooterLabels.en;
  const workshopUi = workshopCopyByLang[activeLang] || workshopCopyByLang.en;
  const stories = pData.partner_stories?.items || partnerContentByLang.en.partner_stories.items;
  const faqGroups = pData.faq?.groups || partnerContentByLang.en.faq.groups;
  const founderBlock = pData.anjali || partnerContentByLang.en.anjali;
  const trustItems = pData.trust_stats?.items || partnerContentByLang.en.trust_stats.items;
  const footerCta = pData.footer_cta || partnerContentByLang.en.footer_cta;
  const policyLang = POLICY_SUPPORTED_LANGS.includes(activeLang) ? activeLang : 'en';

  useEffect(() => {
    document.documentElement.lang = activeLang;
    return () => {
      document.documentElement.lang = 'en';
    };
  }, [activeLang]);

  const handleLanguageChange = (langId) => {
    setStoredLang(langId);
    try {
      window.localStorage.setItem('visvasa_lang', langId);
    } catch {
      // Ignore storage access failures
    }
    const next = new URLSearchParams(searchParams);
    next.set('language', langId);
    setSearchParams(next, { replace: true });
  };

  const focusStyle = (field) =>
    focusedField === field
      ? { borderColor: '#0E1DC7', boxShadow: '0 0 0 3px rgba(14, 29, 199, 0.14)', background: '#FFFFFF' }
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

  const inputStyle = {
    width: '100%',
    padding: '9px 12px',
    borderRadius: 8,
    border: '1px solid #E2E8F0',
    background: '#FFFFFF',
    color: '#111827',
    fontSize: '0.84rem',
    fontFamily: 'inherit',
    outline: 'none',
    transition: 'border-color .18s, box-shadow .18s',
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.72rem',
    fontWeight: 700,
    marginBottom: 5,
    color: '#374151',
  };

  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      minHeight: '100vh',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
      color: '#111827',
    }}>
      <SEO
        title="Join as Service Partner | VisvasaHome"
        description="Earn up to ₹55,000/month as a verified VisvasaHome partner in Jaipur. Timely payouts, free 3-day training, health insurance, and flexible shifts."
        canonical="/partner"
        keywords="visvasa partner, home service jobs Jaipur, maid jobs Jaipur, electrician jobs Jaipur, AC technician Jaipur"
      />

      {/* ── 1 & 2. Shared Sticky Header + 8-Language Selector ──────────── */}
      <PartnerHeaderBar
        activeRole="pro"
        activeLang={activeLang}
        onLanguageChange={handleLanguageChange}
        proLabel={pData.nav_pill_pro || 'Professional'}
        buddyLabel={pData.nav_pill_buddy || 'Buddy'}
      />

      <main>
        {/* ── 3. Top Photo Strip + Split Hero + Compact Form Card ───────── */}
        <section style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #F7F9FC 65%, #F4F6FB 100%)',
          padding: '20px 20px clamp(44px, 6vw, 68px)',
        }}>
          {/* Top 3-Photo Banner */}
          <div style={{ maxWidth: 820, margin: '0 auto 32px' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
              gap: 0,
              borderRadius: 12,
              overflow: 'hidden',
              boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)',
            }}>
              <img src={HERO_PHOTOS[0].src} alt={HERO_PHOTOS[0].alt} style={{ width: '100%', height: 185, objectFit: 'cover', display: 'block' }} />
              <img className="partner-hero-img-tablet" src={HERO_PHOTOS[1].src} alt={HERO_PHOTOS[1].alt} style={{ width: '100%', height: 185, objectFit: 'cover', display: 'block' }} />
              <img className="partner-hero-img-desktop" src={HERO_PHOTOS[2].src} alt={HERO_PHOTOS[2].alt} style={{ width: '100%', height: 185, objectFit: 'cover', display: 'block' }} />
            </div>
          </div>

          {/* 2-Column Split Hero */}
          <div style={{
            maxWidth: 820,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
            gap: 'clamp(28px, 4vw, 48px)',
            alignItems: 'start',
          }}>
            {/* Left Copy + Trust Markers */}
            <div style={{ paddingTop: 6 }}>
              <h1 style={{
                fontSize: 'clamp(1.95rem, 3.8vw, 2.7rem)',
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: '-0.028em',
                color: '#111827',
                marginBottom: 14,
              }}>
                {pData.hero?.h1 || 'Join VisvasaHome. Earn up to ₹55,000 a month.'}
              </h1>

              <p style={{
                fontSize: '0.9rem',
                color: '#4B5563',
                lineHeight: 1.58,
                marginBottom: 22,
                maxWidth: 400,
              }}>
                {pData.hero?.subhead}
              </p>

              {/* Lightweight Horizontal Trust Stat Pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
                {(pData.hero?.trust_markers?.items || [
                  { value: '10,000+', label: 'Partners across India' },
                  { value: '15', label: 'Cities live today' },
                  { value: '4.9 ★', label: 'Play Store rating' },
                ]).map((stat) => (
                  <div
                    key={stat.label}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      background: '#FFFFFF',
                      border: '1px solid #E5E7EB',
                      borderRadius: 10,
                      padding: '6px 10px',
                    }}
                  >
                    <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0E1DC7' }}>{stat.value}</span>
                    <span style={{ fontSize: '0.72rem', color: '#4B5563', fontWeight: 500 }}>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Clean Compact Application Form Card */}
            <div
              id="partner-form"
              style={{
                background: '#FFFFFF',
                borderRadius: 14,
                padding: '20px 22px',
                border: '1px solid #EAECEF',
                boxShadow: '0 10px 28px -8px rgba(15, 23, 42, 0.08)',
              }}
            >
              {isSubmitted ? (
                <div style={{ textAlign: 'center', padding: '12px 0' }}>
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    background: '#EEF0FF',
                    color: '#0E1DC7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 12px',
                  }}>
                    <CheckCircle2 size={26} />
                  </div>
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#111827', marginBottom: 6 }}>
                    {(formText.success_title || 'Got it, {name}.').replace('{name}', name)}
                  </h3>
                  <p style={{ color: '#4B5563', fontSize: '0.84rem', lineHeight: 1.5, marginBottom: 14 }}>
                    {(formText.success_body || 'A VisvasaHome representative from {city} will call you within 24 hours.')
                      .replace('{city}', `${locality}, Jaipur`)
                      .replace('{phone}', phone)}
                  </p>

                  {Array.isArray(formText.success_timeline) && formText.success_timeline.length > 0 && (
                    <div style={{ textAlign: 'left', background: '#F8FAFC', borderRadius: 10, padding: 12, marginBottom: 14 }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#0E1DC7', textTransform: 'uppercase', marginBottom: 8 }}>
                        {formText.success_timeline_heading || 'What happens next'}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        {formText.success_timeline.map((t, i) => (
                          <div key={i} style={{ fontSize: '0.78rem', color: '#374151', display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ fontWeight: 800, color: '#0E1DC7' }}>{i + 1}.</span>
                            <span>{t}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => { setIsSubmitted(false); setName(''); setPhone(''); setLocality(''); }}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: 8,
                      background: '#0E1DC7',
                      color: '#FFFFFF',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    {uiText.anotherBtn}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {error && (
                    <div style={{
                      padding: '8px 12px',
                      background: '#FEF2F2',
                      border: '1px solid #FECACA',
                      color: '#DC2626',
                      borderRadius: 8,
                      fontSize: '0.78rem',
                      marginBottom: 12,
                      fontWeight: 500,
                    }}>
                      {error}
                    </div>
                  )}

                  {/* Name */}
                  <div style={{ marginBottom: 10 }}>
                    <label htmlFor="partner-name" style={labelStyle}>
                      {formText.name_label || 'Your name'} <span style={{ color: '#EF4444' }}>*</span>
                    </label>
                    <input
                      id="partner-name"
                      type="text"
                      placeholder={formText.name_placeholder || 'Enter your full name'}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      required
                      style={{ ...inputStyle, ...focusStyle('name') }}
                    />
                  </div>

                  {/* Mobile */}
                  <div style={{ marginBottom: 10 }}>
                    <label htmlFor="partner-phone" style={labelStyle}>
                      {formText.mobile_label || 'Mobile number'} <span style={{ color: '#EF4444' }}>*</span>
                    </label>
                    <div style={{
                      display: 'flex',
                      borderRadius: 8,
                      overflow: 'hidden',
                      border: `1px solid ${focusedField === 'phone' ? '#0E1DC7' : '#E2E8F0'}`,
                      boxShadow: focusedField === 'phone' ? '0 0 0 3px rgba(14, 29, 199, 0.14)' : 'none',
                      background: '#FFFFFF',
                    }}>
                      <span style={{
                        padding: '9px 10px',
                        fontWeight: 700,
                        color: '#4B5563',
                        fontSize: '0.82rem',
                        borderRight: '1px solid #E2E8F0',
                        display: 'flex',
                        alignItems: 'center',
                      }}>+91</span>
                      <input
                        id="partner-phone"
                        type="tel"
                        placeholder={formText.mobile_placeholder || '10-digit number'}
                        value={phone}
                        maxLength={10}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                        onFocus={() => setFocusedField('phone')}
                        onBlur={() => setFocusedField(null)}
                        required
                        style={{
                          flex: 1,
                          padding: '9px 10px',
                          border: 'none',
                          background: 'transparent',
                          color: '#111827',
                          fontSize: '0.84rem',
                          fontFamily: 'inherit',
                          outline: 'none',
                        }}
                      />
                    </div>
                  </div>

                  {/* Gender */}
                  <div style={{ marginBottom: 10 }}>
                    <label style={labelStyle}>
                      {formText.gender_label || 'Your gender'} <span style={{ color: '#EF4444' }}>*</span>
                    </label>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {[
                        { value: 'Female', label: formText.gender_female || 'Female' },
                        { value: 'Male', label: formText.gender_male || 'Male' },
                        { value: 'Other', label: formText.gender_other || 'Other' },
                      ].map((g) => (
                        <label
                          key={g.value}
                          onClick={() => setGender(g.value)}
                          style={{
                            flex: 1,
                            padding: '7px 6px',
                            borderRadius: 8,
                            border: `1px solid ${gender === g.value ? '#0E1DC7' : '#E2E8F0'}`,
                            background: gender === g.value ? '#EEF0FF' : '#FFFFFF',
                            color: gender === g.value ? '#0E1DC7' : '#4B5563',
                            textAlign: 'center',
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            userSelect: 'none',
                          }}
                        >
                          <input type="radio" name="gender" value={g.value} checked={gender === g.value} onChange={() => setGender(g.value)} style={{ display: 'none' }} />
                          {g.label}
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* City / Locality */}
                  <div style={{ marginBottom: 14 }}>
                    <label htmlFor="partner-locality" style={labelStyle}>
                      {formText.city_label || uiText.localityLabel} <span style={{ color: '#EF4444' }}>*</span>
                    </label>
                    <select
                      id="partner-locality"
                      value={locality}
                      onChange={(e) => setLocality(e.target.value)}
                      onFocus={() => setFocusedField('locality')}
                      onBlur={() => setFocusedField(null)}
                      required
                      style={{ ...inputStyle, ...focusStyle('locality'), appearance: 'auto' }}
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
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      background: isSubmitting ? '#94A3B8' : '#0E1DC7',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: 9999,
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      cursor: isSubmitting ? 'not-allowed' : 'pointer',
                      fontFamily: 'inherit',
                    }}
                  >
                    {isSubmitting ? (formText.submitting || 'Sending...') : (formText.submit || 'Apply in 2 minutes')}
                  </button>

                  <div style={{ display: 'flex', alignItems: 'center', margin: '10px 0' }}>
                    <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
                    <span style={{ padding: '0 10px', fontSize: '0.7rem', color: '#9CA3AF' }}>{uiText.orText}</span>
                    <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
                  </div>

                  <button
                    id="partner-app-download-btn"
                    type="button"
                    onClick={() => window.open('https://play.google.com', '_blank', 'noopener,noreferrer')}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      background: '#111827',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: 9999,
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                    }}
                  >
                    <PlayStoreTriangle />
                    <span>{formText.playstore_cta || 'Download the Professional app'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* ── 4. Hear from our Visvasa Pros (Video Showcase + 2x2 Quotes) ── */}
        <section style={{
          background: '#F4F6F9',
          padding: 'clamp(44px, 6vw, 68px) 20px',
          borderTop: '1px solid #EAECEF',
        }}>
          <div style={{ maxWidth: 680, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <h2 style={{
                fontSize: 'clamp(1.65rem, 3.2vw, 2.2rem)',
                fontWeight: 900,
                color: '#111827',
                letterSpacing: '-0.025em',
                lineHeight: 1.15,
                maxWidth: 360,
                margin: '0 auto 8px',
              }}>
                {pData.partner_stories?.h2 || 'Hear from our Visvasa Pros'}
              </h2>
              <p style={{ fontSize: '0.86rem', color: '#6B7280' }}>
                {pData.partner_stories?.subhead}
              </p>
            </div>

            {/* Featured 16:9 Showcase Video Card */}
            <button
              type="button"
              onClick={() => setMediaModal({
                title: pData.partner_stories?.h2 || 'Hear from our Visvasa Pros',
                body: pData.partner_stories?.subhead,
                img: PRO_STORY_MEDIA,
                quotes: stories,
              })}
              style={{
                width: '100%',
                aspectRatio: '16 / 9',
                borderRadius: 14,
                overflow: 'hidden',
                position: 'relative',
                padding: 0,
                border: 'none',
                cursor: 'pointer',
                display: 'block',
                marginBottom: 16,
                background: '#111827',
                boxShadow: '0 14px 32px -10px rgba(15, 23, 42, 0.2)',
              }}
            >
              <img
                src={PRO_STORY_MEDIA}
                alt={pData.partner_stories?.h2 || 'Visvasa Pro story showcase'}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 25%', display: 'block' }}
              />
              <span style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(17,24,39,0.55) 0%, rgba(17,24,39,0.12) 60%, rgba(17,24,39,0.08) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <span style={{
                  width: 52,
                  height: 52,
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.96)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#0E1DC7',
                  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.28)',
                }}>
                  <Play size={20} fill="#0E1DC7" style={{ marginLeft: 3 }} />
                </span>
              </span>
            </button>

            {/* 2x2 Compact Testimonial Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: 10,
            }}>
              {stories.map((st, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: 10,
                    border: '1px solid #EAECEF',
                    padding: '13px 14px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                  }}
                >
                  <div style={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    background: '#0E1DC7',
                    color: '#FFFFFF',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: 2,
                  }}>
                    {(st.name || 'P')[0]}
                  </div>
                  <div>
                    <p style={{ fontSize: '0.77rem', color: '#374151', lineHeight: 1.45, marginBottom: 4 }}>
                      &ldquo;{st.quote}&rdquo;
                    </p>
                    <div style={{ fontSize: '0.7rem', color: '#6B7280', fontWeight: 600 }}>
                      {st.name} • {st.hub}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. Become a Visvasa Pro in 3 easy steps ────────────────────── */}
        <section style={{
          background: '#FFFFFF',
          padding: 'clamp(44px, 6vw, 68px) 20px',
        }}>
          <div style={{ maxWidth: 820, margin: '0 auto' }}>
            <h2 style={{
              fontSize: 'clamp(1.65rem, 3.2vw, 2.2rem)',
              fontWeight: 900,
              color: '#111827',
              letterSpacing: '-0.025em',
              lineHeight: 1.15,
              textAlign: 'center',
              maxWidth: 480,
              margin: '0 auto 28px',
            }}>
              {pData.how_it_works?.h2 || 'Become a Visvasa Pro in 3 easy steps'}
            </h2>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
              gap: 14,
            }}>
              {(pData.how_it_works?.steps || defaultSteps).map((step, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#F9FAFB',
                    border: '1px solid #EAECEF',
                    borderRadius: 12,
                    padding: '18px 18px 20px',
                  }}
                >
                  <div style={{
                    width: 26,
                    height: 26,
                    borderRadius: '50%',
                    background: '#0E1DC7',
                    color: '#FFFFFF',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 12,
                  }}>
                    {idx + 1}
                  </div>
                  <h3 style={{
                    fontSize: '0.88rem',
                    fontWeight: 800,
                    color: '#111827',
                    lineHeight: 1.35,
                    marginBottom: 6,
                  }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: '0.78rem', color: '#4B5563', lineHeight: 1.55 }}>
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

        {/* ── 6. 8 ways VisvasaHome supports you (4x2 Bento) ───────────── */}
        <section style={{
          background: '#FFFFFF',
          padding: 'clamp(28px, 4vw, 48px) 20px clamp(44px, 6vw, 68px)',
        }}>
          <div style={{ maxWidth: 820, margin: '0 auto' }}>
            <h2 style={{
              fontSize: 'clamp(1.65rem, 3.2vw, 2.2rem)',
              fontWeight: 900,
              color: '#111827',
              letterSpacing: '-0.025em',
              lineHeight: 1.15,
              textAlign: 'center',
              maxWidth: 500,
              margin: '0 auto 28px',
            }}>
              {pData.non_wage_benefits?.h2 || '8 ways VisvasaHome supports you beyond the money'}
            </h2>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 185px), 1fr))',
              gap: 12,
            }}>
              {(pData.non_wage_benefits?.items || defaultBenefits).map((b, i) => {
                const Icon = benefitIcons[i % benefitIcons.length];
                return (
                  <div
                    key={i}
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid #EAECEF',
                      borderRadius: 12,
                      padding: '18px 16px',
                    }}
                  >
                    <div style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      background: '#EEF0FF',
                      color: '#0E1DC7',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 12,
                    }}>
                      <Icon size={17} strokeWidth={2} />
                    </div>
                    <h3 style={{
                      fontSize: '0.86rem',
                      fontWeight: 800,
                      color: '#111827',
                      lineHeight: 1.3,
                      marginBottom: 6,
                    }}>
                      {b.title}
                    </h3>
                    <p style={{ fontSize: '0.76rem', color: '#6B7280', lineHeight: 1.5 }}>
                      {b.body || b.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 7. Workshops every month, from our hubs (2 Stacked Cards) ─── */}
        <section style={{
          background: '#F4F6F9',
          padding: 'clamp(44px, 6vw, 68px) 20px',
          borderTop: '1px solid #EAECEF',
        }}>
          <div style={{ maxWidth: 660, margin: '0 auto' }}>
            <h2 style={{
              fontSize: 'clamp(1.65rem, 3.2vw, 2.2rem)',
              fontWeight: 900,
              color: '#111827',
              letterSpacing: '-0.025em',
              lineHeight: 1.15,
              textAlign: 'center',
              maxWidth: 440,
              margin: '0 auto 28px',
            }}>
              {workshopUi.h2}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              {WORKSHOP_MEDIA.map((item, idx) => (
                <div key={idx} style={{ textAlign: 'center' }}>
                  <button
                    type="button"
                    onClick={() => setMediaModal({
                      title: workshopUi.captions[idx],
                      body: pData.non_wage_benefits?.items?.[3]?.body || 'Monthly hub sessions on health, financial literacy, and practical service excellence.',
                      img: item.src,
                    })}
                    style={{
                      width: '100%',
                      aspectRatio: '16 / 9',
                      borderRadius: 14,
                      overflow: 'hidden',
                      position: 'relative',
                      padding: 0,
                      border: 'none',
                      cursor: 'pointer',
                      display: 'block',
                      marginBottom: 8,
                      background: '#111827',
                      boxShadow: '0 12px 28px -10px rgba(15, 23, 42, 0.18)',
                    }}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <span style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(15, 23, 42, 0.16)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <span style={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        background: 'rgba(255, 255, 255, 0.96)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#0E1DC7',
                        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.25)',
                      }}>
                        <Play size={18} fill="#0E1DC7" style={{ marginLeft: 3 }} />
                      </span>
                    </span>
                  </button>
                  <p style={{ fontSize: '0.76rem', color: '#6B7280', fontWeight: 500 }}>
                    {workshopUi.captions[idx]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 8. Founder Note Split Block (Clean White) ──────────────────── */}
        {founderBlock?.quote && (
          <section style={{
            background: '#FFFFFF',
            padding: 'clamp(44px, 6vw, 68px) 20px',
          }}>
            <div style={{
              maxWidth: 780,
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: 28,
              alignItems: 'center',
            }}>
              <div style={{ borderRadius: 14, overflow: 'hidden', boxShadow: '0 10px 26px rgba(15, 23, 42, 0.1)' }}>
                <img
                  src={founderKunalImg}
                  alt={founderBlock.attribution || 'Kunal Mittal, Founder, VisvasaHome'}
                  style={{ width: '100%', aspectRatio: '16 / 11', objectFit: 'cover', objectPosition: 'center 20%', display: 'block' }}
                />
              </div>

              <div>
                <p style={{
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#6B7280',
                  marginBottom: 8,
                }}>
                  {founderBlock.eyebrow}
                </p>
                <blockquote style={{
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  lineHeight: 1.6,
                  color: '#111827',
                  marginBottom: 12,
                }}>
                  &ldquo;{founderBlock.quote}&rdquo;
                </blockquote>
                <div style={{ fontSize: '0.76rem', color: '#6B7280', marginBottom: 8 }}>
                  {founderBlock.attribution}
                </div>
                <Link
                  to="/founder"
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: '#0E1DC7',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  {founderBlock.read_more_cta || 'Read his full story'} <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* ── 9. Stacked Grouped FAQs (Exact Screenshot Structure) ──────── */}
        {faqGroups.length > 0 && (
          <section style={{
            background: '#FFFFFF',
            padding: 'clamp(36px, 5vw, 60px) 20px',
          }}>
            <div style={{ maxWidth: 560, margin: '0 auto' }}>
              <h2 style={{
                fontSize: 'clamp(1.65rem, 3.2vw, 2.2rem)',
                fontWeight: 900,
                color: '#111827',
                letterSpacing: '-0.025em',
                lineHeight: 1.15,
                textAlign: 'center',
                maxWidth: 340,
                margin: '0 auto 32px',
              }}>
                {pData.faq?.h2 || 'Frequently asked questions'}
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {faqGroups.map((group, gIdx) => (
                  <div key={group.title || gIdx}>
                    <h3 style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: '#6B7280',
                      marginBottom: 8,
                    }}>
                      {group.title}
                    </h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {(group.items || []).map((item, idx) => {
                        const key = `${gIdx}-${idx}`;
                        const isOpen = openFaqKey === key;
                        return (
                          <div
                            key={key}
                            style={{
                              background: '#FFFFFF',
                              borderRadius: 8,
                              border: '1px solid #EAECEF',
                              overflow: 'hidden',
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => setOpenFaqKey(isOpen ? null : key)}
                              style={{
                                width: '100%',
                                padding: '12px 14px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: 12,
                                textAlign: 'left',
                                background: 'transparent',
                                border: 'none',
                                cursor: 'pointer',
                              }}
                            >
                              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#111827' }}>
                                {item.q}
                              </span>
                              <ChevronDown
                                size={15}
                                color="#6B7280"
                                style={{
                                  transform: isOpen ? 'rotate(180deg)' : 'none',
                                  transition: 'transform 0.2s ease',
                                  flexShrink: 0,
                                }}
                              />
                            </button>
                            {isOpen && (
                              <div style={{
                                padding: '10px 14px 14px',
                                fontSize: '0.8rem',
                                color: '#4B5563',
                                lineHeight: 1.6,
                                borderTop: '1px solid #F3F4F6',
                              }}>
                                {item.a}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── 10. Ready to join? Soft Tinted Band ───────────────────────── */}
        <section style={{
          background: '#EEF2FF',
          padding: 'clamp(40px, 5vw, 60px) 20px',
          textAlign: 'center',
        }}>
          <div style={{ maxWidth: 480, margin: '0 auto' }}>
            <h2 style={{
              fontSize: 'clamp(1.65rem, 3.2vw, 2.15rem)',
              fontWeight: 900,
              color: '#111827',
              letterSpacing: '-0.025em',
              marginBottom: 8,
            }}>
              {footerCta.h2 || 'Ready to join?'}
            </h2>
            <p style={{ fontSize: '0.88rem', color: '#4B5563', marginBottom: 20 }}>
              {footerCta.subhead || 'Apply here. We will call you within 24 hours.'}
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
              <a
                href="#partner-form"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '10px 20px',
                  borderRadius: 9999,
                  background: '#0E1DC7',
                  color: '#FFFFFF',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                {footerCta.apply_cta || 'Apply here'}
              </a>
              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  padding: '10px 20px',
                  borderRadius: 9999,
                  background: '#111827',
                  color: '#FFFFFF',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                <PlayStoreTriangle />
                <span>{footerCta.playstore_cta || 'Download the Professional app'}</span>
              </a>
            </div>
          </div>
        </section>

        {/* ── 11. Bottom Logo Row + 3 Big Trust Stats Cards ─────────────── */}
        <section style={{
          background: '#FFFFFF',
          padding: 'clamp(28px, 4vw, 44px) 20px clamp(44px, 6vw, 64px)',
        }}>
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              marginBottom: 20,
            }}>
              <img src={logoUrl} alt="VisvasaHome" style={{ height: 26, width: 'auto', display: 'block' }} />
              <div style={{ display: 'inline-flex', gap: 6 }}>
                <span style={{
                  padding: '4px 12px',
                  borderRadius: 9999,
                  background: '#0E1DC7',
                  color: '#FFFFFF',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                }}>
                  {pData.nav_pill_pro || 'Professional'}
                </span>
                <Link
                  to={`/buddy?language=${activeLang}`}
                  style={{
                    padding: '4px 12px',
                    borderRadius: 9999,
                    background: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    color: '#374151',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  {pData.nav_pill_buddy || 'Buddy'}
                </Link>
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))',
              gap: 12,
            }}>
              {trustItems.map((st, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#F9FAFB',
                    border: '1px solid #EAECEF',
                    borderRadius: 12,
                    padding: '22px 16px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{
                    fontSize: 'clamp(1.6rem, 3vw, 2.05rem)',
                    fontWeight: 900,
                    color: '#111827',
                    letterSpacing: '-0.025em',
                    lineHeight: 1.15,
                  }}>
                    {st.value}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#6B7280', fontWeight: 500, marginTop: 4 }}>
                    {st.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ── 12. Preserved VisvasaHome Footer ─────────────────────────────── */}
      <footer style={{
        background: '#F5F5F5',
        color: '#262626',
        padding: 'clamp(36px, 4vw, 56px) 20px 36px',
        borderTop: '1px solid #E5E7EB',
      }}>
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

      {/* ── Interactive Media / Workshop Showcase Modal ──────────────────── */}
      {mediaModal && (
        <div
          onClick={() => setMediaModal(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            background: 'rgba(15, 23, 42, 0.82)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: 480,
              background: '#FFFFFF',
              borderRadius: 20,
              overflow: 'hidden',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
            }}
          >
            <button
              type="button"
              onClick={() => setMediaModal(null)}
              aria-label="Close modal"
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                zIndex: 10,
                width: 34,
                height: 34,
                borderRadius: '50%',
                background: 'rgba(15, 23, 42, 0.72)',
                color: '#FFFFFF',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>

            <img
              src={mediaModal.img}
              alt={mediaModal.title}
              style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ padding: 20 }}>
              <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#111827', marginBottom: 6 }}>
                {mediaModal.title}
              </h3>
              {mediaModal.body && (
                <p style={{ fontSize: '0.86rem', color: '#4B5563', lineHeight: 1.55, marginBottom: 14 }}>
                  {mediaModal.body}
                </p>
              )}
              {Array.isArray(mediaModal.quotes) && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
                  {mediaModal.quotes.map((q, i) => (
                    <div key={i} style={{ background: '#F8FAFC', borderRadius: 10, padding: '10px 12px', fontSize: '0.8rem', color: '#1F2937' }}>
                      &ldquo;{q.quote}&rdquo; — <strong>{q.name}</strong> ({q.hub})
                    </div>
                  ))}
                </div>
              )}
              <a
                href="#partner-form"
                onClick={() => setMediaModal(null)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  padding: '10px 16px',
                  borderRadius: 9999,
                  background: '#0E1DC7',
                  color: '#FFFFFF',
                  fontSize: '0.86rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                {footerCta.apply_cta || 'Apply here'}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
