import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useSearchParams, useLocation, Link } from 'react-router-dom';
import {
  ChevronDown, ChevronUp, ChevronRight, ChevronLeft,
  Globe, Languages, Check,
  Search, Printer, Copy, ShieldCheck,
  X, List
} from 'lucide-react';
import ProviderTermsContent from './ProviderTermsContent';
import ProviderPrivacyPolicyContent from './ProviderPrivacyPolicyContent';
import SEO from '../components/SEO.jsx';
import { POLICY_UI_BY_LANG, POLICY_SUMMARIES } from '../data/policyTranslations.js';

/* ─────────────────────────────────────────────────────────────
   DATA: COUNTRIES & LANGUAGES
   ───────────────────────────────────────────────────────────── */
const COUNTRIES = [
  { id: 'IND', name: 'INDIA', active: true },
  { id: 'KSA', name: 'KSA', active: false },
  { id: 'SGP', name: 'SINGAPORE', active: false },
  { id: 'UAE', name: 'UAE', active: false },
];

const LANGUAGES = [
  { id: 'en', name: 'English' },
  { id: 'hi', name: 'हिन्दी' },
  { id: 'kn', name: 'ಕನ್ನಡ' },
  { id: 'ta', name: 'தமிழ்' },
  { id: 'te', name: 'తెలుగు' },
  { id: 'bn', name: 'বাংলা' },
  { id: 'ml', name: 'മലയാളം' },
];

/* ─────────────────────────────────────────────────────────────
   SIDEBAR POLICY GROUPS (Customer, Provider, Wall Panels, etc.)
   ───────────────────────────────────────────────────────────── */
const POLICY_GROUPS = [
  {
    group: 'Customer',
    groupKey: 'customer',
    items: [
      { id: 'terms_and_conditions', title: 'Terms And Conditions', userType: 'customer' },
      { id: 'privacy_policy', title: 'Privacy Policy', userType: 'customer' },
    ],
  },
  {
    group: 'Provider',
    groupKey: 'provider',
    items: [
      { id: 'partner_terms', title: 'Terms And Conditions', userType: 'partner' },
      { id: 'privacy_policy', title: 'Privacy Policy', userType: 'partner' },
    ],
  },
  {
    group: 'Wall Panels',
    groupKey: 'wall_panels',
    items: [
      { id: 'wall_panels_terms', title: 'Wall Panels', userType: 'provider' },
    ],
  },
  {
    group: 'Additional Policies',
    groupKey: 'additional',
    items: [
      { id: 'cancellation_policy', title: 'Cancellation & Refund Policy', userType: 'customer' },
      { id: 'safety_guidelines', title: 'Safety & Community Guidelines', userType: 'both' },
      { id: 'photo_credits', title: 'Photo Credits & Attributions', userType: 'both' },
    ],
  },
];

/* ─────────────────────────────────────────────────────────────
   TABLE OF CONTENTS DATA
   ───────────────────────────────────────────────────────────── */
const TOC = {
  terms_and_conditions: [
    { id: '1-services', label: '1. SERVICES' },
    { id: '2-account-creation', label: '2. ACCOUNT CREATION' },
    { id: '3-user-content', label: '3. USER CONTENT' },
    { id: '4-consent-to-use-data', label: '4. CONSENT TO USE DATA' },
    { id: '5-bookings', label: '5. BOOKINGS' },
    { id: '6-pricing-fees-and-payment-terms', label: '6. PRICING, FEES, AND PAYMENT TERMS' },
    { id: '7-customer-conduct', label: '7. CUSTOMER CONDUCT' },
    { id: '8-third-party-services', label: '8. THIRD PARTY SERVICES' },
    { id: '9-your-responsibilities', label: '9. YOUR RESPONSIBILITIES' },
    { id: '10-our-intellectual-property', label: '10. OUR INTELLECTUAL PROPERTY' },
    { id: '11-term-and-termination', label: '11. TERM AND TERMINATION' },
    { id: '12-disclaimers-and-warranties', label: '12. DISCLAIMERS AND WARRANTIES' },
    { id: '13-indemnity', label: '13. INDEMNITY' },
    { id: '14-jurisdiction-governing-laws-and-dispute-resolution', label: '14. JURISDICTION, GOVERNING LAWS, AND DISPUTE RESOLUTION' },
    { id: '15-grievance-redressal', label: '15. GRIEVANCE REDRESSAL' },
    { id: '16-miscellaneous-provisions', label: '16. MISCELLANEOUS PROVISIONS' },
  ],
  privacy_policy: [
    { id: '1-background-and-key-information', label: '1. BACKGROUND AND KEY INFORMATION' },
    { id: '2-personal-data-that-we-collect', label: '2. PERSONAL DATA THAT WE COLLECT' },
    { id: '3-how-do-we-collect-personal-data', label: '3. HOW DO WE COLLECT PERSONAL DATA?' },
    { id: '4-how-do-we-use-your-personal-data', label: '4. HOW DO WE USE YOUR PERSONAL DATA?' },
    { id: '5-cookies', label: '5. COOKIES' },
    { id: '6-disclosures-of-your-personal-data', label: '6. DISCLOSURES OF YOUR PERSONAL DATA' },
    { id: '7-your-rights-in-relation-to-your-personal-data', label: '7. YOUR RIGHTS IN RELATION TO YOUR PERSONAL DATA' },
    { id: '8-deletion-of-account-and-personal-data', label: '8. DELETION OF ACCOUNT AND PERSONAL DATA' },
    { id: '9-transfers-of-your-personal-data', label: '9. TRANSFERS OF YOUR PERSONAL DATA' },
    { id: '10-data-security', label: '10. DATA SECURITY' },
    { id: '11-data-retention', label: '11. DATA RETENTION' },
    { id: '12-business-transitions', label: '12. BUSINESS TRANSITIONS' },
    { id: '13-user-generated-content', label: '13. USER GENERATED CONTENT' },
    { id: '14-updates-to-this-policy', label: '14. UPDATES TO THIS POLICY' },
    { id: '15-grievance-officer', label: '15. GRIEVANCE OFFICER' },
  ],
  provider_privacy_policy: [
    { id: '1-background-and-key-information', label: '1. BACKGROUND AND KEY INFORMATION' },
    { id: '2-personal-data-that-we-collect', label: '2. PERSONAL DATA THAT WE COLLECT' },
    { id: '3-how-do-we-collect-personal-data', label: '3. HOW DO WE COLLECT PERSONAL DATA?' },
    { id: '4-how-do-we-use-your-personal-data', label: '4. HOW DO WE USE YOUR PERSONAL DATA?' },
    { id: '5-cookies', label: '5. COOKIES' },
    { id: '6-disclosures-of-your-personal-data', label: '6. DISCLOSURES OF YOUR PERSONAL DATA' },
    { id: '7-access-and-updating-your-personal-data', label: '7. ACCESS AND UPDATING YOUR PERSONAL DATA' },
    { id: '8-transfers-of-your-personal-data', label: '8. TRANSFERS OF YOUR PERSONAL DATA' },
    { id: '9-data-security', label: '9. DATA SECURITY' },
    { id: '10-your-rights-in-relation-to-your-personal-data', label: '10. YOUR RIGHTS IN RELATION TO YOUR PERSONAL DATA' },
    { id: '11-data-retention', label: '11. DATA RETENTION' },
    { id: '12-deletion-of-account-and-personal-data', label: '12. DELETION OF ACCOUNT AND PERSONAL DATA' },
    { id: '13-business-transitions', label: '13. BUSINESS TRANSITIONS' },
    { id: '14-updates-to-this-policy', label: '14. UPDATES TO THIS POLICY' },
  ],
  partner_terms: [
    { id: '1-services', label: '1. SERVICES' },
    { id: '2-account-creation', label: '2. ACCOUNT CREATION' },
    { id: '3-bookings-and-credits', label: '3. BOOKINGS AND CREDITS' },
    { id: '4-helpers', label: '4. HELPERS' },
    { id: '5-use-of-recommended-products', label: '5. USE OF RECOMMENDED PRODUCTS' },
    { id: '6-pricing-payment-terms-and-taxes', label: '6. PRICING, PAYMENT TERMS, AND TAXES' },
    { id: '7-conduct', label: '7. CONDUCT' },
    { id: '8-user-content', label: '8. USER CONTENT' },
    { id: '9-consent-to-use-data', label: '9. CONSENT TO USE DATA' },
    { id: '10-third-party-services', label: '10. THIRD PARTY SERVICES' },
    { id: '11-your-responsibilities', label: '11. YOUR RESPONSIBILITIES' },
    { id: '12-platform-safety-and-anti-fraud-obligations', label: '12. PLATFORM SAFETY AND ANTI-FRAUD' },
    { id: '13-our-intellectual-property', label: '13. OUR INTELLECTUAL PROPERTY' },
    { id: '14-term-and-termination', label: '14. TERM AND TERMINATION' },
    { id: '15-disclaimers-and-warranties', label: '15. DISCLAIMERS AND WARRANTIES' },
    { id: '16-indemnity', label: '16. INDEMNITY' },
    { id: '17-jurisdiction-governing-laws-and-dispute-resolution', label: '17. JURISDICTION & DISPUTE RESOLUTION' },
    { id: '18-grievance-redressal', label: '18. GRIEVANCE REDRESSAL' },
    { id: '19-miscellaneous-provisions', label: '19. MISCELLANEOUS PROVISIONS' },
    { id: 'annexure-a', label: 'ANNEXURE A - WALL PANEL INSTALLATION' },
    { id: 'annexure-b', label: 'ANNEXURE B - PEST CONTROL' },
    { id: 'annexure-c', label: 'ANNEXURE C - SALON AND SPA' },
  ],
  wall_panels_terms: [
    { id: '1-description-of-services', label: '1. DESCRIPTION OF SERVICES' },
    { id: '2-payment-of-consideration', label: '2. PAYMENT OF CONSIDERATION' },
    { id: '3-relationship-between-the-parties', label: '3. RELATIONSHIP BETWEEN THE PARTIES.' },
    { id: '4-term-and-termination', label: '4. TERM AND TERMINATION.' },
    { id: '5-indemnity', label: '5. INDEMNITY' },
    { id: '6-representations-and-warranties', label: '6. REPRESENTATIONS AND WARRANTIES' },
    { id: '7-general', label: '7. GENERAL' },
  ],
  cancellation_policy: [
    { id: 'canc-1', label: '1. FREE CANCELLATION WINDOW' },
    { id: 'canc-2', label: '2. VISITING / CONVEYANCE FEE' },
    { id: 'canc-3', label: '3. MEDICAL CANCELLATION' },
    { id: 'canc-4', label: '4. 7-DAY WORKMANSHIP COVER' },
    { id: 'canc-5', label: '5. REFUND TIMELINE (5–7 DAYS)' },
    { id: 'canc-6', label: '6. ESCALATION MATRIX' },
  ],
  safety_guidelines: [
    { id: 'safe-1', label: '1. ZERO-TOLERANCE HARASSMENT' },
    { id: 'safe-2', label: '2. BACKGROUND VERIFICATION' },
    { id: 'safe-3', label: '3. CLINICAL SAFETY PROTOCOLS' },
    { id: 'safe-4', label: '4. EMERGENCY & SOS HELPLINE' },
  ],
  photo_credits: [
    { id: 'photo-1', label: '1. PHOTOGRAPHY & IMAGERY' },
    { id: 'photo-2', label: '2. ICONS & GRAPHIC ELEMENTS' },
    { id: 'photo-3', label: '3. OPEN SOURCE LICENSES' },
  ],
};

/* ─────────────────────────────────────────────────────────────
   SHARED TYPOGRAPHY & LAYOUT STYLES
   ───────────────────────────────────────────────────────────── */
const docH1 = {
  fontSize: 'clamp(24px, 2.5vw, 30px)',
  fontWeight: 700,
  color: '#111827',
  letterSpacing: '0.01em',
  textTransform: 'uppercase',
  textAlign: 'center',
  margin: '0 0 10px',
  lineHeight: 1.25,
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
};

const docLastUpdated = {
  textAlign: 'center',
  fontSize: '14px',
  color: '#333333',
  fontStyle: 'normal',
  fontWeight: 500,
  marginBottom: 28,
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
};

const docPreamble = {
  fontSize: '14px',
  lineHeight: 1.68,
  color: '#212121',
  textAlign: 'justify',
  marginBottom: 24,
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
};

const sectionH2 = {
  fontSize: '16px',
  fontWeight: 700,
  color: '#111827',
  textTransform: 'uppercase',
  margin: '36px 0 14px',
  lineHeight: 1.35,
  letterSpacing: '0.01em',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
};

const bodyP = {
  fontSize: '14px',
  lineHeight: 1.68,
  color: '#212121',
  textAlign: 'justify',
  margin: '0 0 16px',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
};

const bodyUL = {
  fontSize: '14px',
  lineHeight: 1.68,
  color: '#212121',
  margin: '8px 0 16px 24px',
  padding: 0,
  textAlign: 'justify',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
};

const sectionGap = { marginBottom: 36 };

/* ─── left sidebar accordion ───────────────── */
function SidebarAccordion({ open, toggle, icon: Icon, label, children }) {
  return (
    <div style={{ borderBottom: '1px solid #ECEFF1', paddingBottom: 10, marginBottom: 10 }}>
      <button
        type="button"
        onClick={toggle}
        style={{
          width: '100%', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', background: 'none', border: 'none',
          cursor: 'pointer', padding: '6px 0', color: '#212121',
          fontSize: '0.85rem', fontWeight: 600,
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon size={16} color="var(--primary)" /> {label}
        </span>
        {open ? <ChevronUp size={14} color="#757575" /> : <ChevronDown size={14} color="#757575" />}
      </button>
      {open && <div style={{ paddingLeft: 4, marginTop: 4 }}>{children}</div>}
    </div>
  );
}

/* ─── TOC right pane item ─────────────────── */
function TocItem({ id, label, active, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      style={{
        display: 'block', width: '100%', textAlign: 'left',
        background: 'none', border: 'none',
        borderLeft: active ? '3px solid var(--primary)' : '3px solid transparent',
        padding: '6px 12px',
        fontSize: '0.74rem',
        fontWeight: active ? 700 : 400,
        color: active ? 'var(--primary)' : '#757575',
        cursor: 'pointer', lineHeight: 1.45,
        transition: 'all 0.12s ease',
        letterSpacing: '0.02em',
        textTransform: 'uppercase',
      }}
      onMouseEnter={e => { if (!active) e.currentTarget.style.color = 'var(--primary)'; }}
      onMouseLeave={e => { if (!active) e.currentTarget.style.color = '#757575'; }}
    >
      {label}
    </button>
  );
}

/* ─────────────────────────────────────────────────────────────
   COMPONENT
   ───────────────────────────────────────────────────────────── */
export default function PoliciesPage() {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  // Deduce policyType from path if not in search params
  const getPolicyTypeFromPath = () => {
    const path = location.pathname.toLowerCase();
    if (path.includes('privacy')) return 'privacy_policy';
    if (path.includes('cancellation')) return 'cancellation_policy';
    if (path.includes('photo-credits')) return 'photo_credits';
    if (path.includes('safety')) return 'safety_guidelines';
    if (path.includes('terms')) return 'terms_and_conditions';
    return 'terms_and_conditions';
  };

  const countryId = searchParams.get('countryId') || 'IND';
  const rawLang = searchParams.get('language');
  const language = LANGUAGES.some(l => l.id === rawLang) ? rawLang : (() => {
    if (rawLang) return 'en';
    try {
      const saved = localStorage.getItem('visvasa_lang');
      if (saved && LANGUAGES.some(l => l.id === saved)) return saved;
    } catch {
      // Ignore storage failures
    }
    return 'en';
  })();
  const pUi = POLICY_UI_BY_LANG[language] || POLICY_UI_BY_LANG.en;
  const category = searchParams.get('category');
  const rawPolicyType = searchParams.get('policyType') || getPolicyTypeFromPath();
  const policyType = (category === 'wall_panels' || rawPolicyType === 'wall_panels_terms') ? 'wall_panels_terms' : rawPolicyType;
  const userType = searchParams.get('userType') || (policyType === 'wall_panels_terms' ? 'provider' : (policyType === 'partner_terms' ? 'partner' : 'customer'));
  const isProvider = userType === 'partner' || userType === 'provider';
  const localizedSummary = POLICY_SUMMARIES[language]?.[policyType] || null;

  useEffect(() => {
    document.documentElement.lang = language;
    return () => {
      document.documentElement.lang = 'en';
    };
  }, [language]);

  const [countriesOpen, setCountriesOpen] = useState(false);
  const [languagesOpen, setLanguagesOpen] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTocId, setActiveTocId] = useState('terms-and-conditions');
  const [searchQuery, setSearchQuery] = useState('');
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const mainContentRef = useRef(null);

  const updateParam = (key, value) => {
    if (key === 'language') {
      try {
        localStorage.setItem('visvasa_lang', value);
      } catch {
        // Ignore storage failures
      }
    }
    const p = new URLSearchParams(searchParams);
    p.set(key, value);
    setSearchParams(p);
  };

  const switchPolicy = (id, ut) => {
    const p = new URLSearchParams(searchParams);
    if (id === 'wall_panels_terms') {
      p.set('category', 'wall_panels');
      p.set('policyType', 'terms_and_conditions');
      p.set('scope', 'category');
      p.set('userType', 'provider');
    } else {
      p.delete('category');
      p.delete('scope');
      p.set('policyType', id);
      if (ut && ut !== 'both') p.set('userType', ut);
    }
    setSearchParams(p);
  };

  const handleCopyLink = () => {
    const url = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        setCopyFeedback(true);
        setTimeout(() => setCopyFeedback(false), 2200);
      }).catch(() => {});
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleRightWheel = (e) => {
    if (mainContentRef.current) {
      mainContentRef.current.scrollTop += e.deltaY;
    }
  };

  const topAnchorId = policyType === 'privacy_policy' ? 'privacy-policy' : 'terms-and-conditions';

  const scrollTo = useCallback((id) => {
    if (id === 'terms-and-conditions' || id === 'privacy-policy') {
      if (mainContentRef.current) {
        mainContentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setActiveTocId(topAnchorId);
      window.history.replaceState(null, '', window.location.pathname + window.location.search + `#${topAnchorId}`);
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;

    if (mainContentRef.current) {
      const mainRect = mainContentRef.current.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      const targetScrollTop = mainContentRef.current.scrollTop + (elRect.top - mainRect.top) - 16;
      mainContentRef.current.scrollTo({ top: targetScrollTop, behavior: 'smooth' });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    setActiveTocId(id);
    window.history.replaceState(null, '', window.location.pathname + window.location.search + `#${id}`);
  }, [topAnchorId]);

  // Scroll to hash or top on load/change
  useEffect(() => {
    if (window.location.hash) {
      const hashId = window.location.hash.replace('#', '');
      const timer = setTimeout(() => {
        scrollTo(hashId);
      }, 150);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      if (mainContentRef.current) {
        mainContentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setActiveTocId(topAnchorId);
    }, 0);
    return () => clearTimeout(timer);
  }, [policyType, language, userType, topAnchorId, isProvider, scrollTo]);

  // Scroll spy for Right TOC on main content container
  useEffect(() => {
    const mainEl = mainContentRef.current;
    if (!mainEl) return;

    const onScroll = () => {
      if (mainEl.scrollTop < 120) {
        setActiveTocId(topAnchorId);
        return;
      }
      const els = mainEl.querySelectorAll('section[data-toc]');
      let cur = topAnchorId;
      const mainTop = mainEl.getBoundingClientRect().top;
      els.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top - mainTop <= 80) {
          cur = el.id;
        }
      });
      if (cur) setActiveTocId(cur);
    };

    mainEl.addEventListener('scroll', onScroll, { passive: true });
    return () => mainEl.removeEventListener('scroll', onScroll);
  }, [policyType, topAnchorId, isProvider]);

  const effectiveTocKey = (policyType === 'privacy_policy' && isProvider)
    ? 'provider_privacy_policy'
    : policyType;
  const filteredTocItems = useMemo(() => {
    const items = TOC[effectiveTocKey] || [];
    if (!searchQuery.trim()) return items;
    const q = searchQuery.toLowerCase();
    return items.filter(item => item.label.toLowerCase().includes(q));
  }, [effectiveTocKey, searchQuery]);

  const isTopActive = activeTocId === topAnchorId || activeTocId === 'terms-and-conditions' || activeTocId === 'privacy-policy' || !activeTocId;

  const titleMap = {
    terms_and_conditions: 'Customer Terms and Conditions',
    privacy_policy: isProvider ? 'Provider Privacy Policy' : 'Customer Privacy Policy',
    partner_terms: 'Provider Terms and Conditions',
    wall_panels_terms: 'Wall Panels Terms',
    cancellation_policy: 'Cancellation & Refund Policy',
    safety_guidelines: 'Safety & Community Guidelines',
    photo_credits: 'Photo Credits & Attributions',
  };
  const activeTitle = titleMap[policyType] || 'Legal Policies';
  const displayTitle = (language !== 'en' && pUi.items?.[policyType]) || activeTitle;

  /* Helper to check if a policy link is currently active */
  const isPolicyActive = (polId, polUserType) => {
    if (polId === 'wall_panels_terms') return policyType === 'wall_panels_terms';
    if (polUserType === 'both') return policyType === polId;
    if (polUserType === 'partner' || polUserType === 'provider') {
      return policyType === polId && isProvider;
    }
    return policyType === polId && userType === polUserType;
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#fff',
      color: '#212121',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }}>
      <SEO
        title={`${activeTitle} | Visvasa Home`}
        description={`Official ${activeTitle} for VisvasaHome Technologies Private Limited in India.`}
        canonical={location.pathname}
      />

      {/* ─── 3-Column layout (starts directly below Header) ──── */}
      <div style={{
        maxWidth: 1400,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: sidebarCollapsed ? '52px 1fr 270px' : '260px 1fr 270px',
        height: 'calc(100vh - var(--header-height, 72px))',
        overflow: 'hidden',
        transition: 'grid-template-columns 0.22s ease',
      }} className="pol-grid">

        {/* ── LEFT sidebar ──────────────────────────────────── */}
        <aside style={{
          background: '#fff',
          borderRight: '1px solid #ECEFF1',
          padding: sidebarCollapsed ? '24px 8px' : '24px 18px 40px',
          height: '100%',
          overflowY: 'auto',
          overflowX: 'hidden',
        }} className="pol-left">

          {/* collapse toggle */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: sidebarCollapsed ? 'center' : 'flex-end',
            marginBottom: 14,
            paddingBottom: 4,
          }}>
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              style={{
                background: 'none', border: 'none',
                padding: '4px', cursor: 'pointer',
                display: 'flex', alignItems: 'center', color: '#757575',
              }}
              title={sidebarCollapsed ? pUi.expandSidebar : pUi.collapseSidebar}
            >
              {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>
          </div>

          {/* expanded sidebar */}
          {!sidebarCollapsed && (
            <>
              {/* Language Selector: Exact 7 languages */}
              <SidebarAccordion open={languagesOpen} toggle={() => setLanguagesOpen(!languagesOpen)} icon={Languages} label={pUi.languageLabel}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {LANGUAGES.map(l => {
                    const active = language === l.id;
                    return (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => updateParam('language', l.id)}
                        style={{
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          width: '100%', textAlign: 'left',
                          background: active ? 'var(--bg-surface)' : 'none',
                          border: 'none', borderRadius: 4,
                          padding: '6px 8px', cursor: 'pointer',
                          fontSize: '0.84rem',
                          color: active ? 'var(--primary)' : '#424242',
                          fontWeight: active ? 700 : 400,
                          transition: 'all 0.12s ease',
                        }}
                      >
                        <span>{l.name}</span>
                        {active && <Check size={14} color="var(--primary)" />}
                      </button>
                    );
                  })}
                </div>
              </SidebarAccordion>

              {/* Grouped Policy Navigation */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 12 }}>
                {POLICY_GROUPS.map(group => (
                  <div key={group.group}>
                    <div style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: '#757575',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      padding: '0 8px',
                      marginBottom: 4,
                    }}>
                      {pUi.groups?.[group.groupKey] || group.group}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      {group.items.map(item => {
                        const active = isPolicyActive(item.id, item.userType);
                        return (
                          <button
                            key={`${group.group}-${item.id}`}
                            type="button"
                            onClick={() => switchPolicy(item.id, item.userType)}
                            style={{
                              display: 'block', width: '100%', textAlign: 'left',
                              background: active ? 'var(--bg-surface)' : 'none',
                              border: 'none',
                              borderLeft: active ? '3px solid var(--primary)' : '3px solid transparent',
                              borderRadius: '0 4px 4px 0',
                              padding: '7px 10px',
                              cursor: 'pointer',
                              fontSize: '0.83rem',
                              fontWeight: active ? 700 : 400,
                              color: active ? 'var(--primary)' : '#424242',
                              lineHeight: 1.35,
                              transition: 'all 0.12s ease',
                            }}
                          >
                            {pUi.items?.[item.id] || item.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Countries Accordion (Secondary) */}
              <div style={{ marginTop: 20 }}>
                <SidebarAccordion open={countriesOpen} toggle={() => setCountriesOpen(!countriesOpen)} icon={Globe} label={pUi.countriesLabel}>
                  {COUNTRIES.map(c => (
                    <button
                      key={c.id}
                      onClick={() => c.active && updateParam('countryId', c.id)}
                      disabled={!c.active}
                      style={{
                        display: 'block', width: '100%', textAlign: 'left',
                        background: 'none', border: 'none',
                        padding: '5px 8px', cursor: c.active ? 'pointer' : 'not-allowed',
                        fontSize: '0.80rem',
                        color: countryId === c.id ? 'var(--primary)' : (c.active ? '#424242' : '#9E9E9E'),
                        fontWeight: countryId === c.id ? 700 : 400,
                        letterSpacing: '0.02em',
                      }}
                    >
                      {c.name}
                    </button>
                  ))}
                </SidebarAccordion>
              </div>
            </>
          )}

          {/* collapsed state */}
          {sidebarCollapsed && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
              <button
                onClick={() => setSidebarCollapsed(false)}
                style={{
                  background: 'none', border: 'none', color: 'var(--primary)',
                  fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', padding: '6px 0'
                }}
              >
                &gt;&gt;
              </button>
            </div>
          )}
        </aside>

        {/* ── MAIN CONTENT (Independent Scroll Container) ──── */}
        <main
          ref={mainContentRef}
          style={{
            background: '#fff',
            padding: '36px 44px 80px',
            minWidth: 0,
            maxWidth: 840,
            margin: '0 auto',
            width: '100%',
            height: '100%',
            overflowY: 'auto',
          }}
          className="pol-main"
        >

          {/* ── Top Breadcrumbs, Quick Switcher & Action Toolbar ── */}
          <div className="pol-header-bar" style={{
            marginBottom: 28,
            paddingBottom: 20,
            borderBottom: '1px solid #ECEFF1',
            display: 'flex',
            flexDirection: 'column',
            gap: 14
          }}>
            {/* Breadcrumb + Verified Status Badges */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              fontSize: '0.82rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#757575', flexWrap: 'wrap' }}>
                <Link to="/" style={{ color: '#616161', textDecoration: 'none', fontWeight: 500 }}>{pUi.home}</Link>
                <ChevronRight size={12} />
                <span style={{ color: '#616161' }}>{pUi.legalPolicies}</span>
                <ChevronRight size={12} />
                <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{displayTitle}</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                  padding: '3px 9px', borderRadius: 6,
                  background: 'rgba(14, 29, 199, 0.08)', color: 'var(--primary)',
                  fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.03em'
                }}>
                  <ShieldCheck size={12} /> {pUi.verifiedLegal}
                </span>
                <span style={{
                  padding: '3px 8px', borderRadius: 6,
                  background: '#F1F5F9', color: '#475569',
                  fontSize: '0.72rem', fontWeight: 600
                }}>
                  IND · Jaipur, RJ
                </span>
              </div>
            </div>

            {/* Mobile Language Selector (visible only on <=768px where left sidebar is collapsed) */}
            <div className="pol-mobile-lang-wrap" style={{
              display: 'none',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              background: '#F8FAFC',
              border: '1px solid #E2E8F0',
              borderRadius: 8,
              padding: '6px 10px',
            }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', fontWeight: 600, color: '#475569' }}>
                <Languages size={14} color="var(--primary)" /> {pUi.languageLabel}
              </span>
              <select
                aria-label={pUi.languageLabel}
                value={language}
                onChange={e => updateParam('language', e.target.value)}
                style={{
                  border: '1px solid #CBD5E1',
                  borderRadius: 6,
                  background: '#FFFFFF',
                  color: '#0F172A',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  padding: '4px 8px',
                  cursor: 'pointer',
                }}
              >
                {LANGUAGES.map(l => (
                  <option key={l.id} value={l.id}>{l.name}</option>
                ))}
              </select>
            </div>

            {/* Mobile horizontal pill navigation */}
            <div className="pol-mobile-tabs" style={{
              display: 'none',
              gap: 8,
              overflowX: 'auto',
              paddingBottom: 6,
              WebkitOverflowScrolling: 'touch',
              scrollbarWidth: 'none'
            }}>
              {[
                { id: 'terms_and_conditions', title: 'Customer Terms', ut: 'customer' },
                { id: 'privacy_policy', title: 'Privacy Policy', ut: 'customer' },
                { id: 'partner_terms', title: 'Provider Terms', ut: 'partner' },
                { id: 'wall_panels_terms', title: 'Wall Panels', ut: 'provider' },
                { id: 'cancellation_policy', title: 'Cancellation', ut: 'customer' },
                { id: 'safety_guidelines', title: 'Safety', ut: 'both' },
                { id: 'photo_credits', title: 'Credits', ut: 'both' }
              ].map(tab => {
                const active = isPolicyActive(tab.id, tab.ut);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => switchPolicy(tab.id, tab.ut)}
                    style={{
                      whiteSpace: 'nowrap',
                      padding: '6px 14px',
                      borderRadius: 999,
                      border: active ? '1.5px solid var(--primary)' : '1px solid #E2E8F0',
                      background: active ? 'var(--primary)' : '#fff',
                      color: active ? '#fff' : '#475569',
                      fontSize: '0.78rem',
                      fontWeight: active ? 700 : 500,
                      cursor: 'pointer',
                      flexShrink: 0
                    }}
                  >
                    {pUi.mobileTabs?.[tab.id] || tab.title}
                  </button>
                );
              })}
            </div>

            {/* Toolbar: Search + Action Buttons */}
            <div className="pol-toolbar" style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              flexWrap: 'wrap'
            }}>
              {/* Search box */}
              <div style={{
                position: 'relative',
                flex: '1 1 240px',
                maxWidth: 400
              }}>
                <Search size={15} color="#94A3B8" style={{
                  position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)'
                }} />
                <input
                  type="text"
                  placeholder={pUi.searchPlaceholder}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 32px 8px 36px',
                    borderRadius: 8,
                    border: '1px solid #E2E8F0',
                    fontSize: '0.82rem',
                    color: '#1E293B',
                    outline: 'none',
                    background: '#F8FAFC',
                    transition: 'all 0.15s ease'
                  }}
                  onFocus={e => {
                    e.currentTarget.style.borderColor = 'var(--primary)';
                    e.currentTarget.style.background = '#fff';
                  }}
                  onBlur={e => {
                    e.currentTarget.style.borderColor = '#E2E8F0';
                    e.currentTarget.style.background = '#F8FAFC';
                  }}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    style={{
                      position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)',
                      background: 'none', border: 'none', cursor: 'pointer', padding: 4,
                      color: '#94A3B8'
                    }}
                    title="Clear search"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {/* Mobile TOC trigger */}
                <button
                  className="pol-mobile-toc-btn"
                  onClick={() => setMobileTocOpen(true)}
                  style={{
                    display: 'none',
                    alignItems: 'center',
                    gap: 6,
                    padding: '7px 12px',
                    borderRadius: 8,
                    border: '1px solid #E2E8F0',
                    background: '#fff',
                    color: '#334155',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  <List size={14} /> {pUi.sections} ({filteredTocItems.length})
                </button>

                {/* Copy Link */}
                <button
                  onClick={handleCopyLink}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '7px 12px',
                    borderRadius: 8,
                    border: '1px solid #E2E8F0',
                    background: copyFeedback ? '#ECFDF5' : '#fff',
                    color: copyFeedback ? '#059669' : '#334155',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                  title={pUi.copyLink}
                >
                  {copyFeedback ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copyFeedback ? pUi.copied : pUi.copyLink}</span>
                </button>

                {/* Print */}
                <button
                  onClick={handlePrint}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '7px 12px',
                    borderRadius: 8,
                    border: '1px solid #E2E8F0',
                    background: '#fff',
                    color: '#334155',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                  title={pUi.print}
                >
                  <Printer size={14} />
                  <span>{pUi.print}</span>
                </button>
              </div>
            </div>

            {/* Search Match Info */}
            {searchQuery.trim() && (
              <div style={{
                background: '#EFF6FF',
                border: '1px solid #BFDBFE',
                borderRadius: 8,
                padding: '8px 14px',
                fontSize: '0.8rem',
                color: '#1E40AF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <span>
                  {pUi.filteringBy} <strong>&ldquo;{searchQuery}&rdquo;</strong> — {filteredTocItems.length} {pUi.matchingFound}
                </span>
                <button
                  onClick={() => setSearchQuery('')}
                  style={{ background: 'none', border: 'none', color: '#1E40AF', fontWeight: 600, cursor: 'pointer', fontSize: '0.78rem' }}
                >
                  {pUi.clearFilter}
                </button>
              </div>
            )}

            {/* Language translation notice + regional executive summary if non-English */}
            {language !== 'en' && (
              <div style={{
                background: '#FEF3C7',
                border: '1px solid #FDE68A',
                borderRadius: 10,
                padding: '14px 16px',
                fontSize: '0.82rem',
                color: '#78350F',
                lineHeight: 1.55
              }}>
                <div style={{ marginBottom: localizedSummary ? 12 : 0 }}>
                  <strong>{pUi.translationTitle}:</strong> {pUi.translationDesc}
                </div>
                {localizedSummary && (
                  <div style={{
                    background: '#FFFBEB',
                    border: '1px solid #FCD34D',
                    borderRadius: 8,
                    padding: '12px 14px',
                  }}>
                    <div style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: '#B45309',
                      marginBottom: 4,
                    }}>
                      {pUi.summaryHeading}
                    </div>
                    <div style={{ fontWeight: 700, color: '#111827', fontSize: '0.92rem', marginBottom: 8 }}>
                      {localizedSummary.title}
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 5, color: '#374151', fontSize: '0.84rem' }}>
                      {localizedSummary.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ═══════════════════════════════════════════════════
              1. CUSTOMER TERMS AND CONDITIONS (EXACT 16 SECTIONS)
          ═══════════════════════════════════════════════════ */}
          {policyType === 'terms_and_conditions' && (
            <div id="terms-and-conditions">
              <div style={{ marginBottom: 28, textAlign: 'center' }}>
                <h1 style={docH1}>TERMS AND CONDITIONS</h1>
                <p style={docLastUpdated}>Last Updated: 23 July, 2026</p>
              </div>

              {/* Preamble */}
              <p style={docPreamble}>
                These terms and conditions (&ldquo;Terms&rdquo;) govern the use of services made available on or through <a href="https://www.visvasahome.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>https://www.visvasahome.com</a> and/or the visvasahome mobile app (collectively, the &ldquo;Platform&rdquo;, and together with the services made available on or through the Platform, the &ldquo;Services&rdquo;). These Terms also include our privacy policy, available at <a href="https://www.visvasahome.com/privacy-policy" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>https://www.visvasahome.com/privacy-policy</a> (&ldquo;Privacy Policy&rdquo;), and any guidelines, additional, or supplemental terms, policies, and disclaimers made available or issued by us from time to time (&ldquo;Supplemental Terms&rdquo;). The Privacy Policy and the Supplemental Terms form an integral part of these Terms. In the event of a conflict between these Terms and the Supplemental Terms with respect to applicable Services, the Supplemental Terms will prevail.
              </p>
              <p style={docPreamble}>
                The Terms constitute a binding and enforceable legal contract between VisvasaHome Technologies Private Limited (CIN: U49219RJ2026PTC118954, a company incorporated under the Companies Act, 2013 on 15 October 2026, having its registered headquarters at 117 Shiv Vihar E, Gandhi Path Road, Lalarpura, Jaipur, Rajasthan - 302021, India, and its affiliates) (&ldquo;VisvasaHome&rdquo;, &ldquo;VH&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;), and you, a user of the Services, or any legal entity that books Pro Services (defined below) on behalf of end-users (&ldquo;you&rdquo; or &ldquo;Customer&rdquo;). By using the Services, you represent and warrant that you have full legal capacity and authority to agree to and bind yourself to these Terms. If you represent any other person, you confirm and represent that you have the necessary power and authority to bind such person to these Terms.
              </p>
              <p style={docPreamble}>
                By using the Services, you agree that you have read, understood, and are bound by, these Terms, as amended from time to time, and that you will comply with the requirements listed here. These Terms expressly supersede any prior written agreements with you. If you do not agree to these Terms, or comply with the requirements listed here, please do not use the Services.
              </p>

              {/* 1. SERVICES */}
              <section id="1-services" data-toc style={sectionGap}>
                <h2 style={sectionH2}>1. SERVICES</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> The Services include the provision of the Platform that enables you to arrange and schedule different home-based services with independent third-party service providers of those services (&ldquo;Service Professionals&rdquo;). As a part of the Services, VH facilitates the transfer of payments to Service Professionals for the services they render to you and collects payments on behalf of such Service Professionals.
                </p>
                <p style={bodyP}>
                  <strong>(b)</strong> The services rendered by Service Professionals are referred to as &ldquo;Pro Services&rdquo;. The term &ldquo;Services&rdquo; does not include the Pro Services. VH does not provide the Pro Services and is not responsible for their provision. Service Professionals are solely liable and responsible for the Pro Services that they offer or otherwise provide through the Platform. VH and its affiliates do not employ Service Professionals, nor are Service Professionals agents, contractors, or partners of VH or its affiliates. Service Professionals do not have the ability to bind or represent VH.
                </p>
                <p style={bodyP}>
                  <strong>(c)</strong> The Platform is for your personal and non-commercial use only, unless otherwise agreed upon on in accordance with the terms of a separate agreement. Please note that the Platform is intended for use only within India. You agree that in the event you avail the Services or Pro Services from a legal jurisdiction other than the territory of India, you will be deemed to have accepted the VH terms and conditions applicable to that jurisdiction.
                </p>
                <p style={bodyP}>
                  <strong>(d)</strong> The Services are made available under various brands owned by or otherwise licensed to VH and its affiliates.
                </p>
                <p style={bodyP}>
                  <strong>(e)</strong> A key part of the Services is VH’s ability to send you text messages, electronic mails, or WhatsApp messages, including in connection with your bookings, your utilisation of the Services, or as a part of its promotional and marketing strategies. While you may opt out of receiving these text messages by contacting VH at <a href="mailto:privacy@visvasahome.com" style={{ color: 'var(--primary)', textDecoration: 'none' }}>privacy@visvasahome.com</a> or through the in-Platform settings, you agree and acknowledge that this may impact VH’s ability to provide the Services (or a part of the Services) to you.
                </p>
                <p style={bodyP}>
                  <strong>(f)</strong> In certain instances, you may be required to furnish identification proof to avail the Services or the Pro Services, and hereby agree to do so. A failure to comply with this request may result in your inability to use the Services or Pro Services.
                </p>
                <p style={bodyP}>
                  <strong>(g) VH Credits:</strong>
                </p>
                <div style={{ paddingLeft: 18 }}>
                  <p style={bodyP}>
                    <strong>(i)</strong> VH may, in its sole discretion, offer promotional codes that may be redeemed for credits, other features or benefits related to the Services, and/or Pro Services, subject to any additional terms that may apply on a promotional code (&ldquo;VH Credits&rdquo;).
                  </p>
                  <p style={bodyP}>
                    <strong>(ii)</strong> You agree that (i) you shall use VH Credits in a lawful manner, and only for the purposes specified by such VH Credits, (ii) you shall not duplicate, sell, or transfer the VH Credits in any manner (including by posting such codes on a public forum) unless you have VH’s express prior consent to do so, (iii) VH Credits may be disabled by VH at any time for any reason without any liability to you, (iv) VH Credits are not valid for cash, and (v) VH Credits may expire prior to your use.
                  </p>
                  <p style={bodyP}>
                    <strong>(iii)</strong> VH may, at its sole discretion, provide only certain users with VH Credits that may result in different amounts charged for the same or similar services obtained by other users.
                  </p>
                  <p style={bodyP}>
                    <strong>(iv)</strong> VH reserves the right to withhold or deduct credits or other features or benefits obtained through the use of VH Credits, by you or any other user, if VH reasonably determines or believes that the use or redemption of the VH Credits was in error, fraudulent, illegal, or in violation of the applicable VH Credit terms or these Terms.
                  </p>
                </div>
              </section>

              {/* 2. ACCOUNT CREATION */}
              <section id="2-account-creation" data-toc style={sectionGap}>
                <h2 style={sectionH2}>2. ACCOUNT CREATION</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> To avail the Services, you will be required to create an account on the Platform (&ldquo;Account&rdquo;). For this Account, you may be required to furnish certain details, including but not limited to your phone number. To create an Account, you must be at least 18 years of age.
                </p>
                <p style={bodyP}>
                  <strong>(b)</strong> You warrant that all information furnished in connection with your Account is and shall remain accurate and true. You agree to promptly update your details on the Platform in the event of any change to or modification of this information.
                </p>
                <p style={bodyP}>
                  <strong>(c)</strong> You are solely responsible for maintaining the security and confidentiality of your Account and agree to immediately notify us of any disclosure or unauthorised use of your Account or any other breach of security with respect to your Account.
                </p>
                <p style={bodyP}>
                  <strong>(d)</strong> You are liable and accountable for all activities that take place through your Account, including activities performed by persons other than you. We shall not be liable for any unauthorised access to your Account.
                </p>
                <p style={bodyP}>
                  <strong>(e)</strong> You agree to receive communications from us regarding (i) requests for payments, (ii) information about us and the Services, (iii) promotional offers and services from us and our third party partners, and (iv) any other matter in relation to the Services.
                </p>
              </section>

              {/* 3. USER CONTENT */}
              <section id="3-user-content" data-toc style={sectionGap}>
                <h2 style={sectionH2}>3. USER CONTENT</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> Our Platform may contain interactive features or services that allow users who have created an account with us to post, upload, publish, display, transmit, or submit comments, reviews, suggestions, feedback, ideas, or other content on or through the Platform (&ldquo;User Content&rdquo;).
                </p>
                <p style={bodyP}>
                  <strong>(b)</strong> As part of the effective provision of the Services and quality control purposes, we may request reviews from you about Service Professionals and you agree and acknowledge that Service Professionals may provide reviews about you to us. You must not knowingly provide false, inaccurate, or misleading information in respect of the reviews. Reviews will be used by us for quality control purposes and to determine whether Customers and Service Professionals are appropriate users of the Platform. If we determine at our sole discretion that you are not an appropriate user, we reserve the right to cancel your registration and remove you from our Platform.
                </p>
                <p style={bodyP}>
                  <strong>(c)</strong> You grant us a non-exclusive, worldwide, perpetual, irrevocable, transferable, sublicensable, and royalty-free licence to (i) use, publish, display, store, host, transfer, process, communicate, distribute, make available, modify, adapt, translate, and create derivative works of, the User Content, for the functioning of, and in connection with, the Services and (ii) use User Content for the limited purposes of advertising and promoting the Services, or furnishing evidence before a court or authority of competent jurisdiction under applicable laws.
                </p>
                <p style={bodyP}>
                  <strong>(d)</strong> In connection with these Terms and the licences granted under this clause, you hereby waive any claims arising out of any moral rights or other similar rights relating to the User Content.
                </p>
                <p style={bodyP}>
                  <strong>(e)</strong> You agree and acknowledge that VH may, without notice to you, remove, or otherwise restrict access to User Content that, in its sole discretion, violates these Terms.
                </p>
              </section>

              {/* 4. CONSENT TO USE DATA */}
              <section id="4-consent-to-use-data" data-toc style={sectionGap}>
                <h2 style={sectionH2}>4. CONSENT TO USE DATA</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> You agree that we may, in accordance with our Privacy Policy, collect and use your personal data. The Privacy Policy is available at <a href="https://www.visvasahome.com/privacy-policy" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>https://www.visvasahome.com/privacy-policy</a> and it explains the categories of personal data that we collect or otherwise process about you and the manner in which we process such data.
                </p>
                <p style={bodyP}>
                  <strong>(b)</strong> In addition to any consent you may provide pursuant to the Privacy Policy, you hereby consent to us sharing your information with our affiliates or other third party service providers. We may use information and data pertaining to your use of the Services for provision of the Services, analytics, trend identification, and purposes of statistics to further enhance the effectiveness and efficiency of our Services, and provision of beneficial schemes, new offers, and for experience enhancement.
                </p>
                <p style={bodyP}>
                  <strong>(c)</strong> Subject to applicable laws, we may be directed by law enforcement agencies or the government and related bodies to disclose data in relation to you in connection with criminal or civil proceedings. You understand and agree that in such instances we shall have the right to share such data with relevant agencies or bodies.
                </p>
              </section>

              {/* 5. BOOKINGS */}
              <section id="5-bookings" data-toc style={sectionGap}>
                <h2 style={sectionH2}>5. BOOKINGS</h2>
                <p style={bodyP}>
                  <strong>(a) Orders:</strong> The Platform permits you to request various Pro Services at a time of your choosing based on available slots. To make a booking, you should follow the instructions on the Platform and provide necessary information. We use reasonable efforts to enable you to find a Service Professional who is able to provide that service at the requested time. If, in the unlikely event we cannot find a Service Professional for the specific timeslot, we will contact you to find an alternative time.
                </p>
                <p style={bodyP}>
                  <strong>(b) Confirmation:</strong> Once you place a request we will provide confirmation of the booking via SMS, email or a push notification. Once your booking has been confirmed, you will be required to make the payment in accordance with these Terms or as indicated on the Platform. Once a Service Professional has been identified for the requested Pro Services, you shall receive confirmation in App or via SMS, email or a push notification.
                </p>
                <p style={bodyP}>
                  <strong>(c) Cancellations:</strong> Bookings that are cancelled before confirmation on the Platform will not be charged. VH’s cancellation policy sets out applicable cancellation fees.
                </p>
                <p style={bodyP}>
                  <strong>(d) Substitution:</strong> In case of the unavailability of, or cancellation by a selected Service Professional, we will offer you a substitute of the Service Professional from among our registered Service Professionals.
                </p>
              </section>

              {/* 6. PRICING, FEES, AND PAYMENT TERMS */}
              <section id="6-pricing-fees-and-payment-terms" data-toc style={sectionGap}>
                <h2 style={sectionH2}>6. PRICING, FEES, AND PAYMENT TERMS</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> VH reserves the right to charge you for the different Services you may avail and/or for any other facilities you may opt for, from time to time, on or via the Platform.
                </p>
                <p style={bodyP}>
                  <strong>(b) Charges and Fees in respect of Pro Services:</strong>
                </p>
                <div style={{ paddingLeft: 18 }}>
                  <p style={bodyP}>
                    <strong>(i)</strong> In respect of Pro Services that you seek to avail through the Platform, you shall be required to pay Service Professionals the amount indicated at the time of booking as well as amounts towards (a) any additional Pro Services you may avail, (b) out of pocket expenses incurred by the Service Professional, and (c) expenses arising out of the purchase of goods required or utilised for the performance of the Pro Service (&ldquo;Charges&rdquo;). In addition to the Charges payable to Service Professionals, VH reserves the right to charge you a convenience fee for facilitating the booking and transferring payments to the Service Professional (this fee is referred to as &ldquo;Fees&rdquo;). You acknowledge that the final bill you receive may include additional charges, including without limitation, a safety fee, warranty fee, insurance fee, or Service Professional welfare fee.
                  </p>
                  <p style={bodyP}>
                    <strong>(ii)</strong> VH shall notify you of the applicable Charges, Fees, and payment methods at the time of booking. Generally, you may make payments for Pro Services through credit cards, debit cards, net banking, wallets, UPI or cash upon completion of the Pro Service. We have the right to modify and otherwise restrict the modes of payment available to you. You acknowledge that certain payment methods such as cash upon completion may not always be available to you as a payment method. For the avoidance of doubt, in the event you pay through the method of ‘cash upon completion’, you acknowledge that you will be required to pay both Charges and Fees to the Service Professional.
                  </p>
                  <p style={bodyP}>
                    <strong>(iii)</strong> The Charges and Fees may be payable at the time of making a booking, or upon the completion of the Pro Service, as specified by VH.
                  </p>
                  <p style={bodyP}>
                    <strong>(iv)</strong> For the avoidance of doubt, please note that the Charges are payable to Service Professionals, and VH acts as a limited collection agent on behalf of such Service Professionals to collect and transfer amounts due to them.
                  </p>
                  <p style={bodyP}>
                    <strong>(v) Taxes:</strong> All Charges and Fees are subject to applicable taxes.
                  </p>
                  <p style={bodyP}>
                    <strong>(vi)</strong> VH reserves the right to reasonably amend the Charges and Fees at any time at its sole discretion. A change in Fees shall not impact any bookings that have been confirmed before the publication of the revised Fees on the Platform.
                  </p>
                  <p style={bodyP}>
                    <strong>(vii)</strong> Charges and Fees that you pay are final and non-refundable, unless otherwise determined by VH or required by the applicable laws. Under certain laws, you may be entitled to a refund or other remedies for a failure in the provision of the Services.
                  </p>
                  <p style={bodyP}>
                    <strong>(viii)</strong> You acknowledge and agree that Charges and Fees applicable in certain geographical areas may increase substantially during times of high demand. VH will use reasonable efforts to inform you of the Charges and Fees that may apply. However, by using the Pro Services or Services, you will be responsible for the Charges and Fees incurred under your Account regardless of your awareness of such Charges or Fees.
                  </p>
                </div>
                <p style={bodyP}>
                  <strong>(c) Payment Processors:</strong> We may use a third-party payment processor (&ldquo;Payment Processor&rdquo;) to bill you through your selected mode of payment. The processing of payments will be subject to the terms and policies of such Payment Processor in addition to these Terms. We shall not be liable for any error of the Payment Processor. In the event of any unsuccessful payment, the money debited shall be credited in accordance with the terms of the Payment Processor.
                </p>
                <p style={bodyP}>
                  <strong>(d) Cancellation:</strong> You may elect to cancel your request for services from a Service Professional at any time prior to such Service Professional’s arrival, in which case you may be charged a cancellation fee in accordance with VH’s cancellation policy. VH reserves the right to charge you, or otherwise deduct applicable taxes in respect of such cancellation fee.
                </p>
                <p style={bodyP}>
                  <strong>(e) Subscriptions:</strong> VH may from time to time offer subscription packages, bundles, membership plans, prepaid service packs or such other offerings (howsoever named) (&quot;Plan(s)&quot;) for monetary consideration. The Plans may provide Customers with certain additional benefits, which may include the ability to avail discounted Pro Services, as may be specified by the Company from time to time. You acknowledge and agree that such Plans (howsoever named) shall be subject to additional terms and conditions, including but not limited to their validity period, cancellation, refund conditions, redemption restrictions, and other policies applicable to the relevant Plan, that will be deemed to be an integral part of these Terms.
                </p>
                <p style={bodyP}>
                  <strong>(f)</strong> VH does not designate any portion of your payment as a tip or gratuity to the Service Professional. Any representation by VH to the effect that tipping is &ldquo;voluntary&rdquo;, &ldquo;not required&rdquo;, and/or &ldquo;included&rdquo; in the payments you make for Pro Services is not intended to suggest that VH provides any additional payments to Service Professionals. You understand and agree that while you are free to provide additional payment as a gratuity to any Service Professional who provides you with Pro Services, you are under no obligation to do so. Gratuities are voluntary.
                </p>
              </section>

              {/* 7. CUSTOMER CONDUCT */}
              <section id="7-customer-conduct" data-toc style={sectionGap}>
                <h2 style={sectionH2}>7. CUSTOMER CONDUCT</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> VH prohibits discrimination against Service Professionals, including on the basis of race, religion, caste, national origin, disability, sexual orientation, sex, marital status, gender identity, age, or any other characteristic that may be protected under applicable law. Such discrimination includes but is not limited to any refusal to accept Pro Services based on any of these characteristics.
                </p>
                <p style={bodyP}>
                  <strong>(b)</strong> We request that you treat all Service Professionals with courtesy and respect, and that you provide them with a safe, clean, and appropriate location to perform the Pro Services. Service Professionals shall be entitled to refuse to perform Pro Services if you have not provided a safe, clean, and appropriate location for them, or you behave towards them in a manner which is discourteous, disrespectful, abusive, or otherwise inappropriate. We reserve the right to withhold access to the Services and otherwise limit your access to Pro Services at our absolute discretion if you behave towards any Service Professional in a manner which is discourteous, disrespectful, or abusive, or which we otherwise deem to be inappropriate or unlawful.
                </p>
                <p style={bodyP}>
                  <strong>(c)</strong> You agree that you will be liable for discriminating against Service Professionals or for any failure, intentional or otherwise, to provide the Service Professionals a safe, clean, and appropriate location for them to perform the Pro Services. Additionally, you will also disclose any and all information that may have a bearing on the ability of the Service Professional to perform the Pro Services or impact the Services Professional’s health, safety, or well-being, to VH and the Service Professional.
                </p>
                <p style={bodyP}>
                  <strong>(d)</strong> You agree that in the event a Service Professional behaves in a manner that is discourteous, disrespectful, abusive, inappropriate, or in violation of the law, you shall be required to report such incident to <a href="mailto:grievanceofficer@visvasahome.com" style={{ color: 'var(--primary)', textDecoration: 'none' }}>grievanceofficer@visvasahome.com</a> at the earliest but in any event within 48 (forty eight) hours of such incident.
                </p>
              </section>

              {/* 8. THIRD PARTY SERVICES */}
              <section id="8-third-party-services" data-toc style={sectionGap}>
                <h2 style={sectionH2}>8. THIRD PARTY SERVICES</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> The Platform may include services, content, documents, and information owned by, licensed to, or otherwise made available by, a third party (&ldquo;Third Party Services&rdquo;) and contain links to Third Party Services. You understand and acknowledge that Third Party Services are the sole responsibility of the third party that created or provided it and that use of such Third Party Services is solely at your own risk.
                </p>
                <p style={bodyP}>
                  <strong>(b)</strong> We make no representations and exclude all warranties and liabilities arising out of or pertaining to such Third Party Services, including their accuracy or completeness. Should you avail a Third Party Service, you shall be governed and bound by the terms and conditions and privacy policy of the third parties providing the Third Party Services. Further, all intellectual property rights in and to Third Party Services are the property of the respective third parties.
                </p>
              </section>

              {/* 9. YOUR RESPONSIBILITIES */}
              <section id="9-your-responsibilities" data-toc style={sectionGap}>
                <h2 style={sectionH2}>9. YOUR RESPONSIBILITIES</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> You represent and warrant that all information that you provide in relation to the Services and Pro Services is complete, true, and correct on the date of agreeing to these Terms and shall continue to be complete, true, and correct while you avail the Services and/or the Pro Services. Should any information that you provide change during the existence of these Terms, you undertake to immediately bring such change to our notice. We do not accept any responsibility or liability for any loss or damage that you may suffer or incur if any information, documentation, material, or data, provided to avail the Services is incorrect, incomplete, inaccurate, or misleading or if you fail to disclose any material fact.
                </p>
                <p style={bodyP}>
                  <strong>(b)</strong> You shall extend all cooperation to us in our defence of any proceedings that may be initiated against us due to a breach of your obligations or covenants under these Terms.
                </p>
                <p style={bodyP}>
                  <strong>(c) In respect of the User Content, you represent and warrant that:</strong>
                </p>
                <div style={{ paddingLeft: 18 }}>
                  <p style={bodyP}><strong>(i)</strong> you own all intellectual property rights (or have obtained all necessary permissions) to provide User Content and to grant the licences under these Terms;</p>
                  <p style={bodyP}><strong>(ii)</strong> you are solely responsible for all activities that occur on or through your account on the Platform and all User Content;</p>
                  <p style={bodyP}><strong>(iii)</strong> the User Content does not and shall not violate any of your obligations or responsibilities under other agreements;</p>
                  <p style={bodyP}><strong>(iv)</strong> the User Content does not and shall not violate, infringe, or misappropriate any intellectual property right or other proprietary right including the right of publicity or privacy of any person or entity;</p>
                  <p style={bodyP}><strong>(v)</strong> the User Content does not and shall not contain any viruses, corrupted data, or other harmful, disruptive, or destructive files or content;</p>
                  <p style={bodyP}><strong>(vi)</strong> the User Content does not and shall not violate any third party rights; and</p>
                  <p style={bodyP}><strong>(vii)</strong> the User Content (A) does not belong to any other person to which you do not have any right, (B) does not threaten the unity, integrity, defence, security or sovereignty of India, friendly relations with foreign states, public order, cause incitement to the commission of any cognisable offence, prevents investigation of any offence, or is insulting another nation, (C) is not defamatory, grossly harmful, blasphemous, paedophilic, invasive of another’s privacy, discriminatory based on gender, ethnically objectionable, disparaging, relating to, or encouraging money laundering or gambling, libellous, hateful, racist, violent, obscene, pornographic, unlawful, harmful to children, or (D) otherwise offensive, objectionable, or restricts, or inhibits, any other person from using or enjoying the Services.</p>
                </div>
                <p style={bodyP}>
                  <strong>(d) You shall not use the Services in any manner except as expressly permitted in these Terms. Without limiting the generality of the preceding sentence, you shall not:</strong>
                </p>
                <div style={{ paddingLeft: 18 }}>
                  <p style={bodyP}><strong>(i)</strong> infringe any proprietary rights, including but not limited to copyrights, patents, trademarks, or trade secrets of any party;</p>
                  <p style={bodyP}><strong>(ii)</strong> except as may be provided hereunder, copy, display, distribute, modify, publish, reproduce, store, transmit, post, translate, create any derivative works from or license the Services;</p>
                  <p style={bodyP}><strong>(iii)</strong> use the Services to transmit any data, or send or upload any material that contains viruses, Trojan horses, worms, timebombs, keystroke loggers, spyware, adware, or any other harmful programmes, or similar computer code, designed to adversely affect the operation of any computer software or hardware;</p>
                  <p style={bodyP}><strong>(iv)</strong> use any robot, spider, other automated device, or manual process to monitor or copy the Services or any portion thereof;</p>
                  <p style={bodyP}><strong>(v)</strong> engage in the systematic retrieval of content from the Services to create or compile, directly or indirectly, a collection, compilation, database, or directory;</p>
                  <p style={bodyP}><strong>(vi)</strong> use the Services in (A) any unlawful manner, (B) for fraudulent or malicious activities or (C) in any manner inconsistent with these Terms;</p>
                  <p style={bodyP}><strong>(vii)</strong> decompile, reverse engineer, or disassemble the Services;</p>
                  <p style={bodyP}><strong>(viii)</strong> link to, mirror, or frame, any portion of all or any of the Services; or</p>
                  <p style={bodyP}><strong>(ix)</strong> violate applicable laws in any manner.</p>
                </div>
                <p style={bodyP}>
                  <strong>(e)</strong> You warrant that you shall not engage in any activity that interferes with or disrupts the Services.
                </p>
                <p style={bodyP}>
                  <strong>(f)</strong> You shall not attempt to gain unauthorised access to any portion or feature of the Services, any other systems or networks connected to the Services, to any of our servers, or through the Platform by hacking, password mining, or any other illegitimate means.
                </p>
                <p style={bodyP}>
                  <strong>(g)</strong> You shall not directly or indirectly, in any capacity, solicit, attempt to influence, engage, approach, or accept or encourage the solicitations or approach of, a Service Professional from whom you have availed Pro Services, to either terminate or otherwise cease their registration on or engagement with the Platform, or avail services the same as or similar to the Pro Services independently, without booking the Pro Services through your Account. You agree that this limitation is reasonable and fair and is necessary for the protection of the privacy and security of Service Professionals and that this will not preclude you from obtaining services the same as or similar to the Pro Services through the Platform or other means. You further agree that any potential harm to Service Professionals from the non-enforcement of this clause far outweighs any potential harm to you.
                </p>
              </section>

              {/* 10. OUR INTELLECTUAL PROPERTY */}
              <section id="10-our-intellectual-property" data-toc style={sectionGap}>
                <h2 style={sectionH2}>10. OUR INTELLECTUAL PROPERTY</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> All rights, titles, and interest in, and to the Services, including all intellectual property rights arising out of the Services, are owned by or otherwise licensed to us. Subject to compliance with these Terms, we grant you a non-exclusive, non-transferable, non-sub licensable, revocable, and limited licence to use the Services in accordance with these Terms and our written instructions issued from time to time. Any rights not expressly granted herein are reserved by VH or VH’s licensors.
                </p>
                <p style={bodyP}>
                  <strong>(b)</strong> We may request you to submit suggestions and other feedback, including bug reports, relating to the Services from time to time (&ldquo;Feedback&rdquo;). We may freely use, copy, disclose, publish, display, distribute, and exploit the Feedback we receive from you without any payment of royalty, acknowledgement, prior consent, or any other form of restriction arising out of your intellectual property rights.
                </p>
                <p style={bodyP}>
                  <strong>(c)</strong> Except as expressly stated in these Terms, nothing in these Terms should be construed as conferring any right in, or licence to, our or any third party’s intellectual property rights.
                </p>
              </section>

              {/* 11. TERM AND TERMINATION */}
              <section id="11-term-and-termination" data-toc style={sectionGap}>
                <h2 style={sectionH2}>11. TERM AND TERMINATION</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> These Terms shall remain in effect unless terminated in accordance with the terms hereunder.
                </p>
                <p style={bodyP}>
                  <strong>(b)</strong> We may restrict, deactivate, or terminate your access to, or use of, the Services, or any portion thereof, (i) immediately and at any point at our sole discretion, (A) if you violate or breach any of the obligations, responsibilities, or covenants under these Terms, (B) when you cease to become a user of our Services, (C) you do not, or are likely not to qualify under applicable law, or the standards and policies of VH or its affiliates, to access and use the Services, or (D) violate or breach the Community Guidelines, (ii) upon 30 (Thirty) days’ prior written notice to you, or (iii) immediately for any legitimate business, legal, or regulatory reason.
                </p>
                <p style={bodyP}>
                  <strong>(c)</strong> You may terminate these Terms, at any time, for any reason by sending a notice to VH at <a href="mailto:privacy@visvasahome.com" style={{ color: 'var(--primary)', textDecoration: 'none' }}>privacy@visvasahome.com</a>
                </p>
                <p style={bodyP}>
                  <strong>(d) Upon termination of these Terms:</strong>
                </p>
                <div style={{ paddingLeft: 18 }}>
                  <p style={bodyP}><strong>(i)</strong> the Account will expire;</p>
                  <p style={bodyP}><strong>(ii)</strong> the Services will “time-out”; and</p>
                  <p style={bodyP}><strong>(iii)</strong> these Terms shall terminate, except for those clauses that are expressly, or by implication, intended to survive termination or expiry.</p>
                </div>
              </section>

              {/* 12. DISCLAIMERS AND WARRANTIES */}
              <section id="12-disclaimers-and-warranties" data-toc style={sectionGap}>
                <h2 style={sectionH2}>12. DISCLAIMERS AND WARRANTIES</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> The Services are provided on an &ldquo;as is&rdquo; basis without warranty of any kind, express, implied, statutory or otherwise, including without limitation the implied warranties of title, non-infringement, merchantability, or fitness for a particular purpose. Without limiting the foregoing, we make no warranty that the Services will meet your requirements or expectations.
                </p>
                <p style={bodyP}>
                  <strong>(b)</strong> No advice or information, whether oral or written, obtained by you from us shall create any warranty that is not expressly stated in the Terms.
                </p>
                <p style={bodyP}>
                  <strong>(c)</strong> While VH strives to provide accurate information about Pro Services and Charges, pricing errors may occur from time to time.
                </p>
                <p style={bodyP}>
                  <strong>(d)</strong> You agree and acknowledge that we are merely a Platform that connects you with Service Professionals, and we shall not be liable in any manner for any obligations that have not been explicitly stated in these Terms. We are not liable or responsible for fulfilment of any bookings, for the performance of the Pro Services by any Service Professional, or for any acts or omissions of the Service Professionals during their provision of the Pro Services including any damage they may cause to property. By booking Pro Services through the Platform, you are entering into a contract with the relevant Service Provider for the provision of those services, and we accept no responsibility or liability, nor do we make any warranty, representation, or guarantee in respect of the Service Professional’s performance under that contract.
                </p>
                <p style={bodyP}>
                  <strong>(e)</strong> You agree and acknowledge that soliciting or receiving services from any Service Professional independently is solely at your own risk, and in such an event, you waive any rights that you may have under these Terms.
                </p>
                <p style={bodyP}>
                  <strong>(f)</strong> We do not guarantee or warrant and we make no representation whatsoever regarding the reliability, quality, or suitability of the Service Professionals.
                </p>
                <p style={bodyP}>
                  <strong>(g)</strong> You hereby accept full responsibility for any consequences that may arise from your use of the Services and Pro Services, and expressly agree and acknowledge that we shall have absolutely no liability in this regard.
                </p>
                <p style={bodyP}>
                  <strong>(h)</strong> VH will maintain a complaints management framework and will manage this framework on behalf of Service Professionals in a reasonable manner and in accordance with the non-excludable requirements of relevant applicable laws.
                </p>
                <p style={bodyP}>
                  <strong>(i) To the fullest extent permissible by law, we, our affiliates, and our related parties, each disclaim all liability for any loss or damage arising out of, or due to:</strong>
                </p>
                <div style={{ paddingLeft: 18 }}>
                  <p style={bodyP}><strong>(i)</strong> your use of, inability to use, or availability or unavailability of the Services or the Pro Services;</p>
                  <p style={bodyP}><strong>(ii)</strong> the occurrence or existence of any defect, interruption, or delays, in the operation or transmission of information to, from, or through the Services, communications failure, theft, destruction, or unauthorised access to our records, programmes, services, servers, or other infrastructure relating to the Services;</p>
                  <p style={bodyP}><strong>(iii)</strong> the failure of the Services to remain operational for any period of time; and</p>
                  <p style={bodyP}><strong>(iv)</strong> the loss of any User Content and any other data in connection with your use of the Services.</p>
                </div>
                <p style={bodyP}>
                  <strong>(j)</strong> In no event shall VH, its officers, directors, and employees, or its contractors, agents, licensors, partners, or suppliers, be liable to you for any direct, special, indirect, incidental, consequential, punitive, reliance, or exemplary damages (including without limitation, lost business opportunities, lost revenues, or loss of anticipated profits or any other pecuniary or non-pecuniary loss or damage of any nature whatsoever, including but not limited to any abuse or breach of data), even if VH or an authorised representative had been advised of the possibility of such damages, arising out of, or relating to (A) these Terms, (B) the Services or the Pro Services, (C) your use or inability to use the Services or the Pro Services, or (D) any other interactions with another user of the Services.
                </p>
                <p style={bodyP}>
                  <strong>(k)</strong> To the maximum extent permitted by law, our liability shall be limited to the amount of commission we receive in respect of a particular booking made on the Platform. In no event shall our total liability to you in connection with these Terms exceed INR 10,000 (Rupees Ten Thousand).
                </p>
                <p style={bodyP}>
                  <strong>(l)</strong> Nothing in these Terms will exclude or limit any warranty implied by law that it would be unlawful to exclude or limit.
                </p>
              </section>

              {/* 13. INDEMNITY */}
              <section id="13-indemnity" data-toc style={sectionGap}>
                <h2 style={sectionH2}>13. INDEMNITY</h2>
                <p style={bodyP}>
                  You shall indemnify, defend at our option, and hold us, our parent companies, subsidiaries, affiliates, and our officers, employees, directors, agents, and representatives, harmless from and against any claim, demand, lawsuits, judicial proceeding, losses, liabilities, damages, and costs (including, without limitation, all damages, liabilities, settlements, and attorneys’ fees), due to or arising out of your access to the Services or Pro Services, use of the Services or Pro Services, violation of these Terms, or any violation of these Terms by any third party who may use your Account.
                </p>
              </section>

              {/* 14. JURISDICTION, GOVERNING LAWS, AND DISPUTE RESOLUTION */}
              <section id="14-jurisdiction-governing-laws-and-dispute-resolution" data-toc style={sectionGap}>
                <h2 style={sectionH2}>14. JURISDICTION, GOVERNING LAWS, AND DISPUTE RESOLUTION</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> These Terms shall be governed by and construed and enforced in accordance with the laws of India. Subject to other provisions in this clause, competent courts in Jaipur, Rajasthan shall have exclusive jurisdiction over all issues arising out of these Terms or the use of the Services.
                </p>
                <p style={bodyP}>
                  <strong>(b)</strong> Any controversies, conflicts, disputes, or differences, arising out of these Terms shall be resolved by arbitration in Jaipur, Rajasthan in accordance with the Arbitration and Conciliation Act, 1996 for the time being in force, which is deemed to be incorporated by reference in this clause. The tribunal shall consist of 1 (One) arbitrator appointed by VH. The language of the arbitration shall be English. The parties to the arbitration shall keep the arbitration confidential, and not disclose to any person, other than on a need to know basis, or to legal advisors, unless required to do so by law. The decision of the arbitrator shall be final and binding on all the parties thereto. Each party to the arbitration shall bear its own costs with respect to any dispute.
                </p>
              </section>

              {/* 15. GRIEVANCE REDRESSAL */}
              <section id="15-grievance-redressal" data-toc style={sectionGap}>
                <h2 style={sectionH2}>15. GRIEVANCE REDRESSAL</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> You may contact our designated Grievance Redressal Officer/Nodal Officer with any complaints or queries relating to the Services or these Terms through registered post or through email, details of which are provided below:
                </p>
                <div style={{
                  background: 'var(--bg-surface)', border: '1px solid var(--border)',
                  borderRadius: 8, padding: '16px 20px',
                  display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: 14, marginBottom: 18,
                }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 2 }}>Name</div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#212121' }}>Dhurv Dua</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 2 }}>Designation</div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#212121' }}>Associate Vice President - Cx &amp; Px</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 2 }}>Email Address</div>
                    <a href="mailto:grievanceofficer@visvasahome.com" style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--primary)', textDecoration: 'none' }}>grievanceofficer@visvasahome.com</a>
                  </div>
                </div>
                <p style={bodyP}>
                  <strong>(b)</strong> We shall ensure that your complaint is resolved within timelines prescribed by applicable laws.
                </p>
              </section>

              {/* 16. MISCELLANEOUS PROVISIONS */}
              <section id="16-miscellaneous-provisions" data-toc style={sectionGap}>
                <h2 style={sectionH2}>16. MISCELLANEOUS PROVISIONS</h2>
                <p style={bodyP}>
                  <strong>(a) Changes to Terms:</strong> The Terms are subject to revisions at any time, as determined by us, and all changes are effective immediately upon being posted on the Platform. It is your responsibility to review these Terms periodically for any updates or changes. You will be deemed to have accepted the changes made to these Terms if you continue to use the Platform once it has been posted.
                </p>
                <p style={bodyP}>
                  <strong>(b) Modification to the Services:</strong> We reserve the right at any time to add, modify, or discontinue, temporarily or permanently, the Services (or any part thereof), with or without cause. We shall not be liable for any such addition, modification, suspension, or discontinuation of the Services.
                </p>
                <p style={bodyP}>
                  <strong>(c) Severability:</strong> If any provision of these Terms is determined by any court or other competent authority to be unlawful or unenforceable, the other provisions of these Terms will continue to be in effect. If any unlawful or unenforceable provision would be lawful or enforceable if a part of it were deleted, that part will be deemed to be deleted, and the rest of the provision will continue in effect (unless that would contradict the clear intention of the clause, in which case the entirety of the relevant provision will be deemed to be deleted).
                </p>
                <p style={bodyP}>
                  <strong>(d) Assignment:</strong> You shall not license, sell, transfer, or assign your rights, obligations, or covenants under these Terms, or your Account in any manner without our prior written consent. We may grant or withhold this consent at our sole discretion, subject to any conditions we deem appropriate. We may assign our rights to any of our affiliates, subsidiaries, or parent companies, any successor in interest of any business associated with the Services, or any third party without any prior notice to you.
                </p>
                <p style={bodyP}>
                  <strong>(e) Notices:</strong> All notices, requests, demands, and determinations for us under these Terms (other than routine operational communications) shall be sent to <a href="mailto:legal@visvasahome.com" style={{ color: 'var(--primary)', textDecoration: 'none' }}>legal@visvasahome.com</a>.
                </p>
                <p style={bodyP}>
                  <strong>(f) Third Party Rights:</strong> No third party shall have any rights to enforce any terms contained herein.
                </p>
                <p style={bodyP}>
                  <strong>(g) Force Majeure:</strong> We shall have no liability to you if we are prevented from or delayed in performing our obligations, or from carrying on our business, by acts, events, omissions, or accidents beyond our reasonable control, including without limitation, strikes, failure of a utility service or telecommunications network, act of God, war, riot, civil commotion, malicious damage, or compliance with any law or governmental order, rule, regulation, or direction.
                </p>
              </section>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════
              2. PRIVACY POLICY
          ═══════════════════════════════════════════════════ */}
          {policyType === 'privacy_policy' && isProvider && (
            <ProviderPrivacyPolicyContent
              docH1={docH1}
              docLastUpdated={docLastUpdated}
              docPreamble={docPreamble}
              sectionGap={sectionGap}
              sectionH2={sectionH2}
              bodyP={bodyP}
            />
          )}

          {policyType === 'privacy_policy' && !isProvider && (
            <div id="privacy-policy">
              <div style={{ marginBottom: 28, textAlign: 'center' }}>
                <h1 style={docH1}>PRIVACY POLICY</h1>
                <p style={docLastUpdated}>Last updated: 2nd March 2026</p>
              </div>

              {/* Preambles */}
              <p style={docPreamble}>
                Welcome to visvasahome’s privacy policy (&ldquo;Privacy Policy&rdquo; or &ldquo;Policy&rdquo;).
              </p>
              <p style={docPreamble}>
                VisvasaHome Technologies Private Limited and its affiliates (collectively, &ldquo;VisvasaHome&rdquo;, &ldquo;we&rdquo; or &ldquo;us&rdquo;) are engaged in the business of providing web-based solutions to facilitate connections between customers that seek specific services and service professionals that offer these services. This Policy outlines our practices in relation to the collection, storage, usage, processing, and disclosure of personal data that you have consented to share with us when you access, use, or otherwise interact with our website available at <a href="https://www.visvasahome.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>https://www.visvasahome.com/</a> or mobile application &lsquo;visvasahome&rsquo; (collectively, &ldquo;Platform&rdquo;) or avail products or services that visvasahome offers you on or through the Platform (collectively, the &ldquo;Services&rdquo;). In this Policy, the services offered to you by service professionals on or through the Platform are referred to as &ldquo;Professional Services&rdquo;.
              </p>
              <p style={docPreamble}>
                At visvasahome, we are committed to protecting your personal data and respecting your privacy. In order to provide you with access to the Services or the Professional Services, we have to collect and otherwise process certain data about you. This Policy explains how we process and use personal data about you.
              </p>
              <p style={docPreamble}>
                Please note that unless specifically defined in this Policy, capitalised terms shall have the same meaning ascribed to them in our Terms and Conditions, available at <a href="https://www.visvasahome.com/terms" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>https://www.visvasahome.com/terms</a> (&ldquo;Terms&rdquo;). Please read this Policy in consonance with the Terms.
              </p>
              <p style={docPreamble}>
                By using the Services, you confirm that you have read and agree to be bound by this Policy and consent to the processing activities described under this Policy.
              </p>
              <p style={docPreamble}>
                Please refer to Section 1 to understand how the terms of this Policy apply to you.
              </p>

              {/* 1. BACKGROUND AND KEY INFORMATION */}
              <section id="1-background-and-key-information" data-toc style={sectionGap}>
                <h2 style={sectionH2}>1. BACKGROUND AND KEY INFORMATION</h2>
                <p style={bodyP}>
                  <strong>(a) How this Policy applies:</strong>
                </p>
                <p style={bodyP}>
                  This Policy applies to individuals who access or use the Services or otherwise avail the Professional Services. For the avoidance of doubt, references to &ldquo;you&rdquo; across this Policy are to an end user that uses the Platform.
                </p>
                <p style={bodyP}>
                  By using the Platform, you consent to the collection, storage, usage, and disclosure of your personal data, as described in and collected by us in accordance with this Policy.
                </p>
                <p style={bodyP}>
                  <strong>(b) Review and Updates:</strong>
                </p>
                <p style={bodyP}>
                  We regularly review and update our Privacy Policy, and we request you to regularly review this Policy. It is important that the personal data we hold about you is accurate and current. Please let us know if your personal data changes during your relationship with us.
                </p>
                <p style={bodyP}>
                  <strong>(c) Third-Party Services:</strong>
                </p>
                <p style={bodyP}>
                  The Platform may include links to third-party websites, plug-ins, services, and applications (&ldquo;Third-Party Services&rdquo;). Clicking on those links or enabling those connections may allow third parties to collect or share data about you. We neither control nor endorse these Third-Party Services and are not responsible for their privacy statements. When you leave the Platform or access third-party links through the Platform, we encourage you to read the privacy policy of such third-party service providers.
                </p>
              </section>

              {/* 2. PERSONAL DATA THAT WE COLLECT */}
              <section id="2-personal-data-that-we-collect" data-toc style={sectionGap}>
                <h2 style={sectionH2}>2. PERSONAL DATA THAT WE COLLECT</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> We collect different types of personal data about you. This includes, but is not limited to:
                </p>
                <div style={{ paddingLeft: 18 }}>
                  <p style={bodyP}>
                    <strong>(i) Contact Data,</strong> such as your mailing or home address, location, email addresses, and mobile numbers.
                  </p>
                  <p style={bodyP}>
                    <strong>(ii) Identity and Profile Data,</strong> such as your name, username or similar identifiers, photographs, and gender.
                  </p>
                  <p style={bodyP}>
                    <strong>(iii) Marketing and Communications Data,</strong> such as your address, email address, information posted in service requests, offers, wants, feedback, comments, pictures and discussions in our blog and chat boxes, responses to user surveys and polls, your preferences in receiving marketing communications from us and our third parties, and your communication preferences. We also collect your chat and call records when you communicate with service professionals through the Platform.
                  </p>
                  <p style={bodyP}>
                    <strong>(iv) Technical Data,</strong> which includes your IP address, browser type, internet service provider, details of operating system, access time, page views, device ID, device type, frequency of visiting our website and use of the Platform, website and mobile application activity, clicks, date and time stamps, location data, and other technology on the devices that you use to access the Platform.
                  </p>
                  <p style={bodyP}>
                    <strong>(v) Transaction Data,</strong> such as details of the Services or Professional Services you have availed, a limited portion of your credit or debit card details for tracking transactions that are provided to us by payment processors, and UPI IDs for processing payments.
                  </p>
                  <p style={bodyP}>
                    <strong>(vi) Usage Data,</strong> which includes information about how you use the Services and Professional Services, your activity on the Platform, booking history, user taps and clicks, user interests, time spent on the Platform, details about user journey on the mobile application, and page views.
                  </p>
                  <p style={bodyP}>
                    <strong>(vii) ONLY For Native Smart Lock Users,</strong> Information such as images of unlock events, alarm triggers and breach alerts, user unlock history, user-defined names for registered lock members, unlock methods registered, visitor access codes and general user preferences.
                  </p>
                  <p style={{ ...bodyP, fontStyle: 'italic', color: '#555' }}>
                    Please note the biometric data (face, fingerprint etc.) and PINs that are used by you to unlock the Native Smart Locks are stored locally on the device and attached sensors only and are not accessible to us.
                  </p>
                </div>
                <p style={bodyP}>
                  <strong>(b)</strong> We also collect, use, and share aggregated data such as statistical or demographic data for any purpose. Aggregated data could be derived from your personal data but is not considered personal data under law as it does not directly or indirectly reveal your identity. However, if we combine or connect aggregated data with your personal data so that it can directly or indirectly identify you, we treat the combined data as personal data which will be used in accordance with this Policy.
                </p>
                <p style={bodyP}>
                  <strong>(c)</strong> You acknowledge and understand that In the course of providing the Services through the Native Smart Locks, we may record/capture images and videos of third-parties at your premises, it is advisable to inform such third-parties of the recording. We shall not be liable for any third-party claims in this regard.
                </p>
                <p style={bodyP}>
                  <strong>(d)</strong> The Two-way audio/video call feature and real-time video monitoring on the Native Smart Lock is used only for real-time communication between user and visitor for access verification and interaction. These sessions are not recorded or retained by us.
                </p>
                <p style={bodyP}>
                  <strong>(e) What happens if I refuse to provide my personal data?</strong>
                </p>
                <p style={bodyP}>
                  Where we need to collect personal data by law, or under the terms of a contract (such as the Terms), and you fail to provide that data when requested, we may not be able to perform the contract (for example, to provide you with the Services). In this case, we may have to cancel or limit your access to the Services.
                </p>
              </section>

              {/* 3. HOW DO WE COLLECT PERSONAL DATA? */}
              <section id="3-how-do-we-collect-personal-data" data-toc style={sectionGap}>
                <h2 style={sectionH2}>3. HOW DO WE COLLECT PERSONAL DATA?</h2>
                <p style={bodyP}>
                  We use different methods to collect personal data from and about you including through:
                </p>
                <p style={bodyP}>
                  <strong>(a) Direct Interactions.</strong> You provide us your personal data when you interact with us. This includes personal data you provide when you:
                </p>
                <div style={{ paddingLeft: 18 }}>
                  <p style={bodyP}><strong>(i)</strong> create an account or profile with us;</p>
                  <p style={bodyP}><strong>(ii)</strong> use our Services or carry out other activities in connection with the Services;</p>
                  <p style={bodyP}><strong>(iii)</strong> install and use the Native Smart Lock device;</p>
                  <p style={bodyP}><strong>(iv)</strong> enter a promotion, user poll, or online surveys;</p>
                  <p style={bodyP}><strong>(v)</strong> request marketing communications to be sent to you; or</p>
                  <p style={bodyP}><strong>(vi)</strong> report a problem with the Platform and/or our Services, give us feedback or contact us.</p>
                </div>
                <p style={bodyP}>
                  <strong>(b) Automated technologies or interactions.</strong> Each time you visit the Platform or use the Services, we will automatically collect Technical Data about your equipment, browsing actions, and patterns. We collect this personal data by using cookies, web beacons, pixel tags, server logs, and other similar technologies. We may also receive Technical Data about you if you visit other websites or apps that employ our cookies.
                </p>
                <p style={bodyP}>
                  <strong>(c) Third parties or publicly available sources.</strong> We will receive personal data about you from various third parties:
                </p>
                <div style={{ paddingLeft: 18 }}>
                  <p style={bodyP}><strong>(i)</strong> Technical data from analytics providers such as Facebook and advertising networks;</p>
                  <p style={bodyP}><strong>(ii)</strong> Identity and profile-related Data and Contact Data from service professionals, publicly available sources, etc.; and</p>
                  <p style={bodyP}><strong>(iii)</strong> Personal data about you from our affiliate entities.</p>
                </div>
              </section>

              {/* 4. HOW DO WE USE YOUR PERSONAL DATA? */}
              <section id="4-how-do-we-use-your-personal-data" data-toc style={sectionGap}>
                <h2 style={sectionH2}>4. HOW DO WE USE YOUR PERSONAL DATA?</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> We will only use your personal data when the law allows us to. Most commonly, we will use your personal data where we need to provide you with the Services, enable you to use the Professional Services, or where we need to comply with a legal obligation. We use your personal data for the following purposes:
                </p>
                <div style={{ paddingLeft: 18 }}>
                  <p style={bodyP}><strong>(i)</strong> to verify your identity to register you as a user, and create your user account with us on the Platform;</p>
                  <p style={bodyP}><strong>(ii)</strong> to provide the Services to you;</p>
                  <p style={bodyP}><strong>(iii)</strong> to enable the provision of Professional Services to you;</p>
                  <p style={bodyP}><strong>(iv)</strong> to monitor trends and personalise your experience;</p>
                  <p style={bodyP}><strong>(v)</strong> to improve the functionality of our Services based on the information and feedback we receive from you;</p>
                  <p style={bodyP}><strong>(vi)</strong> to improve customer service to effectively respond to your Service requests and support needs;</p>
                  <p style={bodyP}><strong>(vii)</strong> to track transactions and process payments;</p>
                  <p style={bodyP}><strong>(viii)</strong> to send periodic notifications to manage our relationship with you including to notify you of changes to the Services, send you information and updates pertaining to the Services you have availed, and to receive occasional company news and updates related to us or the Services;</p>
                  <p style={bodyP}><strong>(ix)</strong> to assist with the facilitation of the Professional Services offered to you, including to send you information and updates about the Professional Services you have availed;</p>
                  <p style={bodyP}><strong>(x)</strong> to market and advertise the Services to you;</p>
                  <p style={bodyP}><strong>(xi)</strong> to comply with legal obligations;</p>
                  <p style={bodyP}><strong>(xii)</strong> to administer and protect our business and the Services, including for troubleshooting, data analysis, system testing, and performing internal operations;</p>
                  <p style={bodyP}><strong>(xiii)</strong> to improve our business and delivery models;</p>
                  <p style={bodyP}><strong>(xiv)</strong> to perform our obligations that arise out of the arrangement we are about to enter or have entered with you;</p>
                  <p style={bodyP}><strong>(xv)</strong> to enforce our Terms; and</p>
                  <p style={bodyP}><strong>(xvi)</strong> to respond to court orders, establish or exercise our legal rights, or defend ourselves against legal claims.</p>
                </div>
                <p style={bodyP}>
                  <strong>(b) ONLY for Native Smart Lock Users:</strong>
                </p>
                <div style={{ paddingLeft: 18 }}>
                  <p style={bodyP}><strong>(i)</strong> We use your data to provide unlock event monitoring for security purposes, troubleshooting, allowing you to track when and how your lock is accessed.</p>
                  <p style={bodyP}><strong>(ii)</strong> To manage on-device authentication, access control, display user identities, and configure permissions for members and visitors.</p>
                  <p style={bodyP}><strong>(iii)</strong> All such data shall be used strictly for the fulfilment of the Services for which it is voluntarily shared.</p>
                </div>
                <p style={bodyP}>
                  <strong>(c)</strong> You agree and acknowledge that by using our Services and creating an account with us on the Platform, you authorise us, our service professionals, associate partners, and affiliates to contact you via email, phone, or otherwise. This is to provide the Services to you and ensure that you are aware of all the features of the Services and for related purposes.
                </p>
                <p style={bodyP}>
                  <strong>(d)</strong> You agree and acknowledge that any and all information pertaining to you, whether or not you directly provide it to us (via the Services or otherwise), including but not limited to personal correspondence such as emails, instructions from you, etc., may be collected, compiled, and shared by us in order to render the Services to you. This may include but not be limited to service professionals who provide or seek to provide you with Professional Services, vendors, social media companies, third-party service providers, storage providers, data analytics providers, consultants, lawyers, and auditors. We may also share this information with other entities in the visvasahome group in connection with the above-mentioned purposes.
                </p>
                <p style={bodyP}>
                  <strong>(e)</strong> You agree and acknowledge that we may share data without your consent, when it is required by law or by any court or government agency or authority to disclose such information. Such disclosures are made in good faith and belief that it is reasonably necessary to do so for enforcing this Policy or the Terms, or in order to comply with any applicable laws and regulations.
                </p>
              </section>

              {/* 5. COOKIES */}
              <section id="5-cookies" data-toc style={sectionGap}>
                <h2 style={sectionH2}>5. COOKIES</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> Cookies are small files that a site or its service provider transfers to your device’s hard drive through your web browser (if you permit it to) that enables the sites or service providers’ systems to recognise your browser and capture and remember certain information.
                </p>
                <p style={bodyP}>
                  <strong>(b)</strong> We use cookies to help us distinguish you from other users of the Platform, understand and save your preferences for future visits, keep track of advertisements and compile aggregate data about site traffic and site interaction so that we can offer you a seamless user experience. We may contact third-party service providers to assist us in better understanding our site visitors. These service providers are not permitted to use the information collected on our behalf except to help us conduct and improve our business.
                </p>
                <p style={bodyP}>
                  <strong>(c)</strong> Additionally, you may encounter cookies or other similar devices on certain pages of the Platform that are placed by third parties. We do not control the use of cookies by third parties. If you send us personal correspondence, such as emails, or if other users or third parties send us correspondence about your activities or postings on the Platform, we may collect such information within a file specific to you.
                </p>
              </section>

              {/* 6. DISCLOSURES OF YOUR PERSONAL DATA */}
              <section id="6-disclosures-of-your-personal-data" data-toc style={sectionGap}>
                <h2 style={sectionH2}>6. DISCLOSURES OF YOUR PERSONAL DATA</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> We may share your personal data with third parties set out below for the purposes set out in Section 4:
                </p>
                <div style={{ paddingLeft: 18 }}>
                  <p style={bodyP}><strong>(i)</strong> Service professionals to enable them to provide you with Professional Services;</p>
                  <p style={bodyP}><strong>(ii)</strong> Internal third parties, which are other companies within the visvasahome group of companies.</p>
                  <p style={bodyP}><strong>(iii) External third parties such as:</strong></p>
                  <ul style={bodyUL}>
                    <li>trusted third parties such as our associate partners, and service providers that provide services for us or on our behalf. This includes hosting and operating our Platform, providing marketing assistance, conducting our business, processing payments and transaction-related processes, transmitting content, and providing our Services to you;</li>
                    <li>analytic service providers and advertising networks that conduct web analytics for us to help us improve the Platform. These analytics providers may use cookies and other technologies to perform their services;</li>
                    <li>other registered users on our Platform upon your request or where you explicitly consent to such disclosure; and</li>
                    <li>regulators and other bodies, as required by law or regulation.</li>
                  </ul>
                </div>
                <p style={bodyP}>
                  <strong>(b)</strong> We require all third parties to respect the security of your personal data and to treat it in accordance with the law. We do not allow our third-party service providers to use your personal data for their own purposes and only permit them to process your personal data for specified purposes and in accordance with our instructions.
                </p>
              </section>

              {/* 7. YOUR RIGHTS IN RELATION TO YOUR PERSONAL DATA */}
              <section id="7-your-rights-in-relation-to-your-personal-data" data-toc style={sectionGap}>
                <h2 style={sectionH2}>7. YOUR RIGHTS IN RELATION TO YOUR PERSONAL DATA</h2>
                <p style={bodyP}>
                  <strong>(a) Access and Updating your Personal Data:</strong> You hereby warrant that all personal data that you provide us with is accurate, up-to-date, and true. When you use our Services, we make best efforts to provide you with the ability to access and correct inaccurate or deficient data, subject to any legal requirements. You can request visvasahome for a copy of your personal data by sending an email to <a href="mailto:privacy@visvasahome.com" style={{ color: 'var(--primary)', textDecoration: 'none' }}>privacy@visvasahome.com</a>. visvasahome may take up to 7 (seven) working days respond to such request.
                </p>
                <p style={bodyP}>
                  <strong>(b) Opting-out of Marketing and Promotional Communications:</strong> When we send you marketing and promotional content through email, we make best efforts to provide you with the ability to opt-out of such communications by using the opt-out instructions provided in such emails. You understand and acknowledge that it may take us up to 10 (Ten) business days to give effect to your opt-out request. Please note that we may still send you emails about your user account or any Services you have requested or received from us.
                </p>
              </section>

              {/* 8. DELETION OF ACCOUNT AND PERSONAL DATA */}
              <section id="8-deletion-of-account-and-personal-data" data-toc style={sectionGap}>
                <h2 style={sectionH2}>8. DELETION OF ACCOUNT AND PERSONAL DATA</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> Notwithstanding anything contained in the Terms, you may delete your account as well as your personal data stored with visvasahome by sending an email to <a href="mailto:privacy@visvasahome.com" style={{ color: 'var(--primary)', textDecoration: 'none' }}>privacy@visvasahome.com</a>. visvasahome may take up to 7 (seven) working days to process your request. Once your account is deleted, you will lose access to all Services. For avoidance of doubt, it is hereby clarified that all data with respect to transactions performed by you on the Platform will be retained in accordance with applicable law.
                </p>
              </section>

              {/* 9. TRANSFERS OF YOUR PERSONAL DATA */}
              <section id="9-transfers-of-your-personal-data" data-toc style={sectionGap}>
                <h2 style={sectionH2}>9. TRANSFERS OF YOUR PERSONAL DATA</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> We comply with applicable laws in respect of storage and transfers of personal data. As a part of your use of the Services, the information and personal data you provide to us may be transferred to and stored in countries other than the country you are based in. This may happen if any of our servers are from time to time located in a country other than the one you are based, or one of our vendors, partners, or service providers is located in a country other than one you are based in.
                </p>
                <p style={bodyP}>
                  <strong>(b)</strong> By submitting your information and personal data to us, you agree to the transfer, storage, and processing of such information and personal data in the manner described above.
                </p>
              </section>

              {/* 10. DATA SECURITY */}
              <section id="10-data-security" data-toc style={sectionGap}>
                <h2 style={sectionH2}>10. DATA SECURITY</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> We implement appropriate security measures and privacy-protective features on our Platform including encryption, password protection, call masking, and physical security measures to protect your personal data from unauthorised access and disclosure, and follow standards prescribed by applicable law.
                </p>
                <p style={bodyP}>
                  <strong>(b)</strong> Where you have chosen a password that enables you to access certain parts of the Services or Professional Services, you are responsible for keeping this password secret and confidential. We will not be responsible for any unauthorised use of your information, or for any lost, stolen, or compromised passwords, or for any activity on your user account due to such unauthorised disclosure of your password. In the event your password has been compromised in any manner whatsoever, you should promptly notify us to enable us to initiate a change of password.
                </p>
              </section>

              {/* 11. DATA RETENTION */}
              <section id="11-data-retention" data-toc style={sectionGap}>
                <h2 style={sectionH2}>11. DATA RETENTION</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> You agree and acknowledge that your personal data will continue to be stored and retained by us for as long as necessary to fulfil our stated purpose(s) and for a reasonable period after the termination of your account on the Platform or access to the Services to comply with our legal rights and obligations.
                </p>
                <p style={bodyP}>
                  <strong>(b)</strong> In some circumstances, we may aggregate your personal data (so that it can no longer be associated with you) for research or statistical purposes, in which case we may use this information indefinitely without further notice to you.
                </p>
              </section>

              {/* 12. BUSINESS TRANSITIONS */}
              <section id="12-business-transitions" data-toc style={sectionGap}>
                <h2 style={sectionH2}>12. BUSINESS TRANSITIONS</h2>
                <p style={bodyP}>
                  You are aware that in the event we go through a business transition, such as a merger, acquisition by another organisation, or sale of all or a portion of our assets, your personal data might be among the assets transferred.
                </p>
              </section>

              {/* 13. USER GENERATED CONTENT */}
              <section id="13-user-generated-content" data-toc style={sectionGap}>
                <h2 style={sectionH2}>13. USER GENERATED CONTENT</h2>
                <p style={bodyP}>
                  We invite you to post content on our Platform, including your comments, feedback, pictures, or any other information that you would like to be made available on our Platform. Please note that such content will be available to all visitors to our Platform and may become public. We cannot prevent such information from being used in a manner that is contrary to this Policy, applicable laws, or your personal privacy, and we disclaim all liability (express or implied) in this regard. Further, you agree to comply with all applicable laws in relation to the content uploaded or otherwise shared by you on our Platform. You understand and acknowledge that you will be solely responsible for any information published by you on our Platform that violates applicable laws.
                </p>
              </section>

              {/* 14. UPDATES TO THIS POLICY */}
              <section id="14-updates-to-this-policy" data-toc style={sectionGap}>
                <h2 style={sectionH2}>14. UPDATES TO THIS POLICY</h2>
                <p style={bodyP}>
                  <strong>(a)</strong> We may occasionally update this Policy. If we make changes to this Policy, we will upload the revised policy on the Platform or share it with you through other means, such as email. To the extent permitted under applicable law, by using our Platform after such notice, you consent to updates made to this Policy.
                </p>
                <p style={bodyP}>
                  <strong>(b)</strong> We encourage you to periodically review this Policy for the latest information on our privacy practices.
                </p>
              </section>

              {/* 15. GRIEVANCE OFFICER */}
              <section id="15-grievance-officer" data-toc style={sectionGap}>
                <h2 style={sectionH2}>15. GRIEVANCE OFFICER</h2>
                <p style={bodyP}>
                  If you have any questions about this Policy, how we process or handle your personal data, or otherwise, you may reach out to us, with your queries, grievances, feedback, and comments at <a href="mailto:privacy@visvasahome.com" style={{ color: 'var(--primary)', textDecoration: 'none' }}>privacy@visvasahome.com</a> or contact our grievance officer whose contact details are provided below:
                </p>
                <div style={{
                  background: 'var(--bg-surface)', border: '1px solid var(--border)',
                  borderRadius: 8, padding: '16px 20px',
                  display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: 14, marginBottom: 18,
                }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 2 }}>Name</div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#212121' }}>Kushal Singh</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 2 }}>Designation</div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#212121' }}>Vice President - Platform</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 2 }}>Email Address</div>
                    <a href="mailto:privacy@visvasahome.com" style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--primary)', textDecoration: 'none' }}>privacy@visvasahome.com</a>
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 2 }}>Office Address</div>
                    <div style={{ fontSize: '0.84rem', color: '#424242', lineHeight: 1.45 }}>117 Shiv Vihar E, Gandhi Path Road, Lalarpura, Jaipur, Rajasthan 302021, India</div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════
              3. PROVIDER TERMS AND CONDITIONS
          ═══════════════════════════════════════════════════ */}
          {policyType === 'partner_terms' && (
            <ProviderTermsContent
              docH1={docH1}
              docLastUpdated={docLastUpdated}
              docPreamble={docPreamble}
              sectionGap={sectionGap}
              sectionH2={sectionH2}
              bodyP={bodyP}
            />
          )}

          {/* ═══════════════════════════════════════════════════
              4. WALL PANELS TERMS & CONDITIONS
          ═══════════════════════════════════════════════════ */}
          {policyType === 'wall_panels_terms' && (
            <div id="terms-and-conditions">
              <div style={{ marginBottom: 28, textAlign: 'center' }}>
                <h1 style={docH1}>TERMS AND CONDITIONS</h1>
                <p style={docLastUpdated}>Last Updated: 19th April, 2025</p>
              </div>

              {/* Preambles */}
              <p style={docPreamble}>
                These terms constitute a binding and enforceable legal contract (&ldquo;Agreement&rdquo;) between VisvasaHome Technologies Private Limited and its specialized installation partner VisvasaHome Technologies Private Limited, having operations at Vaishali Nagar / C-Scheme, Jaipur, Rajasthan 302021 and its affiliates (&ldquo;VH&rdquo;), and the independent third-party service provider (&ldquo;Professional&rdquo;). VH is registered as a provider of specialized services on the VisvasaHome (&ldquo;VH&rdquo;) platform, the services offered by VH on the VH Platform include wall panel installation services (&ldquo;Services&rdquo;). The Professional is an independent service provider, who is interested in providing Services. VH has proposed to engage the Professional to render Services and the Professional has agreed to provide the Services on the agreed terms and conditions. In order to record the mutually agreed terms and conditions, the Parties have agreed to enter into this Agreement.
              </p>
              <p style={docPreamble}>
                By rendering the Services for VH, the Professional represents and warrants that they have the full legal capacity and authority to agree and bind themself to this Agreement. If you represent any other person, you confirm and represent that you have the necessary power and authority to bind such person to this Agreement.
              </p>
              <p style={docPreamble}>
                The Professional agrees that they have read, understood, and are bound by this Agreement, as amended from time to time, and that they will comply with the requirements listed here. This Agreement expressly supersede any prior written agreements with you.
              </p>
              <p style={docPreamble}>
                VH and the Professional shall be collectively referred to as the &ldquo;Parties&rdquo; and individually as a &ldquo;Party&rdquo;.
              </p>

              {/* 1. DESCRIPTION OF SERVICES */}
              <section id="1-description-of-services" data-toc style={sectionGap}>
                <h2 style={sectionH2}>1. DESCRIPTION OF SERVICES</h2>
                <p style={bodyP}>
                  <strong>1.1.</strong> As the seller of the Services on the VH platform, VH will provide Services to end-users/ customers on the VH platform desirous of availing the Services (&ldquo;Customer&rdquo;). VH will avail the services of the Professional; in order to deliver the Services to Customers and to that extent, the Professional shall work as per the standard operating procedures (&ldquo;SOPs&rdquo;) issued by VH.
                </p>
                <p style={bodyP}>
                  <strong>1.2.</strong> In order to provide the Services to the Customers, the Professional shall complete the onboarding and registration process on the &lsquo;visvasahome platform&rsquo;, owned by VH. This process includes the acceptance and compliance with the VH platform&rsquo;s comprehensive platform policies and guidelines (&ldquo;Partner Terms&rdquo;), which shall be a pre-requisite for his/ her engagement under this Agreement The Partner Terms outline specific operational standards, service quality requirements, customer interaction protocols, and any other essential procedures or rules that the Professional must follow to ensure a high level of service quality and compliance with VH&rsquo;s standards, and other essential guidelines that the Professional must adhere by to continue providing the Services on the VH platform.
                </p>
                <p style={bodyP}>
                  <strong>1.3.</strong> The Professional shall perform the Services diligently. The Professional represents and warrants that the Professional has the necessary skills and experience to perform and deliver the Services consistent with the highest standards of the Professional&rsquo;s profession, business or industry.
                </p>
                <p style={bodyP}>
                  <strong>1.4.</strong> While rendering the Services under this Agreement, the Professional shall prioritize the safety of the Customers, and the environment during service execution.
                </p>
                <p style={bodyP}>
                  <strong>1.5.</strong> The Professional shall inform the Customer of relevant safety precautions to be complied with before and after the Services.
                </p>
                <p style={bodyP}>
                  <strong>1.6. Communication and Reporting:</strong> The Professional shall communicate promptly with the authorized person at VH regarding any issues or concerns encountered during any Service rendered under this engagement. The Professional shall upon request, furnish any information required by VH (or on behalf of VH) for compliance with applicable laws, including without limitation any Customer feedback. In the event of any Customer complaints, the Professional shall cooperate with VH (and/or VH) in resolving any Customer complaints or inquiries related to the Service provided.
                </p>
                <p style={bodyP}>
                  <strong>1.7.</strong> The Professional shall refrain from offering or using unauthorized material or promoting products outside VH&rsquo;s scope.
                </p>
                <p style={bodyP}>
                  <strong>1.8.</strong> Whenever necessary and as directed by VH, the Professional shall cooperate in respect of their medical examinations and adhere to any instructions given by VH to ensure compliance with all applicable laws and hereby consents to the reports of such examinations and data collected, being shared with VH, affiliates of VH or any required third party or government agency.
                </p>
                <p style={bodyP}>
                  <strong>1.9.</strong> For the purpose of performance of obligations services this Agreement, the Professional may be required to submit personal information including but not limited to the name, address, permanent account number, bank account details, unique identification number, date of birth, gender, education, citizenship, emergency contact and such other identity proofs which may be utilized by VH for the purposes of undertaking their obligations under this Agreement and in the course of registering on the &lsquo;visvasahome Platform&rsquo; owned by VH. The Professional hereby consents to VH and its affiliates including VH using all such personal information for legal, payments, administrative, and general management purposes. VH and its affiliates, including VH, shall process and store such data as per applicable laws and generally accepted industry standards. The Professional may revise or correct the deficiencies in the data shared by them with VH and its affiliates including VH from time to time, based on instructions provided. VH and its affiliates including VH shall not disclose the personal data so collected to non-affiliated third parties, except as stated in this Agreement. Notwithstanding any other provision of this Agreement, VH or its affiliates may disclose the personal data shared by the Professional, if and to the extent that VH and/or VH is required to do so to comply with any applicable laws.
                </p>
              </section>

              {/* 2. PAYMENT OF CONSIDERATION */}
              <section id="2-payment-of-consideration" data-toc style={sectionGap}>
                <h2 style={sectionH2}>2. PAYMENT OF CONSIDERATION</h2>
                <p style={bodyP}>
                  <strong>2.1.</strong> In consideration of Services to be rendered by the Professional during the subsistence of this Agreement, VH will pay the Professional a variable sum based on the number of Services rendered by the Professional on a per transaction basis (&ldquo;Fee&rdquo;) for which relevant payment intimations will be issued to the Professional on their mobile applications used for providing the services.
                </p>
                <p style={bodyP}>
                  <strong>2.2.</strong> Except as may be provided in this Agreement, the Fee shall be inclusive of all costs, expenses etc., which may be incurred by the Professional in relation to the performance of the Services. The payment of Fee shall be subject to standard deductions as required by law.
                </p>
                <p style={bodyP}>
                  <strong>2.3.</strong> The Parties hereby acknowledge and agree that VH can assign its obligation to pay the Fee to the Professional, to VH i.e. instead of VH remitting the Fee directly to the Professional, it shall have the right to pass on such obligation to VH, in full discharge of its obligations under this Agreement. To that extent, the Professional also agrees to the set-off of any dues owed by it to VH against the Fees owed to it under this Agreement.
                </p>
                <p style={bodyP}>
                  <strong>2.4.</strong> In cases of tax deducted at source under Section 194-C of the Income Tax Act, VH will make deductions at 1%, unless the Professional is unable to provide their PAN and/or Aadhaar details to VH in a timely manner, and in such situations, VH will make deductions at 20%.
                </p>
              </section>

              {/* 3. RELATIONSHIP BETWEEN THE PARTIES */}
              <section id="3-relationship-between-the-parties" data-toc style={sectionGap}>
                <h2 style={sectionH2}>3. RELATIONSHIP BETWEEN THE PARTIES.</h2>
                <p style={bodyP}>
                  <strong>3.1. Status.</strong> Nothing in this Agreement, is intended to, or shall be deemed to create a relationship of partnership, agency, joint venture, joint enterprise, or fiduciary relationship between the Parties, and neither Party shall have the authority to contract for, or enter into commitments, for, or on behalf of the other Party. The Professional shall be solely responsible for any tax returns and payments required to be filed with or made to any tax authority with respect to the Professional&rsquo;s performance of Services and receipt of payments under this Agreement, if applicable.
                </p>
                <p style={bodyP}>
                  <strong>3.2. No Withholding.</strong> VH will not withhold or make payments for social security, make unemployment insurance or disability insurance contributions, or obtain worker&rsquo;s compensation insurance on behalf of the Professional or its agents or employees. The Professional hereby agrees to indemnify, defend, and hold VH harmless against any and all such taxes or contributions, including penalties and interest.
                </p>
                <p style={bodyP}>
                  <strong>3.3. No GST.</strong> The Professional hereby represents that the Services being provided by the Professional are independent services and are not subject to Goods &amp; Service Tax and/or do not require payment of GST.
                </p>
              </section>

              {/* 4. TERM AND TERMINATION */}
              <section id="4-term-and-termination" data-toc style={sectionGap}>
                <h2 style={sectionH2}>4. TERM AND TERMINATION.</h2>
                <p style={bodyP}>
                  <strong>4.1. Term.</strong> This Agreement shall commence on the Effective Date and shall be coterminous with the Partner Terms. Termination of this Agreement will lead to the automatic termination of the Partner Terms with VH and in such a case, the Partner will cease to be a service professional of the visvasahome platform and vice-versa.
                </p>
                <p style={bodyP}>
                  <strong>4.2. Termination.</strong> Either Party may at its sole discretion terminate this Agreement without cause at any time by giving the other party in writing a prior notice of thirty (30) days. However, this Agreement will automatically terminate with immediate effect in case the Professional is found to be in breach of this Agreement and/ or the Partner Terms.
                </p>
                <p style={bodyP}>
                  <strong>4.3.</strong> Upon termination of the Agreement, the Professional shall be entitled to its costs already incurred in the performance of the Services and unpaid Fee for Services that have already been completed. Any termination claim by the Professional must be submitted by the Professional within thirty (30) days after the effective date of termination.
                </p>
              </section>

              {/* 5. INDEMNITY */}
              <section id="5-indemnity" data-toc style={sectionGap}>
                <h2 style={sectionH2}>5. INDEMNITY</h2>
                <p style={bodyP}>
                  From the Effective Date of this Agreement and following the termination or expiration of this Agreement, the Professional hereby agrees to indemnify, reimburse, defend and hold harmless VH, VH and its affiliates and other officers, directors, employees, agents, successors and assigns, from and against any and all costs, losses, damages, lawsuits, deficiencies, claims and expenses (including court costs and reasonable attorney&rsquo;s fees) incurred or suffered by VH, VH and any of its affiliates, in connection with or arising out of or resulting from or incidental to (i) any action or omission on the part of the Professional; (ii) any violation of applicable laws by the Professional while rendering the Services; (iii) any breach of obligations, representations and warranties as set out in this Agreement by the Professional; (iv) any loss caused due to fraud, negligence or misconduct of the Professional; and/or (v) any harm to the properties, reputation and goodwill of VH or any harm or loss to Customers directly attributable to the acts or omissions of the Professional.
                </p>
              </section>

              {/* 6. REPRESENTATIONS AND WARRANTIES */}
              <section id="6-representations-and-warranties" data-toc style={sectionGap}>
                <h2 style={sectionH2}>6. REPRESENTATIONS AND WARRANTIES</h2>
                <p style={bodyP}>
                  <strong>6.1.</strong> Each Party represents and warrants to the other Party that:
                </p>
                <div style={{ paddingLeft: 18 }}>
                  <p style={bodyP}>
                    <strong>a.</strong> (i) It is duly organised and validly existing under the laws of the jurisdiction in which incorporated and has the necessary corporate power and authority under applicable laws to carry on its business and / or perform its functions; or (ii) is a citizen of India and has the necessary qualifications and skills to undertake services under this agreement.
                  </p>
                  <p style={bodyP}>
                    <strong>b.</strong> This Agreement:
                  </p>
                  <div style={{ paddingLeft: 18 }}>
                    <p style={bodyP}>
                      <strong>(i)</strong> is within its powers and has been duly authorised by it;
                    </p>
                    <p style={bodyP}>
                      <strong>(ii)</strong> constitutes its legal, valid and binding obligations; and
                    </p>
                    <p style={bodyP}>
                      <strong>(iii)</strong> does not conflict in any material respect with any law or regulation or its constitutional documents or any document binding on it and that it has obtained all necessary consents for the performance by it of this Agreement.
                    </p>
                  </div>
                </div>
                <p style={bodyP}>
                  <strong>6.2.</strong> The Professional shall render Services to the Customers in compliance with all applicable laws. For the purpose of this Agreement, the aforementioned reference shall be deemed to include any modification of, amendment to, successor to or renamed statute, rules, regulation, governmental body or statutory standards.
                </p>
                <p style={bodyP}>
                  <strong>6.3.</strong> The foregoing representations shall be deemed to be repeated at all points in time during the validity of this Agreement.
                </p>
              </section>

              {/* 7. GENERAL */}
              <section id="7-general" data-toc style={sectionGap}>
                <h2 style={sectionH2}>7. GENERAL</h2>
                <p style={bodyP}>
                  <strong>7.1. Governing Law and Venue:</strong> This Agreement shall be governed by and construed in accordance with the laws of India. The parties hereby consent to exclusive jurisdiction of the competent courts at Jaipur, Rajasthan.
                </p>
                <p style={bodyP}>
                  <strong>7.2. Changes to Terms:</strong> This Agreement is subject to revisions at any time, as determined by VH, and all changes are effective upon the expiry of 7 days of being notified to the Professional. The Professional agrees and acknowledges that 7 (seven) days is an adequate and sufficient time period for you to review the revised Agreement and communicate to VH any disagreements they may have. It is the Professional&rsquo;s responsibility to review the Agreement periodically for any updates or changes. The Professional will be deemed to have accepted the changes made to the Agreement if they continue to render the Services.
                </p>
                <p style={bodyP}>
                  <strong>7.3. Assignment:</strong> The Professional shall not license, sell, transfer, or assign your rights, obligations, or covenants under this Agreement, in any manner, without our prior written consent. VH may grant or withhold this consent at their sole discretion, and subject to any conditions are deemed appropriate. VH may assign our rights to any of our affiliates, subsidiaries, or parent companies, any successor in interest of any business associated with the Services, or any third party, without any prior notice to the Professional.
                </p>
                <p style={bodyP}>
                  <strong>7.4. Notices:</strong> All notices, requests, demands, and determinations for VH under the Agreement (other than routine operational communications) shall be sent to <a href="mailto:legal@visvasahome.com" style={{ color: 'var(--primary)', textDecoration: 'none' }}>legal@visvasahome.com</a>.
                </p>
                <p style={bodyP}>
                  <strong>7.5. Entire Agreement:</strong> This Agreement contains the full and complete understanding and agreement between the parties relating to the subject matter hereof and supersede all prior and contemporary understandings and agreements, whether oral or written, relating such subject matter hereof. Any modification or amendment to this Agreement shall be effective only if in writing and signed by both parties.
                </p>
                <p style={bodyP}>
                  <strong>7.6. Waiver:</strong> The failure of either party to enforce, at any time or for any period of time, the provisions hereof, or the failure of either party to exercise any option herein, shall not be construed as a waiver of such provision or option and shall in no way affect that party&rsquo;s right to enforce such provisions or exercise such option.
                </p>
                <p style={bodyP}>
                  <strong>7.7. Severability:</strong> In the event any provision of this Agreement is determined to be invalid or unenforceable by ruling of an arbitrator or court of competent jurisdiction, the remainder of this Agreement (and each of the remaining terms and conditions contained herein) shall remain in full force and effect.
                </p>
                <p style={bodyP}>
                  <strong>7.8. Captions:</strong> Paragraph titles or captions contained herein are inserted only as a matter of convenience and for reference.
                </p>
                <p style={bodyP}>
                  <strong>7.9. Third Party Rights:</strong> No third party shall have any rights to enforce any terms contained herein.
                </p>
                <p style={bodyP}>
                  <strong>7.10. Force Majeure:</strong> VH shall have no liability to the Professional if we are prevented from, or delayed in performing the obligations, or from carrying on our business, by acts, events, omissions, or accidents beyond VH&rsquo;s reasonable control, including without limitation, strikes, failure of a utility service or telecommunications network, act of God, war, riot, civil commotion, malicious damage, pandemic, epidemic, or compliance with any law or governmental order, rule, regulation, or direction.
                </p>
              </section>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════
              5. CANCELLATION & REFUND POLICY
          ═══════════════════════════════════════════════════ */}
          {policyType === 'cancellation_policy' && (
            <div id="terms-and-conditions">
              <div style={{ marginBottom: 28, textAlign: 'center' }}>
                <h1 style={docH1}>CANCELLATION &amp; REFUND POLICY</h1>
                <p style={docLastUpdated}>Last Updated: 23 July, 2026</p>
              </div>
              <p style={docPreamble}>
                Our transparent cancellation policy balances the flexibility of customers with the livelihood and transit time of hard-working service partners.
              </p>
              {[
                ['canc-1', '1. FREE CANCELLATION WINDOW',
                  'Bookings may be cancelled at zero fee before a Service Professional has commenced travel toward your premises.'],
                ['canc-2', '2. VISITING / DOORSTEP CONVEYANCE CHARGE',
                  'If the technician reaches your doorstep and the job is cancelled by the customer, or access is delayed by over 20 minutes, a standard conveyance fee of ₹99 to ₹199 is payable to reimburse transit costs.'],
                ['canc-3', '3. MEDICAL CANCELLATION (PRESCRIPTION DEFECT)',
                  'If a nursing partner arrives at the location and the customer cannot produce an authentic MBBS doctor\'s prescription or prescribed medicines, the service cannot proceed under Indian law, and only the standard conveyance charge applies.'],
                ['canc-4', '4. 7-DAY WORKMANSHIP COVER (FREE REWORK)',
                  'If an electrical or plumbing repair experiences a recurrence within 7 days of service completion, a technician is dispatched for free inspection and labor rework on that exact fault.'],
                ['canc-5', '5. REFUND SETTLEMENT TIMELINE (5 TO 7 DAYS)',
                  'Approved refunds for digital payments are credited back to the original source account within 5 to 7 business days as per RBI e-commerce settlement directives.'],
                ['canc-6', '6. ESCALATION MATRIX & SUPPORT',
                  'For delayed refund tracking or booking escalations, contact: grievanceofficer@visvasahome.com with your registered Booking ID.'],
              ].map(([id, heading, text]) => (
                <section key={id} id={id} data-toc style={sectionGap}>
                  <h2 style={sectionH2}>{heading}</h2>
                  <p style={{ ...bodyP, marginBottom: 0 }}>{text}</p>
                </section>
              ))}
            </div>
          )}

          {/* ═══════════════════════════════════════════════════
              6. SAFETY GUIDELINES
          ═══════════════════════════════════════════════════ */}
          {policyType === 'safety_guidelines' && (
            <div id="terms-and-conditions">
              <div style={{ marginBottom: 28, textAlign: 'center' }}>
                <h1 style={docH1}>SAFETY &amp; COMMUNITY GUIDELINES</h1>
                <p style={docLastUpdated}>Last Updated: 23 July, 2026</p>
              </div>
              <p style={docPreamble}>
                Safety is the foundational pillar of the Platform. We maintain zero tolerance for harassment, discrimination, or unlawful behavior.
              </p>
              {[
                ['safe-1', '1. ZERO-TOLERANCE HARASSMENT POLICY',
                  'We enforce zero-tolerance against verbal abuse, sexual harassment, or intimidation, with special protections for female professionals. Violations are reported to police authorities.'],
                ['safe-2', '2. BACKGROUND VERIFICATION & ID TRACKING',
                  'Every professional undergoes multi-layer identity checks, government ID verification, and criminal background screening prior to attending customer premises.'],
                ['safe-3', '3. CLINICAL SAFETY & BIO-WASTE PROTOCOLS',
                  'Only certified single-use sterile syringes and consumables are used for clinical procedures. Sharp needles and bio-medical waste are safely discarded.'],
                ['safe-4', '4. EMERGENCY & SOS HELPLINE (24×7)',
                  'In case of an urgent safety concern during an ongoing service, call our 24×7 Safety Helpline or dial local police emergency services (112).'],
              ].map(([id, heading, text]) => (
                <section key={id} id={id} data-toc style={sectionGap}>
                  <h2 style={sectionH2}>{heading}</h2>
                  <p style={{ ...bodyP, marginBottom: 0 }}>{text}</p>
                </section>
              ))}
            </div>
          )}

          {/* ═══════════════════════════════════════════════════
              7. PHOTO CREDITS
          ═══════════════════════════════════════════════════ */}
          {policyType === 'photo_credits' && (
            <div id="terms-and-conditions">
              <div style={{ marginBottom: 28, textAlign: 'center' }}>
                <h1 style={docH1}>PHOTO CREDITS &amp; ATTRIBUTIONS</h1>
                <p style={docLastUpdated}>Last Updated: 23 July, 2026</p>
              </div>
              <p style={docPreamble}>
                We acknowledge and credit the talented photographers, design systems, and creative contributors whose work is featured on our digital platforms.
              </p>
              {[
                ['photo-1', '1. PHOTOGRAPHY & EDITORIAL IMAGERY',
                  'Lifestyle and service imagery on the Platform are licensed under commercial Unsplash, Pexels, and proprietary brand shoots.'],
                ['photo-2', '2. ICONS & GRAPHIC ELEMENTS',
                  'User interface iconography is powered by the open-source Lucide Icons project under the permissive ISC license.'],
                ['photo-3', '3. OPEN SOURCE LICENSES & ATTRIBUTION',
                  'React, Vite, and associated front-end dependencies are used in strict compliance with their respective MIT and open-source licenses.'],
              ].map(([id, heading, text]) => (
                <section key={id} id={id} data-toc style={sectionGap}>
                  <h2 style={sectionH2}>{heading}</h2>
                  <p style={{ ...bodyP, marginBottom: 0 }}>{text}</p>
                </section>
              ))}
            </div>
          )}

        </main>

        {/* ── RIGHT — Sticky Table of Contents ── */}
        <aside
          onWheel={handleRightWheel}
          style={{
            background: '#fff',
            borderLeft: '1px solid #ECEFF1',
            padding: '36px 16px 40px',
            height: '100%',
            overflowY: 'auto',
          }}
          className="pol-right"
        >
          <div style={{
            fontSize: '0.68rem',
            fontWeight: 700,
            color: '#94A3B8',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            padding: '0 12px',
            marginBottom: 8,
          }}>
            {pUi.onThisPage}
          </div>

          {/* Active document top button */}
          <button
            onClick={() => scrollTo(topAnchorId)}
            style={{
              display: 'block',
              width: '100%',
              textAlign: 'left',
              background: 'none',
              border: 'none',
              borderLeft: isTopActive ? '3px solid var(--primary)' : '3px solid transparent',
              padding: '6px 12px',
              fontWeight: isTopActive ? 700 : 500,
              fontSize: '0.78rem',
              color: isTopActive ? 'var(--primary)' : '#757575',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              cursor: 'pointer',
              marginBottom: 12,
              lineHeight: 1.35,
              transition: 'all 0.12s ease',
            }}
          >
            {policyType === 'terms_and_conditions' ? 'TERMS AND CONDITIONS' :
              policyType === 'privacy_policy' ? 'PRIVACY POLICY' :
                policyType === 'partner_terms' ? 'PROVIDER TERMS' :
                  policyType === 'wall_panels_terms' ? 'TERMS AND CONDITIONS' : 'DOCUMENT TOP'}
          </button>

          {/* Section TOC items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {filteredTocItems.length > 0 ? (
              filteredTocItems.map(item => (
                <TocItem
                  key={item.id}
                  id={item.id}
                  label={item.label}
                  active={activeTocId === item.id}
                  onSelect={scrollTo}
                />
              ))
            ) : (
              <div style={{ fontSize: '0.74rem', color: '#94A3B8', padding: '12px 8px', textAlign: 'center' }}>
                No sections matching &ldquo;{searchQuery}&rdquo;
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* ── Mobile TOC Bottom Drawer / Modal ── */}
      {mobileTocOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex', alignItems: 'flex-end',
          backdropFilter: 'blur(4px)',
        }} onClick={() => setMobileTocOpen(false)}>
          <div style={{
            background: '#fff',
            width: '100%',
            maxHeight: '75vh',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            padding: '20px 20px 32px',
            overflowY: 'auto',
            boxShadow: '0 -8px 32px rgba(0,0,0,0.18)',
          }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#111827' }}>
                  {pUi.sections}
                </h3>
                <span style={{ fontSize: '0.75rem', color: '#64748B' }}>{displayTitle}</span>
              </div>
              <button
                onClick={() => setMobileTocOpen(false)}
                style={{ background: '#F1F5F9', border: 'none', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <X size={16} color="#475569" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <button
                onClick={() => { scrollTo(topAnchorId); setMobileTocOpen(false); }}
                style={{
                  textAlign: 'left', padding: '10px 12px', borderRadius: 8,
                  border: isTopActive ? '1px solid var(--primary)' : '1px solid #E2E8F0',
                  background: isTopActive ? 'var(--bg-surface)' : '#fff',
                  color: isTopActive ? 'var(--primary)' : '#1E293B',
                  fontWeight: 700, fontSize: '0.84rem', cursor: 'pointer'
                }}
              >
                DOCUMENT TOP
              </button>
              {filteredTocItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => { scrollTo(item.id); setMobileTocOpen(false); }}
                  style={{
                    textAlign: 'left', padding: '10px 12px', borderRadius: 8,
                    border: activeTocId === item.id ? '1px solid var(--primary)' : '1px solid #F1F5F9',
                    background: activeTocId === item.id ? 'var(--bg-surface)' : '#fff',
                    color: activeTocId === item.id ? 'var(--primary)' : '#475569',
                    fontWeight: activeTocId === item.id ? 700 : 500,
                    fontSize: '0.82rem', cursor: 'pointer'
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Responsive breakpoints & sleek scrollbars */}
      <style>{`
        .pol-main::-webkit-scrollbar,
        .pol-left::-webkit-scrollbar,
        .pol-right::-webkit-scrollbar {
          width: 6px;
        }
        .pol-main::-webkit-scrollbar-track,
        .pol-left::-webkit-scrollbar-track,
        .pol-right::-webkit-scrollbar-track {
          background: transparent;
        }
        .pol-main::-webkit-scrollbar-thumb,
        .pol-left::-webkit-scrollbar-thumb,
        .pol-right::-webkit-scrollbar-thumb {
          background: #cfd8dc;
          border-radius: 4px;
        }
        .pol-main::-webkit-scrollbar-thumb:hover,
        .pol-left::-webkit-scrollbar-thumb:hover,
        .pol-right::-webkit-scrollbar-thumb:hover {
          background: #90a4ae;
        }

        @media (max-width: 1100px) {
          .pol-grid { grid-template-columns: 240px 1fr !important; }
          .pol-right { display: none !important; }
          .pol-mobile-toc-btn { display: inline-flex !important; }
        }
        @media (max-width: 768px) {
          .pol-grid {
            grid-template-columns: 1fr !important;
            height: auto !important;
            overflow: visible !important;
          }
          .pol-left {
            display: none !important;
          }
          .pol-mobile-lang-wrap {
            display: flex !important;
          }
          .pol-mobile-tabs {
            display: flex !important;
          }
          .pol-mobile-toc-btn {
            display: inline-flex !important;
          }
          .pol-main {
            height: auto !important;
            overflow: visible !important;
            padding: 20px 16px 60px !important;
          }
        }
        @media print {
          .pol-left, .pol-right, .pol-header-bar, .pol-mobile-tabs, header, footer {
            display: none !important;
          }
          .pol-grid {
            display: block !important;
            height: auto !important;
          }
          .pol-main {
            max-width: 100% !important;
            padding: 0 !important;
            overflow: visible !important;
          }
        }
      `}</style>
    </div>
  );
}
