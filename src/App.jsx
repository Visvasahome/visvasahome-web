import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './index.css';

// Layout
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';

// Eager primary entry
import Home from './pages/Home.jsx';

const CHUNK_RELOAD_KEY = 'vh_chunk_reload_at';

function lazyWithRetry(importFn) {
  return lazy(async () => {
    try {
      const mod = await importFn();
      try {
        window.sessionStorage.removeItem(CHUNK_RELOAD_KEY);
      } catch {
        // Ignore storage failures
      }
      return mod;
    } catch (error) {
      const msg = String(error?.message || error || '');
      const isChunkErr =
        msg.includes('Failed to fetch dynamically imported module') ||
        msg.includes('Importing a module script failed') ||
        msg.includes('error loading dynamically imported module') ||
        error?.name === 'ChunkLoadError';

      if (isChunkErr && typeof window !== 'undefined') {
        try {
          const lastReload = Number(window.sessionStorage.getItem(CHUNK_RELOAD_KEY) || 0);
          if (Date.now() - lastReload > 15000) {
            window.sessionStorage.setItem(CHUNK_RELOAD_KEY, String(Date.now()));
            window.location.reload();
            return new Promise(() => {});
          }
        } catch {
          window.location.reload();
          return new Promise(() => {});
        }
      }
      throw error;
    }
  });
}

// Lazy-loaded secondary routes with automatic reload recovery on stale deploy chunks
const AllServices = lazyWithRetry(() => import('./pages/AllServices.jsx'));
const ServiceDetail = lazyWithRetry(() => import('./pages/ServiceDetail.jsx'));
const CitiesPage = lazyWithRetry(() => import('./pages/CitiesPage.jsx'));
const FAQPage = lazyWithRetry(() => import('./pages/FAQPage.jsx'));
const SupportPage = lazyWithRetry(() => import('./pages/SupportPage.jsx'));
const BlogPage = lazyWithRetry(() => import('./pages/BlogPage.jsx'));
const DeleteAccountPage = lazyWithRetry(() => import('./pages/DeleteAccountPage.jsx'));
const PartnerPage = lazyWithRetry(() => import('./pages/PartnerPage.jsx'));
const BuddyPage = lazyWithRetry(() => import('./pages/BuddyPage.jsx'));
const FounderPage = lazyWithRetry(() => import('./pages/FounderPage.jsx'));
const OfficialPage = lazyWithRetry(() => import('./pages/OfficialPage.jsx'));
const CareersPage = lazyWithRetry(() => import('./pages/CareersPage.jsx'));
const PoliciesPage = lazyWithRetry(() => import('./pages/PoliciesPage.jsx'));
const NotFound = lazyWithRetry(() => import('./pages/NotFound.jsx'));

function Layout() {
  const location = useLocation();
  const isPartnerPage = location.pathname === '/partner' || location.pathname === '/buddy' || location.pathname === '/partner/buddy';
  const hideChrome = isPartnerPage;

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
