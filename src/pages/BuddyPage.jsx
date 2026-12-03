import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO.jsx';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, Play, X, CheckCircle2, ArrowRight } from 'lucide-react';
import { PartnerHeaderBar, PartnerFooter } from '../components/PartnerNavFooter.jsx';
import { VALID_PB_LANGS } from '../data/partnerLanguages.js';
import { buddyContentByLang } from '../data/buddyTranslations.js';

function PlayStoreTriangle() {
  return (
    <svg width="16" height="18" viewBox="0 0 512 512" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path d="M37.8 6.6C25.9 13.3 18.5 26.6 18.5 41.3V470.7c0 14.7 7.4 28 19.3 34.7L290 256 37.8 6.6z" fill="#2196F3" />
      <path d="M379.1 166.4 290 256l89.1 89.6 109.3-60.8c17.7-9.8 17.7-35.1 0-45L379.1 166.4z" fill="#0E1DC7" />
      <path d="M379.1 166.4 290 256 37.8 6.6c3.6-2.1 7.7-3.3 12-3.5 7.7-0.4 15.6 1.7 22.3 5.7l307.0 157.6z" fill="#E53935" />
      <path d="M290 256 37.8 505.4c3.6 2.1 7.7 3.3 12 3.5 7.7 0.4 15.6-1.7 22.3-5.7l307.0-157.6L290 256z" fill="#FFC107" />
    </svg>
  );
}

const downloadBtnStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 10,
  padding: '12px 22px',
  borderRadius: 9999,
  background: '#111827',
  color: '#FFFFFF',
  fontWeight: 700,
  fontSize: '0.84rem',
  textDecoration: 'none',
  boxShadow: '0 4px 12px rgba(17, 24, 39, 0.16)',
  transition: 'transform 0.15s ease, background 0.15s ease',
};

export default function BuddyPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [storedLang, setStoredLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem('visvasa_lang');
      if (saved && VALID_PB_LANGS.includes(saved)) return saved;
    } catch {
      // Ignore storage access failures
    }
    return 'en';
  });

  const paramLang = searchParams.get('language');
  const activeLang = (paramLang && VALID_PB_LANGS.includes(paramLang)) ? paramLang : storedLang;
  const [openFaq, setOpenFaq] = useState(null);
  const [previewMode, setPreviewMode] = useState(null); // 'hero' | 'walkthrough' | null
  const [previewStepIdx, setPreviewStepIdx] = useState(0);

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
      // Ignore storage failures
    }
    const next = new URLSearchParams(searchParams);
    next.set('language', langId);
    setSearchParams(next, { replace: true });
  };

  const langData = buddyContentByLang[activeLang] || buddyContentByLang.en;
  const steps = langData.steps || buddyContentByLang.en.steps;
  const currentSlide = steps[previewStepIdx % steps.length] || steps[0];

  const buddySchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.visvasahome.com/buddy#webpage',
        url: 'https://www.visvasahome.com/buddy',
        name: 'Visvasa Buddy Program | Refer Partners & Earn | Visvasa Home',
        description: 'Join the Visvasa Buddy Program. Refer verified service professionals in Jaipur and earn up to ₹3,000 per referral.',
        inLanguage: activeLang,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.visvasahome.com/' },
          { '@type': 'ListItem', position: 2, name: 'Visvasa Buddy Program', item: 'https://www.visvasahome.com/buddy' },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: (langData.faqs || []).map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  const openPreview = (mode) => {
    setPreviewStepIdx(0);
    setPreviewMode(mode);
  };

  return (
    <div style={{
      background: '#FFFFFF',
      minHeight: '100vh',
      color: 'var(--ink-0)',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
    }}>
      <SEO
        title="Visvasa Buddy Program | Refer Partners & Earn"
        description="Join the Visvasa Buddy Program. Refer verified service professionals in Jaipur and earn up to ₹3,000 per referral."
        canonical="/buddy"
        ogImage="/visvasa_partner_hero.png"
        keywords="visvasa buddy, partner referral Jaipur, refer and earn Jaipur, home service partner referral India"
        schema={buddySchema}
      />

      {/* ── 1 & 2. Header + Language Selector Bar ──────────────────────── */}
      <PartnerHeaderBar
        activeRole="buddy"
        activeLang={activeLang}
        onLanguageChange={handleLanguageChange}
        proLabel={langData.proLabel || 'Professional'}
        buddyLabel={langData.buddyLabel || 'Buddy'}
      />

      <main>
        {/* ── 3. Split Hero Section (Site-Aligned 1200px Container) ──────── */}
        <section style={{
          background: 'var(--bg-page)',
          padding: 'clamp(40px, 6vw, 72px) 0',
          borderBottom: '1px solid #EAECEF',
        }}>
          <div className="pb-container pb-split-hero-buddy">
            {/* Left Copy + Black Pill CTA */}
            <div className="pb-hero-copy-mobile-center" style={{ textAlign: 'left' }}>
              <h1 style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 900,
                color: 'var(--ink-0)',
                lineHeight: 1.12,
                letterSpacing: '-0.025em',
                marginBottom: 16,
              }}>
                {langData.heroTitle}
              </h1>

              <p style={{
                fontSize: 'clamp(0.96rem, 1.5vw, 1.06rem)',
                color: 'var(--ink-4)',
                lineHeight: 1.6,
                marginBottom: 26,
                maxWidth: 480,
              }}>
                {langData.heroSub}
              </p>

              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                style={downloadBtnStyle}
              >
                <PlayStoreTriangle />
                <span>{langData.downloadBtn}</span>
              </a>
            </div>

            {/* Right Vertical 9:16 Video Card with White Play Button */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <button
                type="button"
                onClick={() => openPreview('hero')}
                aria-label={langData.heroVideoLabel || 'Watch Buddy overview'}
                style={{
                  width: '100%',
                  maxWidth: 248,
                  aspectRatio: '9 / 16',
                  borderRadius: 18,
                  overflow: 'hidden',
                  position: 'relative',
                  padding: 0,
                  border: 'none',
                  cursor: 'pointer',
                  background: '#0F172A',
                  boxShadow: '0 18px 38px -10px rgba(15, 23, 42, 0.22)',
                }}
              >
                <img
                  src="/media/buddy/hero-video-thumb.jpg"
                  alt={langData.heroVideoLabel}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <span style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(15, 23, 42, 0.14)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <span style={{
                    width: 54,
                    height: 54,
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.96)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#0E1DC7',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
                  }}>
                    <Play size={22} fill="#0E1DC7" style={{ marginLeft: 3 }} />
                  </span>
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* ── 4. How to become a Buddy (Pure White Section) ──────────────── */}
        <section style={{
          background: '#FFFFFF',
          padding: 'clamp(56px, 7vw, 88px) 0',
        }}>
          <div className="pb-container">
            {/* Centered Header */}
            <div style={{ textAlign: 'center', maxWidth: 480, margin: '0 auto 36px' }}>
              <h2 style={{
                fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                fontWeight: 900,
                color: '#111827',
                letterSpacing: '-0.025em',
                lineHeight: 1.12,
                marginBottom: 12,
              }}>
                {langData.howTitle}
              </h2>
              <p style={{
                fontSize: '0.94rem',
                color: '#4B5563',
                lineHeight: 1.6,
              }}>
                {langData.howSub}
              </p>
            </div>

            {/* Centered Vertical 9:16 Walkthrough Card with White Play Button */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 52 }}>
              <button
                type="button"
                onClick={() => openPreview('walkthrough')}
                aria-label={langData.walkthroughLabel || 'Watch app walkthrough'}
                style={{
                  width: '100%',
                  maxWidth: 248,
                  aspectRatio: '9 / 16',
                  borderRadius: 18,
                  overflow: 'hidden',
                  position: 'relative',
                  padding: 0,
                  border: 'none',
                  cursor: 'pointer',
                  background: '#0F172A',
                  boxShadow: '0 18px 38px -10px rgba(15, 23, 42, 0.2)',
                }}
              >
                <img
                  src="/media/buddy/walkthrough-thumb.jpg"
                  alt={langData.walkthroughLabel}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <span style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(15, 23, 42, 0.14)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <span style={{
                    width: 54,
                    height: 54,
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.96)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#0E1DC7',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
                  }}>
                    <Play size={22} fill="#0E1DC7" style={{ marginLeft: 3 }} />
                  </span>
                </span>
              </button>
            </div>

            {/* 3 Clean Smartphone Mockups + Flush Left-Aligned Numbered Descriptions */}
            <div className="pb-steps-grid">
              {steps.map((st) => (
                <div key={st.num} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{
                    width: '100%',
                    maxWidth: 224,
                    aspectRatio: '820 / 1680',
                    borderRadius: 34,
                    overflow: 'hidden',
                    marginBottom: 18,
                    boxShadow: '0 12px 28px rgba(15, 23, 42, 0.1)',
                    background: '#111827',
                  }}>
                    <img
                      src={st.img}
                      alt={st.title}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>

                  <div style={{
                    width: '100%',
                    maxWidth: 224,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    textAlign: 'left',
                  }}>
                    <span style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      background: '#0E1DC7',
                      color: '#FFFFFF',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: 1,
                    }}>
                      {st.num}
                    </span>
                    <div>
                      <h3 style={{
                        fontSize: '0.92rem',
                        fontWeight: 800,
                        color: '#111827',
                        lineHeight: 1.3,
                        marginBottom: 6,
                      }}>
                        {st.title}
                      </h3>
                      <p style={{
                        fontSize: '0.8rem',
                        color: '#4B5563',
                        lineHeight: 1.55,
                      }}>
                        {st.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. Frequently Asked Questions ──────────────────────────────── */}
        <section style={{
          background: 'var(--bg-page)',
          padding: 'clamp(48px, 6vw, 76px) 20px',
          borderTop: '1px solid var(--border)',
        }}>
          <div style={{ maxWidth: 768, margin: '0 auto' }}>
            <h2 style={{
              fontSize: 'clamp(2rem, 4vw, 2.75rem)',
              fontWeight: 900,
              color: '#111827',
              letterSpacing: '-0.025em',
              lineHeight: 1.12,
              textAlign: 'center',
              maxWidth: 440,
              margin: '0 auto 36px',
            }}>
              {langData.faqTitle}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {langData.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    style={{
                      background: '#FFFFFF',
                      borderRadius: 10,
                      border: '1px solid #EAECEF',
                      overflow: 'hidden',
                      transition: 'border-color 0.16s ease',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      style={{
                        width: '100%',
                        padding: '15px 18px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 14,
                        textAlign: 'left',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      <span style={{ fontWeight: 600, fontSize: '0.88rem', color: '#111827' }}>
                        {faq.q}
                      </span>
                      <ChevronDown
                        size={17}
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
                        padding: '12px 18px 16px',
                        color: '#4B5563',
                        fontSize: '0.85rem',
                        lineHeight: 1.6,
                        borderTop: '1px solid #F3F4F6',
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

        {/* ── 6. Bottom CTA Section (Clean White Centered) ───────────────── */}
        <section id="download" style={{
          background: '#FFFFFF',
          padding: 'clamp(44px, 6vw, 76px) 24px clamp(56px, 7vw, 88px)',
          textAlign: 'center',
        }}>
          <div style={{ maxWidth: 480, margin: '0 auto' }}>
            <h2 style={{
              fontSize: 'clamp(2rem, 4vw, 2.75rem)',
              fontWeight: 900,
              color: '#111827',
              letterSpacing: '-0.025em',
              lineHeight: 1.12,
              marginBottom: 12,
            }}>
              {langData.bottomTitle}
            </h2>
            <p style={{
              fontSize: '0.92rem',
              color: '#4B5563',
              lineHeight: 1.6,
              marginBottom: 24,
            }}>
              {langData.bottomSub}
            </p>
            <a
              href="https://play.google.com"
              target="_blank"
              rel="noopener noreferrer"
              style={downloadBtnStyle}
            >
              <PlayStoreTriangle />
              <span>{langData.downloadBtn}</span>
            </a>
          </div>
        </section>
      </main>

      {/* ── 7. Footer (Preserved VisvasaHome Footer) ─────────────────────── */}
      <PartnerFooter activeLang={activeLang} email="info@visvasahome.com" />

      {/* ── Interactive Walkthrough Preview Modal ────────────────────────── */}
      {previewMode && (
        <div
          onClick={() => setPreviewMode(null)}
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
              maxWidth: 360,
              background: '#FFFFFF',
              borderRadius: 24,
              overflow: 'hidden',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
            }}
          >
            <button
              type="button"
              onClick={() => setPreviewMode(null)}
              aria-label="Close preview"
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

            {previewMode === 'hero' ? (
              <div style={{ padding: 24 }}>
                <div style={{
                  borderRadius: 16,
                  overflow: 'hidden',
                  aspectRatio: '16 / 10',
                  marginBottom: 16,
                }}>
                  <img
                    src="/media/buddy/walkthrough-thumb.jpg"
                    alt={langData.heroVideoLabel}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%', display: 'block' }}
                  />
                </div>
                <h3 style={{ fontSize: '1.12rem', fontWeight: 800, color: '#111827', marginBottom: 8 }}>
                  {langData.heroTitle}
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#4B5563', lineHeight: 1.55, marginBottom: 16 }}>
                  {langData.heroSub}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
                  {steps.map((s) => (
                    <div key={s.num} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.84rem', color: '#1E293B', fontWeight: 600 }}>
                      <CheckCircle2 size={16} color="#0E1DC7" style={{ flexShrink: 0 }} />
                      <span>{s.title}</span>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewMode('walkthrough')}
                  style={{
                    width: '100%',
                    padding: '11px 16px',
                    borderRadius: 9999,
                    background: '#0E1DC7',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                  }}
                >
                  <span>{langData.walkthroughLabel}</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <div style={{ padding: 20 }}>
                <div style={{ display: 'flex', gap: 6, marginBottom: 14, paddingRight: 36 }}>
                  {steps.map((s, idx) => (
                    <button
                      key={s.num}
                      type="button"
                      onClick={() => setPreviewStepIdx(idx)}
                      style={{
                        flex: 1,
                        height: 5,
                        borderRadius: 9999,
                        border: 'none',
                        cursor: 'pointer',
                        background: idx <= previewStepIdx ? '#0E1DC7' : '#E2E8F0',
                      }}
                      aria-label={`Step ${s.num}`}
                    />
                  ))}
                </div>

                <div style={{
                  maxWidth: 200,
                  margin: '0 auto 14px',
                  aspectRatio: '820 / 1680',
                  borderRadius: 22,
                  overflow: 'hidden',
                  boxShadow: '0 10px 24px rgba(15, 23, 42, 0.14)',
                }}>
                  <img
                    src={currentSlide.img}
                    alt={currentSlide.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>

                <div style={{ textAlign: 'center', marginBottom: 14 }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0E1DC7', marginBottom: 4 }}>
                    STEP {currentSlide.num} / {steps.length}
                  </div>
                  <h4 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#111827', marginBottom: 4 }}>
                    {currentSlide.title}
                  </h4>
                  <p style={{ fontSize: '0.82rem', color: '#4B5563', lineHeight: 1.5 }}>
                    {currentSlide.desc}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                  {previewStepIdx < steps.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setPreviewStepIdx(previewStepIdx + 1)}
                      style={{
                        flex: 1,
                        padding: '11px 16px',
                        borderRadius: 9999,
                        background: '#0E1DC7',
                        color: '#FFFFFF',
                        fontWeight: 700,
                        fontSize: '0.86rem',
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      Next ({previewStepIdx + 2}/{steps.length}) →
                    </button>
                  ) : (
                    <a
                      href="https://play.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ ...downloadBtnStyle, width: '100%' }}
                    >
                      <PlayStoreTriangle />
                      <span>{langData.downloadBtn}</span>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
