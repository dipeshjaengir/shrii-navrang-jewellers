import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ContactDock from './components/ContactDock';
import Toast from './components/Toast';
import { SHOWROOM } from './data/showroom';

import Home from './pages/Home';

// Code-split secondary routes so the initial homepage bundle stays minimal
const Collections = lazy(() => import('./pages/Collections'));
const PieceDetails = lazy(() => import('./pages/PieceDetails'));
const AboutUs = lazy(() => import('./pages/AboutUs'));
const ContactUs = lazy(() => import('./pages/ContactUs'));
const FAQ = lazy(() => import('./pages/FAQ'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function App() {
  const rates = SHOWROOM.defaultRates;
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  return (
    <Router>
      <ScrollToTop />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar rates={rates} />

        <main style={{ flex: 1 }}>
          <Suspense fallback={<div style={{ minHeight: '60vh', background: 'var(--surface-ivory)' }} />}>
            <Routes>
              <Route path="/" element={<Home rates={rates} />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/shop" element={<Collections />} />
              <Route path="/piece/:id" element={<PieceDetails />} />
              <Route path="/product/:id" element={<PieceDetails />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/contact" element={<ContactUs onShowToast={showToast} />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
        <ContactDock />

        {toast && (
          <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
        )}
      </div>
    </Router>
  );
}

export default App;
