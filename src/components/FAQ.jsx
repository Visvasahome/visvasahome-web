import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqs = [
  { 
    q: 'What is VisvasaHome?', 
    a: 'VisvasaHome is an on-demand as well as subscription-based house help platform designed for urban convenience. We connect trained, background-verified professionals with households needing help with domestic chores like cleaning, laundry, kitchen prep, and bathroom upkeep. You can schedule for later or book instant service reaching you in under 15 minutes.' 
  },
  { 
    q: 'How is VisvasaHome different from hiring house help directly?', 
    a: 'With VisvasaHome you get a trained, 100% background-verified Pro, transparent upfront in-app pricing, on-demand arrival within 15 minutes, and the freedom to pause or reschedule without awkward conversations. There is no advance deposit, no informal commitments, and no risk of sudden no-shows — if a Pro can’t make it, our dispatch system reassigns automatically.' 
  },
  { 
    q: 'How quickly can a VisvasaHome Professional reach my home?', 
    a: 'For instant bookings, a verified Pro reaches your doorstep within 15 minutes of booking confirmation. You can also schedule for later in the day or set up a recurring slot for the same time every day or week.' 
  },
  { 
    q: 'Can I book multiple services in one visit?', 
    a: 'Yes! The VisvasaHome app lets you stack tasks — such as sweeping & mopping, utensils, dusting, and ironing — into a single booking. One Pro handles all of them in one visit so you don’t need to coordinate multiple visits or pay multiple convenience fees.' 
  },
  { 
    q: 'Can I book a recurring service?', 
    a: 'Yes. VisvasaHome supports recurring bookings — daily, weekly, or custom cadences that fit your routine. Set it up once in the app and the system auto-assigns top-rated Pros for every visit with consistent service standards. You can pause, reschedule, or cancel any visit before it starts.' 
  },
  { 
    q: 'Are VisvasaHome Professionals background-verified?', 
    a: 'Yes. Every VisvasaHome Pro completes a formal training program and thorough multi-point background checks (government ID, permanent address verification, and police record checks) before their first booking. We also monitor quality ratings after every single visit.' 
  },
  { 
    q: 'What if I’m not happy with the service?', 
    a: 'If any visit does not meet your expectations, reach out to us immediately at help@visvasahome.com or via in-app chat support. We work promptly to resolve the issue, send a replacement Pro for a free re-service, or process a full refund. We take every customer review seriously.' 
  },
  { 
    q: 'How are your services priced?', 
    a: 'Pricing is completely transparent and shown upfront in the app. Each service is priced per visit or hourly — no per-bedroom multipliers, no hidden charges, and no advance deposits. Hourly slots start from 30 minutes. Enter your address in the app to see live prices for your locality.' 
  },
  { 
    q: 'Is VisvasaHome available in my area?', 
    a: 'VisvasaHome is currently live and exclusively serving all residential areas across Jaipur, Rajasthan (including Vaishali Nagar, Mansarovar, Malviya Nagar, C-Scheme, Raja Park, Jagatpura, and all surrounding localities). We are expanding to other metros soon!' 
  }
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="faq-section" id="faqs" style={{ padding: '96px 20px', background: 'var(--bg-page)' }}>
      <div style={{ maxWidth: '840px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span style={{ 
            display: 'inline-block', 
            color: 'var(--primary)', 
            fontWeight: 800, 
            letterSpacing: '0.15em', 
            fontSize: '0.85rem', 
            marginBottom: '12px', 
            textTransform: 'uppercase'
          }}>
            FAQ’s
          </span>
          <h2 style={{ 
            fontSize: 'clamp(2.3rem, 4vw, 3.2rem)', 
            fontWeight: 800, 
            color: 'var(--ink-0)', 
            lineHeight: 1.15, 
            marginBottom: '16px',
            letterSpacing: '-0.02em'
          }}>
            Frequently Asked Questions
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--ink-4)' }}>
            Everything you need to know about VisvasaHome house help.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {faqs.map((item, i) => (
            <div
              key={i}
              style={{
                background: 'var(--surface)',
                borderRadius: '16px',
                border: '1px solid var(--border)',
                overflow: 'hidden',
                boxShadow: open === i ? 'var(--shadow-sm)' : 'none',
                transition: 'all 0.2s ease'
              }}
            >
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: '100%',
                  padding: '20px 24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: open === i ? 'var(--surface-hover)' : 'var(--surface)',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  color: 'var(--ink-0)',
                  gap: '16px'
                }}
              >
                <span>{item.q}</span>
                <ChevronDown 
                  size={20} 
                  color="var(--ink-4)" 
                  style={{ 
                    transform: open === i ? 'rotate(180deg)' : 'none', 
                    transition: 'transform 0.2s ease',
                    flexShrink: 0 
                  }} 
                />
              </button>

              {open === i && (
                <div style={{ padding: '16px 24px 24px', background: 'var(--bg-page)', borderTop: '1px solid var(--border)' }}>
                  <p style={{ fontSize: '0.96rem', color: 'var(--ink-2)', lineHeight: 1.65, margin: 0 }}>
                    {item.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* View All FAQs Link */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
          <Link 
            to="/frequently-asked-questions" 
            className="btn-primary" 
            style={{ 
              background: 'transparent', 
              color: 'var(--primary)', 
              border: '1.5px solid var(--primary)', 
              borderRadius: '999px',
              padding: '12px 28px',
              fontWeight: 600
            }}
          >
            View all FAQ questions <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  );
}
