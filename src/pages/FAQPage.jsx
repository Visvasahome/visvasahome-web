import React from 'react';
import SEO from '../components/SEO.jsx';

const faqs = [
  {
    "q": "What is VisvasaHome?",
    "a": "VisvasaHome is an on-demand as well as subscription-based house help platform designed for urban convenience. We connect trained professionals with those in need of help with household chores such as cleaning, laundry, kitchen, and bathroom upkeep. You can schedule our services for later or book instant service which will reach you within 15 minutes."
  },
  {
    "q": "What is VisvasaHome Verified?",
    "a": "VisvasaHome Verified is a premium booking where a certified partner records your session. The recording is encrypted and anonymised. It is only used if you raise a dispute and is deleted afterwards. It serves as an extra layer of protection for you. A certified partner records them doing the work and only the work activity is ever captured. The video footage is encrypted and anonymized. The raw footage gets immediately deleted after the recording. A customer can choose to review the anonymized footage, which has automatically blurred faces and removed any other personally identifiable information, for 48 hours after the job is complete."
  },
  {
    "q": "Who can see my footage for VisvasaHome Verified?",
    "a": "Nobody. The footage is encrypted and anonymised as soon as it is processed. Even the company team and the service partner cannot access it. It exists only if you raise a dispute and is deleted once the retention period ends."
  },
  {
    "q": "Why do I need to give consent for VisvasaHome Verified?",
    "a": "The law requires your consent to record inside your home. This consent must be explicit and separate from the standard terms and conditions. You'll therefore see a dedicated consent screen before confirming your booking. VisvasaHome Verified requires you to give us consent each time you make the booking. You're giving consent on behalf of everyone in your house."
  },
  {
    "q": "Where is consent recorded for VisvasaHome Verified?",
    "a": "Consent is recorded at two points: first, before you make the payment, on a dedicated VisvasaHome Verified consent screen; and second, before the booking starts, after the partner arrives at your location - sharing the start-service OTP confirms your consent to begin recording."
  },
  {
    "q": "What if I have a dispute after the session for VisvasaHome Verified?",
    "a": "Contact support through the in-app support chat. The team will review the recorded footage as the objective record of what happened, keep you updated throughout the process, and share the outcome once the review is complete."
  },
  {
    "q": "Can I book VisvasaHome Verified as a recurring booking?",
    "a": "Not yet. Each VisvasaHome Verified session must currently be booked individually. The additional cost covers: certified service partner, camera equipment, and guaranteed scheduling. Recurring bookings are planned for the future, and users will be notified when they become available."
  },
  {
    "q": "How is VisvasaHome different from hiring house help directly?",
    "a": "With VisvasaHome you get a trained, background-verified Pro, transparent in-app pricing, on-demand booking within 15 minutes, and the ability to pause or reschedule without awkward conversations. There's no advance payment, no informal commitments, and no risk of a no-show with no recourse - if a Pro can't make it, the app re-assigns automatically."
  },
  {
    "q": "How do I download the VisvasaHome app?",
    "a": "The VisvasaHome app is available on the Google Play Store (Android) and Apple App Store (iPhone). Search for \"VisvasaHome - house help\" or use the download links anywhere on this site. Sign up takes under a minute - just your phone number, address, and OTP."
  },
  {
    "q": "How do I book services?",
    "a": "You can book our services through the VisvasaHome app available on both Google Play Store and App Store. Just select the chores you need help with, pick a time and we will send across our verified professional who will take it from there!"
  },
  {
    "q": "How quickly can a VisvasaHome Professional reach my home?",
    "a": "For instant bookings, a verified Pro reaches you within 15 minutes of confirmation. You can also schedule a Pro for later in the day or set up a recurring slot for the same time each week."
  },
  {
    "q": "Can I book multiple services in one visit?",
    "a": "Yes. The VisvasaHome app lets you stack tasks - say sweeping, mopping, utensils, and ironing - into a single booking. One Pro handles all of them in one visit, so you don't coordinate multiple visits or pay multiple booking fees."
  },
  {
    "q": "Can I book a recurring service?",
    "a": "Yes. VisvasaHome supports recurring bookings - daily, weekly, or a custom cadence that fits your home. Set it up once in the app and the system auto-assigns the best available trained Pro for every visit, with consistent service quality across visits. You can pause, reschedule, or cancel any visit before it starts."
  },
  {
    "q": "Can I cancel a VisvasaHome booking?",
    "a": "Yes. You can cancel any booking from the app before the Pro arrives. Cancellations made well in advance are free; cancellations close to the booking time may carry a small charge to compensate the Pro for the slot they reserved. See our Cancellation Policy for the exact timing tiers."
  },
  {
    "q": "Are VisvasaHome Professionals background-verified?",
    "a": "Yes. Every VisvasaHome Pro completes a formal training program and a thorough background check before their first booking. We also continuously monitor service quality through customer ratings and feedback after every visit."
  },
  {
    "q": "How can I trust your service?",
    "a": "All the VisvasaHome professionals undergo a formal training process and thorough background check. We ensure services provided by trained and trusted professionals. In the case of any occurrence that makes you uncomfortable, feel free to reach out to us immediately and our team will work promptly towards resolving the issue. We have proudly served over 1,000+ households with an over 99% satisfaction rate."
  },
  {
    "q": "What if I'm not happy with the service?",
    "a": "If a visit doesn't meet your expectations, reach out to us immediately at help@visvasahome.com or via chat support inside the VisvasaHome app. We work to resolve the issue, send a replacement Pro if needed, and process a refund where appropriate. We take every piece of feedback seriously."
  },
  {
    "q": "How are your services priced?",
    "a": "Pricing is transparent and shown upfront in the VisvasaHome app. Each service is priced per visit - no per-bedroom multipliers, no hidden charges, no advance deposits. Hourly bundles start from 30-minute slots; per-task services like bathroom cleaning, fridge cleaning, or utensil washing are priced per visit. Open the app and enter your address to see live prices for your locality."
  },
  {
    "q": "Is VisvasaHome available in my area?",
    "a": "VisvasaHome is currently live and operating exclusively across Jaipur, Rajasthan. We serve hundreds of gated societies and residential localities across Vaishali Nagar, Mansarovar, Malviya Nagar, C-Scheme, Raja Park, Jagatpura, and surrounding areas. Open the app and enter your address to confirm immediate dispatch."
  },
  {
    "q": "Where can I use VisvasaHome?",
    "a": "VisvasaHome is currently fully operational across Jaipur, Rajasthan. Don't see your locality or live outside Jaipur? We are expanding fast. Request VisvasaHome in your area through the app or by writing to help@visvasahome.com."
  },
  {
    "q": "How do I contact support?",
    "a": "Need help? Contact VisvasaHome Support only via help@visvasahome.com or the chat support inside the VisvasaHome app, and please be cautious of scams or anyone claiming to represent VisvasaHome through other channels."
  }
];

export default function FAQPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map(item => ({
      '@type': 'Question',
      'name': item.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': item.a
      }
    }))
  };

  return (
    <div style={{ fontFamily: 'var(--font-family, system-ui)', background: 'var(--bg-page)', minHeight: '100vh' }}>
      <SEO
        title="Frequently Asked Questions (FAQ) | Visvasa Home"
        description="Find answers to all your questions about Visvasa Home: booking on-demand house help in Jaipur, verified partner background checks, transparent pricing, and instant service."
        canonical="/frequently-asked-questions"
        schema={faqSchema}
      />
      {/* 1. Top Hero Section with Radial Gradient Background */}
      <section 
        style={{ 
          position: 'relative', 
          padding: 'clamp(40px, 6vw, 80px) 16px 40px', 
          overflow: 'hidden'
        }}
      >
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} aria-hidden="true">
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(circle, color-mix(in srgb, var(--primary) 22%, transparent) 1.25px, transparent 1.5px)',
            backgroundSize: '18px 18px',
            backgroundPosition: '0 0',
            maskImage: 'radial-gradient(ellipse 70% 80% at 0% 0%, black 0%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 80% at 0% 0%, black 0%, transparent 70%)'
          }}></div>
          <div style={{
            position: 'absolute',
            width: '360px',
            height: '360px',
            borderRadius: '50%',
            background: 'color-mix(in srgb, var(--primary) 15%, transparent)',
            filter: 'blur(64px)',
            top: '-128px',
            left: '-128px',
            pointerEvents: 'none'
          }}></div>
        </div>

        <div style={{ position: 'relative', maxWidth: '768px', margin: '0 auto', padding: '0 8px', textAlign: 'center' }}>
          <span style={{
            display: 'inline-block',
            fontSize: '14px',
            fontWeight: 700,
            color: 'var(--primary)',
            textTransform: 'uppercase',
            marginBottom: '12px',
            letterSpacing: '0.14em'
          }}>FAQ’s</span>
          <h1 style={{ color: 'var(--ink-0)', fontSize: 'clamp(1.85rem, 4vw, 2.5rem)', fontWeight: 800, lineHeight: 1.2, margin: 0 }}>
            Frequently Asked Questions
          </h1>
          <p style={{ marginTop: '16px', fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: 'var(--ink-4)', lineHeight: 1.5 }}>
            Everything you might want to know about VisvasaHome - bookings, pricing, your Pro, and the app.
          </p>
        </div>
      </section>

      {/* 2. FAQ Accordion List Section with Gray Background */}
      <section style={{ padding: 'clamp(36px, 5vw, 64px) 16px 80px', background: 'var(--bg-page)', borderTop: '1px solid var(--border)' }}>
        <style dangerouslySetInnerHTML={{__html: `
          .faq-details[open] .faq-chevron {
            transform: rotate(180deg);
          }
          .faq-summary::-webkit-details-marker {
            display: none;
          }
        `}} />
        <div style={{ maxWidth: '768px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map((faq, index) => (
              <details key={index} style={{
                background: 'var(--surface)',
                borderRadius: '16px',
                border: '1px solid var(--border)',
                padding: 'clamp(16px, 3vw, 24px)'
              }} className="faq-details">
                <summary style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  cursor: 'pointer',
                  listStyle: 'none'
                }} className="faq-summary">
                  <span style={{ color: 'var(--ink-0)', fontWeight: 600, paddingRight: '16px', fontSize: '1.125rem' }}>
                    {faq.q}
                  </span>
                  <svg className="faq-chevron" style={{ width: '20px', height: '20px', color: 'var(--ink-4)', flexShrink: 0, transition: 'transform 0.2s' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </summary>
                <div style={{
                  marginTop: '16px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--border)',
                  color: 'var(--ink-3)',
                  lineHeight: 1.6,
                  fontSize: '1rem'
                }}>
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
