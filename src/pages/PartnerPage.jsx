import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO.jsx';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Heart, GraduationCap, BookOpen, Sun, Landmark,
  Droplets, ShieldCheck, TrendingUp, Play, CheckCircle2,
  ArrowRight, Star, ChevronDown, MapPin, Quote
} from 'lucide-react';
import Api from '../api/apiClient.js';
import founderKunalImg from '../assets/founder_kunal.jpg';
import {
  PartnerHeaderBar,
  PartnerFooter,
} from '../components/PartnerNavFooter.jsx';
import { VALID_PB_LANGS } from '../data/partnerLanguages.js';
import { partnerContentByLang } from '../data/partnerTranslations.js';

const benefitIcons = [
  Heart, GraduationCap, BookOpen, Sun, Landmark,
  Droplets, ShieldCheck, TrendingUp,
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
    title: 'Fill the form above — or download the Pro app',
    body: 'Submit your name, number, and locality — we will call you within 24 hours. Or download the Visvasa Partner app to start straight away.',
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

const partnerLabelsByLang = {
  en: {
    badge: "Jaipur's Most Trusted Service Network",
    freeTag: 'Free • No experience needed',
    applyHeading: 'Apply in 2 minutes',
    benefitsTag: 'Partner Benefits',
    stepsTag: 'Simple 3-Step Process',
    storiesTag: 'Partner Voices',
    faqTag: 'Common Questions',
    anotherBtn: 'Submit Another Application',
    selectLocality: 'Select your Jaipur locality',
    localityLabel: 'Your Jaipur Locality',
    orText: 'or',
    howAnchor: 'How it works',
    benefitsAnchor: 'View 8 benefits',
  },
  hi: {
    badge: 'जयपुर का सबसे भरोसेमंद सर्विस नेटवर्क',
    freeTag: 'निःशुल्क • अनुभव आवश्यक नहीं',
    applyHeading: '2 मिनट में आवेदन करें',
    benefitsTag: 'पार्टनर लाभ',
    stepsTag: 'सरल 3-स्टेप प्रक्रिया',
    storiesTag: 'पार्टनर्स के अनुभव',
    faqTag: 'अक्सर पूछे जाने वाले सवाल',
    anotherBtn: 'एक और आवेदन भेजें',
    selectLocality: 'अपना जयपुर क्षेत्र चुनें',
    localityLabel: 'आपका जयपुर क्षेत्र',
    orText: 'या',
    howAnchor: 'यह कैसे काम करता है',
    benefitsAnchor: '8 मुख्य लाभ देखें',
  },
  kn: {
    badge: 'ಜೈಪುರದ ಅತ್ಯಂತ ವಿಶ್ವಾಸಾರ್ಹ ಸೇವಾ ಜಾಲ',
    freeTag: 'ಉಚಿತ • ಅನುಭವ ಬೇಕಿಲ್ಲ',
    applyHeading: '2 ನಿಮಿಷಗಳಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
    benefitsTag: 'ಪಾಲುದಾರ ಪ್ರಯೋಜನಗಳು',
    stepsTag: 'ಸುಲಭ 3 ಹಂತಗಳು',
    storiesTag: 'ಪಾಲುದಾರರ ಅನುಭವ',
    faqTag: 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು',
    anotherBtn: 'ಮತ್ತೊಂದು ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
    selectLocality: 'ನಿಮ್ಮ ಜೈಪುರ ಪ್ರದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    localityLabel: 'ನಿಮ್ಮ ಜೈಪುರ ಪ್ರದೇಶ',
    orText: 'ಅಥವಾ',
    howAnchor: 'ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
    benefitsAnchor: '8 ಪ್ರಯೋಜನಗಳು',
  },
  mr: {
    badge: 'जयपूरचे सर्वात विश्वासार्ह सर्व्हिस नेटवर्क',
    freeTag: 'मोफत • अनुभवाची गरज नाही',
    applyHeading: '2 मिनिटांत अर्ज करा',
    benefitsTag: 'पार्टनर फायदे',
    stepsTag: 'सोपी 3-स्टेप प्रक्रिया',
    storiesTag: 'पार्टनर अनुभव',
    faqTag: 'नेहमीचे प्रश्न',
    anotherBtn: 'दुसरा अर्ज सबमिट करा',
    selectLocality: 'तुमचा जयपूर परिसर निवडा',
    localityLabel: 'तुमचा जयपूर परिसर',
    orText: 'किंवा',
    howAnchor: 'प्रक्रिया पहा',
    benefitsAnchor: '8 फायदे पहा',
  },
  bn: {
    badge: 'জয়পুরের সবচেয়ে বিশ্বস্ত সার্ভিস নেটওয়ার্ক',
    freeTag: 'ফ্রি • অভিজ্ঞতার প্রয়োজন নেই',
    applyHeading: '২ মিনিটে আবেদন করুন',
    benefitsTag: 'পার্টনার সুবিধা',
    stepsTag: 'সহজ ৩টি ধাপ',
    storiesTag: 'পার্টনারদের কথা',
    faqTag: 'সাধারণ প্রশ্ন',
    anotherBtn: 'আরেকটি আবেদন জমা দিন',
    selectLocality: 'আপনার জয়পুর এলাকা বেছে নিন',
    localityLabel: 'আপনার জয়পুর এলাকা',
    orText: 'অথবা',
    howAnchor: 'কিভাবে কাজ করে',
    benefitsAnchor: '৮টি সুবিধা দেখুন',
  },
  te: {
    badge: 'జైపూర్‌లో అత్యంత నమ్మకమైన సేవా నెట్‌వర్క్',
    freeTag: 'ఉచితం • అనుభవం అవసరం లేదు',
    applyHeading: '2 నిమిషాల్లో దరఖాస్తు చేయండి',
    benefitsTag: 'పార్టనర్ ప్రయోజనాలు',
    stepsTag: 'సులభమైన 3 దశలు',
    storiesTag: 'పార్టనర్ కథనాలు',
    faqTag: 'తరచుగా అడిగే ప్రశ్నలు',
    anotherBtn: 'మరో దరఖాస్తు పంపండి',
    selectLocality: 'మీ జైపూర్ ప్రాంతాన్ని ఎంచుకోండి',
    localityLabel: 'మీ జైపూర్ ప్రాంతం',
    orText: 'లేదా',
    howAnchor: 'ఎలా పనిచేస్తుంది',
    benefitsAnchor: '8 ప్రయోజనాలు చూడండి',
  },
  ta: {
    badge: 'ஜெய்ப்பூரின் நம்பகமான சேவை நெட்வொர்க்',
    freeTag: 'இலவசம் • அனுபவம் தேவையில்லை',
    applyHeading: '2 நிமிடங்களில் விண்ணப்பிக்கவும்',
    benefitsTag: 'பார்ட்னர் நன்மைகள்',
    stepsTag: 'எளிய 3 படிகள்',
    storiesTag: 'பார்ட்னர் அனுபவங்கள்',
    faqTag: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
    anotherBtn: 'மற்றொரு விண்ணப்பம் அனுப்புக',
    selectLocality: 'உங்கள் ஜெய்ப்பூர் பகுதியைத் தேர்ந்தெடுக்கவும்',
    localityLabel: 'உங்கள் ஜெய்ப்பூர் பகுதி',
    orText: 'அல்லது',
    howAnchor: 'எப்படி செயல்படுகிறது',
    benefitsAnchor: '8 நன்மைகள்',
  },
  gu: {
    badge: 'જયપુરનું સૌથી વિશ્વસનીય સર્વિસ નેટવર્ક',
    freeTag: 'મફત • અનુભવની જરૂર નથી',
    applyHeading: '2 મિનિટમાં અરજી કરો',
    benefitsTag: 'પાર્ટનર લાભો',
    stepsTag: 'સરળ 3-સ્ટેપ પ્રક્રિયા',
    storiesTag: 'પાર્ટનર અનુભવો',
    faqTag: 'સામાન્ય પ્રશ્નો',
    anotherBtn: 'બીજી અરજી સબમિટ કરો',
    selectLocality: 'તમારો જયપુર વિસ્તાર પસંદ કરો',
    localityLabel: 'તમારો જયપુર વિસ્તાર',
    orText: 'અથವಾ',
    howAnchor: 'આ કેવી રીતે કામ કરે છે',
    benefitsAnchor: '8 મુખ્ય લાભો',
  },
};

const S = {
  page: {
    backgroundColor: '#F7F7F8',
    minHeight: '100vh',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
    color: '#1B212C',
  },
  statPill: {
    background: '#FFFFFF',
    border: '1px solid #E2E8F0',
    borderRadius: 16,
    padding: '8px 14px',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)',
  },
  formCard: {
    background: '#FFFFFF',
    borderRadius: 20,
    padding: 'clamp(20px, 3vw, 30px)',
    border: '1px solid #E2E8F0',
    boxShadow: '0 20px 44px -12px rgba(15, 23, 42, 0.12), 0 4px 12px -2px rgba(14, 29, 199, 0.06)',
  },
  input: {
    width: '100%',
    padding: '11px 14px',
    borderRadius: 10,
    border: '1.5px solid #E2E8F0',
    background: '#F8FAFC',
    color: '#0F172A',
    fontSize: '0.92rem',
    fontFamily: 'inherit',
    outline: 'none',
    transition: 'border-color .2s, box-shadow .2s, background .2s',
  },
  label: {
    display: 'block',
    fontSize: '0.8rem',
    fontWeight: 700,
    marginBottom: 6,
    color: '#334155',
    letterSpacing: '0.01em',
  },
  btnPrimary: (disabled) => ({
    width: '100%',
    padding: '13px 16px',
    background: disabled ? '#94A3B8' : '#0E1DC7',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: 10,
    fontSize: '0.94rem',
    fontWeight: 700,
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: 'inherit',
    letterSpacing: '0.01em',
    transition: 'background .2s, transform .1s, box-shadow .2s',
    boxShadow: disabled ? 'none' : '0 6px 18px rgba(14, 29, 199, 0.28)',
  }),
  btnDark: {
    width: '100%',
    padding: '12px 16px',
    background: '#1B212C',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: 10,
    fontSize: '0.9rem',
    fontWeight: 700,
    cursor: 'pointer',
    fontFamily: 'inherit',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    transition: 'background .2s',
  },
  card: {
    background: '#FFFFFF',
    border: '1px solid #E2E8F0',
    padding: 'clamp(18px, 2.2vw, 24px)',
    borderRadius: 18,
    boxShadow: '0 2px 10px rgba(15, 23, 42, 0.04)',
    transition: 'box-shadow .22s ease, transform .22s ease',
  },
};

export default function PartnerPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [storedLang, setStoredLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem('visvasa_lang');
      if (saved && VALID_PB_LANGS.includes(saved) && partnerContentByLang[saved]) return saved;
    } catch {
      // Ignore storage access errors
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
  const [faqGroupIdx, setFaqGroupIdx] = useState(0);
  const [openFaqKey, setOpenFaqKey] = useState('0-0');

  const pData = partnerContentByLang[activeLang] || partnerContentByLang.en;
  const formText = pData.hero?.form || partnerContentByLang.en.hero.form;
  const uiText = partnerLabelsByLang[activeLang] || partnerLabelsByLang.en;
  const faqGroups = pData.faq?.groups || partnerContentByLang.en.faq.groups || [];
  const activeFaqGroup = faqGroups[faqGroupIdx] || faqGroups[0];
  const stories = pData.partner_stories?.items || partnerContentByLang.en.partner_stories?.items || [];
  const founderBlock = pData.anjali || partnerContentByLang.en.anjali;
  const trustItems = pData.trust_stats?.items || partnerContentByLang.en.trust_stats.items;
  const footerCta = pData.footer_cta || partnerContentByLang.en.footer_cta;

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
      // Ignore storage access errors
    }
    const next = new URLSearchParams(searchParams);
    next.set('language', langId);
    setSearchParams(next, { replace: true });
  };

  const focusStyle = (field) =>
    focusedField === field
      ? { borderColor: '#0E1DC7', background: '#FFFFFF', boxShadow: '0 0 0 3px rgba(14, 29, 199, 0.14)' }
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
        title="Join as Service Partner | VisvasaHome"
        description="Earn up to ₹55,000/month as a verified VisvasaHome partner in Jaipur. Weekly payouts, flexible hours, accident cover, and guaranteed bookings."
        canonical="/partner"
        keywords="visvasa partner, home service jobs Jaipur, maid jobs Jaipur, electrician jobs Jaipur, AC technician Jaipur"
      />

      {/* ── 1 & 2. Shared Sticky Header + 8-Language Selector ─────────── */}
      <PartnerHeaderBar
        activeRole="pro"
        activeLang={activeLang}
        onLanguageChange={handleLanguageChange}
        proLabel={pData.nav_pill_pro || 'Professional'}
        buddyLabel={pData.nav_pill_buddy || 'Buddy'}
      />

      <main>
        {/* ── 3. Editorial Hero Photo Mosaic ────────────────────────────── */}
        <div style={{ maxWidth: 1200, margin: '20px auto 0', padding: '0 20px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: 8,
            borderRadius: 18,
            overflow: 'hidden',
            boxShadow: '0 10px 28px -8px rgba(15, 23, 42, 0.14)',
          }}>
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1920&q=90"
              alt="Professional cleaner at work"
              style={{ width: '100%', height: 215, objectFit: 'cover', display: 'block' }}
            />
            <img
              className="partner-hero-img-tablet"
              src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1920&q=90"
              alt="Home cooking professional"
              style={{ width: '100%', height: 215, objectFit: 'cover', display: 'block' }}
            />
            <img
              className="partner-hero-img-desktop"
              src="https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=1920&q=90"
              alt="Organising professional"
              style={{ width: '100%', height: 215, objectFit: 'cover', display: 'block' }}
            />
          </div>
        </div>

        {/* ── 4. Split Hero + Application Card ──────────────────────────── */}
        <section style={{ padding: 'clamp(32px, 4.5vw, 56px) 20px' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
              gap: 'clamp(28px, 5vw, 56px)',
              alignItems: 'center',
            }}>
              {/* Left — copy & trust pills */}
              <div>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  background: '#EEF0FF',
                  color: '#0E1DC7',
                  borderRadius: 9999,
                  padding: '6px 14px',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  marginBottom: 16,
                  textTransform: 'uppercase',
                }}>
                  <Star size={12} fill="currentColor" /> {uiText.badge}
                </div>

                <h1 style={{
                  fontSize: 'clamp(1.85rem, 4vw, 2.85rem)',
                  fontWeight: 900,
                  lineHeight: 1.12,
                  marginBottom: 16,
                  letterSpacing: '-0.028em',
                  color: '#1B212C',
                }}>
                  {pData.hero?.h1 || 'Join VisvasaHome. Earn up to ₹55,000 a month.'}
                </h1>

                <p style={{
                  fontSize: 'clamp(0.96rem, 1.6vw, 1.1rem)',
                  color: '#5E6879',
                  marginBottom: 24,
                  lineHeight: 1.65,
                  maxWidth: 500,
                }}>
                  {pData.hero?.subhead}
                </p>

                {/* Trust Stat Pills */}
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 24 }}>
                  {(pData.hero?.trust_markers?.items || [
                    { value: '10,000+', label: 'Partners across India' },
                    { value: '15', label: 'Cities live today' },
                    { value: '4.9 ★', label: 'Play Store rating' },
                  ]).map((stat) => (
                    <div key={stat.label} style={S.statPill}>
                      <span style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0E1DC7' }}>{stat.value}</span>
                      <span style={{ fontSize: '0.76rem', color: '#475569', fontWeight: 600 }}>{stat.label}</span>
                    </div>
                  ))}
                </div>

                {/* Quick Anchor Chips */}
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <a
                    href="#partner-steps"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '8px 14px',
                      borderRadius: 9999,
                      background: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      color: '#334155',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      textDecoration: 'none',
                    }}
                  >
                    {uiText.howAnchor} ↓
                  </a>
                  <a
                    href="#partner-benefits"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '8px 14px',
                      borderRadius: 9999,
                      background: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      color: '#334155',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      textDecoration: 'none',
                    }}
                  >
                    {uiText.benefitsAnchor} ↓
                  </a>
                </div>
              </div>

              {/* Right — elevated application card */}
              <div id="partner-form" style={S.formCard}>
                {isSubmitted ? (
                  <div style={{ padding: '12px 4px' }}>
                    <div style={{ textAlign: 'center', marginBottom: 20 }}>
                      <div style={{
                        width: 56,
                        height: 56,
                        borderRadius: '50%',
                        background: '#EEF0FF',
                        color: '#0E1DC7',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 14px',
                      }}>
                        <CheckCircle2 size={30} />
                      </div>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1B212C', marginBottom: 6 }}>
                        {(formText.success_title || 'Got it, {name}.').replace('{name}', name)}
                      </h3>
                      <p style={{ color: '#5E6879', fontSize: '0.9rem', lineHeight: 1.55 }}>
                        {(formText.success_body || 'A VisvasaHome representative from {city} will call you at +91 {phone} within 24 hours.')
                          .replace('{city}', `${locality}, Jaipur`)
                          .replace('{phone}', phone)}
                      </p>
                    </div>

                    {Array.isArray(formText.success_timeline) && formText.success_timeline.length > 0 && (
                      <div style={{
                        background: '#F8FAFC',
                        border: '1px solid #E2E8F0',
                        borderRadius: 14,
                        padding: 16,
                        marginBottom: 20,
                      }}>
                        <div style={{ fontSize: '0.76rem', fontWeight: 800, color: '#0E1DC7', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
                          {formText.success_timeline_heading || 'What happens next'}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          {formText.success_timeline.map((stepLine, idx) => (
                            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.86rem', color: '#334155', fontWeight: 500 }}>
                              <span style={{
                                width: 22,
                                height: 22,
                                borderRadius: '50%',
                                background: '#0E1DC7',
                                color: '#FFFFFF',
                                fontSize: '0.74rem',
                                fontWeight: 800,
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                              }}>
                                {idx + 1}
                              </span>
                              <span>{stepLine}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => { setIsSubmitted(false); setName(''); setPhone(''); setLocality(''); }}
                      style={S.btnPrimary(false)}
                    >
                      {uiText.anotherBtn}
                    </button>
                  </div>
                ) : (
                  <>
                    <div style={{ marginBottom: 18 }}>
                      <p style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#0E1DC7', marginBottom: 4 }}>
                        {uiText.freeTag}
                      </p>
                      <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#1B212C', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
                        {formText.submit || uiText.applyHeading}
                      </h2>
                    </div>

                    <form onSubmit={handleSubmit} noValidate>
                      {error && (
                        <div style={{ padding: '10px 14px', background: '#FEF2F2', border: '1px solid #FECACA', color: '#DC2626', borderRadius: 10, fontSize: '0.84rem', marginBottom: 14, fontWeight: 500 }}>
                          {error}
                        </div>
                      )}

                      <div style={{ marginBottom: 12 }}>
                        <label htmlFor="partner-name" style={S.label}>
                          {formText.name_label || 'Full Name'} <span style={{ color: '#EF4444' }}>*</span>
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
                          style={{ ...S.input, ...focusStyle('name') }}
                        />
                      </div>

                      <div style={{ marginBottom: 12 }}>
                        <label htmlFor="partner-phone" style={S.label}>
                          {formText.mobile_label || 'Mobile Number'} <span style={{ color: '#EF4444' }}>*</span>
                        </label>
                        <div style={{
                          display: 'flex',
                          borderRadius: 10,
                          overflow: 'hidden',
                          border: `1.5px solid ${focusedField === 'phone' ? '#0E1DC7' : '#E2E8F0'}`,
                          boxShadow: focusedField === 'phone' ? '0 0 0 3px rgba(14, 29, 199, 0.14)' : 'none',
                          background: focusedField === 'phone' ? '#FFFFFF' : '#F8FAFC',
                          transition: 'all .2s',
                        }}>
                          <span style={{ padding: '11px 12px', fontWeight: 700, color: '#334155', fontSize: '0.9rem', borderRight: '1.5px solid #E2E8F0', display: 'flex', alignItems: 'center', userSelect: 'none' }}>+91</span>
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
                            style={{ flex: 1, padding: '11px 12px', border: 'none', background: 'transparent', color: '#0F172A', fontSize: '0.92rem', fontFamily: 'inherit', outline: 'none' }}
                          />
                        </div>
                      </div>

                      <div style={{ marginBottom: 12 }}>
                        <label style={S.label}>
                          {formText.gender_label || 'Your Gender'} <span style={{ color: '#EF4444' }}>*</span>
                        </label>
                        <div style={{ display: 'flex', gap: 8 }}>
                          {[
                            { value: 'Female', label: formText.gender_female || 'Female' },
                            { value: 'Male', label: formText.gender_male || 'Male' },
                            { value: 'Other', label: formText.gender_other || 'Other' },
                          ].map((g) => (
                            <label
                              key={g.value}
                              onClick={() => setGender(g.value)}
                              style={{
                                flex: '1 1 70px',
                                padding: '9px 6px',
                                borderRadius: 10,
                                border: `1.5px solid ${gender === g.value ? '#0E1DC7' : '#E2E8F0'}`,
                                background: gender === g.value ? '#EEF0FF' : '#F8FAFC',
                                color: gender === g.value ? '#0E1DC7' : '#334155',
                                textAlign: 'center',
                                fontSize: '0.84rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                                transition: 'all .18s',
                                userSelect: 'none',
                              }}
                            >
                              <input type="radio" name="gender" value={g.value} checked={gender === g.value} onChange={() => setGender(g.value)} style={{ display: 'none' }} />
                              {g.label}
                            </label>
                          ))}
                        </div>
                      </div>

                      <div style={{ marginBottom: 18 }}>
                        <label htmlFor="partner-locality" style={S.label}>
                          {uiText.localityLabel} <span style={{ color: '#EF4444' }}>*</span>
                        </label>
                        <select
                          id="partner-locality"
                          value={locality}
                          onChange={(e) => setLocality(e.target.value)}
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
                        <div style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
                        <span style={{ padding: '0 12px', fontSize: '0.75rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{uiText.orText}</span>
                        <div style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
                      </div>

                      <button
                        id="partner-app-download-btn"
                        type="button"
                        onClick={() => window.open('https://play.google.com', '_blank', 'noopener,noreferrer')}
                        style={S.btnDark}
                      >
                        <Play size={17} /> {formText.playstore_cta || 'Download Professional App'}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ── 5. 3 Steps Journey ────────────────────────────────────────── */}
        <section id="partner-steps" style={{ padding: 'clamp(48px, 6vw, 76px) 20px', background: '#FFFFFF', borderTop: '1px solid #E5E7EB' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'clamp(24px, 3vw, 40px)' }}>
              <p style={{ fontSize: '0.74rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#0E1DC7', marginBottom: 8 }}>
                {uiText.stepsTag}
              </p>
              <h2 style={{ fontSize: 'clamp(1.45rem, 3vw, 2.1rem)', fontWeight: 900, color: '#1B212C', letterSpacing: '-0.025em', lineHeight: 1.2 }}>
                {pData.how_it_works?.h2 || 'Become a VisvasaHome Pro in 3 easy steps'}
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 18 }}>
              {(pData.how_it_works?.steps || defaultSteps).map((step, idx) => (
                <div
                  key={idx}
                  style={{ ...S.card, background: '#F8FAFC' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 14px 30px -8px rgba(15, 23, 42, 0.1)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 2px 10px rgba(15, 23, 42, 0.04)';
                    e.currentTarget.style.transform = 'none';
                  }}
                >
                  <div style={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    background: '#0E1DC7',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.98rem',
                    fontWeight: 800,
                    marginBottom: 14,
                    boxShadow: '0 4px 12px rgba(14, 29, 199, 0.28)',
                  }}>
                    {idx + 1}
                  </div>
                  <h3 style={{ fontSize: '1.02rem', fontWeight: 800, marginBottom: 8, color: '#1B212C', lineHeight: 1.35 }}>
                    {step.title}
                  </h3>
                  <p style={{ color: '#5E6879', lineHeight: 1.6, fontSize: '0.88rem' }}>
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

        {/* ── 6. 8 Benefits Grid ────────────────────────────────────────── */}
        <section id="partner-benefits" style={{ padding: 'clamp(48px, 6vw, 76px) 20px', background: '#F7F7F8', borderTop: '1px solid #E5E7EB' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'clamp(24px, 3vw, 40px)' }}>
              <p style={{ fontSize: '0.74rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#0E1DC7', marginBottom: 8 }}>
                {uiText.benefitsTag}
              </p>
              <h2 style={{ fontSize: 'clamp(1.45rem, 3vw, 2.1rem)', fontWeight: 900, color: '#1B212C', letterSpacing: '-0.025em', lineHeight: 1.2 }}>
                {pData.non_wage_benefits?.h2 || '8 ways VisvasaHome supports you beyond just money'}
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 245px), 1fr))', gap: 16 }}>
              {(pData.non_wage_benefits?.items || defaultBenefits).map((b, i) => {
                const Icon = benefitIcons[i % benefitIcons.length];
                return (
                  <div
                    key={i}
                    style={S.card}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = '0 12px 28px -8px rgba(15, 23, 42, 0.1)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = '0 2px 10px rgba(15, 23, 42, 0.04)';
                      e.currentTarget.style.transform = 'none';
                    }}
                  >
                    <div style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: '#EEF0FF',
                      color: '#0E1DC7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 14,
                    }}>
                      <Icon size={22} strokeWidth={1.9} />
                    </div>
                    <h3 style={{ fontSize: '0.96rem', fontWeight: 800, marginBottom: 6, color: '#1B212C' }}>
                      {b.title}
                    </h3>
                    <p style={{ color: '#5E6879', lineHeight: 1.6, fontSize: '0.85rem' }}>{b.body || b.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 7. Partner Stories ────────────────────────────────────────── */}
        {stories.length > 0 && (
          <section style={{ padding: 'clamp(48px, 6vw, 76px) 20px', background: '#FFFFFF', borderTop: '1px solid #E5E7EB' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
              <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto clamp(24px, 3vw, 40px)' }}>
                <p style={{ fontSize: '0.74rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#0E1DC7', marginBottom: 8 }}>
                  {uiText.storiesTag}
                </p>
                <h2 style={{ fontSize: 'clamp(1.45rem, 3vw, 2.1rem)', fontWeight: 900, color: '#1B212C', letterSpacing: '-0.025em', marginBottom: 10 }}>
                  {pData.partner_stories?.h2 || 'Hear from our Visvasa Pros'}
                </h2>
                <p style={{ color: '#5E6879', fontSize: '0.96rem', lineHeight: 1.6 }}>
                  {pData.partner_stories?.subhead}
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16 }}>
                {stories.map((story, i) => (
                  <div key={i} style={{ ...S.card, background: '#F8FAFC', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                        <Quote size={20} color="#0E1DC7" />
                        <span style={{ color: '#F59E0B', fontSize: '0.82rem', fontWeight: 700 }}>★★★★★</span>
                      </div>
                      <p style={{ color: '#1E293B', fontSize: '0.92rem', lineHeight: 1.6, fontWeight: 500 }}>
                        &ldquo;{story.quote}&rdquo;
                      </p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: 12, borderTop: '1px solid #E2E8F0' }}>
                      <div style={{
                        width: 36,
                        height: 36,
                        borderRadius: '50%',
                        background: '#0E1DC7',
                        color: '#FFFFFF',
                        fontWeight: 800,
                        fontSize: '0.88rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}>
                        {(story.name || 'P')[0]}
                      </div>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#1B212C' }}>{story.name}</div>
                        <div style={{ fontSize: '0.76rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: 4 }}>
                          <MapPin size={11} /> {story.hub}, {story.city}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── 8. Founder Note ───────────────────────────────────────────── */}
        {founderBlock?.quote && (
          <section style={{ padding: 'clamp(40px, 5vw, 64px) 20px', background: '#F7F7F8', borderTop: '1px solid #E5E7EB' }}>
            <div style={{ maxWidth: 1040, margin: '0 auto' }}>
              <div style={{
                background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
                borderRadius: 24,
                padding: 'clamp(24px, 4vw, 44px)',
                color: '#FFFFFF',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                gap: 'clamp(20px, 4vw, 40px)',
                alignItems: 'center',
                boxShadow: '0 20px 44px -12px rgba(15, 23, 42, 0.35)',
              }}>
                <div>
                  <p style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#93C5FD', marginBottom: 10 }}>
                    {founderBlock.eyebrow}
                  </p>
                  <blockquote style={{ fontSize: 'clamp(1rem, 1.8vw, 1.24rem)', fontWeight: 600, lineHeight: 1.6, color: '#F8FAFC', marginBottom: 18 }}>
                    &ldquo;{founderBlock.quote}&rdquo;
                  </blockquote>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#CBD5E1' }}>
                      {founderBlock.attribution}
                    </span>
                    <Link
                      to="/founder"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '8px 16px',
                        borderRadius: 9999,
                        background: '#0E1DC7',
                        color: '#FFFFFF',
                        fontSize: '0.84rem',
                        fontWeight: 700,
                        textDecoration: 'none',
                      }}
                    >
                      {founderBlock.read_more_cta || 'Read full story'} <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <img
                    src={founderKunalImg}
                    alt={founderBlock.attribution || 'Kunal Mittal, Founder, VisvasaHome'}
                    style={{
                      width: '100%',
                      maxWidth: 240,
                      aspectRatio: '4 / 5',
                      objectFit: 'cover',
                      borderRadius: 18,
                      border: '2px solid rgba(255,255,255,0.16)',
                      boxShadow: '0 14px 32px rgba(0,0,0,0.4)',
                    }}
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── 9. Categorized FAQs ───────────────────────────────────────── */}
        {faqGroups.length > 0 && (
          <section style={{ padding: 'clamp(48px, 6vw, 76px) 20px', background: '#FFFFFF', borderTop: '1px solid #E5E7EB' }}>
            <div style={{ maxWidth: 820, margin: '0 auto' }}>
              <div style={{ textAlign: 'center', marginBottom: 28 }}>
                <p style={{ fontSize: '0.74rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#0E1DC7', marginBottom: 8 }}>
                  {uiText.faqTag}
                </p>
                <h2 style={{ fontSize: 'clamp(1.45rem, 3vw, 2.1rem)', fontWeight: 900, color: '#1B212C', letterSpacing: '-0.025em' }}>
                  {pData.faq?.h2 || 'Frequently asked questions'}
                </h2>
              </div>

              {/* Category Tabs */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
                {faqGroups.map((grp, idx) => {
                  const active = idx === faqGroupIdx;
                  return (
                    <button
                      key={grp.title || idx}
                      type="button"
                      onClick={() => { setFaqGroupIdx(idx); setOpenFaqKey(`${idx}-0`); }}
                      style={{
                        padding: '8px 16px',
                        borderRadius: 9999,
                        border: active ? '1.5px solid #0E1DC7' : '1px solid #E2E8F0',
                        background: active ? '#0E1DC7' : '#F8FAFC',
                        color: active ? '#FFFFFF' : '#334155',
                        fontSize: '0.84rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'all 0.16s ease',
                      }}
                    >
                      {grp.title}
                    </button>
                  );
                })}
              </div>

              {/* Accordion Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {(activeFaqGroup?.items || []).map((item, idx) => {
                  const key = `${faqGroupIdx}-${idx}`;
                  const isOpen = openFaqKey === key;
                  return (
                    <div
                      key={key}
                      style={{
                        background: '#FFFFFF',
                        borderRadius: 16,
                        border: isOpen ? '1.5px solid #0E1DC7' : '1px solid #E2E8F0',
                        boxShadow: isOpen ? '0 8px 22px rgba(14, 29, 199, 0.08)' : '0 1px 4px rgba(15, 23, 42, 0.03)',
                        overflow: 'hidden',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqKey(isOpen ? '' : key)}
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
                        <span style={{ fontWeight: 700, fontSize: '0.96rem', color: '#1B212C' }}>{item.q}</span>
                        <ChevronDown
                          size={19}
                          color={isOpen ? '#0E1DC7' : '#64748B'}
                          style={{
                            transform: isOpen ? 'rotate(180deg)' : 'none',
                            transition: 'transform 0.2s ease',
                            flexShrink: 0,
                          }}
                        />
                      </button>
                      {isOpen && (
                        <div style={{
                          padding: '14px 22px 20px',
                          color: '#475569',
                          fontSize: '0.92rem',
                          lineHeight: 1.65,
                          borderTop: '1px solid #F1F5F9',
                        }}>
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ── 10. Trust Stats + Final CTA Banner ────────────────────────── */}
        <section style={{ padding: 'clamp(48px, 6vw, 72px) 20px', background: '#F7F7F8', borderTop: '1px solid #E5E7EB' }}>
          <div style={{ maxWidth: 1040, margin: '0 auto' }}>
            {/* Stats Row */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
              gap: 16,
              marginBottom: 40,
            }}>
              {trustItems.map((st, idx) => (
                <div key={idx} style={{ ...S.card, textAlign: 'center' }}>
                  <div style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)', fontWeight: 900, color: '#0E1DC7', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                    {st.value}
                  </div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#5E6879', marginTop: 6 }}>
                    {st.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Closing Banner */}
            <div style={{
              background: '#0E1DC7',
              borderRadius: 24,
              padding: 'clamp(28px, 5vw, 48px)',
              textAlign: 'center',
              color: '#FFFFFF',
              boxShadow: '0 20px 44px -12px rgba(14, 29, 199, 0.35)',
            }}>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.3rem)', fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 10 }}>
                {footerCta.h2 || 'Ready to join?'}
              </h2>
              <p style={{ fontSize: '1.02rem', color: 'rgba(255,255,255,0.88)', marginBottom: 26, maxWidth: 520, marginLeft: 'auto', marginRight: 'auto' }}>
                {footerCta.subhead || 'Apply here. We will call you within 24 hours.'}
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
                <a
                  href="#partner-form"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '13px 26px',
                    borderRadius: 9999,
                    background: '#FFFFFF',
                    color: '#0E1DC7',
                    fontWeight: 800,
                    fontSize: '0.94rem',
                    textDecoration: 'none',
                  }}
                >
                  {footerCta.apply_cta || 'Apply here'} <ArrowRight size={17} />
                </a>
                <a
                  href="https://play.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '13px 26px',
                    borderRadius: 9999,
                    background: '#0F172A',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '0.94rem',
                    textDecoration: 'none',
                  }}
                >
                  <Play size={16} /> {footerCta.playstore_cta || 'Download the Professional app'}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── 11. Shared Unified Footer ─────────────────────────────────── */}
      <PartnerFooter activeLang={activeLang} email="partners@visvasahome.com" />
    </div>
  );
}
