import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './index.css';

// Layout
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

// Pages
import Home from './pages/Home.jsx';
import AllServices from './pages/AllServices.jsx';
import ServiceDetail from './pages/ServiceDetail.jsx';
import Cart from './pages/Cart.jsx';
import Auth from './pages/Auth.jsx';
import CitiesPage from './pages/CitiesPage.jsx';
import FAQPage from './pages/FAQPage.jsx';
import SupportPage from './pages/SupportPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import DeleteAccountPage from './pages/DeleteAccountPage.jsx';
import PartnerPage from './pages/PartnerPage.jsx';
import BuddyPage from './pages/BuddyPage.jsx';
import FounderPage from './pages/FounderPage.jsx';
import OfficialPage from './pages/OfficialPage.jsx';
import CareersPage from './pages/CareersPage.jsx';
import PoliciesPage from './pages/PoliciesPage.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';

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
    '/photo-credits',
  ];
  const isPolicyPage = policyRoutes.some(route => location.pathname === route || location.pathname.startsWith(route + '/'));
  const hideFooter = hideChrome || isPolicyPage;

  return (
    <>
      <ScrollToTop />
      {!hideChrome && <Header />}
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
        <Route path="/photo-credits" element={<PoliciesPage />} />
      </Routes>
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
