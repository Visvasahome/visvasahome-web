import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './index.css';

// Layout
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';

// Eager primary entry
import Home from './pages/Home.jsx';

// Lazy-loaded secondary routes for fast initial page load
const AllServices = lazy(() => import('./pages/AllServices.jsx'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail.jsx'));
const Cart = lazy(() => import('./pages/Cart.jsx'));
const Auth = lazy(() => import('./pages/Auth.jsx'));
const CitiesPage = lazy(() => import('./pages/CitiesPage.jsx'));
const FAQPage = lazy(() => import('./pages/FAQPage.jsx'));
const SupportPage = lazy(() => import('./pages/SupportPage.jsx'));
const BlogPage = lazy(() => import('./pages/BlogPage.jsx'));
const DeleteAccountPage = lazy(() => import('./pages/DeleteAccountPage.jsx'));
const PartnerPage = lazy(() => import('./pages/PartnerPage.jsx'));
const BuddyPage = lazy(() => import('./pages/BuddyPage.jsx'));
const FounderPage = lazy(() => import('./pages/FounderPage.jsx'));
const OfficialPage = lazy(() => import('./pages/OfficialPage.jsx'));
const CareersPage = lazy(() => import('./pages/CareersPage.jsx'));
const PoliciesPage = lazy(() => import('./pages/PoliciesPage.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

function Layout() {
  const location = useLocation();
  const isPartnerPage = location.pathname === '/partner' || location.pathname === '/buddy' || location.pathname === '/partner/buddy';
  const isAuthPage = location.pathname === '/login';
  const hideChrome = isPartnerPage || isAuthPage;

  const policyRoutes = [
    '/policies',
    '/terms',
    '/terms-and-conditions',
    '/terms-of-use',
    '/privacy',
    '/privacy-policy',
    '/cancellation',
    '/cancellation-policy',
    '/safety',
    '/safety-guidelines',
    '/photo-credits',
  ];
  const isPolicyPage = policyRoutes.some(route => location.pathname === route || location.pathname.startsWith(route + '/'));
  const hideFooter = hideChrome || isPolicyPage;

  return (
    <>
      <ScrollToTop />
      {!hideChrome && <Header />}
      <Suspense fallback={<div style={{ minHeight: '70vh', background: 'var(--bg-page)' }} />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<AllServices />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/service/:id" element={<ServiceDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/cities" element={<CitiesPage />} />
          <Route path="/frequently-asked-questions" element={<FAQPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogPage />} />
          <Route path="/about" element={<OfficialPage />} />
          <Route path="/official" element={<OfficialPage />} />
          <Route path="/founder" element={<FounderPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/jobs" element={<CareersPage />} />
          <Route path="/internships" element={<CareersPage />} />
          <Route path="/careers/apply" element={<CareersPage />} />
          <Route path="/delete-account" element={<DeleteAccountPage />} />
          <Route path="/partner" element={<PartnerPage />} />
          <Route path="/buddy" element={<BuddyPage />} />
          <Route path="/partner/buddy" element={<BuddyPage />} />
          <Route path="/policies" element={<PoliciesPage />} />
          <Route path="/terms" element={<PoliciesPage />} />
          <Route path="/terms-and-conditions" element={<PoliciesPage />} />
          <Route path="/terms-of-use" element={<PoliciesPage />} />
          <Route path="/privacy" element={<PoliciesPage />} />
          <Route path="/privacy-policy" element={<PoliciesPage />} />
          <Route path="/cancellation" element={<PoliciesPage />} />
          <Route path="/cancellation-policy" element={<PoliciesPage />} />
          <Route path="/safety" element={<PoliciesPage />} />
          <Route path="/safety-guidelines" element={<PoliciesPage />} />
          <Route path="/photo-credits" element={<PoliciesPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      {!hideFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;
