import React from 'react';
import { Smartphone, Calendar, CheckCircle } from 'lucide-react';

const steps = [
  {
    step: 'STEP 1',
    title: 'Pick from 20 trusted services',
    desc: 'Browse 20 services in the VisvasaHome app - from hourly bookings to per-task jobs to express cleans.',
    mockup: 'list'
  },
  {
    step: 'STEP 2',
    title: 'Add it to your cart',
    desc: 'Stack multiple tasks into one booking. Your Pro handles them all in a single visit.',
    mockup: 'cart'
  },
  {
    step: 'STEP 3',
    title: 'Choose instant, scheduled, or recurring. Pay & done!',
    desc: 'Get a Pro in minutes, book for later, or set up a recurring slot.',
    mockup: 'checkout'
  }
];

export default function HowItWorks() {
  return (
    <section className="how-it-works-section" id="how-it-works">
      <div className="section-container">
        <div className="hiw-header">
          <span className="hiw-eyebrow">HOW IT WORKS</span>
          <h2 className="hiw-title">Simple steps to a<br/>cleaner home.</h2>
          <p className="hiw-subtitle">Follow these simple steps to get house help in 15 minutes.</p>
        </div>

        <div className="hiw-grid">
          {steps.map((s, i) => (
            <div key={i} className="hiw-card">
              <div className="hiw-mockup-container">
                <div className="hiw-phone">
                  <div className="hiw-notch"></div>
                  {s.mockup === 'list' && (
                    <div className="mockup-content">
                      <div className="mockup-header">
                        <div className="mockup-avatar"></div>
                        <div className="mockup-loc"></div>
                      </div>
                      <div className="mockup-banner">
                        <strong>Book for Later</strong>
                        <span>Select your slot & stay worry-free</span>
                      </div>
                      <div className="mockup-grid">
                        <div className="mockup-item"><div className="m-img"></div><div className="m-txt"></div></div>
                        <div className="mockup-item"><div className="m-img"></div><div className="m-txt"></div></div>
                      </div>
                    </div>
                  )}
                  {s.mockup === 'cart' && (
                    <div className="mockup-content">
                      <div className="mockup-hero">
                        <strong>Hourly Service</strong>
                      </div>
                      <div className="mockup-options">
                        <div className="mockup-opt">1 hr</div>
                        <div className="mockup-opt active">1.5 hrs</div>
                      </div>
                      <div className="mockup-btn">ADD TO CART</div>
                    </div>
                  )}
                  {s.mockup === 'checkout' && (
                    <div className="mockup-content">
                      <div className="mockup-tabs">
                        <span>Instant</span>
                        <span className="active">Scheduled</span>
                      </div>
                      <div className="mockup-list">
                        <div className="mockup-row"></div>
                        <div className="mockup-row"></div>
                      </div>
                      <div className="mockup-btn">PAY NOW</div>
                    </div>
                  )}
                </div>
              </div>
              <div className="hiw-text">
                <span className="hiw-step-label">{s.step}</span>
                <h3 className="hiw-step-title">{s.title}</h3>
                <p className="hiw-step-desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
