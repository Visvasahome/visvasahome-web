import React from 'react';
import { Link } from 'react-router-dom';
import logoUrl from '../assets/logo.svg';

const servicesList1 = [
  { id: 'hourly-1hr', name: 'Hourly bookings' },
  { id: 'fridge-cleaning', name: 'Fridge Cleaning' },
  { id: 'utensils', name: 'Utensils' },
  { id: 'dusting-wiping', name: 'Dusting & Wiping' },
  { id: 'pre-party-clean', name: 'Pre-Party Express Clean' },
  { id: 'after-party-clean', name: 'After-Party Express Clean' },
  { id: 'window-cleaning', name: 'Window Cleaning' },
  { id: 'kitchen-surface-clean', name: 'Kitchen Cleaning' },
  { id: 'fan-cleaning', name: 'Fan Cleaning' },
  { id: 'plant-care', name: 'Plant Care' },
];
const servicesList2 = [
  { id: 'bathroom-basic', name: 'Bathroom Cleaning' },
  { id: 'packing-unpacking', name: 'Packing or Unpacking' },
  { id: 'kitchen-prep', name: 'Kitchen Prep' },
  { id: 'sweeping-mopping', name: 'Sweeping & Mopping' },
  { id: 'wardrobe-cleaning', name: 'Complete Wardrobe Cleaning' },
  { id: 'ironing-folding', name: 'Ironing & Folding' },
  { id: 'laundry', name: 'Laundry' },
  { id: 'balcony-cleaning', name: 'Balcony Cleaning' },
  { id: 'kitchen-cabinet-cleaning', name: 'Kitchen Cabinet Cleaning' },
  { id: 'car-exterior-wash', name: 'Car Surface Cleaning' },
];

const citiesCol1 = ['Vaishali Nagar', 'Mansarovar', 'Malviya Nagar', 'C-Scheme'];
const citiesCol2 = ['Raja Park', 'Jagatpura', 'Nirman Nagar', 'Shyam Nagar'];
const citiesCol3 = ['Vidhyadhar Nagar', 'Bani Park', 'Tonk Road', 'Civil Lines'];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top-grid">
          <div className="footer-brand-col">
            <Link to="/" aria-label="VisvasaHome" className="footer-logo-link">
              <img src={logoUrl} alt="VisvasaHome" className="footer-logo-img" style={{ height: '36px', width: 'auto' }} />
            </Link>
            <p className="footer-label">Feel free to reach us at:</p>
            <a href="mailto:info@visvasahome.com" className="footer-email-link">info@visvasahome.com</a>
            <a href="tel:+919057567160" className="footer-email-link" style={{ fontSize: '0.86rem', color: '#4B5563', display: 'block', marginTop: 4 }}>
              +91 9057567160 · @visvasahome.in
            </a>
            <p style={{ fontSize: '0.78rem', color: '#64748B', lineHeight: 1.5, marginTop: 8, maxWidth: 260 }}>
              117 Shiv Vihar E, Gandhi Path Road, Lalarpura, Jaipur
            </p>

            <p className="footer-label" style={{ marginTop: '20px' }}>Careers &amp; Internships:</p>
            <Link to="/careers" className="footer-email-link" style={{ fontWeight: 700, color: 'var(--primary)', display: 'inline-block', marginBottom: 2 }}>
              Explore Openings &amp; Apply &rarr;
            </Link>
            <a href="mailto:careers@visvasahome.com" className="footer-email-link" style={{ fontSize: '0.84rem', color: '#666666', display: 'block' }}>
              careers@visvasahome.com
            </a>
          </div>

          <div className="footer-link-col">
            <h4>SUPPORT</h4>
            <Link to="/support">Contact Us</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/frequently-asked-questions">Frequently Asked Questions</Link>
            <Link to="/delete-account">Delete Account</Link>
          </div>

          <div className="footer-link-col">
            <h4>COMPANY</h4>
            <Link to="/about">About Us (Official)</Link>
            <Link to="/founder">Founder's Story &amp; Desk</Link>
            <Link to="/careers" style={{ fontWeight: 600 }}>Careers &amp; Internships <span style={{ fontSize: '0.72rem', background: '#EEF0FF', border: '1px solid #C7CDFC', color: 'var(--primary)', padding: '2px 7px', borderRadius: 4, marginLeft: 5, fontWeight: 700 }}>Hiring</span></Link>
            <Link to="/partner">Become a VisvasaHome Professional</Link>
            <Link to="/buddy">Become a VisvasaHome Buddy</Link>
            <Link to="/cities">Request VisvasaHome in your locality</Link>
          </div>

          <div className="footer-link-col">
            <h4>LEGAL</h4>
            <Link to="/policies?countryId=IND&language=en&policyType=terms_and_conditions&userType=customer">Terms &amp; Conditions</Link>
            <Link to="/policies?countryId=IND&language=en&policyType=privacy_policy&userType=customer">Privacy Policy</Link>
            <Link to="/policies?countryId=IND&language=en&policyType=cancellation_policy&userType=customer">Cancellation Policy</Link>
            <Link to="/policies?countryId=IND&language=en&policyType=photo_credits">Photo Credits</Link>
          </div>

          <div className="footer-link-col">
            <h4>PRESS</h4>
            <a href="mailto:press@visvasahome.com" className="footer-email-link">press@visvasahome.com</a>
            <Link to="/official#press-kit">Press Kit</Link>
          </div>
        </div>

        <div className="footer-middle-section">
          <div className="footer-services-section">
            <h4>ALL SERVICES</h4>
            <div className="footer-lists-container">
              <ul className="footer-list">
                {servicesList1.map(s => <li key={s.id}><Link to={`/services/${s.id}`}>{s.name}</Link></li>)}
              </ul>
              <ul className="footer-list">
                {servicesList2.map(s => <li key={s.id}><Link to={`/services/${s.id}`}>{s.name}</Link></li>)}
              </ul>
            </div>
          </div>
          <div className="footer-cities-section">
            <h4>JAIPUR LOCALITIES</h4>
            <div className="footer-lists-container">
              <ul className="footer-list">
                {citiesCol1.map(c => <li key={c}><Link to="/cities">{c}</Link></li>)}
              </ul>
              <ul className="footer-list">
                {citiesCol2.map(c => <li key={c}><Link to="/cities">{c}</Link></li>)}
              </ul>
              <ul className="footer-list">
                {citiesCol3.map(c => <li key={c}><Link to="/cities">{c}</Link></li>)}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom-flex">
          <div className="footer-social-icons">
            {/* Instagram */}
            <a href="https://www.instagram.com/visvasahome.in/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            {/* LinkedIn */}
            <a href="https://in.linkedin.com/company/visvasahome" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            {/* YouTube */}
            <a href="https://www.youtube.com/@visvasahome" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
            </a>
          </div>
          <div className="footer-copyright">
            VisvasaHome Technologies Pvt. Ltd. &copy; 2026 • CIN: U49219RJ2026PTC118954
          </div>
        </div>
      </div>
    </footer>
  );
}
